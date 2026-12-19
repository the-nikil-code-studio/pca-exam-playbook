---
title: Architecture & Cloud Design Foundations
domain: Architecture & Design
order: 1
examWeight: High
tags: [cloud-fundamentals, iaas, paas, serverless, saas, polyglot-architecture, service-models]
groundedIn: [NotebookLM, Official GCP Docs]
summary: PCA-level decision framework for cloud service abstraction models (IaaS, PaaS, Serverless, SaaS), cloud evolution trade-offs, and polyglot system design.
---

# Architecture & Cloud Design Foundations

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Always default to the **highest managed abstraction** (Serverless → PaaS → Managed Containers → IaaS) that satisfies the prompt's technical, latency, and compliance constraints—only drop down to Compute Engine (IaaS) when OS/kernel control, custom licensing, or lift-and-shift is explicitly required.

- **Minimal ops, pure code / containerized microservices, pay-as-you-go, scale to zero** → **Serverless (`Cloud Run` / `Cloud Run functions`)**
- **Managed app runtime binding code to platform libraries, pay for actual resource usage** → **PaaS (`App Engine`)**
- **Full OS/kernel/network control, lift-and-shift VMs, pay for allocated capacity** → **IaaS (`Compute Engine`)**
- **End-user productivity or turnkey business software over the internet (subscription, zero infra)** → **SaaS (`Google Workspace`)**
- **Complex enterprise system mixing media, transactions, real-time state, and analytics** → **Polyglot Architecture** (combine purpose-built GCP services rather than forcing one store/tier)

### Hard Numbers & Architectural Benchmarks

| Metric / Signal | Exact Exam Distinction | Why It Matters on PCA |
| --- | --- | --- |
| **Cloud Computing Pillars (NIST)** | **5 traits:** On-demand self-service, Remote internet access, Pooled allocation, Rapid elasticity, Usage-based pricing | Frames business-case justification for cloud modernization over on-prem/colocation |
| **Cloud Evolution Waves** | **Wave 1** Colocation → **Wave 2** Virtualized DC → **Wave 3** Automated Container Cloud (GCP) | Explains why lift-and-shift (Wave 2) alone misses Wave 3 elasticity & TCO benefits |
| **Billing Model Split** | **IaaS** = allocated ahead of time · **PaaS/Serverless** = actual usage / pay-as-you-go · **SaaS** = subscription | Eliminates IaaS distractors on spiky workloads asking to avoid idle capacity spend |

![Cloud Evolution & GCP Service Abstraction Spectrum](./images/architecture-and-design/01-cloud-evolution-and-service-models.png)
*Visual Bridge: Maps the three waves of cloud infrastructure evolution directly onto Google Cloud's service abstraction spectrum so you can instantly anchor every PCA "minimize operational overhead" question.*

## 2. Decision Matrices & Trade-Offs

### 2A. Cloud Service Abstraction Models

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **IaaS (`Compute Engine`)** | Lift-and-shift legacy apps, custom OS/kernel tuning, specialized VM appliances, BYOL licensing | Pay for resources **allocated ahead of time**; manual or MIG-based elasticity | Customer owns OS patching, guest firewall, HA topology (Regional MIGs) | Only pick when the prompt requires OS/kernel access or legacy VM migration—otherwise it's an ops-overhead distractor |
| **PaaS (`App Engine`)** | Standard web apps & APIs binding code to managed platform libraries without managing VMs | Pay for resources **actually used**; automatic scaling managed by platform | Google manages OS, runtime patching, and underlying infra resilience | Strong for rapid app delivery; on modern PCA questions, compare against `Cloud Run` for container portability |
| **Serverless (`Cloud Run`, `Cloud Run functions`)** | Containerized HTTP microservices (`Cloud Run`) and single-purpose event-driven glue (`Cloud Run functions`) | Pure **pay-as-you-go**; rapid elasticity down to zero; eliminates server config entirely | Fully managed infra, automatic TLS, IAM-native invocation, zero OS patching | **Default PCA winner** for "minimize operational overhead" + "spiky/unpredictable traffic" + container/event workloads |
| **SaaS (`Google Workspace`)** | Email, docs, collaboration, turnkey enterprise apps consumed directly over the internet | Subscription / per-seat end-user licensing; zero infrastructure sizing | Provider manages full stack; customer governs identity, access, and data sharing | Never build custom IaaS/PaaS infrastructure when a turnkey SaaS/managed capability already solves the business need |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **3 Waves of Cloud Evolution (Why GCP Exists):**
>   1. *Wave 1 — Colocation:* Renting physical data center space instead of real estate; customer still owns/manages hardware.
>   2. *Wave 2 — Virtualized Data Center:* Virtualized servers, CPUs, disks, and LBs, but still user-controlled and user-configured.
>   3. *Wave 3 — Container-Based & Automated Cloud (Google Cloud):* Built because virtualization couldn't move fast enough—fully automated, elastic services that provision and configure infrastructure automatically.
> - **Ops vs. Control Trade-off:** Every step left toward IaaS increases **customer operational burden** (OS patching, capacity planning, idle-resource cost). Every step right toward Serverless reduces ops and idle spend, at the trade-off of less low-level OS/infrastructure customization.
> - **Polyglot Architecture Rule:** Production GCP architectures rarely use a single datastore or compute tier—combine [Storage & Databases](./storage-and-databases.md) (`Cloud Storage` for media + `Cloud SQL`/`Spanner` for orders + `BigQuery` for analytics) with [Networking & Hybrid](./networking-and-hybrid.md) edge and hybrid connectivity.

