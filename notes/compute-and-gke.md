---
title: Compute & Kubernetes Architecture
domain: Compute & Containers
order: 2
examWeight: High
tags: [gke, cloud-run, compute-engine, mig, serverless]
summary: Choosing between Cloud Run, GKE Autopilot, GKE Standard, and Compute Engine MIGs with traffic/scaling diagrams and PCA exam traps.
---

# Compute & Kubernetes Architecture

## 1. TL;DR & Exam Signals

Always bias toward the **highest level of managed abstraction** that satisfies the technical and compliance constraints:

- **Stateless HTTP/event containers, scale-to-zero, minimal ops, spiky traffic** → **Cloud Run**
- **Kubernetes APIs required, microservices, multi-container pods, minimal cluster ops** → **GKE Autopilot**
- **Custom node kernels, GPUs/TPUs with custom DaemonSets, specialized node pools** → **GKE Standard**
- **Lift-and-shift VMs, legacy OS/licensing (Windows/Oracle), full OS control** → **Compute Engine (GCE) + Managed Instance Groups (MIGs)**
- **Simple single-purpose event glue (GCS upload, Pub/Sub trigger)** → **Cloud Run Functions**

> [!IMPORTANT]
> **PCA Default Rule:** When a question asks to *"minimize operational overhead"* for containerized HTTP services and does **not** require Kubernetes-specific features (CRDs, sidecar service mesh, stateful sets), **Cloud Run** beats GKE.

## 2. Decision Matrix / Comparison Table

| Option | Abstraction | Scaling & Cold Starts | Networking & Security | Cost Model | Best PCA Fit |
| --- | --- | --- | --- | --- | --- |
| **Cloud Run** | Serverless Containers | Scale to 0 (or `min-instances >= 1` to eliminate cold starts); fast scale-out | Built-in HTTPS, IAM invoker, Direct VPC Egress, Serverless NEG | Pay per vCPU/RAM per 100ms request | Stateless APIs, webhooks, bursty web apps, microservices without K8s ops |
| **GKE Autopilot** | Managed Kubernetes (pod-level) | Auto-provisions nodes & right-sizes pods; no node management | Hardened by default, Workload Identity enabled, Private Cluster | Pay per requested pod vCPU/RAM/ephemeral storage | Standard production K8s workloads where team wants K8s without node ops |
| **GKE Standard** | Managed Control Plane, User Node Pools | Cluster Autoscaler + HPA + VPA; Spot VMs for batch | Full control over node OS, network policies, Binary Authorization | Pay per VM node (even if idle) | Custom DaemonSets, privileged containers, strict node-level tuning |
| **Compute Engine (MIG)** | IaaS Virtual Machines | Regional MIG autoscaling (CPU, LB utilization, custom metrics) | Full VPC/firewall control, Shielded VMs, Sole-Tenant Nodes | Per-second VM billing; CUDs & Spot VMs | Legacy apps, BYOL licensing (Sole-Tenant), stateful VM appliances |

## 3. Architecture & Flow Diagrams

### Global HTTPS Traffic & Multi-Region Compute Failover

```mermaid
flowchart LR
    U["Global Users"] --> GLB["Global External<br/>Application Load Balancer<br/>(Anycast IP + Cloud Armor)"]
    GLB --> CDN["Cloud CDN<br/>(Static Assets)"]
    GLB --> NEG1["Region A: Cloud Run /<br/>GKE NEG (us-central1)"]
    GLB --> NEG2["Region B: Cloud Run /<br/>GKE NEG (europe-west1)"]
    NEG1 --> DB[("Cloud Spanner /<br/>Multi-Region DB")]
    NEG2 --> DB
```

### GKE Security & Workload Identity Flow

```mermaid
sequenceDiagram
    participant Pod as GKE Pod (KSA)
    participant Meta as GKE Metadata Server
    participant IAM as Cloud IAM (GSA)
    participant GCS as Cloud Storage Bucket

    Pod->>Meta: Request short-lived OAuth token
    Meta->>IAM: Exchange KSA identity via Workload Identity
    IAM-->>Pod: Scoped short-lived access token
    Pod->>GCS: Read object (No JSON key files!)
```

## 4. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!WARNING]
> Common exam pitfalls that eliminate wrong options immediately:

- **Do NOT use exported Service Account JSON keys inside GKE pods or GCE VMs.** Always use **Workload Identity Federation for GKE** or attached VM Service Accounts.
- **Do NOT use GKE Standard when GKE Autopilot or Cloud Run meets all requirements** and the prompt emphasizes *"reduce operational overhead"*.
- **Do NOT use Spot VMs for stateful, latency-sensitive production databases or single-instance services** — Spot VMs can be preempted at any time with 30 seconds notice. Use them for fault-tolerant batch/stateless workers.
- **Do NOT leave Cloud Run `min-instances = 0` when the prompt requires strict zero-cold-start tail latency.** Set `min-instances` to keep warm instances ready.
- **Do NOT pick a Regional Load Balancer when global Anycast failover across multiple regions is required.** Always use the **Global External Application Load Balancer**.

## 5. Case Study & Real-World Links

- **[Altostrat Media](../case-studies/pdfs/altostrat-media.pdf):** Migrates monolithic media pipelines to **GKE Autopilot / Cloud Run** for bursty transcoding and streaming APIs, backed by **Global External ALB + Cloud CDN**.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives-automotive.pdf):** Uses **GKE** for autonomous driving simulation clusters (with GPU/Spot node pools) and **Cloud Run** for lightweight customer-facing APIs.
- **[EHR Healthcare](../case-studies/pdfs/ehr-healthcare.pdf):** Uses **GKE Private Clusters** + **Binary Authorization** + **Workload Identity** to enforce strict container supply-chain security.
- **Related Data Note:** See [Storage & Databases Selection](./storage-and-databases.md) for choosing the backing database for these compute tiers.
