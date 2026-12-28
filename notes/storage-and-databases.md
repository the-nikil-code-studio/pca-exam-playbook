---
title: Storage & Databases Selection
domain: Storage & Databases
order: 4
examWeight: High
tags: [cloud-storage, autoclass, signed-urls, filestore, cloud-sql, alloydb, spanner, firestore, bigtable, bigquery, memorystore, htap, polyglot]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide covering Cloud Storage, Filestore, Cloud SQL, AlloyDB, Spanner, Firestore, Bigtable, Memorystore, and BigQuery—from foundational taxonomy and decision-tree rules to hard limits and polyglot trade-offs.
---

# Storage & Databases Selection

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Match the **data shape, scale, latency, and consistency** from an application-centered lens: unstructured immutable BLOBs (`>10 MB`) → **Cloud Storage**; unstructured shared NAS file system → **Filestore**; regional relational OLTP (`<=64 TB`) → **Cloud SQL**; relational **HTAP** (ML/GenAI + high-perf PostgreSQL) → **AlloyDB**; global horizontal ACID relational (`99.999% SLA`) → **Spanner**; in-memory app caching → **Memorystore**; real-time mobile/web document sync → **Firestore**; `>1 TB` high-throughput `<10ms` wide-column / fast lookup too large for memory → **Bigtable**; serverless OLAP warehouse for infrequent updates → **BigQuery**.

- **Unstructured immutable objects/BLOBs (exabyte scale, ms TTFB, `>10 MB` media, static websites, direct downloads, backups, archives, up to 5 TiB/object, HTTP ranged `GET`s)** → **Cloud Storage**
- **Unpredictable object access patterns needing automated tiering without manual rules** → **Cloud Storage Autoclass**
- **Time-limited Cloud Storage read/write without a Google account (and upload file-type constraints)** → **Signed URLs** (+ **Signed Policy Documents** for upload restrictions)
- **Co-locating hot objects with Compute Engine / GKE for speed & lower network charges** → **Cloud Storage Standard (Region)** *(vs. **Dual-region** / **Multi-region** for geo-redundancy)*
- **Unstructured data needing a shared file system / Network Attached Storage (NAS) for latency-sensitive workloads** → **Filestore**
- **Managed regional relational OLTP (MySQL, PostgreSQL, SQL Server, up to 64 TB, web frameworks/CMS/eCommerce, read replicas)** → **Cloud SQL**
- **Relational workload needing Hybrid Transactional and Analytical Processing (HTAP), high-performance PostgreSQL, ML/Generative AI** → **AlloyDB**
- **Global horizontally scalable relational OLTP, strong external consistency, live schema updates, `99.999%` SLA, user metadata / Ad/Fin/MarTech** → **Spanner**
- **In-memory application caching (fully managed Redis & Memcached with automated HA, failover, and patching)** → **Memorystore**
- **Serverless NoSQL document DB for hierarchical mobile/web/AI apps (user profiles, game state) with real-time sync, offline caching, ACID txns** → **Firestore**
- **`>1 TB` wide-column NoSQL, `<10ms` low latency, heavy read/write analytics or "fast lookup" for datasets too large for memory (IoT, AdTech, FinTech), HBase API, `Data Boost`** → **Bigtable**
- **Enterprise OLAP data warehouse, default storage for tabular data, large-scale ad-hoc SQL analysis & dashboards (built-in cache best when data rarely changes)** → **BigQuery**

### Hard Numbers & SLA Cheat Strip