## 3. Architecture & Flow Diagrams (Connected Visual Storyline)

![PCA Architecture Cheat Sheet: Cloud Characteristics & Polyglot Design](./images/architecture-and-design/02-pca-service-selection-cheat-sheet.png)
*Visual Bridge: Connects the service abstraction spectrum in Visual 01 to the 5 NIST cloud pillars and the Polyglot Architecture compass for end-to-end PCA system design.*

```mermaid
flowchart LR
    A["Business / Workload Requirement"] --> B{"Turnkey End-User App?"}
    B -->|Yes| C["SaaS (Google Workspace)"]
    B -->|No| D{"Need OS/Kernel Control or Lift-and-Shift VM?"}
    D -->|Yes| E["IaaS (Compute Engine)"]
    D -->|No| F{"Containerized Microservice or Event-Driven?"}
    F -->|Yes| G["Serverless (Cloud Run / Cloud Run functions)"]
    F -->|No| H["PaaS (App Engine)"]
```

## 4. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT use Compute Engine (IaaS) for stateless web APIs or event-driven glue when the prompt asks to "minimize operational overhead" or "pay only for active usage."** IaaS bills for allocated capacity and forces OS/patching management—choose `Cloud Run` or `Cloud Run functions` instead.
- **Do NOT treat Cloud Migration as "Wave 2 Virtualization Only."** Lifting legacy VMs as-is solves immediate exit deadlines, but failing to modernize toward automated Wave 3 managed/containerized services leaves elasticity and TCO gains on the table.
- **Do NOT force a monolithic single-tier design:** Trying to serve media assets, global ACID orders, and analytical BI from one tier violates the **Polyglot Rule**—map each access pattern to its native managed service (see [Storage & Databases](./storage-and-databases.md)).
- **Do NOT confuse PaaS vs. Serverless:** PaaS (`App Engine`) binds code to platform libraries with managed app hosting; Serverless (`Cloud Run` / `Cloud Run functions`) completely eliminates server configuration with pure pay-as-you-go execution for containers or event-driven functions.

## 5. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** *Modernize legacy on-prem media pipelines with minimal ops* → Wave 3 polyglot architecture combining `Cloud Run functions` (event-driven transcoding/metadata), `GKE`, `Cloud Storage`, and `BigQuery`.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Handle unpredictable seasonal e-commerce traffic spikes without paying for idle peak capacity* → Elastic Serverless/Managed compute (`Cloud Run` / `GKE`) over static IaaS provisioning.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *Unify fragmented on-prem manufacturing & dealer IT silos* → Cloud-native polyglot architecture pairing serverless frontends with managed IoT/analytics pipelines.
- **Cross-Domain Links:** Pair this architectural foundation with [Networking & Hybrid](./networking-and-hybrid.md) for edge/hybrid connectivity and [Storage & Databases](./storage-and-databases.md) for polyglot data-tier selection.

### 60-Second Scenario Drill (Active Recall)

<details>
<summary><strong>Q1:</strong> A team needs to run containerized HTTP microservices with spiky daytime traffic, zero overnight traffic, and minimal infrastructure ops. Compute Engine MIGs vs. Cloud Run?</summary>

**Answer:** **Cloud Run (Serverless)** — Pure pay-as-you-go scaling to zero with zero OS patching or server configuration; Compute Engine (IaaS) bills for allocated VM capacity and adds OS maintenance overhead.
</details>

<details>
<summary><strong>Q2:</strong> A legacy enterprise application requires a specific custom Linux kernel module and third-party license tied to the OS. Which service model fits?</summary>

**Answer:** **IaaS (`Compute Engine`)** — Serverless and PaaS abstract away the OS and kernel; only IaaS grants full OS/kernel control for lift-and-shift or custom-kernel requirements.
</details>

<details>
<summary><strong>Q3:</strong> An architect proposes storing raw video uploads, global e-commerce checkout records, and executive BI dashboards in a single relational database to "keep architecture simple." What PCA principle does this violate?</summary>

**Answer:** **The Polyglot Persistence Rule** — Purpose-built managed stores (`Cloud Storage` for BLOBs, `Cloud SQL`/`Spanner` for OLTP, `BigQuery` for OLAP) outperform and outscale a forced single-store monolith at lower operational cost.
</details>
