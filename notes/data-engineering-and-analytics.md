---
title: Data Engineering & Analytics
domain: Data Engineering & Analytics
order: 5
examWeight: High
tags: [dataflow, dataproc, cloud-composer, bigquery, bigtable, datastream, pubsub, cloud-storage, object-tables, data-lake, data-warehouse, alloydb, knowledge-catalog, dataplex, metadata-management, analytics-hub, bigquery-sharing, el, elt, etl, pipelines]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide to Data Engineering on Google Cloud—covering data engineer responsibilities, source-to-sink pipeline stages, data formats, Data Lake vs. Data Warehouse, BigQuery architecture & IAM, Knowledge Catalog (Dataplex) metadata governance & lake zones, Analytics Hub (BigQuery Sharing), pipeline patterns (EL, ELT, ETL), core services, replication, and workflow automation.
---

# Data Engineering & Analytics

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Trace data from **Data Source → Data Sink** across the **4 Pipeline Stages** (*Replicate & Migrate → Ingest → Transform → Store*): land raw multi-format assets in a **Cloud Storage Data Lake** (or stream via **Pub/Sub**), govern distributed metadata & lake zones (**Raw → Curated**) with **Knowledge Catalog (formerly Dataplex)**, pick the transform pattern (**EL**, **ELT** in **BigQuery**, or **ETL** via **Dataflow** / **Dataproc**), serve curated analytics from **BigQuery** (`project.dataset.table`) or **Bigtable**, share datasets in place across orgs via **Analytics Hub**, and orchestrate with **Cloud Composer**.

- **Data lake ingestion for diverse/unstructured data sources (static websites, uploads, images, videos, docs, audio)** → **Cloud Storage** *(HTTP / ranged GETs, up to `5 TB/object`, 4 classes; + **BigQuery Object Tables** for read-only metadata access)*
- **Asynchronous messaging ingestion delivering events/data from external systems** → **Pub/Sub**
- **Centralized metadata discovery, unified governance/classification/lifecycle, breaking silos & Lake/Zone access control** → **Knowledge Catalog** *(formerly Dataplex / Dataplex Universal Catalog)*
- **Zero-copy cross-organization dataset exchange, usage monitoring, self-service discovery & data monetization** → **Analytics Hub** *(BigQuery Sharing)*
- **Structured operational databases feeding pipelines (no one-size-fits-all)** → **Cloud SQL** (managed relational), **AlloyDB** (high-perf PostgreSQL), **Spanner** (global horizontal relational), **Firestore** (serverless NoSQL docs) — see [Storage & Databases](./storage-and-databases.md)
- **Unified serverless batch + streaming ETL / Apache Beam** → **Dataflow**
- **Managed Apache Spark / Hadoop lift-and-shift or existing Spark jobs** → **Dataproc** *(Managed service for Apache Spark)*
- **Workflow orchestration, DAG scheduling, and pipeline automation (Apache Airflow)** → **Cloud Composer** *(Managed service for Apache Airflow)*
- **Serverless OLAP data warehouse, built-in ML/geospatial/BI, SQL ELT & granular IAM** → **BigQuery** *(scans TB in seconds, PB in minutes; `project.dataset.table`)*
- **High-throughput, `<10ms` wide-column NoSQL key-value/analytical sink (`>1 TB`)** → **Bigtable**
- **Serverless Change Data Capture (CDC) & operational database replication** → **Datastream**

### Hard Numbers & SLA Cheat Strip

| Metric / Cutoff | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **4 Pipeline Stages (Source → Sink)** | **1. Replicate & Migrate** → **2. Ingest** (`GCS` / `Pub/Sub`) → **3. Transform** (`EL` / `ELT` / `ETL`) → **4. Store** (`BigQuery` / `Bigtable`) | Anchors which Google Cloud service owns each boundary from raw source to production sink |
| **2 Primary Data Formats** | **Structured** (tabular: tables, rows, columns) · **Unstructured** (non-tabular: docs, images, audio) | Routes unstructured assets to **Cloud Storage** (with optional read-only **BigQuery Object Tables**) vs. structured sinks |
| **Cloud Storage Object Limit & Classes** | **Up to 5 TB/object** · **4 Classes:** `Standard` · `Nearline` · `Coldline` · `Archive` · HTTP ranged `GET`s | Object name is the only key; select storage class by expected access frequency |
| **BigQuery Speed, Naming & Interfaces** | **TB in seconds · PB in minutes** · **`project.dataset.table`** · **3 Interfaces:** Console SQL, `bq` CLI, REST API (**7 languages**) | Confirms BigQuery for massive OLAP scans and exact resource referencing/IAM scoping |
| **BigQuery IAM Granularity** | **Dataset · Table · View · Column** *(+ Row-Level Security)* · Min **read permission** on target table/view | Enforces least-privilege analytics governance without duplicating tables |
| **Knowledge Catalog Lake Zones** | **Raw Zone** (Data Engineers & Data Scientists) → **Curated Zone** (All users including Analysts) | Governs progressive data refinement with centralized security and distributed ownership |
| **Analytics Hub (BigQuery Sharing)** | **Zero-copy in-place sharing** · Solves **4 challenges:** Security/Permissions, Pipeline Destinations, Freshness/Accuracy, Usage Monitoring | Eliminates custom data-copy pipelines and custom monetization infrastructure for cross-org sharing |
| **Core Pipeline Patterns** | **3 Patterns:** `EL` · `ELT` · `ETL` | Determines whether transformation happens never (staging), in-warehouse (BigQuery), or in-flight (Dataflow/Dataproc) |
| **Bigtable Scale & Latency** | **`>1 TB`** datasets · **consistent `<10ms`** latency | Separates Bigtable (wide-column NoSQL sink) from BigQuery (interactive SQL OLAP) |
| **Open-Source Managed Equivalents** | **Dataflow** = Apache Beam · **Dataproc** = Apache Spark/Hadoop · **Cloud Composer** = Apache Airflow | Eliminates self-managed VM distractors when prompts ask for managed open-source tooling |
| **Data Engineering Lifecycle** | **6 Core Focus Areas:** Tasks/Components → Replication/Migration → EL → ELT → ETL → Automation | Maps end-to-end data platform design from ingestion through automated production workflows |

