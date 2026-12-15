---
title: Altostrat Media
domain: Official PCA Case Study
order: 1
examWeight: High
tags: [case-study, media, cdn, gke, bigquery, hybrid]
summary: Architectural breakdown, GCP service mapping, target architecture diagram, and exam traps for the Altostrat Media PCA case study.
---

# Case Study: Altostrat Media

## 1. TL;DR & Exam Signals

**Altostrat Media** is a global media and entertainment company modernizing legacy on-premises broadcast/streaming systems onto Google Cloud to handle massive, unpredictable viewer spikes during live events while controlling storage and egress costs.

- **Key Business Drivers:** Global low-latency streaming, rapid scaling for live events, content monetization via analytics, and lowering on-prem capex.
- **Key Technical Signals:**
  - Global media distribution & caching → **Cloud Storage + Global External ALB + Cloud CDN**
  - Spiky transcoding / streaming microservices → **Cloud Run / GKE Autopilot** (+ Spot VMs for batch transcoding)
  - Real-time viewer analytics & recommendations → **Pub/Sub → Dataflow → BigQuery**
  - Hybrid migration from on-prem data centers → **Cloud Interconnect** + **Storage Transfer Service / Transfer Appliance**
  - Content protection & DDoS defense → **Cloud Armor** + **Signed URLs / Signed Cookies**

> [!TIP]
> **Exam Signal:** Whenever a question references **Altostrat Media** experiencing sudden live-event traffic surges, immediately look for **Cloud CDN** (offload origin), **Global External ALB**, and **auto-scaling serverless/GKE compute**.

## 2. Decision Matrix / Service Mapping

| Altostrat Requirement | Recommended GCP Service | Why (Trade-off) | Common Distractor |
| --- | --- | --- | --- |
| Global video asset storage & archive | **Cloud Storage** (Multi-region + Lifecycle to Coldline/Archive) | 11 9s durability, native CDN origin, automatic tiering reduces cost | Filestore (expensive, regional NFS) |
| Live-event viewer spike delivery | **Global External ALB + Cloud CDN + Cloud Armor** | Edge caching absorbs spikes, Anycast IP, built-in WAF/DDoS protection | Regional LB + GCE MIG scaling alone |
| On-demand & batch video transcoding | **Transcoder API** or **GKE Autopilot / Cloud Batch (Spot VMs)** | Managed or fault-tolerant Spot compute cuts transcoding cost by 60–91% | Always-on on-demand GCE VMs |
| Clickstream & viewer engagement analytics | **Pub/Sub → Dataflow → BigQuery** | Serverless streaming ingestion + SQL analytics + BQML | Self-managed Kafka + Hadoop on GCE |
| Content metadata & user watch state | **Cloud Spanner** (global) or **Firestore** (serverless docs) | Multi-region strong consistency with minimal ops | Single-zone Cloud SQL |
| Large on-prem media archive migration | **Dedicated Interconnect** + **Storage Transfer Service** (or **Transfer Appliance** if bandwidth-constrained) | Predictable throughput and offline bulk option for petabytes | `gsutil cp` over public internet |

## 3. Architecture & Flow Diagrams

```mermaid
flowchart LR
    subgraph OnPrem["On-Premises Studio / Archive"]
        RAW["Media Archive &<br/>Live Ingest"]
    end

    RAW -->|"Cloud Interconnect /<br/>Transfer Service"| GCS_IN["Cloud Storage<br/>(Ingest Bucket)"]
    GCS_IN -->|"Eventarc / Pub/Sub"| PROC["Transcoder API /<br/>GKE Spot Workers"]
    PROC --> GCS_OUT["Cloud Storage<br/>(Multi-Region Origin)"]

    GCS_OUT --> CDN["Global External ALB +<br/>Cloud CDN + Cloud Armor"]
    CDN --> VIEWERS["Global Viewers"]

    VIEWERS -->|"Telemetry"| PS["Pub/Sub"]
    PS --> DF["Dataflow"]
    DF --> BQ["BigQuery<br/>(Analytics & BQML)"]
```

## 4. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Avoid these Altostrat Media exam traps:

- **Do NOT serve static/HLS video segments directly from GCE VMs or GKE pods** without **Cloud CDN** — it wastes compute and increases origin egress latency.
- **Do NOT make Cloud Storage buckets publicly readable (`allUsers`) for premium/licensed media.** Use **Cloud CDN Signed URLs / Signed Cookies** with private GCS buckets.
- **Do NOT use Transfer Appliance for continuous live streaming ingest.** Transfer Appliance is strictly for offline one-time bulk archival migration; use **Cloud Interconnect** for ongoing/live feeds.
- **Do NOT put raw analytics queries directly on the transactional user/metadata database.** Decouple via **Pub/Sub → BigQuery**.

## 5. Case Study & Real-World Links

- Deep-dive on the storage & database trade-offs used here: [Storage & Databases Selection](../notes/storage-and-databases.md)
- Deep-dive on the compute, GKE, and Cloud Run choices: [Compute & Kubernetes Architecture](../notes/compute-and-gke.md)
- Log any missed Altostrat practice questions in the [Mistakes Log](../mistakes-log.md).
