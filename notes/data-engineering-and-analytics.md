---
title: Data Engineering & Analytics
domain: Data Engineering & Analytics
order: 5
examWeight: High
tags: [dataflow, dataproc, cloud-composer, bigquery, bigtable, datastream, pubsub, cloud-storage, object-tables, el, elt, etl, pipelines]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide to Data Engineering on Google Cloud—covering data engineer responsibilities, source-to-sink pipeline stages, data formats, pipeline patterns (EL, ELT, ETL), core services (Cloud Storage, Pub/Sub, Dataflow, Dataproc, Cloud Composer, BigQuery, Bigtable, Datastream), replication, and workflow automation.
---

# Data Engineering & Analytics

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Trace data from **Data Source → Data Sink** across the **4 Pipeline Stages** (*Replicate & Migrate → Ingest → Transform → Store*): ingest into **Cloud Storage** (data lake / unstructured) or **Pub/Sub** (async messaging), pick the transform pattern (**EL**, **ELT** in **BigQuery**, or **ETL** via **Dataflow** / **Dataproc**), land in **BigQuery** or **Bigtable**, and orchestrate with **Cloud Composer**.

- **Data lake ingestion for diverse/unstructured data sources (documents, images, audio)** → **Cloud Storage** *(+ **BigQuery Object Tables** for read-only metadata access)*
- **Asynchronous messaging ingestion delivering events/data from external systems** → **Pub/Sub**
- **Unified serverless batch + streaming ETL / Apache Beam** → **Dataflow**
- **Managed Apache Spark / Hadoop lift-and-shift or existing Spark jobs** → **Dataproc** *(Managed service for Apache Spark)*
- **Workflow orchestration, DAG scheduling, and pipeline automation (Apache Airflow)** → **Cloud Composer** *(Managed service for Apache Airflow)*
- **Serverless OLAP data warehouse, structured tabular sink & SQL-based ELT transformations** → **BigQuery**
- **High-throughput, `<10ms` wide-column NoSQL analytical/operational sink (`>1 TB`)** → **Bigtable**
- **Serverless Change Data Capture (CDC) & operational database replication** → **Datastream**

### Hard Numbers & SLA Cheat Strip

| Metric / Cutoff | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **4 Pipeline Stages (Source → Sink)** | **1. Replicate & Migrate** → **2. Ingest** (`GCS` / `Pub/Sub`) → **3. Transform** (`EL` / `ELT` / `ETL`) → **4. Store** (`BigQuery` / `Bigtable`) | Anchors which Google Cloud service owns each boundary from raw source to production sink |
| **2 Primary Data Formats** | **Structured** (tabular: tables, rows, columns) · **Unstructured** (non-tabular: docs, images, audio) | Routes unstructured assets to **Cloud Storage** (with optional read-only **BigQuery Object Tables**) vs. structured sinks |
| **Core Pipeline Patterns** | **3 Patterns:** `EL` · `ELT` · `ETL` | Determines whether transformation happens never (staging), in-warehouse (BigQuery), or in-flight (Dataflow/Dataproc) |
| **Bigtable Scale & Latency** | **`>1 TB`** datasets · **`<10ms`** latency | Separates Bigtable (wide-column NoSQL sink) from BigQuery (interactive SQL OLAP) |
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
| **Cloud Storage (Ingestion Data Lake)** | Object-based data lake at the **Ingest** stage holding diverse raw and unstructured data sources for downstream processing. | Foundation |
| **Pub/Sub** | Asynchronous messaging service at the **Ingest** stage that reliably delivers event/message streams from external systems into Google Cloud. | Foundation |
| **Extract and Load (EL)** | Pipeline pattern that extracts data from sources and loads it directly into target storage (e.g., Cloud Storage or BigQuery) without upfront transformation. | Foundation |
| **BigQuery** | Serverless, petabyte-scale analytical data warehouse acting as a **Store** data sink and SQL engine for in-warehouse transformations. | Foundation |
| **BigQuery Object Tables** | Read-only metadata tables in BigQuery that reference unstructured objects stored in Cloud Storage without copying the raw files. | Intermediate |
| **Datastream** | Serverless Change Data Capture (CDC) and replication service for streaming continuous database changes into Google Cloud destinations. | Intermediate |
| **Extract, Load, and Transform (ELT)** | Pipeline pattern that loads raw data into the analytical destination (typically BigQuery) first, then transforms it in place using SQL/warehouse compute. | Intermediate |
| **Bigtable** | Fully managed wide-column NoSQL database serving as a low-latency, high-throughput **Store** data sink at terabyte-to-petabyte scale. | Intermediate |
| **Extract, Transform, and Load (ETL)** | Pipeline pattern that extracts data, transforms/cleans/enriches it in flight (e.g., via Dataflow or Dataproc), and loads the processed output into the destination. | Advanced |
| **Dataflow** | Fully managed, serverless execution service for unified batch and streaming data processing built on Apache Beam. | Advanced |
| **Dataproc** | Managed Google Cloud service for running Apache Spark and Apache Hadoop clusters/jobs for big data processing and ETL. | Advanced |
| **Cloud Composer** | Fully managed workflow orchestration service built on Apache Airflow to author, schedule, and monitor multi-step data pipelines. | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Data Engineer Role, Formats & Source-to-Sink Foundation (Module 1):** Data engineers convert raw, unactionable data from **Data Sources** (structured tabular or unstructured files) into production-ready **Data Sinks** powering dashboards, reports, and ML models—enforcing data currency, accuracy, and operational processes across **4 Pipeline Stages**: *Replicate & Migrate → Ingest → Transform → Store*.
2. **Stage 1 — Data Replication & Migration (Module 2):** Bring data from external or internal operational systems into Google Cloud using managed migration and continuous CDC tools such as **Datastream** for further refinement.
3. **Stage 2 — Ingest (Making Data Available Downstream):** Land incoming data as a usable data source via **Cloud Storage** (data lake for batch/unstructured files) or **Pub/Sub** (asynchronous messaging delivering events from external systems).
4. **Stage 3 — Transform via EL, ELT, or ETL (Modules 3–5):** Adjust, modify, join, or customize data to match downstream reporting or ML requirements—loading raw directly (**EL**), transforming in-warehouse with SQL (**ELT** in **BigQuery**), or transforming in flight with **Dataflow** (serverless Apache Beam) or **Dataproc** (managed Apache Spark) (**ETL**).
5. **Stage 4 — Store into Final Data Sinks:** Deposit processed data in its final form into a **Data Sink** such as **BigQuery** (serverless data warehouse) or **Bigtable** (highly scalable NoSQL database), or reference unstructured Cloud Storage objects via **BigQuery Object Tables**.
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
- **Ingestion Layer — Cloud Storage & Pub/Sub (Foundation):**
  - *Cloud Storage (Data Lake):* Acts as the batch/file ingestion landing zone holding diverse structured and unstructured data sources before transformation or archival.
  - *Pub/Sub (Async Messaging):* Decouples external producers from downstream pipelines by asynchronously delivering streaming messages and events into Google Cloud.