![Data Engineering Pipeline Patterns & Core Services](./images/data-engineering-and-analytics/01-data-engineering-patterns-overview.png)
*Visual Bridge: High-level overview anchoring the 3 core Google Cloud data pipeline patterns (EL, ELT, ETL) alongside the 6 managed data engineering services.*

## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)

> [!NOTE]
> **Study Mode Section (Auto-Hidden in Exam Mode `E`):** Start here when learning or revisiting this domain later. Covers "what is what" from basic data engineering concepts upward, plus detailed per-service notes from your study material. Press **`E`** anytime to hide this section and view the pure pre-exam quick refresher.

### 2A. Core Building Blocks (What Is What)

| Concept / Service | 1-Line Definition & Role | Progressive Layer |
| --- | --- | --- |
| **Data Engineering on Google Cloud** | The discipline of building data pipelines to prepare, transform, manage, and store data assets for dashboards, reports, ML models, and data-driven business decisions. | Foundation |
| **Data Source vs. Data Sink** | **Data source** is the starting point holding raw, unprocessed data from any system/app; **Data sink** is the final reservoir storing processed, usable data for analysis and decision-making. | Foundation |
| **Structured vs. Unstructured Data** | **Structured** is tabular data (tables, rows, columns); **Unstructured** is non-tabular data (documents, images, audio) primarily stored in Cloud Storage. | Foundation |
| **Data Lake** | Vast, centralized repository storing raw, unprocessed data across unstructured, semi-structured, and structured formats for flexible data science, app, and BI use cases. | Foundation |
| **Data Warehouse** | Structured repository storing pre-processed, aggregated data from multiple sources, optimized for long-term business analysis, querying, and reporting (often standalone). | Foundation |
| **Cloud Storage (Ingestion Data Lake)** | Object store built for availability, durability, scalability, and consistency—accessed via HTTP (including ranged `GET`s) with object name as the only key and 4 access-frequency classes. | Foundation |
| **Pub/Sub** | Asynchronous messaging service at the **Ingest** stage that reliably delivers event/message streams from external systems into Google Cloud. | Foundation |
| **Extract and Load (EL)** | Pipeline pattern that extracts data from sources and loads it directly into target storage (e.g., Cloud Storage or BigQuery) without upfront transformation. | Foundation |
| **BigQuery** | Serverless, petabyte-scale OLAP data warehouse with built-in ML, geospatial analysis, and BI, scanning terabytes in seconds and petabytes in minutes. | Foundation |
| **BigQuery Hierarchy & Granular IAM** | Organizes tables inside datasets scoped to a project (`project.dataset.table`) with IAM applied at dataset, table, view, or column level (plus row-level security). | Intermediate |
| **BigQuery Object Tables** | Read-only metadata tables in BigQuery that reference unstructured objects stored in Cloud Storage without copying the raw files. | Intermediate |
| **Datastream** | Serverless Change Data Capture (CDC) and replication service for streaming continuous database changes into Google Cloud destinations. | Intermediate |
| **Extract, Load, and Transform (ELT)** | Pipeline pattern that loads raw data into the analytical destination (typically BigQuery) first, then transforms it in place using SQL/warehouse compute. | Intermediate |
| **Bigtable** | Fully managed wide-column NoSQL database serving as a low-latency (`<10ms`), high-throughput key-value **Store** data sink at terabyte-to-petabyte scale. | Intermediate |
| **Extract, Transform, and Load (ETL)** | Pipeline pattern that extracts data, transforms/cleans/enriches it in flight (e.g., via Dataflow or Dataproc), and loads the processed output into the destination. | Advanced |
| **Dataflow** | Fully managed, serverless execution service for unified batch and streaming data processing built on Apache Beam. | Advanced |
| **Dataproc** | Managed Google Cloud service for running Apache Spark and Apache Hadoop clusters/jobs for big data processing and ETL. | Advanced |
| **Cloud Composer** | Fully managed workflow orchestration service built on Apache Airflow to author, schedule, and monitor multi-step data pipelines. | Advanced |
| **Knowledge Catalog** *(formerly Dataplex / Dataplex Universal Catalog)* | Comprehensive data management and metadata governance solution to centrally discover, manage, monitor, and govern distributed organizational data. | Advanced |
| **Lake & Zone Access Pattern** | Organizes a data lake into **Raw zone** (Data Engineers & Data Scientists) and **Curated zone** (all users including Analysts) to control access as data is refined. | Advanced |
| **Analytics Hub** *(BigQuery Sharing)* | Managed data exchange enabling organizations to publish, discover, monetize, and subscribe to analytics-ready BigQuery datasets in place without copying data. | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Data Engineer Role, Formats & Source-to-Sink Foundation (Module 1):** Data engineers convert raw, unactionable data from **Data Sources** (structured tabular or unstructured files) into production-ready **Data Sinks** powering dashboards, reports, and ML models—enforcing data currency, accuracy, and operational processes across **4 Pipeline Stages**: *Replicate & Migrate → Ingest → Transform → Store*.
2. **Stage 1 — Data Replication & Migration (Module 2):** Bring data from external or internal operational systems (e.g., **Cloud SQL**, **AlloyDB**, **Spanner**, **Firestore**, or on-prem databases) into Google Cloud using managed migration and continuous CDC tools such as **Datastream** for further refinement.
3. **Stage 2 — Ingest into a Data Lake or Message Bus:** Land incoming multi-format raw data into a **Cloud Storage** data lake (unstructured, semi-structured, or structured objects up to 5 TB via HTTP) or stream events asynchronously from external systems via **Pub/Sub**.
4. **Stage 3 — Transform via EL, ELT, or ETL (Modules 3–5):** Adjust, modify, join, or customize data to match downstream reporting or ML requirements—loading raw directly (**EL**), transforming in-warehouse with SQL (**ELT** in **BigQuery**), or transforming in flight with **Dataflow** (serverless Apache Beam) or **Dataproc** (managed Apache Spark) (**ETL**).
5. **Stage 4 — Store, Govern & Share Externally:** Deposit processed, aggregated data into a **BigQuery** data warehouse (`project.dataset.table`, governed by dataset/table/view/column IAM and row-level security) or **Bigtable** (`<10ms` NoSQL key-value sink), query unstructured Cloud Storage assets via **BigQuery Object Tables**, govern distributed lakes/zones (**Raw → Curated**) with **Knowledge Catalog (formerly Dataplex)**, and share or monetize analytics-ready datasets in place across organizations via **Analytics Hub (BigQuery Sharing)**.
6. **Workflow Automation & Production Operations (Module 6):** Automate, schedule, and coordinate dependencies across replication, ingestion, transformation, and storage tasks using **Cloud Composer** (managed Apache Airflow) to operationalize pipelines in production settings.

