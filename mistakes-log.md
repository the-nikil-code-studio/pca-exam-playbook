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
| 2026-12-15 | Data & Storage | IoT Telemetry Ingestion | Cloud SQL with Read Replicas | **Cloud Bigtable** | *"Millions of sensor writes/sec, <10ms latency, time-series, no SQL joins"* | [Storage & Databases](./notes/storage-and-databases.md) |
| 2026-12-15 | Compute & Security | GKE Auth to GCS | Mount SA JSON key as K8s Secret | **Workload Identity Federation for GKE** | *"Google-recommended, no long-lived credentials, least privilege"* | [Compute & GKE](./notes/compute-and-gke.md) |
| 2026-12-15 | Case Study | Altostrat Media Premium Video | Public GCS bucket + Cloud CDN | **Private GCS + Cloud CDN Signed URLs** | *"Prevent unauthorized hotlinking / time-bound access to licensed content"* | [Altostrat Media](./case-studies/pdfs/altostrat-media.pdf) |

## 3. When NOT to Use (Personal Trap Checklist)

> [!WARNING]
> **Top 3 habits that cost points on PCA:**

1. **Over-engineering for cost-sensitive prompts:** Picking Cloud Spanner or GKE Standard when Cloud SQL or Cloud Run satisfies all stated requirements at lower cost and ops overhead.
2. **Ignoring compliance/security constraints:** Missing a single word like *"CMEK"*, *"VPC Service Controls"*, or *"no public IPs"* that eliminates 2–3 otherwise valid options.
3. **Forgetting operational simplicity:** Choosing self-managed open-source tools on Compute Engine when a fully managed GCP equivalent exists (e.g., Pub/Sub vs self-managed Kafka, Dataflow vs self-managed Spark).

## 4. Quick Entry Template

Copy a new row into the table above after each practice test:

```markdown
| YYYY-MM-DD | Domain | Short Topic | Wrong Choice | **Correct Answer** | *"Exact keyword signal"* | [Note](./notes/storage-and-databases.md) |
```