- **BigQuery (Foundation):**
  - *Role:* Serverless enterprise data warehouse serving as a primary **Store** data sink and landing zone for **EL** and **ELT** architectures.
  - *Why It Matters:* Eliminates cluster sizing, transforms raw loaded datasets directly inside the warehouse using standard SQL, and bridges unstructured Cloud Storage files via read-only **Object Tables**.
- **Datastream (Intermediate):**
  - *Role:* Serverless Change Data Capture (CDC) and replication service.
  - *Why It Matters:* Supports the **Replicate & Migrate** stage by continuously streaming changes from operational databases into Google Cloud storage or analytics sinks without heavy manual scripting.
- **Bigtable (Intermediate):**
  - *Role:* Managed wide-column NoSQL database for high-throughput, low-latency workloads (`>1 TB`, `<10ms`).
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
| **Structured Data** | Tabular: tables, rows, and columns (transactions, metrics, logs) | **BigQuery** (OLAP) · **Bigtable** (wide-column NoSQL) | Direct SQL querying in BigQuery or `<10ms` key-based access in Bigtable |
| **Unstructured Data** | Non-tabular: documents, images, audio files | **Cloud Storage** (object data lake) | Use **BigQuery Object Tables** (*read-only metadata tables*) to query/analyze unstructured GCS objects without duplicating files |

### 3C. Pipeline Pattern Selection (EL vs. ELT vs. ETL)

| Pattern | Processing Order | Primary GCP Services | Best When | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **EL** *(Extract & Load)* | Source → Load Raw → Destination | Datastream, Storage Transfer / BigQuery Load | Data is already structured/clean, or you need a raw staging lake/archive first | Fastest ingestion path; no upfront compute transformation layer |
| **ELT** *(Extract, Load & Transform)* | Source → Load Raw → Transform in Warehouse | BigQuery (SQL transformations) | Transformations can be expressed in SQL and you want serverless, low-ops analytics | Default modern pattern for BigQuery when no pre-load masking or complex streaming logic is needed |
| **ETL** *(Extract, Transform & Load)* | Source → Transform in Flight → Load Curated | Dataflow (Beam) or Dataproc (Spark) → BigQuery / Bigtable | Streaming event enrichment, PII redaction before landing, or existing Spark/Hadoop logic | Choose **Dataflow** for greenfield/streaming serverless; **Dataproc** for existing Spark jobs |

### 3D. Core Data Engineering Services Selection