### 2C. Detailed Service Breakdowns (Study Reference)

- **Data Engineering Role & Core Responsibilities (Foundation):**
  - *Core Mandate:* Build data pipelines that move raw data into usable destinations (dashboards, reports, or ML models) so the business can make data-driven decisions.
  - *4 End-to-End Responsibilities:*
    1. **Convert raw data into a usable condition** — raw data alone is rarely actionable.
    2. **Apply updates and transformations** — enrich, join, and reshape data to add new business value.
    3. **Implement data management practices** — maintain data currency (freshness) and accuracy over time.
    4. **Create processes and operations** — operationalize and automate data usage in reliable production settings.
- **Data Source vs. Data Sink & Primary Data Formats (Foundation):**
  - *Data Source (Start):* Any system, application, or platform that creates, stores, or shares raw, unprocessed data.
  - *Data Sink (Final Stop):* The curated reservoir where processed and transformed data is stored and readily available for future use, analysis, and decision-making.
  - *Structured Data:* Tabular information organized into tables, rows, and columns (natural fit for **BigQuery** and relational/NoSQL structured sinks).
  - *Unstructured Data:* Non-tabular assets such as documents, images, and audio files—primarily suited for **Cloud Storage**, with optional **BigQuery** integration via **Object Tables** (*read-only metadata tables* referencing unstructured objects stored in Cloud Storage).
- **Data Lake vs. Data Warehouse & Structured Storage Landscape (Foundation):**
  - *Data Lake:* Vast, centralized repository storing raw, unprocessed data across **unstructured, semi-structured, and structured** formats; supports flexible use cases including data science, applications, and business decision-making (implemented on **Cloud Storage**).
  - *Data Warehouse:* Structured repository storing **pre-processed, aggregated** data from multiple sources; optimized for long-term business analysis, querying, and reporting; often operates as a standalone system independent of other storage solutions (implemented on **BigQuery**).
  - *Structured Data Storage & Database Services (No One-Size-Fits-All):* Select based on application and workload requirements—**Cloud SQL** (managed relational), **AlloyDB** (fully managed, high-performance PostgreSQL), **Spanner** (relational with strong consistency + horizontal scalability), **Firestore** (serverless NoSQL document DB for auto-scaling & easy app dev), **BigQuery** (serverless enterprise OLAP data warehouse), and **Bigtable** (high-performance NoSQL for fast key-value lookups with consistent `<10ms` latency). *(See [Storage & Databases](./storage-and-databases.md) for deep limits and SLAs.)*
