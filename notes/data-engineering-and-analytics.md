---
title: Data Engineering & Analytics
domain: Data Engineering & Analytics
order: 5
examWeight: High
tags: [dataflow, dataproc, cloud-composer, bigquery, bigtable, datastream, el, elt, etl, pipelines]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide to Data Engineering on Google Cloud—covering core pipeline patterns (EL, ELT, ETL), core services (Dataflow, Dataproc, Cloud Composer, BigQuery, Bigtable, Datastream), replication, and workflow automation.
---

# Data Engineering & Analytics

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Choose the **pipeline pattern** first—load raw data directly (**EL**), transform inside **BigQuery** with SQL (**ELT**), or transform in flight with **Dataflow** / **Dataproc** (**ETL**)—then automate and orchestrate multi-step workflows with **Cloud Composer** and replicate operational databases via **Datastream**.

- **Unified serverless batch + streaming ETL / Apache Beam** → **Dataflow**
- **Managed Apache Spark / Hadoop lift-and-shift or existing Spark jobs** → **Dataproc** *(Managed service for Apache Spark)*
- **Workflow orchestration, DAG scheduling, and pipeline automation (Apache Airflow)** → **Cloud Composer** *(Managed service for Apache Airflow)*
- **Serverless OLAP data warehouse & SQL-based ELT transformations** → **BigQuery**
- **High-throughput, `<10ms` wide-column NoSQL analytical/operational sink (`>1 TB`)** → **Bigtable**
- **Serverless Change Data Capture (CDC) & operational database replication** → **Datastream**

### Hard Numbers & SLA Cheat Strip

| Metric / Cutoff | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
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
| **Data Engineering on Google Cloud** | The discipline of preparing, moving, transforming, and storing data assets for reliable downstream analytics, BI, and ML usage across an organization. | Foundation |
| **Extract and Load (EL)** | Pipeline pattern that extracts data from sources and loads it directly into target storage (e.g., Cloud Storage or BigQuery) without upfront transformation. | Foundation |
| **BigQuery** | Serverless, petabyte-scale analytical data warehouse used both as an ingestion target and as a SQL engine for in-warehouse transformations. | Foundation |
| **Datastream** | Serverless Change Data Capture (CDC) and replication service for streaming continuous database changes into Google Cloud destinations. | Intermediate |
| **Extract, Load, and Transform (ELT)** | Pipeline pattern that loads raw data into the analytical destination (typically BigQuery) first, then transforms it in place using SQL/warehouse compute. | Intermediate |
| **Bigtable** | Fully managed wide-column NoSQL database serving low-latency, high-throughput analytical and operational workloads at terabyte-to-petabyte scale. | Intermediate |
| **Extract, Transform, and Load (ETL)** | Pipeline pattern that extracts data, transforms/cleans/enriches it in flight (e.g., via Dataflow or Dataproc), and loads the processed output into the destination. | Advanced |
| **Dataflow** | Fully managed, serverless execution service for unified batch and streaming data processing built on Apache Beam. | Advanced |
| **Dataproc** | Managed Google Cloud service for running Apache Spark and Apache Hadoop clusters/jobs for big data processing and ETL. | Advanced |
| **Cloud Composer** | Fully managed workflow orchestration service built on Apache Airflow to author, schedule, and monitor multi-step data pipelines. | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Data Engineering Duties & Core Components (Module 1):** Data engineers design and maintain reliable data assets for downstream consumers—selecting the right storage/database foundation (e.g., **BigQuery**, **Bigtable**, **Cloud Storage**) and matching ingestion mechanics to organizational needs.
2. **Data Replication & Migration (Module 2):** Move operational and legacy datasets into Google Cloud using managed migration and continuous replication tools such as **Datastream** (CDC) before building analytical layers on top.
3. **Extract & Load — EL Pipelines (Module 3):** Ingest raw data directly into Google Cloud staging or analytical stores with minimal transformation overhead when data is already clean or raw preservation is required.
4. **Extract, Load & Transform — ELT Pipelines (Module 4):** Land raw data into **BigQuery** first and leverage BigQuery's serverless SQL compute to clean, join, and model tables downstream.
5. **Extract, Transform & Load — ETL Pipelines (Module 5):** Process complex, streaming, or Spark-based transformations in flight using **Dataflow** (serverless unified batch/stream) or **Dataproc** (managed Apache Spark) before writing curated outputs to **BigQuery** or **Bigtable**.
6. **Workflow Automation & Orchestration (Module 6):** Automate, schedule, and coordinate dependencies across ingestion, replication, and EL/ELT/ETL tasks using **Cloud Composer** (managed Apache Airflow) so pipelines run reliably without manual intervention.

### 2C. Detailed Service Breakdowns (Study Reference)

- **Data Engineering Role & Scope (Foundation):**
  - *Core Mandate:* Prepare and store clean, trustworthy data assets for downstream organizational usage (BI dashboards, ad-hoc analytics, operational apps, and ML pipelines).
  - *Key Responsibilities:* Selecting core Google Cloud data components, implementing replication/migration, choosing between **EL**, **ELT**, and **ETL** pipeline architectures, deploying pipelines into production, and automating recurring workflows.
