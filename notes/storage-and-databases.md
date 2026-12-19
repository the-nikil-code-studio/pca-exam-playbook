---
title: Storage & Databases Selection
domain: Storage & Databases
order: 4
examWeight: High
tags: [cloud-storage, autoclass, cloud-sql, spanner, firestore, bigtable, bigquery, polyglot]
groundedIn: [NotebookLM, Official GCP Docs]
summary: PCA decision matrices, hard limits, storage classes, ingestion paths, and distractor traps for Cloud Storage, Cloud SQL, Spanner, Firestore, Bigtable, and BigQuery.
---

# Storage & Databases Selection

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Match the **data shape, scale, and consistency**: immutable BLOBs (`>10 MB`) → **Cloud Storage**; regional relational OLTP (`<=64 TB`) → **Cloud SQL**; global horizontal ACID relational (`99.999% SLA`) → **Spanner**; real-time mobile/web sync & offline cache → **Firestore**; `>1 TB` high-throughput `<10ms` wide-column/IoT → **Bigtable**; serverless OLAP analytics → **BigQuery**.

- **Immutable objects/BLOBs (`>10 MB` media, backups, archives, pipeline intermediates, up to 5 TiB/object)** → **Cloud Storage**
- **Unpredictable object access patterns needing automated tiering without manual rules** → **Cloud Storage Autoclass**
- **Managed regional relational OLTP (MySQL, PostgreSQL, SQL Server, up to 64 TB, read replicas)** → **Cloud SQL**
- **Global horizontally scalable relational OLTP, strong external consistency, live schema updates, `99.999%` SLA** → **Spanner**
- **Serverless NoSQL document DB for mobile/web/AI apps with real-time sync, offline caching, ACID txns** → **Firestore**
- **`>1 TB` wide-column NoSQL, `<10ms` low latency, IoT/AdTech/finance time-series, HBase API, `Data Boost`** → **Bigtable**
- **OLAP data warehousing, BI reporting, interactive big-data analytics (storage/processing boundary)** → **BigQuery**

### Hard Numbers & SLA Cheat Strip

| Metric / Cutoff | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **GCS Max Object / Min Durations** | **5 TiB/object** · Min durations: **0d** (Standard) / **30d** (Nearline) / **90d** (Coldline) / **365d** (Archive) | Early deletion/overwrite before min duration triggers prorated billing penalties |
| **Cloud SQL Max Scale (Enterprise Plus)** | **128 vCPUs · 864 GiB RAM · 64 TB storage** (1–365 configurable backups) | Crossing 64 TB or needing horizontal write sharding triggers a move to **Spanner** |
| **Spanner Availability** | **Up to 99.999% SLA** (multi-region synchronous replication) | Gold standard for global active-active ACID transactions |
| **Firestore Max Document Size** | **1 MiB** (Standard) · **16 MiB** (Enterprise, Dec 2026 + MongoDB wire API) | Oversized media blobs belong in **Cloud Storage**, not inside Firestore documents |
| **Bigtable Cell / Row Limits & Floor** | **100 MB max cell · 256 MB max row** (`<100 MB` recommended) · Best for **`>1 TB`** | Eliminates Bigtable for small `<1 TB` datasets or massive unstructured BLOBs |
| **Transfer Appliance Capacity** | **~1 PB** per leased rackable offline appliance | Pick when on-prem bandwidth cannot finish online transfer within the migration window |

![Google Cloud Storage & Database Selection Spectrum](./images/storage-and-databases/01-storage-and-db-decision-spectrum.png)
*Visual Bridge: Side-by-side PCA cheat sheet of all 6 core Google Cloud storage and database options with their exact capacity, latency, and consistency boundaries.*

## 2. Decision Matrices & Trade-Offs

### 2A. Relational & Analytical Stores (SQL / OLTP vs. OLAP)

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud SQL** | Managed relational OLTP for web apps & existing MySQL / PostgreSQL / SQL Server systems | Up to **128 vCPUs, 864 GiB RAM, 64 TB** storage (Enterprise Plus); vertical scale + read replicas | Managed patching, updates, backups (1–365 retention / Backup & DR), encryption, per-instance firewall | Scales reads via **read replicas**, **NOT horizontal write sharding**; place Compute Engine in same zone for lowest latency |
| **Spanner** | Mission-critical global OLTP needing horizontal writes, strong ACID consistency, multi-model (graph/vector/full-text) | Petabytes; tens of thousands+ reads/writes/sec; GoogleSQL & PostgreSQL interfaces; live schema updates | Multi-region synchronous replication, **up to 99.999% SLA** (regional options available); external consistency | Pick when you **outgrow Cloud SQL's single-instance write/64 TB limits** or need global active-active ACID consistency |
| **BigQuery** *(Boundary)* | OLAP data warehousing, BI reporting, interactive SQL big-data analytics | Petabytes; serverless columnar analytics | Multi-region durability; native `Cloud Storage` import/export | Sits at the **storage/processing boundary**—never pick for OLTP transactions |