- **Ingestion Layer — Cloud Storage & Pub/Sub (Foundation):**
  - *Cloud Storage (Data Lake & Object Store):* Built for availability, durability, scalability, and consistency; ideal for unstructured data, static websites, user uploads, images, videos, objects, and blobs. Accessed via **HTTP requests** (including **ranged `GET`s** for partial reads); **object name is the only key**; supports object metadata while treating object content as unstructured bytes. Max object size is **up to 5 TB** per object across **4 storage classes** differentiated by expected access frequency (**Standard**, **Nearline**, **Coldline**, **Archive**).
  - *Pub/Sub (Async Messaging):* Decouples external producers from downstream pipelines by asynchronously delivering streaming messages and events into Google Cloud.
- **BigQuery (Foundation → Intermediate):**
  - *Role & Built-In Capabilities:* Fully managed, serverless enterprise data warehouse for OLAP workloads, big data exploration/processing, and BI reporting—with built-in **Machine Learning**, **Geospatial Analysis**, and **Business Intelligence**.
  - *Performance & Interfaces:* Scans **terabytes in seconds** and **petabytes in minutes**. Accessible via **3 interfaces**: (1) **Google Cloud console SQL editor**, (2) **`bq` CLI** (Google Cloud SDK), and (3) **REST API** (supporting **7 programming languages**).
  - *Hierarchy & Access Control (IAM):* Tables are organized into datasets scoped to a GCP project and referenced in SQL, CLI, or code as **`project.dataset.table`**. IAM is applied at the **dataset, table, view, or column level** *(plus **row-level security**)*; querying requires at least **read permissions** on the target table or view. Also bridges unstructured Cloud Storage files via read-only **Object Tables**.
- **Datastream (Intermediate):**
  - *Role:* Serverless Change Data Capture (CDC) and replication service.
  - *Why It Matters:* Supports the **Replicate & Migrate** stage by continuously streaming changes from operational databases into Google Cloud storage or analytics sinks without heavy manual scripting.
- **Bigtable (Intermediate):**
  - *Role:* High-performance wide-column NoSQL database for fast key-value lookups with consistent `<10ms` latency (`>1 TB`).
  - *Why It Matters:* Serves as a high-speed **Store** data sink for streaming **ETL** pipelines (e.g., IoT telemetry, time-series, financial feeds) where BigQuery's OLAP latency is too high.
- **Dataflow (Advanced):**
  - *Role:* Serverless, auto-scaling batch and stream processing service (Apache Beam).
  - *Why It Matters:* Primary managed engine for **ETL** pipelines that must clean, enrich, window, or redact data in flight before loading into BigQuery or Bigtable.
- **Dataproc — Managed Service for Apache Spark (Advanced):**
  - *Role:* Managed Apache Spark / Hadoop service on Google Cloud.
  - *Why It Matters:* Best fit for **ETL** and big-data workloads when teams already have existing Spark/Hadoop codebases or require Spark ecosystem libraries, avoiding manual cluster operations.
- **Cloud Composer — Managed Service for Apache Airflow (Advanced):**
  - *Role:* Managed Apache Airflow orchestration service.
  - *Why It Matters:* Powers the **Automation Techniques** focus area—coordinating multi-step dependencies across Datastream, Dataflow, Dataproc, and BigQuery jobs via Python DAGs.
- **Metadata Management & Knowledge Catalog — formerly Dataplex / Dataplex Universal Catalog (Advanced):**
  - *Why Metadata Matters:* Metadata makes distributed organizational data more manageable, discoverable, and useful across teams.
  - *Governance & Discovery:* Breaks down data silos, centralizes security and governance while enabling **distributed ownership**, and supports searching and discovering data by **business context**.
  - *Intelligence & Ecosystem:* Provides built-in data intelligence, open-source tool support, and a robust partner ecosystem to improve data trust and accelerate time to insights.
  - *Unified Standardization:* Standardizes and unifies metadata, security policies, governance, classification, and data lifecycle management across distributed data.
  - *Lake & Zone Access Pattern (Common Use Case):* Organizes a data lake into logical zones to enforce access control as data moves from raw to refined:
    - **Raw Zone:** Accessed by **data engineers** and **data scientists**.
    - **Curated Zone:** Refined, trusted data accessed by **all users (including analysts)**.
- **Data Sharing Challenges & Analytics Hub — BigQuery Sharing (Advanced):**
  - *4 Key Data Sharing Challenges (Especially Outside an Organization):* (1) **Security and permissions**, (2) **Destination options for data pipelines**, (3) **Data freshness and accuracy**, and (4) **Usage monitoring**.
  - *Managed Data Exchange:* **Analytics Hub (BigQuery Sharing)** solves these cross-organization challenges to unlock new insights and business value:
    - **Publish/Subscribe Ecosystem:** Enables organizations to publish and subscribe to analytics-ready datasets.
    - **In-Place Sharing & Governance:** Shares data **in place without copying**, allowing data providers to control access and monitor usage.
    - **Self-Service Discovery:** Provides self-service access to trusted data assets, including **Google-provided datasets**.
    - **Data Monetization:** Supports monetizing data assets while eliminating the need to build custom monetization infrastructure.

## 3. Decision Matrices & Trade-Offs (Basics → Advanced)

### 3A. Four Pipeline Stages (Data Source → Data Sink)