| Service | Open-Source / Category | Primary Pipeline Role | Ideal Workloads | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Datastream** | Serverless CDC Replication | Replication & Migration / EL | Continuous database replication into BigQuery or Cloud Storage | Pick for minimal-downtime CDC sync from operational DBs |
| **BigQuery** | Serverless OLAP Warehouse | EL / ELT Target & SQL Engine | Petabyte-scale analytics, BI reporting, SQL-based ELT | Decoupled storage & compute; avoid for `<10ms` row-level OLTP lookups |
| **Bigtable** | Wide-Column NoSQL | High-Speed Sink / Serving | `>1 TB`, `<10ms` IoT, time-series, AdTech, streaming sinks | Not a relational DB and not for ad-hoc SQL joins; pair with Dataflow |
| **Dataflow** | Managed Apache Beam | ETL (Batch & Streaming) | Unified batch/stream transforms, windowing, serverless autoscaling | Default GCP choice for greenfield ETL and real-time stream processing |
| **Dataproc** | Managed Apache Spark / Hadoop | ETL & Big Data Migration | Lift-and-shift Hadoop/Spark jobs, PySpark/Scala pipelines | Pick when prompt explicitly mentions existing Spark/Hadoop investments |
| **Cloud Composer** | Managed Apache Airflow | Workflow Automation / Orchestration | Scheduling & orchestrating complex multi-service DAG pipelines | Orchestrates jobs—never executes heavy data transformations itself |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Ingest Stage Split (`Cloud Storage` vs. `Pub/Sub`):** Use **Cloud Storage** as the data lake landing zone for files and diverse/unstructured sources; use **Pub/Sub** for asynchronous, decoupled message/event delivery from external systems.
> - **Unstructured Data in BigQuery:** **BigQuery Object Tables** are *read-only metadata tables* referencing unstructured objects stored in **Cloud Storage**—they enable BigQuery analytics/ML over images, audio, and documents without moving the underlying blobs out of GCS.
> - **Orchestrator vs. Processor:** **Cloud Composer** (Airflow) *orchestrates* and schedules tasks; **Dataflow** or **Dataproc** *executes* heavy data transformations. Never put heavy compute inside Airflow workers.
> - **Dataflow vs. Dataproc:** Default to **Dataflow** for serverless unified batch + streaming ETL (zero cluster management). Pick **Dataproc** when migrating existing **Apache Spark / Hadoop** codebases or when the team specifically requires Spark.
> - **ELT vs. ETL Security/Compliance Split:** If regulatory rules require stripping/masking PII *before* data lands in the warehouse, **ELT** fails—use **ETL** (**Dataflow**) to redact in flight before loading into **BigQuery**.
> - **CDC Replication:** When a prompt needs continuous, low-impact replication from operational databases into analytics without custom polling scripts, choose **Datastream**.

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

> [!NOTE]
> **Visual-First Rule:** Visual 01 above maps the 3 pipeline patterns and 6 core services. Visual 02 below traces the 4 end-to-end pipeline stages from **Data Source** to **Data Sink** alongside structured vs. unstructured data formats. The complementary Mermaid flowchart routes exam prompts to the right transform pattern and orchestrator.

![Four Pipeline Stages: Data Source to Data Sink](./images/data-engineering-and-analytics/02-source-to-sink-pipeline-stages.png)
*Visual Bridge: Connects raw Data Sources through the 4 pipeline stages (Replicate & Migrate → Ingest → Transform → Store) into production Data Sinks while separating Structured vs. Unstructured data handling.*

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

- **Do NOT assume BigQuery Object Tables store or allow modifying unstructured files directly:** Object tables are *read-only metadata tables* pointing to unstructured objects stored in **Cloud Storage**—never try to ingest/mutate binary media directly inside standard BigQuery tables.
- **Do NOT confuse Ingest services with Store (Data Sink) services:** **Pub/Sub** (asynchronous messaging) and **Cloud Storage** (raw data lake) handle the **Ingest** stage; **BigQuery** (warehouse) and **Bigtable** (NoSQL) serve as curated **Store** data sinks.
- **Do NOT use Cloud Composer to process gigabytes/terabytes of data directly:** Composer is a workflow *orchestrator* (Apache Airflow) for scheduling and dependency management—delegate actual data processing to **Dataflow**, **Dataproc**, or **BigQuery**.
- **Do NOT use Dataproc for greenfield serverless streaming pipelines:** Managing Spark clusters adds unnecessary ops overhead when **Dataflow** provides fully serverless, autoscaling unified batch + stream processing.
- **Do NOT use ELT (load raw into BigQuery first) when compliance forbids raw PII from entering the warehouse:** Use an **ETL** pipeline (**Dataflow**) to transform/mask sensitive fields in flight before writing to **BigQuery**.
- **Do NOT confuse BigQuery vs. Bigtable:** **BigQuery** is for serverless SQL OLAP analytics; **Bigtable** is for `>1 TB`, `<10ms` wide-column NoSQL operational/time-series workloads without SQL joins.
- **Do NOT confuse Datastream vs. Dataflow:** **Datastream** performs serverless CDC database replication (EL); **Dataflow** performs programmable batch/stream transformations (ETL).

## 6. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** *High-volume media analytics, unstructured media assets, and content insights pipelines* → **Cloud Storage** (unstructured data lake + **BigQuery Object Tables**) and **Dataflow** / **BigQuery** analytical pipelines orchestrated via **Cloud Composer**.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Modernizing retail reporting and syncing operational store/inventory data for analytics* → **Datastream** (CDC replication) + **ELT** into **BigQuery** for downstream BI.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *Ingesting high-throughput vehicle telemetry streams alongside fleet analytics* → **Pub/Sub** (async ingestion) + **Dataflow** streaming **ETL** writing low-latency telemetry to **Bigtable** and analytical aggregates to **BigQuery**.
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
