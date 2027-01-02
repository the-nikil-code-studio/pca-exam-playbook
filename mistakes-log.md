---
title: PCA Mistakes Log
domain: Exam Retrospectives
order: 1
tags: [mistakes, practice-exams, traps, review]
summary: High-yield log of missed practice exam questions, why the distractor looked tempting, and the exact GCP signal to remember.
---

# PCA Practice Exam Mistakes Log

Use this log during your 15-day sprint to turn every missed practice question into a permanent exam reflex. Review this page in **Exam Mode (`E`)** the morning of the exam.

## 1. TL;DR & Exam Signals

- **Log the *decision rule*, not the full question text.** Focus on the 1–2 keywords that separated the right answer from the distractor.
- **Tag every entry** with the domain and link back to the corresponding topic note so you strengthen the underlying mental model.
- **Pattern check:** If you miss the same domain twice (e.g., Hybrid Networking or IAM), schedule a 20-minute deep review of that note.

## 2. Decision Matrix / Logged Mistakes

| Date | Domain | Missed Topic | My Wrong Choice (Distractor) | Correct GCP Answer | Decisive Exam Signal | Related Note |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 | Case Study | Dedicated Interconnect 99.99% SLA Topology | 2 Dedicated Interconnects across 2 edge availability domains in 1 metro (99.9% SLA) | **4 Dedicated Interconnects across 2 edge availability domains in 2 metros** | *"99.99% SLA requires 4 connections across 2 edge availability domains in 2 metros; 2 connections in 1 metro = 99.9% SLA"* | [KnightMotives Automotive](https://services.google.com/fh/files/misc/v6.1_pca_knightmotives_automotive_case_study_english.pdf) |
| 2026-12-26 | Storage & Databases | Cloud Storage Autoclass & Cloud CDN for Media | Object Lifecycle Management to Archive after 30 days + Cloud Run function to copy back to Standard (triggers 365-day early-deletion & retrieval fees on viral resurfaces) | **Cloud Storage Autoclass (terminal Archive) + Cloud CDN behind Global External Application Load Balancer** | *"Unpredictable access patterns (AI-driven viral resurfacing) + growing media storage + minimal ops = Cloud Storage Autoclass (zero early-deletion/retrieval fees) + Cloud CDN"* | [Altostrat Media](https://services.google.com/fh/files/misc/v6.1_pca_altostrat_media_case_study_english.pdf) |
| 2026-12-30 | Storage & Databases | High-Throughput Time-Series IoT Ingestion (Cloud Bigtable) | Cloud Bigtable with a wide schema whose row key starts with the current timestamp (causes severe tablet hotspotting on monotonically increasing keys) | **Cloud Bigtable with a tall, narrow schema and salted/non-monotonic composite row keys** | *"Petabyte-scale IoT time-series + millions of writes/sec + single-digit ms latency + HBase API = Cloud Bigtable with tall/narrow schema & non-monotonic composite row keys (never timestamp-first)"* | [Storage & Databases](./notes/storage-and-databases.md) |
| 2026-12-30 | Security & Compliance | Preventing Cloud Data Exfiltration (VPC Service Controls) | Enable Customer-Managed Encryption Keys (CMEK) in Cloud KMS (controls key custody at rest, does NOT block an authorized principal from copying/exfiltrating data to an external project) | **Create a VPC Service Controls service perimeter around the production project (BigQuery/Cloud Storage)** | *"Prevent data exfiltration from BigQuery/Cloud Storage to external projects even with valid/stolen IAM credentials = VPC Service Controls service perimeter (not CMEK)"* | [Architecture & Design](./notes/architecture-and-design.md) |
| 2027-01-02 | Networking & Hybrid | Redundant Dedicated Interconnect SLA design | Provision a single Dedicated Interconnect circuit in one colocation facility with one VLAN attachment connected to a regional Cloud Router (single circuit has no SLA) | **Redundant Dedicated Interconnect across edge availability domains + Cloud Router BGP** | *"Secure, high-performance, >=99.9% hybrid connectivity to colocation = Redundant Dedicated Interconnect + Cloud Router (BGP); single circuit has NO SLA"* | [EHR Healthcare](https://services.google.com/fh/files/misc/v6.1_pca_ehr_healthcare_case_study_english.pdf) |
| 2027-01-02 | Security & Compliance | VPC Service Controls & CMEK for HIPAA PHI | Configure Private Google Access on all subnets and encrypt all data using CSEK stored in Secret Manager (PGA does not block exfiltration; BigQuery does not support CSEK) | **VPC Service Controls perimeter + CMEK in Cloud KMS** | *"Prevent managed-service data exfiltration + customer key revocation = VPC Service Controls + CMEK (Cloud KMS); BigQuery supports CMEK, not CSEK"* | [EHR Healthcare](https://services.google.com/fh/files/misc/v6.1_pca_ehr_healthcare_case_study_english.pdf) |
| 2027-01-02 | DevOps & Implementation | Regional DR with RPO = 0 using Multi-region Cloud Spanner | Add an asynchronous cross-region read replica to Cloud SQL for PostgreSQL and promote it manually (async replication means RPO > 0 during a sudden regional outage) | **Multi-region Cloud Spanner instance configuration** | *"Regional outage + RPO = 0 + RTO <= 5 min for relational transactions = Multi-region Cloud Spanner (not async Cloud SQL cross-region replica)"* | Exam Guide — Section 4 |
| 2027-01-02 | Networking & Hybrid | Cloud Run Direct VPC Egress + Cloud NAT static IP | Direct VPC egress + Cloud CDN to assign a static outbound egress IP (Cloud CDN caches inbound HTTP edge traffic, NOT outbound static IP) | **Direct VPC egress (route all traffic) + Cloud NAT with manual static external IP** | *"Cloud Run -> private VPC DB + static outbound IP for external partner = Direct VPC egress (all traffic) + Cloud NAT (manual static IP), never Cloud CDN"* | Exam Guide — Section 2 |

## 3. When NOT to Use (Personal Trap Checklist)

> [!WARNING]
> **Top 3 habits that cost points on PCA:**

1. **Over-engineering for cost-sensitive prompts:** Picking Cloud Spanner or GKE Standard when Cloud SQL or Cloud Run satisfies all stated requirements at lower cost and ops overhead.
2. **Ignoring compliance/security constraints:** Missing a single word like *"CMEK"*, *"VPC Service Controls"*, or *"no public IPs"* that eliminates 2–3 otherwise valid options.
3. **Forgetting operational simplicity:** Choosing self-managed open-source tools on Compute Engine when a fully managed GCP equivalent exists (e.g., Pub/Sub vs self-managed Kafka, Dataflow vs self-managed Spark).
4. **Under-provisioning Dedicated Interconnect SLA topologies (2× recurring):** A single Dedicated Interconnect circuit has **no SLA**; always match **2 circuits across 2 edge availability domains in 1 metro = 99.9%** and **4 circuits across 2 edge availability domains in 2 metros = 99.99%**.
5. **Confusing encryption/PGA with exfiltration boundaries (2× recurring):** Private Google Access (PGA), CMEK, and CSEK do **not** stop compromised credentials from copying BigQuery/Cloud Storage data to another project—always pair **VPC Service Controls** for exfiltration prevention with **CMEK in Cloud KMS** for customer-controlled key revocation (and remember BigQuery does not support CSEK).

## 4. Quick Entry Template

Copy a new row into the table above after each practice test:

```markdown
| YYYY-MM-DD | Domain | Short Topic | Wrong Choice | **Correct Answer** | *"Exact keyword signal"* | [Note](./notes/storage-and-databases.md) |
```