| Stage | Goal in Lifecycle | Primary GCP Services / Patterns | Exam Pro Tips |
| --- | --- | --- | --- |
| **1. Replicate & Migrate** | Bring data from external or internal systems into Google Cloud for refinement | Datastream (CDC), Storage Transfer Service | Focuses on moving existing operational or on-prem datasets into GCP |
| **2. Ingest** | Make incoming data available as a data source for downstream pipelines | **Cloud Storage** (data lake) · **Pub/Sub** (async messaging) | Pick **GCS** for file/batch/unstructured landing; **Pub/Sub** for decoupled real-time event streams |
| **3. Transform** | Adjust, modify, join, or customize data to match downstream reporting/ML needs | **EL**, **ELT** (BigQuery SQL), **ETL** (Dataflow / Dataproc) | Choose pattern based on complexity, latency, compliance, and existing Spark code |
| **4. Store** | Deposit processed data in its final form into a production **Data Sink** | **BigQuery** (data warehouse) · **Bigtable** (NoSQL) | **BigQuery** for OLAP/BI/ML analytics; **Bigtable** for `<10ms`, `>1 TB` high-throughput serving |

### 3B. Primary Data Formats & Storage Mapping

| Data Format | Structure & Examples | Primary GCP Storage | Analytics Integration & Exam Pro Tips |
| --- | --- | --- | --- |
| **Structured Data** | Tabular: tables, rows, and columns (transactions, metrics, logs) | **BigQuery** (OLAP) · **Bigtable** (`<10ms` NoSQL) · **Cloud SQL / AlloyDB / Spanner / Firestore** (operational) | Direct SQL querying in BigQuery or `<10ms` key-value lookups in Bigtable |
| **Unstructured Data** | Non-tabular: documents, images, videos, audio, static websites, uploads | **Cloud Storage** (object data lake, up to `5 TB/object`, HTTP ranged `GET`s) | Use **BigQuery Object Tables** (*read-only metadata tables*) to query/analyze unstructured GCS objects without duplicating files |

### 3C. Data Lake vs. Data Warehouse

| Architecture | Data State & Formats | Primary Purpose & Consumers | Typical GCP Service | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Data Lake** | Raw, unprocessed data (**unstructured, semi-structured & structured**) | Flexible exploration: data science, applications, ML, business decision-making | **Cloud Storage** *(4 access-frequency classes)* | Central landing zone before schema is finalized; supports ranged HTTP reads & object metadata |
| **Data Warehouse** | Pre-processed, aggregated **structured** data from multiple sources | Long-term business analysis, SQL querying, BI reporting (often standalone) | **BigQuery** *(built-in ML, geospatial, BI)* | Scans TB in seconds / PB in minutes; enforce least privilege via dataset/table/view/column/row IAM |

### 3D. Pipeline Pattern Selection (EL vs. ELT vs. ETL)

| Pattern | Processing Order | Primary GCP Services | Best When | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **EL** *(Extract & Load)* | Source → Load Raw → Destination | Datastream, Storage Transfer / BigQuery Load | Data is already structured/clean, or you need a raw staging lake/archive first | Fastest ingestion path; no upfront compute transformation layer |
| **ELT** *(Extract, Load & Transform)* | Source → Load Raw → Transform in Warehouse | BigQuery (SQL transformations) | Transformations can be expressed in SQL and you want serverless, low-ops analytics | Default modern pattern for BigQuery when no pre-load masking or complex streaming logic is needed |
| **ETL** *(Extract, Transform & Load)* | Source → Transform in Flight → Load Curated | Dataflow (Beam) or Dataproc (Spark) → BigQuery / Bigtable | Streaming event enrichment, PII redaction before landing, or existing Spark/Hadoop logic | Choose **Dataflow** for greenfield/streaming serverless; **Dataproc** for existing Spark jobs |

### 3E. Core Data Engineering Services Selection

| Service | Open-Source / Category | Primary Pipeline Role | Ideal Workloads | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Datastream** | Serverless CDC Replication | Replication & Migration / EL | Continuous database replication into BigQuery or Cloud Storage | Pick for minimal-downtime CDC sync from operational DBs |
| **BigQuery** | Serverless OLAP Warehouse | EL / ELT Target & SQL Engine | Petabyte-scale analytics, BI, ML, geospatial (`project.dataset.table`) | Scans TB in sec / PB in min; IAM down to column + row level; avoid for OLTP |
| **Bigtable** | Wide-Column NoSQL | High-Speed Sink / Serving | `>1 TB`, consistent `<10ms` key-value lookups, IoT, time-series | Not a relational DB and not for ad-hoc SQL joins; pair with Dataflow |
| **Dataflow** | Managed Apache Beam | ETL (Batch & Streaming) | Unified batch/stream transforms, windowing, serverless autoscaling | Default GCP choice for greenfield ETL and real-time stream processing |
| **Dataproc** | Managed Apache Spark / Hadoop | ETL & Big Data Migration | Lift-and-shift Hadoop/Spark jobs, PySpark/Scala pipelines | Pick when prompt explicitly mentions existing Spark/Hadoop investments |
| **Cloud Composer** | Managed Apache Airflow | Workflow Automation / Orchestration | Scheduling & orchestrating complex multi-service DAG pipelines | Orchestrates jobs—never executes heavy data transformations itself |