| Metric / Cutoff | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **GCS Max Object / Min Durations** | **5 TiB/object** · Min durations: **0d** (Standard) / **30d** (Nearline) / **90d** (Coldline) / **365d** (Archive) | Early deletion/overwrite before min duration triggers prorated billing penalties |
| **GCS Durability & TTFB (All Classes)** | **11 nines (`99.999999999%`) durability** · **Exabyte scale** · **ms TTFB** (even Archive) | Durability ≠ availability; Archive retrieves in milliseconds (not hours/days), while availability varies by class & location |
| **GCS ACL Limit & Location Lock** | **Max 100 ACL entries** / bucket or object · **Location type immutable** after creation | Prefer **IAM (Uniform bucket-level access)** over ACLs; changing Region ↔ Dual/Multi-region requires a new bucket |
| **Cloud SQL Max Scale (Enterprise Plus)** | **128 vCPUs · 864 GiB RAM · 64 TB storage** (1–365 configurable backups) | Crossing 64 TB or needing horizontal write sharding triggers a move to **Spanner** |
| **Spanner Availability** | **Up to 99.999% SLA** (multi-region synchronous replication) | Gold standard for global active-active ACID transactions |
| **Firestore Max Document Size** | **1 MiB** (Standard) · **16 MiB** (Enterprise, Dec 2026 + MongoDB wire API) | Oversized media blobs belong in **Cloud Storage**, not inside Firestore documents |
| **Bigtable Cell / Row Limits & Floor** | **100 MB max cell · 256 MB max row** (`<100 MB` recommended) · Best for **`>1 TB`** | Eliminates Bigtable for small `<1 TB` datasets or massive unstructured BLOBs |
| **Transfer Appliance Capacity** | **~1 PB** per leased rackable offline appliance | Pick when on-prem bandwidth cannot finish online transfer within the migration window |

![Google Cloud Storage & Database Selection Spectrum](./images/storage-and-databases/01-storage-and-db-decision-spectrum.png)
*Visual Bridge: Side-by-side PCA cheat sheet of the core Google Cloud storage and database options with their exact capacity, latency, and consistency boundaries.*

## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)

> [!NOTE]
> **Study Mode Section (Auto-Hidden in Exam Mode `E`):** Covers core storage/database building blocks and detailed per-service notes from basics upward. Press **`E`** anytime to hide this section for a pure exam quick refresher.

### 2A. Core Building Blocks (What Is What)

| Concept / Service | 1-Line Definition & Role | Progressive Layer |
| --- | --- | --- |
| **Cloud Storage (GCS)** | Exabyte-scale object/BLOB store with ms TTFB and 11 nines durability for unstructured binary/object data (websites, media, downloads, backups) organized into non-nested buckets. | Foundation |
| **Autoclass** | Bucket-level GCS feature that automatically transitions idle objects to colder storage classes and promotes them back to Standard on access. | Foundation |
| **Signed URLs & Signed Policy Documents** | Service-account-signed URLs granting time-limited GCS read/write without a Google account, paired with policy documents to restrict allowed upload file types/constraints. | Intermediate |
| **Filestore** | Fully managed Network Attached Storage (NAS) providing a shared file system for unstructured data and latency-sensitive workloads. | Foundation |
| **Storage Transfer Service / Transfer Appliance** | Managed online batch transfer (`STS`, cloud/HTTP/regions) vs. leased `~1 PB` offline rackable server (`Transfer Appliance`) for massive ingestion. | Foundation |
| **Cloud SQL** | Fully managed regional relational database service for MySQL, PostgreSQL, and SQL Server (web frameworks, CMS, eCommerce) with automated patching, backups, and read replicas. | Intermediate |
| **AlloyDB** | Fully managed, high-performance PostgreSQL-compatible relational database optimized for **HTAP** (hybrid transactional & analytical processing), ML, and Generative AI workloads. | Intermediate |
| **Memorystore** | Fully managed in-memory database service for Redis and Memcached—automates HA, failover, and patching for low-latency application caching. | Intermediate |
| **Firestore** | Serverless NoSQL document database (collections/documents) for hierarchical mobile/web apps (user profiles, game state) with real-time sync, offline caching, and strong consistency. | Intermediate |
| **Bigtable** | Managed wide-column NoSQL database separating compute from Colossus storage for `>1 TB`, `<10ms` heavy read/write analytics and "fast lookup" datasets too large to store in memory. | Advanced |
| **Bigtable Data Boost** | Serverless, isolated compute layer for running batch/analytical reads on Bigtable without impacting live application serving latency. | Advanced |
| **Spanner** | Globally distributed, horizontally scalable relational database (RDBMS + scale, HA, HTAP) with external strong consistency, ACID transactions, and up to `99.999%` SLA. | Advanced |
| **BigQuery** | Serverless enterprise OLAP data warehouse (default storage for tabular data) sitting at the storage/processing boundary for large-scale, ad-hoc SQL analytics and dashboards. | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Application-Centered First Principles:** Focus on whether a service matches your application's data characteristics and access requirements—not labels alone. Start by asking: *Is the data structured?* For **unstructured data**, choose **Filestore** if you need a shared NAS file system, or **Cloud Storage** for immutable objects, media, static websites, direct downloads, backups, and pipeline staging (configured with Region/Dual-Region/Multi-Region placement, IAM/ACLs/Signed URLs, Versioning, and Lifecycle/Autoclass).
2. **Operational Databases & Caching (Intermediate):** For structured, non-analytics workloads, split by relational vs. non-relational. Use **Cloud SQL** (regional relational OLTP without HTAP/global scale) or **AlloyDB** (relational **HTAP**, high-performance PostgreSQL, ML/GenAI). For non-relational operational needs, choose **Memorystore** (in-memory Redis/Memcached application caching) or **Firestore** (serverless document DB with real-time sync and offline caching).
3. **Global Scale, Fast-Lookup NoSQL & Analytics (Advanced):** When regional relational limits (`64 TB` or single-primary writes) break and you need global scalability, graduate to **Spanner**. For analytics workloads, split by update frequency and latency: use **Bigtable** for extensive updates, `<10ms` low latency, or "fast lookup" datasets too large for memory, and **BigQuery** as the default enterprise data warehouse for ad-hoc SQL analysis when data rarely changes. Under the **Polyglot Rule**, real applications often combine several of these services together.