### 2B. Object & NoSQL Stores (BLOBs, Documents & Wide-Column)

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud Storage** | Immutable BLOBs (`>10 MB` media, images, backups, archives, data lake staging) | Petabytes total, **5 TiB max/object**, no min size/fee; Standard / Nearline / Coldline / Archive | Region, Dual-Region, Multi-Region; Versioning & Lifecycle; IAM (project→bucket→object) + ACLs; TLS + encryption at rest | Use **Autoclass** when access patterns are unpredictable; pair **Versioning** with **Lifecycle** rules to cap costs |
| **Firestore** | Mobile, web, server & AI apps needing real-time listeners, offline sync, and serverless scaling | Terabytes; **1 MiB max doc** (Standard) / **16 MiB max doc** (Enterprise); query speed scales with **result size**, not dataset size | Automatic multi-region replication, strong consistency, ACID txns & atomic batches; IAM (server) + Security Rules / Firebase Auth (client) | Enterprise edition adds **MongoDB wire-compatible API** & 16 MiB docs; Datastore compatibility supported |
| **Bigtable** | `>1 TB` high-throughput, low-latency operational/analytical NoSQL (IoT, user analytics, finance, AdTech, ML) | Petabytes, `<10ms` latency; **100 MB max cell / 256 MB max row**; decouples compute from Colossus storage | Multi-cluster replication, autoscaling, **Data Boost** (isolated serverless analytics), HBase clients, Dataflow/Spark/Storm streaming | Modern Bigtable supports **SQL & materialized views**, but still avoid for relational joins or `<1 TB` datasets |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Cloud Storage Data Ingestion Selection:**
>   - Ad-hoc / scripts → `gcloud storage` (or Console drag-and-drop).
>   - Scheduled/batch transfers from other clouds, regions, or HTTP(S) → **Storage Transfer Service**.
>   - Massive offline transfers (`~1 PB` per leased rackable server) on slow links → **Transfer Appliance**.
> - **Versioning & Lifecycle Cost Guardrail:** Objects are immutable—edits create new versions. Without versioning, writes overwrite old objects; with versioning enabled, always pair **Lifecycle Management** rules (age threshold, cutoff date, max retained versions) so old versions don't silently bloat bills.
> - **Cloud SQL Legacy Transcript vs. Current Docs:** Connects via standard drivers (`Connector/J`, `MySQLdb`, SQL Workbench, Toad) from GCP or external apps. Older transcripts cite 7 included backups; current GCP docs provide configurable **1–365** standard backups plus Backup and DR enhanced backups.
> - **Bigtable Isolation (`Data Boost`):** Use **Data Boost** for serverless, isolated batch/analytical reads on Bigtable so heavy analytics never degrade live `<10ms` serving latency.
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

## 5. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** *Global media assets + audience analytics + personalized user state* → `Cloud Storage` (Lifecycle/Autoclass + `Cloud CDN`), `BigQuery` (analytics), and `Spanner`/`Firestore` (metadata & user state).
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Consistent e-commerce inventory/checkout + unified sales analytics* → `Spanner` (or `Cloud SQL` for regional catalogs) + `Cloud Storage` (product media) + `BigQuery` (omnichannel BI).
- **[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf):** *HIPAA-compliant relational patient records + long-term clinical archives* → `Cloud SQL` / `Spanner` (encrypted, IAM-governed) + `Cloud Storage` (`Coldline`/`Archive` lifecycle rules).
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *High-volume connected-vehicle telemetry + autonomous driving datasets* → `Dataflow Streaming` → `Bigtable` (real-time `<10ms` serving + `Data Boost`) + `BigQuery` (fleet analytics) + `Cloud Storage` (raw sensor staging).
- **Cross-Domain Links:** Connect these data tiers with [Architecture & Design](./architecture-and-design.md) (Polyglot design principles) and [Networking & Hybrid](./networking-and-hybrid.md) (`Cloud CDN` origins & hybrid data ingestion over Interconnect).

### 60-Second Scenario Drill (Active Recall)

<details>
<summary><strong>Q1:</strong> A regional retail app runs PostgreSQL with 12 TB of data, moderate write load, heavy read traffic, and a strict goal to minimize cost. Cloud SQL vs. Spanner?</summary>

**Answer:** **Cloud SQL with Read Replicas** — 12 TB is well within Cloud SQL's 64 TB limit, read replicas handle heavy reads, and Spanner would over-engineer cost for a regional workload.
</details>

<details>
<summary><strong>Q2:</strong> A team stores compliance logs in Cloud Storage `Archive` class to save money, but a weekly script overwrites and replaces files every 14 days. What goes wrong?</summary>

**Answer:** **Severe early-deletion penalties** — `Archive` enforces a **365-day minimum storage duration** (and higher ops/retrieval fees). Overwriting every 14 days bills 351 days of early-deletion charges per file; use `Standard` or enable **Autoclass**.
</details>

<details>
<summary><strong>Q3:</strong> A mobile field-service app needs real-time state sync across devices, offline reads/writes when technicians lose cell signal, and automatic reconciliation on reconnect. Best database?</summary>

**Answer:** **Firestore** — Native real-time listeners, local offline caching, automatic sync on reconnect, strong consistency, and serverless scaling (use Enterprise edition if you need MongoDB wire compatibility or 16 MiB docs).
</details>

<details>
<summary><strong>Q4:</strong> An IoT platform ingests 50 TB of time-series sensor data at `<10ms` latency, and data scientists want to run heavy batch analytics on it without impacting live serving latency. What architecture?</summary>

**Answer:** **Bigtable + Data Boost** (or export to **BigQuery**) — Bigtable handles `>1 TB` high-throughput `<10ms` wide-column workloads, and **Data Boost** provides isolated serverless compute for analytics so serving nodes stay unaffected.
</details>