### 3F. Metadata Governance, Lake Zones & Data Sharing

| Capability / Zone | Scope & Role | Authorized Consumers / Ecosystem | Exam Pro Tips |
| --- | --- | --- | --- |
| **Knowledge Catalog** *(formerly Dataplex / Dataplex Universal Catalog)* | Centralized discovery, metadata, security policies, governance, classification & lifecycle across distributed data | Cross-org teams (centralized governance + **distributed ownership**); open-source & partner ecosystem | Pick when prompts ask to **break data silos**, **search by business context**, and **unify governance** without moving data |
| **Raw Zone** *(Data Lake)* | Landing zone for unprocessed incoming data prior to cleaning or schema standardization | **Data Engineers** and **Data Scientists** | Restrict broad business-user access here to prevent unreliable reporting on raw, unvalidated data |
| **Curated Zone** *(Data Lake)* | Refined, validated, and governed data ready for downstream consumption | **All users (including Analysts)** | Standard destination for trusted dashboards, BI queries, and org-wide self-service analytics |
| **Analytics Hub** *(BigQuery Sharing)* | Managed publish/subscribe data exchange for **in-place, zero-copy** sharing, usage monitoring & monetization | Internal teams, external partners & **Google-provided datasets** | Pick when sharing/monetizing BigQuery datasets externally without copying data or building custom monetization infra |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Cross-Org Data Sharing (`Analytics Hub` / BigQuery Sharing):** Solves the 4 external sharing challenges (*security/permissions, pipeline destination options, freshness/accuracy, usage monitoring*) via a **publish/subscribe data exchange** that shares datasets **in place without copying**, enables self-service discovery (including Google-provided datasets), and supports built-in **data monetization**.
> - **Centralized Governance + Distributed Ownership:** Use **Knowledge Catalog (formerly Dataplex / Dataplex Universal Catalog)** to unify metadata, security policies, classification, and lifecycle across silos while letting domain teams retain ownership—and separate **Raw zone** (engineers/data scientists) from **Curated zone** (all users/analysts).
> - **BigQuery Hierarchy & IAM Governance:** Always reference tables as `project.dataset.table`. Apply least-privilege IAM at the **dataset, table, view, or column level** (plus **row-level security**) instead of copying tables per team; querying always requires at least **read permissions** on the target table or view.
> - **Cloud Storage Data Lake Mechanics:** Objects are addressed solely by **object name** (the only key), accessed over **HTTP** (supporting **ranged `GET`s** for partial reads without downloading entire multi-TB files), and tiered across **4 storage classes** (`Standard`, `Nearline`, `Coldline`, `Archive`) by access frequency.
> - **Ingest Stage Split (`Cloud Storage` vs. `Pub/Sub`):** Use **Cloud Storage** as the data lake landing zone for files and diverse/unstructured sources; use **Pub/Sub** for asynchronous, decoupled message/event delivery from external systems.
> - **Unstructured Data in BigQuery:** **BigQuery Object Tables** are *read-only metadata tables* referencing unstructured objects stored in **Cloud Storage**—they enable BigQuery analytics/ML over images, audio, and documents without moving the underlying blobs out of GCS.
> - **Orchestrator vs. Processor:** **Cloud Composer** (Airflow) *orchestrates* and schedules tasks; **Dataflow** or **Dataproc** *executes* heavy data transformations. Never put heavy compute inside Airflow workers.
> - **Dataflow vs. Dataproc:** Default to **Dataflow** for serverless unified batch + streaming ETL (zero cluster management). Pick **Dataproc** when migrating existing **Apache Spark / Hadoop** codebases or when the team specifically requires Spark.
> - **ELT vs. ETL Security/Compliance Split:** If regulatory rules require stripping/masking PII *before* data lands in the warehouse, **ELT** fails—use **ETL** (**Dataflow**) to redact in flight before loading into **BigQuery**.
> - **CDC Replication:** When a prompt needs continuous, low-impact replication from operational databases into analytics without custom polling scripts, choose **Datastream**.

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

> [!NOTE]
> **Visual-First Rule:** Visual 01 above maps the 3 pipeline patterns and 6 core services. Visual 02 traces the 4 end-to-end pipeline stages from **Data Source** to **Data Sink**, Visual 03 contrasts **Data Lake vs. Data Warehouse** alongside **BigQuery's** interfaces, hierarchy, and IAM model, Visual 04 anchors **Knowledge Catalog (Dataplex)** metadata governance and **Raw vs. Curated** lake zones, and Visual 05 maps **Analytics Hub (BigQuery Sharing)** for zero-copy cross-organization exchange. The complementary Mermaid flowchart routes exam prompts to the right transform pattern and orchestrator.

![Four Pipeline Stages: Data Source to Data Sink](./images/data-engineering-and-analytics/02-source-to-sink-pipeline-stages.png)
*Visual Bridge: Connects raw Data Sources through the 4 pipeline stages (Replicate & Migrate → Ingest → Transform → Store) into production Data Sinks while separating Structured vs. Unstructured data handling.*

![Data Lake vs. Data Warehouse & BigQuery Architecture](./images/data-engineering-and-analytics/03-data-lake-vs-warehouse-and-bigquery.png)
*Visual Bridge: Contrasts the Cloud Storage Data Lake against the BigQuery Data Warehouse and anchors BigQuery's 3 access interfaces, `project.dataset.table` hierarchy, and granular IAM controls.*