### 2C. Detailed Service Breakdowns (Study Reference)

- **Cloud Storage (Foundation):**
  - *Object Model, Buckets & Placement:* Worldwide storage and retrieval at **exabyte scale** with **millisecond TTFB** and a single API across all classes (`gcloud storage` CLI, **JSON API**, **XML API**). Stores immutable objects inside **globally unique, non-nested buckets** accessed via specific URLs—**not an indexed file system** ("directories" are simulated prefixes/objects, though optional **Hierarchical Namespace** buckets are now also supported alongside the default flat namespace). Accessed via HTTP requests (including **ranged `GET`s**); **object name is the only key**; best for website content, direct-download distribution of large objects, archival/DR, media, and blobs. Default storage class can be changed, but **location type cannot** be changed between Region and Dual-region/Multi-region after creation. All 4 storage classes support all 3 location types:
    - **Region** *(single geographic place, e.g., London):* Co-locate with GKE/Compute Engine to maximize data-intensive compute performance and reduce network charges.
    - **Dual-region** *(specific pair of regions, e.g., Finland + Netherlands):* Geo-redundant with optimized associated-region GCP access and higher availability.
    - **Multi-region** *(large geographic area spanning 2+ places, e.g., United States):* Geo-redundant for globally accessed websites, video streaming, interactive workloads, and mobile/gaming apps.
  - *Storage Classes, Durability vs. Availability & Per-Object Overrides:* All 4 classes provide **11 nines (`99.999999999%`) durability** (protection against data loss, not continuous access), **millisecond TTFB** (including **Archive**, unlike hours/days on other clouds' coldest tiers), unlimited scale within quota, no min object size, server-side encryption at rest, HTTPS/TLS in transit, and no minimum fee—while **availability** varies by class and location type: **Standard** (hot/short-lived, 0d min, no retrieval fee), **Nearline** (~once/month, backups/long-tail media, 30d min), **Coldline** (<=once/90d, 90d min), **Archive** (<once/year, archival/online backup/DR, 365d min, highest access/ops cost). Objects inherit the bucket's class unless overridden per object; **per-object storage class can be changed in-place** without moving buckets or changing the URL (managed at scale via **Object Lifecycle Management** or **Autoclass**).
  - *Layered Access Control, Versioning & Lifecycle:*
    - **IAM:** Controls who can view/list/create buckets or view object names; roles inherit `project → bucket → object` (**Uniform bucket-level access** using IAM-only is Google Cloud's recommended default).
    - **ACLs:** Finer-grained overrides capped at **100 ACL entries** per bucket or object; each entry pairs a **scope** (user, group, `allUsers` for anyone on the internet, `allAuthenticatedUsers` for anyone signed into a Google account) with a **permission** (read/write).
    - **Signed URLs & Signed Policy Documents:** Cryptographically signed with a service account's private key to grant **time-limited read/write access** without requiring a Google account (always set a short expiration since the URL is out of your control once shared); **Signed Policy Documents** further restrict allowed upload file types and constraints.
    - **Versioning & Lifecycle:** **Versioning** preserves overwritten objects so you can list/restore/permanently delete; **Object Lifecycle Management** auto-transitions classes or prunes old versions by age, cutoff date, or max retained count.
  - *Ingestion & Integrations:* `gcloud storage`, Console drag-and-drop, **Storage Transfer Service** (other clouds/regions/HTTP(S)), **Transfer Appliance** (~1 PB rackable server), plus native links to BigQuery/Cloud SQL import/export, App Engine assets/logs, Firestore backups, and Compute Engine images/startup scripts.
- **Filestore (Foundation):**
  - *Managed Shared File System (NAS):* Provides fully managed Network Attached Storage (NAS) for **unstructured data** when applications require a **shared file system** rather than object storage.
  - *Ideal Use Cases:* Latency-sensitive workloads needing shared POSIX-style file access across multiple compute instances.
- **Cloud SQL (Intermediate):**
  - *Managed Relational Engines:* MySQL, PostgreSQL, and SQL Server with Google-managed patching, updates, backups (1–365 configurable standard backups + Backup and DR enhanced backups), and automatic replication (from Cloud SQL primary, external primary, or external MySQL). Ideal for web frameworks, CMS, and eCommerce when you do **not** need HTAP or global scalability.
  - *Scale, Security & Connectivity:* Up to **128 vCPUs, 864 GiB RAM, 64 TB** storage (Enterprise Plus). Encrypts internal networks, tables, temp files, and backups, with a per-instance network firewall. Accessible from GCP (App Engine via `Connector/J` or `MySQLdb`; Compute Engine in same zone for lower latency) and external tools (SQL Workbench, Toad, standard drivers).
- **AlloyDB (Intermediate):**
  - *HTAP & High-Performance PostgreSQL:* Fully managed, high-performance PostgreSQL-compatible relational database explicitly positioned for **Hybrid Transactional and Analytical Processing (HTAP)**—running transactional and analytical queries together.
  - *Ideal Use Cases:* Enterprise PostgreSQL workloads, **Machine Learning**, and **Generative AI** applications requiring HTAP performance beyond standard Cloud SQL.
- **Memorystore (Intermediate):**
  - *Managed In-Memory Caching:* Google Cloud's fully managed **Redis** and **Memcached** service for structured, non-relational workloads requiring **application caching**.
  - *Operational Value:* Automates complex Redis/Memcached tasks—enabling **high availability, failover, and patching** without manual cluster administration.
- **Firestore (Intermediate):**
  - *Document Model & Querying:* Hierarchical document database (key-value pairs, nested objects) organized into collections and subcollections—ideal for mobile/web apps, user profiles, and game state when application caching isn't the primary requirement. Chained filters, sorting, and default indexing ensure query speed scales with **result size**, not total dataset size.
  - *Sync, Reliability & Security:* Real-time synchronization across connected devices + efficient one-time fetches + local offline caching with sync on reconnect. Automatic multi-region replication, strong consistency, atomic batches, and ACID transactions. Secured via **IAM** (server) and **Security Rules / Firebase Auth** (client). Supports Datastore compatibility; **Enterprise edition** adds **16 MiB max docs** (Dec 2026) and **MongoDB wire-compatible API**.
- **Bigtable (Advanced):**
  - *Architecture & Workloads:* Wide-column NoSQL database powering Google Search, Analytics, Maps, and Gmail. Optimized for **low latency (`<10ms`)**, large numbers of reads and writes, and maintaining performance at scale. Decouples compute from **Colossus** storage with multi-cluster replication, autoscaling, **Data Boost** (isolated serverless analytics), and SQL/materialized view support. In addition to analytics, serves as a **"fast lookup" non-relational database for datasets too large to store in memory** (IoT, AdTech, FinTech, user analytics, ML pipelines).
  - *APIs & Pipelines:* Served via Managed VMs, HBase REST Server, Java HBase client, and client libraries. Integrates with streaming (**Dataflow Streaming**, Spark Streaming, Storm) and batch (**Hadoop MapReduce**, Dataflow, Spark) pipelines.
- **Spanner (Advanced):**
  - *Capabilities:* Fully managed, horizontally scalable relational database (RDBMS + scale, HA, HTAP) with **GoogleSQL** and **PostgreSQL** interfaces, joins, secondary indexes, ACID transactions, live schema updates, and tens of thousands+ reads/writes per second. Ideal for user metadata and Ad/Fin/MarTech when global scalability is required.
  - *Availability & Multi-Model:* Multi-region synchronous replication up to **99.999% SLA** (and regional options) with external strong consistency plus multi-model/AI extensions (graph, vector, full-text search).
- **BigQuery (OLAP Boundary):**
  - *Enterprise Data Warehouse:* Sits on the edge between data storage and data processing. Recommended as the **default storage for tabular data** and enterprise data warehouse, optimized for large-scale, ad-hoc SQL-based analysis, interactive querying, and BI dashboards.
  - *DML & Caching Behavior:* Although BigQuery DML supports `UPDATE`, `INSERT`, and `DELETE`, its **built-in cache** makes it work best when **data does not often change**—avoid it for high-frequency transactional updates.

## 3. Decision Matrices & Trade-Offs (Basics → Advanced)

### 3A. Object, File, Cache & NoSQL Stores (Unstructured & Non-Relational)

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud Storage** | Unstructured immutable BLOBs (`>10 MB` images, media serving, backups, archives, data lake staging) | Petabytes total, **5 TiB max/object**, no min size/fee; Standard / Nearline / Coldline / Archive | Region, Dual-Region, Multi-Region; Versioning & Lifecycle; IAM (project→bucket→object) + ACLs; TLS + encryption at rest | Use **Autoclass** when access patterns are unpredictable; pair **Versioning** with **Lifecycle** rules to cap costs |
| **Filestore** | Unstructured data needing a **shared file system / NAS** for latency-sensitive workloads | Managed Network Attached Storage (NAS) tuned for low-latency shared file access | Managed file-level infrastructure without manual NFS server management | Pick **Filestore** over Cloud Storage whenever the app requires a mounted **shared file system** |
| **Memorystore** | Structured non-relational workloads needing **in-memory application caching** (Redis & Memcached) | Sub-millisecond in-memory caching for hot application data | Fully managed **HA, automatic failover, and patching** for Redis/Memcached | Pick for application caching; if the dataset is **too large to store in memory**, switch to **Bigtable** |
| **Firestore** | Hierarchical mobile, web, server & AI apps (user profiles, game state) needing real-time listeners & offline sync | Terabytes; **1 MiB max doc** (Standard) / **16 MiB max doc** (Enterprise); query speed scales with **result size**, not dataset size | Automatic multi-region replication, strong consistency, ACID txns & atomic batches; IAM (server) + Security Rules / Firebase Auth (client) | Enterprise edition adds **MongoDB wire-compatible API** & 16 MiB docs; Datastore compatibility supported |
| **Bigtable** | `>1 TB` high-throughput, low-latency analytics & **"fast lookup"** non-relational DB for datasets too large for memory (IoT, AdTech, FinTech, ML) | Petabytes, `<10ms` latency; **100 MB max cell / 256 MB max row**; decouples compute from Colossus storage | Multi-cluster replication, autoscaling, **Data Boost** (isolated serverless analytics), HBase clients, Dataflow/Spark/Storm streaming | Modern Bigtable supports **SQL & materialized views**, but still avoid for relational joins or `<1 TB` datasets |

### 3B. Relational & Analytical Stores (SQL / OLTP / HTAP vs. OLAP)

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud SQL** | Managed regional relational OLTP for web frameworks, CMS, eCommerce & existing MySQL / PostgreSQL / SQL Server systems | Up to **128 vCPUs, 864 GiB RAM, 64 TB** storage (Enterprise Plus); vertical scale + read replicas | Managed patching, updates, backups (1–365 retention / Backup & DR), encryption, per-instance firewall | Pick when relational + **no HTAP** + **no global scalability**; scales reads via read replicas, **NOT horizontal write sharding** |
| **AlloyDB** | Relational workloads needing **HTAP** (hybrid transactional & analytical processing), ML, Generative AI, and high-performance PostgreSQL | Fully managed high-performance PostgreSQL engine with decoupled storage/compute | Managed HA, backups, and encryption | Decision-tree winner for **Relational + HTAP** (especially PostgreSQL, ML, and GenAI) without moving to Spanner |
| **Spanner** | Mission-critical global OLTP (RDBMS + scale, HA, HTAP; user metadata, Ad/Fin/MarTech) needing horizontal writes & strong ACID consistency | Petabytes; tens of thousands+ reads/writes/sec; GoogleSQL & PostgreSQL interfaces; live schema updates; multi-model (graph/vector/full-text) | Multi-region synchronous replication, **up to 99.999% SLA** (regional options available); external consistency | Pick when you **outgrow Cloud SQL's single-instance write/64 TB limits** or need **global scalability** with ACID consistency |
| **BigQuery** *(Boundary)* | Enterprise OLAP data warehouse, default storage for tabular data, large-scale ad-hoc SQL analysis & dashboards | Petabytes; serverless columnar analytics (TB in seconds, PB in minutes) | Multi-region durability; dataset/table/view/column IAM + row-level security; native `Cloud Storage` import/export | Supports DML, but its **built-in cache works best when data rarely changes**—never pick for OLTP; see [Data Engineering & Analytics](./data-engineering-and-analytics.md) |

### 3C. Cloud Storage Access Control Matrix (Layered Security)

| Mechanism | Ideal Use Case | Scope & Granularity | Security / Limit Guardrail | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **IAM (Uniform Bucket-Level Access)** | Default access control for almost all GCP users & service accounts | Inherits `project → bucket → object`; controls view/list/create buckets & object access | **Recommended default** by Google Cloud; disables legacy per-object ACLs | Pick **Uniform bucket-level access (IAM-only)** unless the prompt explicitly mandates per-object ACL overrides |
| **Access Control Lists (ACLs)** | Legacy fine-grained per-bucket or per-object read/write overrides | Entry = **Scope** (`user`, `group`, `allUsers`, `allAuthenticatedUsers`) + **Permission** (`read`/`write`) | Hard cap of **100 ACL entries** per bucket or object | Beware `allUsers` (anyone on the internet) vs. `allAuthenticatedUsers` (any Google account holder—still effectively public!) |
| **Signed URLs** | Time-limited read or write access to a specific object for users **without a Google account** | Single object / resource URL cryptographically signed by a **service account private key** | URL is a bearer token outside your control once shared—**always set a short expiration** | Classic PCA answer for temporary partner/customer downloads or direct browser uploads without Google login |
| **Signed Policy Documents** | Constraining **what** a Signed URL holder is allowed to upload | Refines Signed URL uploads by enforcing file type, size, or metadata constraints | Prevents arbitrary or oversized uploads through a delegated upload URL | Pair **Signed URLs + Signed Policy Documents** whenever the prompt asks to restrict uploaded file types/sizes |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Application-Centered Selection Lens:** Choose services by how efficiently they store and retrieve data for your app's characteristics (structured vs. unstructured → shared file system vs. object → analytics vs. operational → relational HTAP/global vs. caching/document), not by rigid labels.
> - **GCS Durability vs. Availability & Archive TTFB:** All 4 storage classes provide **11 nines (`99.999999999%`) durability** and **millisecond TTFB** (including **Archive**, unlike hours/days on other clouds); only **availability**, minimum storage duration, and access/operation costs change across classes and location types.
> - **GCS Location Lock vs. In-Place Storage Class:** Bucket **location type** (`Region` ↔ `Dual-region` / `Multi-region`) **cannot be changed** after creation (requires creating a new bucket and copying data), whereas a bucket's default class or an individual object's storage class **can be changed in-place** without changing its URL.
> - **GCS Region Co-Location:** Place **Standard (Region)** buckets in the same region as GKE / Compute Engine to maximize data-intensive compute performance and reduce network egress charges.
> - **Bigtable vs. Memorystore ("Too Large for Memory"):** Use **Memorystore** for sub-ms in-memory application caching; use **Bigtable** when you need a "fast lookup" non-relational store for datasets **too large to store in memory** (IoT, AdTech, FinTech).
> - **BigQuery DML & Built-In Cache Nuance:** BigQuery supports `INSERT`/`UPDATE`/`DELETE` via DML, **but** its built-in cache shines when data does **not** often change. Heavy updates + low latency push you to **Bigtable**.
> - **Cloud Storage Data Ingestion Selection:** Ad-hoc/scripts → `gcloud storage` (plus **JSON API** / **XML API**); scheduled cloud/HTTP/region transfers → **Storage Transfer Service**; massive offline transfers (`~1 PB`) on slow links → **Transfer Appliance**.
> - **Versioning & Lifecycle Cost Guardrail:** Pair **Versioning** with **Object Lifecycle Management** rules (age threshold, cutoff date, max retained versions) so old versions don't silently bloat bills.
> - **Cloud SQL Legacy Transcript vs. Current Docs:** Older transcripts cite 7 included backups; current GCP docs provide configurable **1–365** standard backups plus Backup and DR enhanced backups.
> - **Bigtable Isolation (`Data Boost`):** Use **Data Boost** for serverless, isolated batch/analytical reads on Bigtable so heavy analytics never degrade live `<10ms` serving latency.
> - **Polyglot Persistence Rule:** Real PCA architectures combine multiple stores—e.g., `Cloud Storage` (media) + `Filestore` (shared NAS) + `Memorystore` (hot cache) + `Cloud SQL`/`AlloyDB`/`Spanner` (relational OLTP/HTAP) + `Firestore` (mobile state) + `Bigtable` (telemetry) + `BigQuery` (analytics).

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

![Cloud Storage Lifecycle, Ingestion & Polyglot Architecture](./images/storage-and-databases/02-gcs-classes-and-polyglot-architecture.png)
*Visual Bridge: Connects core stores into an end-to-end Polyglot Architecture alongside the Cloud Storage Autoclass/Lifecycle ladder and data ingestion paths.*

![Google Cloud Storage & Database Services Taxonomy](./images/storage-and-databases/03-storage-and-database-services-taxonomy.png)
*Visual Bridge: Complete 9-service taxonomy grouping Object, File, Relational, Non-relational, Warehouse, and In-Memory/Redis services by ideal workload and use case.*

![Google Cloud Storage & Database Decision Chart](./images/storage-and-databases/04-storage-and-db-decision-tree.png)
*Visual Bridge: Application-centered decision tree mapping structuredness, shared file systems, analytics/latency, relational HTAP/global scale, and application caching to the exact Google Cloud service.*

![Cloud Storage Locations, Durability & Layered Access Control](./images/storage-and-databases/05-gcs-locations-and-access-control.png)
*Visual Bridge: Deep-dive reference for Cloud Storage bucket location types (immutable after creation), 11-nines durability & ms TTFB guarantees, and the 4-layer access control ladder (IAM → ACLs → Signed URLs → Signed Policy Documents).*

```mermaid
flowchart LR
    APP["Application Tier<br/>(Web / Mobile / Microservices)"] --> CACHE["Memorystore<br/>(In-Memory Redis/Memcached Cache)"]
    APP --> FILES["Filestore (Shared NAS)<br/>or Cloud Storage (Objects/Media)"]
    APP --> OLTP["Cloud SQL (Regional) /<br/>AlloyDB (HTAP) / Spanner (Global)"]
    APP --> DOC["Firestore<br/>(User Profiles & Real-Time Sync)"]
    IOT["High-Throughput Streams<br/>(IoT / AdTech / FinTech)"] --> BT["Bigtable<br/>(&lt;10ms Fast Lookup & Analytics)"]
    OLTP --> BQ["BigQuery<br/>(Enterprise OLAP Warehouse & BI)"]
    BT --> BQ
```

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT use BigQuery for OLTP or frequently mutating tables** (frequent single-row updates, user checkout transactions, or sub-100ms app serving). Even though BigQuery supports DML (`INSERT`/`UPDATE`/`DELETE`), its built-in cache works best when data rarely changes—use `Cloud SQL`, `AlloyDB`, or `Spanner` for transactions, or `Bigtable` for heavy-update analytics.
- **Do NOT use Cloud Storage when an application requires a shared NAS / POSIX file system** for latency-sensitive workloads—object storage is not a mounted file system (directories are simulated prefixes unless using Hierarchical Namespace, and it is still object storage). Choose **Filestore** instead.
- **Do NOT assume Cloud Storage `Archive` class takes hours to retrieve or has lower durability:** All 4 classes deliver **11 nines (`99.999999999%`) durability** and **millisecond TTFB**—Archive's trade-off is a **365-day minimum duration**, slightly lower availability, and higher access/operation costs.
- **Do NOT use Memorystore for datasets too large to store in memory** or as a primary durable document store—use **Bigtable** for massive "fast lookup" non-relational datasets and **Firestore** for serverless mobile/web document persistence.
- **Do NOT use Spanner when a regional Cloud SQL instance meets scale (`<=64 TB`) and SLA requirements** and the prompt emphasizes **cost optimization**. Spanner is a classic "over-engineering" distractor for regional apps (and if you only need PostgreSQL HTAP without global scale, consider **AlloyDB**).
- **Do NOT use Cloud SQL when you need horizontal write sharding across regions**—Cloud SQL scales reads with read replicas, not horizontal writes. Choose **Spanner** instead.
- **Do NOT use Bigtable for `<1 TB` datasets or relational multi-table joins.** Bigtable is designed for petabyte-scale, high-throughput, single-key/time-series workloads.
- **Do NOT place frequently accessed or short-lived files in Nearline/Coldline/Archive.** Early deletion charges (30/90/365 days) and higher retrieval/operation fees will spike costs—use `Standard` or enable **Autoclass**.
- **Do NOT confuse Cloud Storage IAM vs. ACLs vs. Signed URLs:** Use **IAM (Uniform bucket-level access)** by default; ACLs cap at **100 entries** per bucket/object (and avoid `allUsers` / `allAuthenticatedUsers` for private data); use **Signed URLs** (with short expirations, plus **Signed Policy Documents** to constrain uploads) for temporary non-Google-account access.

## 6. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** *Global media assets + audience analytics + personalized user state* → `Cloud Storage` (Lifecycle/Autoclass + `Cloud CDN`), `BigQuery` (analytics), and `Spanner`/`Firestore` (metadata & user state).
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Consistent e-commerce inventory/checkout + unified sales analytics* → `Spanner` (or `Cloud SQL` for regional catalogs) + `Cloud Storage` (product media) + `BigQuery` (omnichannel BI).
- **[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf):** *HIPAA-compliant relational patient records + long-term clinical archives* → `Cloud SQL` / `Spanner` (encrypted, IAM-governed) + `Cloud Storage` (`Coldline`/`Archive` lifecycle rules).
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *High-volume connected-vehicle telemetry + autonomous driving datasets* → `Dataflow Streaming` → `Bigtable` (real-time `<10ms` serving + `Data Boost`) + `BigQuery` (fleet analytics) + `Cloud Storage` (raw sensor staging).
- **Cross-Domain Links:** Connect these data tiers with [Data Engineering & Analytics](./data-engineering-and-analytics.md) (Data Lake vs. Data Warehouse, BigQuery IAM & pipelines), [Architecture & Design](./architecture-and-design.md) (Polyglot design principles), and [Networking & Hybrid](./networking-and-hybrid.md) (`Cloud CDN` origins & hybrid data ingestion over Interconnect).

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

<details>
<summary><strong>Q5:</strong> A latency-sensitive media rendering cluster on Compute Engine needs a shared NAS file system for unstructured files, while a separate web tier needs managed Redis caching with automatic failover. Which two services?</summary>

**Answer:** **Filestore + Memorystore** — **Filestore** provides managed NAS shared file storage for unstructured latency-sensitive workloads (not Cloud Storage), and **Memorystore** provides fully managed Redis/Memcached caching with automated HA, failover, and patching.
</details>

<details>
<summary><strong>Q6:</strong> A PostgreSQL-based ML & Generative AI application requires Hybrid Transactional and Analytical Processing (HTAP) on relational data without global multi-region sharding. AlloyDB vs. Cloud SQL vs. Spanner?</summary>

**Answer:** **AlloyDB** — Explicitly designed for relational **HTAP** (transactional + analytical processing) and ML/GenAI on high-performance PostgreSQL; Cloud SQL lacks HTAP, and Spanner is reserved for global scalability requirements.
</details>

<details>
<summary><strong>Q7:</strong> External partners without Google accounts need to upload PDF invoices directly to a Cloud Storage bucket for 30 minutes, and you must restrict uploads strictly to PDFs under a size limit. What mechanism?</summary>

**Answer:** **Signed URL + Signed Policy Document** — A **Signed URL** (signed with a service account private key and a 30-minute expiration) grants time-limited upload access without a Google account, and a **Signed Policy Document** enforces allowed file types and upload constraints.
</details>