- **BigQuery (Foundation):**
  - *Role:* Serverless enterprise data warehouse and core landing zone for **EL** and **ELT** architectures.
  - *Why It Matters:* Eliminates cluster sizing and lets teams transform raw loaded datasets directly inside the warehouse using standard SQL.
- **Datastream (Intermediate):**
  - *Role:* Serverless Change Data Capture (CDC) and replication service.
  - *Why It Matters:* Supports the **Data Replication and Migration** focus area by continuously streaming changes from operational databases into Google Cloud storage or analytics sinks without heavy manual scripting.
- **Bigtable (Intermediate):**
  - *Role:* Managed wide-column NoSQL database for high-throughput, low-latency workloads (`>1 TB`, `<10ms`).
  - *Why It Matters:* Serves as a high-speed analytical/operational sink for streaming **ETL** pipelines (e.g., IoT telemetry, time-series, financial feeds) where BigQuery's OLAP latency is too high.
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

### 3A. Pipeline Pattern Selection (EL vs. ELT vs. ETL)

| Pattern | Processing Order | Primary GCP Services | Best When | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **EL** *(Extract & Load)* | Source → Load Raw → Destination | Datastream, Storage Transfer / BigQuery Load | Data is already structured/clean, or you need a raw staging lake/archive first | Fastest ingestion path; no upfront compute transformation layer |
| **ELT** *(Extract, Load & Transform)* | Source → Load Raw → Transform in Warehouse | BigQuery (SQL transformations) | Transformations can be expressed in SQL and you want serverless, low-ops analytics | Default modern pattern for BigQuery when no pre-load masking or complex streaming logic is needed |
| **ETL** *(Extract, Transform & Load)* | Source → Transform in Flight → Load Curated | Dataflow (Beam) or Dataproc (Spark) → BigQuery / Bigtable | Streaming event enrichment, PII redaction before landing, or existing Spark/Hadoop logic | Choose **Dataflow** for greenfield/streaming serverless; **Dataproc** for existing Spark jobs |

### 3B. Core Data Engineering Services Selection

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
> - **Orchestrator vs. Processor:** **Cloud Composer** (Airflow) *orchestrates* and schedules tasks; **Dataflow** or **Dataproc** *executes* heavy data transformations. Never put heavy compute inside Airflow workers.
> - **Dataflow vs. Dataproc:** Default to **Dataflow** for serverless unified batch + streaming ETL (zero cluster management). Pick **Dataproc** when migrating existing **Apache Spark / Hadoop** codebases or when the team specifically requires Spark.
> - **ELT vs. ETL Security/Compliance Split:** If regulatory rules require stripping/masking PII *before* data lands in the warehouse, **ELT** fails—use **ETL** (**Dataflow**) to redact in flight before loading into **BigQuery**.
> - **CDC Replication:** When a prompt needs continuous, low-impact replication from operational databases into analytics without custom polling scripts, choose **Datastream**.

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

> [!NOTE]
> **Visual-First Rule:** Visual 01 above maps the 3 pipeline patterns and 6 core services. The complementary Mermaid decision flow below shows how to route a PCA exam prompt to the right pattern and orchestration layer.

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

- **Do NOT use Cloud Composer to process gigabytes/terabytes of data directly:** Composer is a workflow *orchestrator* (Apache Airflow) for scheduling and dependency management—delegate actual data processing to **Dataflow**, **Dataproc**, or **BigQuery**.
- **Do NOT use Dataproc for greenfield serverless streaming pipelines:** Managing Spark clusters adds unnecessary ops overhead when **Dataflow** provides fully serverless, autoscaling unified batch + stream processing.
- **Do NOT use ELT (load raw into BigQuery first) when compliance forbids raw PII from entering the warehouse:** Use an **ETL** pipeline (**Dataflow**) to transform/mask sensitive fields in flight before writing to **BigQuery**.
- **Do NOT confuse BigQuery vs. Bigtable:** **BigQuery** is for serverless SQL OLAP analytics; **Bigtable** is for `>1 TB`, `<10ms` wide-column NoSQL operational/time-series workloads without SQL joins.
- **Do NOT confuse Datastream vs. Dataflow:** **Datastream** performs serverless CDC database replication (EL); **Dataflow** performs programmable batch/stream transformations (ETL).

## 6. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** *High-volume media analytics and content insights pipelines* → **Dataflow** / **BigQuery** analytical pipelines orchestrated via **Cloud Composer**.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Modernizing retail reporting and syncing operational store/inventory data for analytics* → **Datastream** (CDC replication) + **ELT** into **BigQuery** for downstream BI.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *Ingesting high-throughput vehicle telemetry streams alongside fleet analytics* → **Dataflow** streaming **ETL** writing low-latency telemetry to **Bigtable** and analytical aggregates to **BigQuery**.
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