![Knowledge Catalog (Dataplex) Metadata Governance & Lake Zones](./images/data-engineering-and-analytics/04-knowledge-catalog-and-lake-zones.png)
*Visual Bridge: Unifies distributed metadata discovery, security policies, and classification via Knowledge Catalog (formerly Dataplex) and illustrates Raw vs. Curated lake zone access control.*

![Analytics Hub (BigQuery Sharing) Cross-Org Data Exchange](./images/data-engineering-and-analytics/05-analytics-hub-bigquery-sharing.png)
*Visual Bridge: Solves the 4 cross-organization data sharing challenges with zero-copy in-place publish/subscribe sharing, provider usage monitoring, self-service discovery, and built-in monetization.*

```mermaid
flowchart LR
    A["Data Engineering Requirement"] --> B{"Need Complex Transform<br/>Before Loading?"}
    B -->|"Yes (Streaming / PII Mask / Spark)"| C{"Existing Spark /<br/>Hadoop Code?"}
    C -->|Yes| D["ETL: Dataproc<br/>(Managed Apache Spark)"]
    C -->|"No (Greenfield / Stream)"| E["ETL: Dataflow<br/>(Serverless Apache Beam)"]
    B -->|"No (Load Raw First)"| F{"Transform with SQL<br/>After Loading?"}
    F -->|Yes| G["ELT: Load Raw -> Transform in BigQuery"]
    F -->|"No (Raw Archive / CDC Sync)"| H["EL: Datastream / Load -> BigQuery or GCS"]
    D --> I["Sink: BigQuery (OLAP) or Bigtable (<10ms NoSQL)"]
    E --> I
    G --> J["Automate & Schedule Multi-Step DAGs:<br/>Cloud Composer (Managed Apache Airflow)"]
    H --> J
    I --> J
```

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT build custom export pipelines, duplicate BigQuery datasets, or engineer custom monetization billing to share data externally:** Use **Analytics Hub (BigQuery Sharing)** to publish analytics-ready datasets **in place without copying**, while retaining usage monitoring, freshness, security governance, and built-in monetization.
- **Do NOT grant general analysts direct access to a Data Lake's Raw Zone or manage governance in per-team silos:** Use **Knowledge Catalog (formerly Dataplex / Dataplex Universal Catalog)** to centralize security, metadata, classification, and lifecycle policies with distributed ownership—limiting the **Raw zone** to data engineers/data scientists and exposing refined data to analysts in the **Curated zone**.
- **Do NOT confuse a Data Lake with a Data Warehouse:** Use a **Data Lake** (**Cloud Storage**) for vast, raw, multi-format data (unstructured/semi-structured/structured) supporting flexible data science; use a **Data Warehouse** (**BigQuery**) for pre-processed, aggregated structured data optimized for long-term BI querying and reporting.
- **Do NOT duplicate BigQuery tables just to restrict sensitive columns or rows for different teams:** Use BigQuery's native **column-level IAM**, **authorized views**, and **row-level security** instead of maintaining redundant table copies.
- **Do NOT assume BigQuery Object Tables store or allow modifying unstructured files directly:** Object tables are *read-only metadata tables* pointing to unstructured objects stored in **Cloud Storage**—never try to ingest/mutate binary media directly inside standard BigQuery tables.
- **Do NOT confuse Ingest services with Store (Data Sink) services:** **Pub/Sub** (asynchronous messaging) and **Cloud Storage** (raw data lake) handle the **Ingest** stage; **BigQuery** (warehouse) and **Bigtable** (NoSQL) serve as curated **Store** data sinks.
- **Do NOT use Cloud Composer to process gigabytes/terabytes of data directly:** Composer is a workflow *orchestrator* (Apache Airflow) for scheduling and dependency management—delegate actual data processing to **Dataflow**, **Dataproc**, or **BigQuery**.
- **Do NOT use Dataproc for greenfield serverless streaming pipelines:** Managing Spark clusters adds unnecessary ops overhead when **Dataflow** provides fully serverless, autoscaling unified batch + stream processing.
- **Do NOT use ELT (load raw into BigQuery first) when compliance forbids raw PII from entering the warehouse:** Use an **ETL** pipeline (**Dataflow**) to transform/mask sensitive fields in flight before writing to **BigQuery**.
- **Do NOT confuse BigQuery vs. Bigtable:** **BigQuery** is for serverless SQL OLAP analytics; **Bigtable** is for `>1 TB`, `<10ms` wide-column NoSQL key-value/time-series workloads without SQL joins.
- **Do NOT confuse Datastream vs. Dataflow:** **Datastream** performs serverless CDC database replication (EL); **Dataflow** performs programmable batch/stream transformations (ETL).

