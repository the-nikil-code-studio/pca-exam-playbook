---
title: Storage & Databases Selection
domain: Data & Storage
order: 1
examWeight: High
tags: [spanner, cloud-sql, bigtable, firestore, bigquery, gcs]
summary: Decision matrix, Mermaid routing tree, and distractor traps for choosing GCP storage and database services on the PCA exam.
---

# Storage & Databases Selection

## 1. TL;DR & Exam Signals

Choose the right Google Cloud data store by matching **access pattern (OLTP vs OLAP)**, **consistency & scale**, and **ops overhead**:

- **Global strong consistency + relational SQL + horizontal writes (> 5–10 TB)** → **Cloud Spanner**
- **Regional relational OLTP (lift-and-shift MySQL/PostgreSQL/SQL Server)** → **Cloud SQL** (or **AlloyDB** for high-throughput PostgreSQL + HTAP)
- **Sub-10ms, petabyte-scale time-series / IoT / telemetry / single-key wide-column** → **Cloud Bigtable**
- **Mobile/web app state, offline sync, real-time listeners, serverless document DB** → **Firestore**
- **Petabyte-scale analytical warehouse, SQL BI, ML (`BQML`), serverless OLAP** → **BigQuery**
- **Unstructured blobs, media assets, data lake landing zone, immutable backups** → **Cloud Storage (GCS)**
- **Sub-millisecond session cache, leaderboards, hot read caching** → **Memorystore (Redis/Valkey)**

> [!TIP]
> **PCA Shortcut:** If a prompt mentions *"global active-active writes with strong ACID consistency"*, the answer is almost always **Cloud Spanner**. If it mentions *"time-series telemetry, IoT ingestion, HBase-compatible, <10ms latency"*, pick **Cloud Bigtable**.

## 2. Decision Matrix / Comparison Table

| Service | Data Model | Workload | Scale & Latency | Consistency & HA/DR | Cost & Ops Profile |
| --- | --- | --- | --- | --- | --- |
| **Cloud Spanner** | Relational (SQL, PostgreSQL interface) | Global OLTP | Petabytes, horizontal read/write scaling, single-digit ms | External (strong) consistency; 99.999% multi-region SLA | Highest baseline cost (nodes/processing units); very low ops |
| **Cloud SQL** | Relational (MySQL, Postgres, SQL Server) | Regional OLTP | Up to ~64 TB, vertical scaling + read replicas | Regional HA (synchronous standby), cross-region read replicas | Low–medium cost; managed backups & patching |
| **AlloyDB** | Relational (PostgreSQL-compatible) | High-perf Postgres + HTAP | 4× faster OLTP than standard Postgres, 100× analytical | 99.99% SLA incl. maintenance; storage-layer replication | Higher than Cloud SQL, lower than Spanner |
| **Cloud Bigtable** | Wide-column NoSQL (single row key) | High-throughput IoT, telemetry, AdTech | Petabytes, millions of ops/sec, <10ms | Eventual (multi-cluster) or strong (single-cluster routing) | Node-based pricing; **no SQL joins**, key design critical |
| **Firestore** | Document NoSQL (Native / Datastore mode) | Web/mobile apps, catalogs, user profiles | Auto-scales to millions of concurrent clients | Strong consistency, multi-region 99.999% SLA | Serverless pay-per-op; zero capacity planning |
| **BigQuery** | Columnar SQL Data Warehouse | OLAP, BI, log analytics, BQML | Petabytes, seconds-level analytical scans | Multi-region durability, decoupled compute & storage | Pay per TB scanned or slots; serverless |
| **Cloud Storage** | Object / Blob | Media, data lake, archives, static assets | Virtually unlimited, 11 9s durability | Strong read-after-write; lifecycle policies (Standard → Archive) | Lowest $/GB; watch **early deletion & retrieval fees** on Coldline/Archive |

## 3. Architecture & Flow Diagrams

```mermaid
flowchart TD
    A["Data Workload on GCP"] --> B{"Structured or<br/>Unstructured?"}
    B -->|Unstructured blobs / media / backups| GCS["Cloud Storage (GCS)<br/>+ Lifecycle Policies"]
    B -->|Structured / Semi-structured| C{"OLTP (Transactions)<br/>or OLAP (Analytics)?"}
    C -->|OLAP / BI / Petabyte SQL| BQ["BigQuery"]
    C -->|OLTP / App Serving| D{"Relational SQL<br/>Required?"}
    D -->|Yes| E{"Global Active-Active<br/>or >64 TB Writes?"}
    E -->|Yes| SPAN["Cloud Spanner"]
    E -->|No - Regional| CSQL["Cloud SQL / AlloyDB"]
    D -->|No - NoSQL| F{"High-Throughput Time-Series /<br/>Telemetry (<10ms)?"}
    F -->|Yes| BT["Cloud Bigtable"]
    F -->|No - Document / Mobile| FS["Firestore"]
```

### Multi-Tier Data & Caching Pattern

```mermaid
sequenceDiagram
    participant Client
    participant App as Cloud Run / GKE
    participant Cache as Memorystore (Redis)
    participant DB as Cloud SQL / Spanner
    participant Lake as BigQuery (Analytics)

    Client->>App: GET /product/123
    App->>Cache: Lookup key
    alt Cache Hit
        Cache-->>App: Return JSON (<1ms)
    else Cache Miss
        App->>DB: Parameterized SQL Query
        DB-->>App: Row Data
        App->>Cache: Set TTL
    end
    DB-->>Lake: Datastream CDC (Async Analytics)
```

## 4. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Watch out for these classic PCA exam distractors:

- **Do NOT use BigQuery for OLTP** (high-frequency single-row updates, user login lookups, or sub-100ms app serving). BigQuery is an append-optimized columnar warehouse, not a transactional database.
- **Do NOT use Cloud Bigtable for small datasets (< 1 TB) or complex multi-column SQL queries / joins.** Bigtable has a minimum node cost and only indexes on a single row key.
- **Do NOT use Cloud Spanner when a regional Cloud SQL instance meets SLA and scale.** Spanner is a frequent "over-engineering" distractor when the prompt specifies *"minimize cost"* for a regional app.
- **Do NOT store frequently accessed or short-lived files in Coldline/Archive Cloud Storage.** Early deletion charges (30/90/365 days) and retrieval fees will blow up the bill. Use **Autoclass** if access patterns are unpredictable.
- **Do NOT use Firestore for heavy analytical aggregations** across millions of documents — export to BigQuery instead.

## 5. Case Study & Real-World Links

- **[Altostrat Media](../case-studies/pdfs/altostrat-media.pdf):** Uses **Cloud Storage** + Cloud CDN for global media delivery and archival lifecycle rules, **BigQuery** for audience analytics, and **Cloud Spanner / Firestore** for global content metadata & user state.
- **[Cymbal Retail](../case-studies/pdfs/cymbal-retail.pdf):** Global e-commerce inventory and checkout consistency point toward **Cloud Spanner** (or Cloud SQL + Memorystore for regional catalogs), with **BigQuery** powering real-time sales analytics.
- **[EHR Healthcare](../case-studies/pdfs/ehr-healthcare.pdf):** Strict HIPAA compliance, audit logging, and relational patient records map to **Cloud SQL / Cloud Spanner** with CMEK, VPC Service Controls, and **Cloud Healthcare API**.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives-automotive.pdf):** High-volume vehicle telemetry and sensor streams map directly to **Pub/Sub → Dataflow → Cloud Bigtable** (real-time serving) + **BigQuery** (fleet analytics).
- **Related Compute Note:** Pair these data stores with [Compute & Kubernetes Architecture](./compute-and-gke.md).
