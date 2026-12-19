---
title: Storage & Databases Selection
domain: Storage & Databases
order: 4
examWeight: High
tags: [cloud-storage, autoclass, cloud-sql, spanner, firestore, bigtable, bigquery, polyglot]
groundedIn: [NotebookLM, Official GCP Docs]
summary: PCA decision matrix, limits, storage classes, ingestion paths, and distractor traps for Cloud Storage, Cloud SQL, Spanner, Firestore, Bigtable, and BigQuery.
---

# Storage & Databases Selection

## 1. TL;DR & Exam Signals

> [!TIP]
> **PCA Shortcut:** Match the **data shape, scale, and consistency**: immutable BLOBs (`>10 MB`) → **Cloud Storage**; regional relational OLTP (`<=64 TB`) → **Cloud SQL**; global horizontal ACID relational (`99.999% SLA`) → **Spanner**; real-time mobile/web sync & offline cache → **Firestore**; `>1 TB` high-throughput `<10ms` wide-column/IoT → **Bigtable**; serverless OLAP analytics → **BigQuery**.

- **Immutable objects/BLOBs (`>10 MB` media, backups, archives, pipeline intermediates, up to 5 TiB/object)** → **Cloud Storage**
- **Unpredictable object access patterns needing automated tiering without manual rules** → **Cloud Storage Autoclass**
- **Managed regional relational OLTP (MySQL, PostgreSQL, SQL Server, up to 64 TB, read replicas)** → **Cloud SQL**
- **Global horizontally scalable relational OLTP, strong external consistency, live schema updates, `99.999%` SLA** → **Spanner**
- **Serverless NoSQL document DB for mobile/web/AI apps with real-time sync, offline caching, ACID txns** → **Firestore**
- **`>1 TB` wide-column NoSQL, `<10ms` low latency, IoT/AdTech/finance time-series, HBase API, `Data Boost`** → **Bigtable**
- **OLAP data warehousing, BI reporting, interactive big-data analytics (storage/processing boundary)** → **BigQuery**

![Google Cloud Storage & Database Selection Spectrum](./images/storage-and-databases/01-storage-and-db-decision-spectrum.png)
*Visual Bridge: Side-by-side PCA cheat sheet of all 6 core Google Cloud storage and database options with their exact capacity, latency, and consistency boundaries.*

## 2. Decision Matrix / Comparison Table

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud Storage** | Immutable BLOBs (`>10 MB` media, images, backups, archives, data lake staging) | Petabytes total, **5 TiB max/object**, no min size/fee; Standard / Nearline / Coldline / Archive | Region, Dual-Region, Multi-Region; Versioning & Lifecycle; IAM (project→bucket→object) + ACLs; TLS + encryption at rest | Watch min storage durations (**30d** Nearline / **90d** Coldline / **365d** Archive) + retrieval fees; use **Autoclass** when access is unpredictable |
| **Cloud SQL** | Managed relational OLTP for web apps & existing MySQL / PostgreSQL / SQL Server systems | Up to **128 vCPUs, 864 GiB RAM, 64 TB** storage (Enterprise Plus); vertical scale + read replicas | Managed patching, updates, backups (1–365 configurable retention / Backup & DR), encryption, per-instance firewall | Scales reads via **read replicas**, **NOT horizontal write sharding**; place Compute Engine in same zone for lowest latency |
| **Spanner** | Mission-critical global OLTP needing horizontal writes, strong ACID consistency, multi-model (graph/vector/full-text) | Petabytes; tens of thousands+ reads/writes/sec; GoogleSQL & PostgreSQL interfaces; live schema updates | Multi-region synchronous replication, **up to 99.999% SLA** (regional options available); external consistency | Pick when you **outgrow Cloud SQL's single-instance write/64 TB limits** or need global active-active ACID consistency |
| **Firestore** | Mobile, web, server & AI apps needing real-time listeners, offline sync, and serverless scaling | Terabytes; **1 MiB max doc** (Standard) / **16 MiB max doc** (Enterprise, Dec 2026); query speed scales with **result size**, not dataset size | Automatic multi-region replication, strong consistency, ACID txns & atomic batches; IAM (server) + Security Rules / Firebase Auth (client) | Enterprise edition adds **MongoDB wire-compatible API** & 16 MiB docs; Datastore compatibility supported |
| **Bigtable** | `>1 TB` high-throughput, low-latency operational/analytical NoSQL (IoT, user analytics, finance, AdTech, ML) | Petabytes, `<10ms` latency; **100 MB max cell / 256 MB max row**; decouples compute from Colossus storage | Multi-cluster replication, autoscaling, **Data Boost** (isolated serverless analytics), HBase clients, Dataflow/Spark/Storm streaming | Modern Bigtable supports **SQL & materialized views**, but still avoid for relational joins or `<1 TB` datasets |
| **BigQuery** *(Boundary)* | OLAP data warehousing, BI reporting, interactive SQL big-data analytics | Petabytes; serverless columnar analytics | Multi-region durability; native `Cloud Storage` import/export | Sits at the **storage/processing boundary**—not a core OLTP transactional store |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Cloud Storage Classes & Minimum Durations:**
>   - `Standard`: Hot/short-lived (`0-day` min).
>   - `Nearline`: Accessed ~once/month (`30-day` min).
>   - `Coldline`: Accessed at most once/90 days (`90-day` min).
>   - `Archive`: `<once/year` archival/DR (`365-day` min; lowest storage cost, higher access/ops fees).
>   - `Autoclass`: Automatically cools idle objects (30d → Nearline → Coldline/Archive) and promotes back to Standard on read.
> - **Data Ingestion Selection:**
>   - CLI / ad-hoc / scripts → `gcloud storage` (or Console drag-and-drop).
>   - Scheduled/batch transfers from other clouds, regions, or HTTP(S) → **Storage Transfer Service**.
>   - Massive offline data (`~1 PB` per leased rackable server) when bandwidth is constrained → **Transfer Appliance**.
> - **Cloud Storage Versioning & Lifecycle:** Objects are immutable—edits create new versions. Without versioning, writes overwrite old objects; pair **Versioning** with **Lifecycle Management** rules (age threshold, cutoff date, max retained versions) to prevent runaway storage bills.
> - **Cloud SQL Connectivity & Legacy Limits Note:** Connects via standard drivers (`Connector/J`, `MySQLdb`, SQL Workbench, Toad) from GCP or external apps. *(Note: older course transcripts mention 7 included backups; current GCP docs support configurable 1–365 standard backups and Backup and DR enhanced backups.)*
> - **Bigtable Sizing & Isolation Nuance:** Older transcripts cite 10 MB cell / 100 MB row rules of thumb; current hard limits are **100 MB/cell** and **256 MB/row** (keep rows `<100 MB` as a design best practice). Use **Data Boost** to run batch/analytical jobs without impacting live serving latency.
> - **Polyglot Persistence Rule:** Real PCA architectures combine stores—e.g., `Cloud Storage` (media) + `Cloud SQL`/`Spanner` (orders) + `Firestore` (mobile state) + `Bigtable` (telemetry) + `BigQuery` (analytics).