## 6. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** *High-volume media analytics, unstructured media assets, and content insights pipelines* → **Cloud Storage** (unstructured data lake + **BigQuery Object Tables**) and **Dataflow** / **BigQuery** analytical pipelines orchestrated via **Cloud Composer**.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Modernizing retail reporting and syncing operational store/inventory data for analytics* → **Datastream** (CDC replication) + **ELT** into **BigQuery** (with dataset/column/row-level IAM for regional store analysts) for downstream BI.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *Ingesting high-throughput vehicle telemetry streams alongside fleet analytics* → **Pub/Sub** (async ingestion) + **Dataflow** streaming **ETL** writing low-latency telemetry to **Bigtable** and geospatial/fleet aggregates to **BigQuery**.
- **Cross-Domain Links:** [Storage & Databases](./storage-and-databases.md) · [Architecture & Design](./architecture-and-design.md) · [Networking & Hybrid](./networking-and-hybrid.md)

### 60-Second Scenario Drill (Active Recall)

<details>
<summary><strong>Q1:</strong> A team wants to ingest raw operational sales files into Google Cloud and run SQL-based aggregations for BI dashboards with minimal infrastructure management. Which pipeline pattern and primary service should they use?</summary>

**Answer:** **ELT with BigQuery** — Load raw data into BigQuery and run transformations inside the serverless warehouse using SQL, avoiding unnecessary external ETL cluster management.
</details>

<details>
<summary><strong>Q2:</strong> An enterprise is migrating legacy on-premises Apache Spark ETL pipelines to Google Cloud with minimal code rewrites. Which managed service should you recommend?</summary>

**Answer:** **Dataproc** *(Managed service for Apache Spark)* — Preserves existing Spark codebases while offloading cluster management; **Dataflow** would require rewriting jobs into Apache Beam.
</details>

<details>
<summary><strong>Q3:</strong> You need to coordinate a nightly multi-step workflow that triggers a Datastream sync check, runs a Dataflow ETL job, and refreshes BigQuery summary tables in strict dependency order. Which service should orchestrate this?</summary>

**Answer:** **Cloud Composer** *(Managed service for Apache Airflow)* — Purpose-built for DAG-based workflow automation and cross-service orchestration without managing Airflow infrastructure.
</details>

<details>
<summary><strong>Q4:</strong> Compliance rules prohibit unmasked PII from ever landing in BigQuery. Should you design an EL, ELT, or ETL pipeline, and which processing service fits best for a greenfield serverless pipeline?</summary>

**Answer:** **ETL with Dataflow** — Transforming and masking PII *in flight* before loading satisfies compliance; **EL** and **ELT** would land raw sensitive data in BigQuery first.
</details>

<details>
<summary><strong>Q5:</strong> A media analytics team stores millions of audio clips and images in Cloud Storage and wants to analyze their metadata and run ML inference from BigQuery without duplicating the raw files. Which feature should they use?</summary>

**Answer:** **BigQuery Object Tables** — Read-only metadata tables in BigQuery that reference unstructured objects stored in Cloud Storage without copying the underlying files.
</details>

<details>
<summary><strong>Q6:</strong> External applications continuously emit order events that must be decoupled and delivered asynchronously into a Google Cloud data pipeline before transformation. Which service belongs at the Ingest stage?</summary>

**Answer:** **Pub/Sub** — Asynchronous messaging system purpose-built for delivering streaming data from external systems into downstream GCP pipelines; **Cloud Storage** is for batch/file data-lake landing.
</details>

<details>
<summary><strong>Q7:</strong> Data scientists need a centralized repository for raw images, JSON logs, and CSV dumps for exploratory ML, while finance needs pre-processed, aggregated tables for quarterly BI reporting. How should you split the storage architecture?</summary>

**Answer:** **Cloud Storage (Data Lake) + BigQuery (Data Warehouse)** — Store raw multi-format data in the Cloud Storage data lake for flexible data science, and land pre-processed, aggregated structured data in BigQuery for fast long-term BI querying.
</details>

<details>
<summary><strong>Q8:</strong> Analysts in different regions must query the same `corp-prod.sales.orders` BigQuery table, but regional managers should only see rows for their own region and must not see the `credit_card_hash` column. How do you enforce this without creating separate tables?</summary>

**Answer:** **BigQuery Granular IAM (Column-Level Access + Row-Level Security)** — Apply column-level security to hide `credit_card_hash` and row-level security policies to filter by region, while granting read permissions on the single `project.dataset.table`.
</details>

<details>
<summary><strong>Q9:</strong> An enterprise has distributed data across multiple teams and wants to break data silos, enable business-context data discovery, unify security/classification/lifecycle policies with distributed ownership, and separate raw lake access (engineers/data scientists) from refined data access (analysts). Which Google Cloud solution and pattern fit best?</summary>

**Answer:** **Knowledge Catalog (formerly Dataplex / Dataplex Universal Catalog) with the Lake & Zone Access Pattern** — Centralizes metadata discovery, governance, and lifecycle policies while preserving distributed ownership, restricting data engineers and data scientists to the **Raw zone** and exposing refined data to all users (including analysts) in the **Curated zone**.
</details>

<details>
<summary><strong>Q10:</strong> A retail analytics provider wants to share and monetize live BigQuery datasets with external partner organizations without copying data, while tracking subscriber usage and ensuring partners always see fresh data. Which service should they use?</summary>

**Answer:** **Analytics Hub (BigQuery Sharing)** — Provides a managed publish/subscribe data exchange that shares datasets **in place without copying**, enables provider usage monitoring and security governance, supports self-service discovery, and includes built-in data monetization without custom monetization infrastructure.
</details>