## 3. Architecture & Flow Diagrams (Connected Visual Storyline)

![Cloud Storage Lifecycle, Ingestion & Polyglot Architecture](./images/storage-and-databases/02-gcs-classes-and-polyglot-architecture.png)
*Visual Bridge: Connects the 6 individual stores from Visual 01 into an end-to-end Polyglot Architecture alongside the Cloud Storage Autoclass/Lifecycle ladder and data ingestion paths.*

```mermaid
flowchart LR
    A["Data & Workload Pattern"] --> B{"Unstructured BLOBs /<br/>Media / Backups?"}
    B -->|Yes| GCS["Cloud Storage<br/>(Standard/Nearline/Coldline/Archive + Autoclass)"]
    B -->|No| C{"OLAP Analytics /<br/>BI Warehouse?"}
    C -->|Yes| BQ["BigQuery"]
    C -->|No| D{"Relational SQL +<br/>ACID Joins?"}
    D -->|Yes| E{"Global Horizontal Writes<br/>or &gt;64 TB / 99.999%?"}
    E -->|Yes| SP["Spanner"]
    E -->|No| SQL["Cloud SQL (Regional)"]
    D -->|No: NoSQL| F{"&gt;1 TB High-Throughput<br/>Time-Series / IoT (&lt;10ms)?"}
    F -->|Yes| BT["Bigtable"]
    F -->|No: Mobile/Web Sync| FS["Firestore"]
```

## 4. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT use BigQuery for OLTP** (frequent single-row updates, user checkout transactions, or sub-100ms app serving). BigQuery sits at the OLAP analytics boundary—use `Cloud SQL` or `Spanner` for transactions.
- **Do NOT use Spanner when a regional Cloud SQL instance meets scale (`<=64 TB`) and SLA requirements** and the prompt emphasizes **cost optimization**. Spanner is a classic "over-engineering" distractor for regional apps.
- **Do NOT use Cloud SQL when you need horizontal write sharding across regions**—Cloud SQL scales reads with read replicas, not horizontal writes. Choose **Spanner** instead.
- **Do NOT use Bigtable for `<1 TB` datasets or relational multi-table joins.** Bigtable is designed for petabyte-scale, high-throughput, single-key/time-series workloads.
- **Do NOT place frequently accessed or short-lived files in Nearline/Coldline/Archive.** Early deletion charges (30/90/365 days) and higher retrieval/operation fees will spike costs—use `Standard` or enable **Autoclass**.
- **Do NOT confuse Cloud Storage IAM vs. ACLs:** Use **IAM** (inherited project → bucket → object) for virtually all access control; reserve **ACLs** strictly for fine-grained per-object overrides when uniform bucket-level access isn't applicable.

## 5. Case Study & Real-World Links

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** Stores large video, audio, and document assets in **Cloud Storage** (with Lifecycle rules / Autoclass for archival and `Cloud CDN` for delivery), uses **BigQuery** for audience/content analytics, and pairs with **Spanner**/**Firestore** for global metadata and user personalization.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** Combines **Spanner** (or **Cloud SQL** for regional workloads) for consistent e-commerce inventory/checkout transactions, **Cloud Storage** for product catalog media, and **BigQuery** for unified omnichannel sales analytics.
- **[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf):** Stores structured relational patient records in **Cloud SQL** / **Spanner** with encryption at rest/in transit and strict IAM boundaries, and archives immutable compliance/clinical backups in **Cloud Storage** (`Archive` / `Coldline` lifecycle policies).
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** Ingests high-volume connected-vehicle IoT telemetry via `Dataflow Streaming` → **Bigtable** (low-latency real-time serving & `Data Boost` analytics) + **BigQuery** (fleet-wide analytics), with **Cloud Storage** staging raw sensor/autonomous-driving datasets.
- **Cross-Domain Links:** Connect these data tiers with [Architecture & Design](./architecture-and-design.md) (Polyglot design principles) and [Networking & Hybrid](./networking-and-hybrid.md) (`Cloud CDN` origins & hybrid data ingestion over Interconnect).
