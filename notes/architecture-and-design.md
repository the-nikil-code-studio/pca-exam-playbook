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

## 1. TL;DR & Exam Signals

> [!TIP]
> **PCA Shortcut:** Always default to the **highest managed abstraction** (Serverless → PaaS → Managed Containers → IaaS) that satisfies the prompt's technical, latency, and compliance constraints—only drop down to Compute Engine (IaaS) when OS/kernel control, custom licensing, or lift-and-shift is explicitly required.

- **Minimal ops, pure code / containerized microservices, pay-as-you-go, scale to zero** → **Serverless (`Cloud Run` / `Cloud Run functions`)**
- **Managed app runtime binding code to platform libraries, pay for actual resource usage** → **PaaS (`App Engine`)**
- **Full OS/kernel/network control, lift-and-shift VMs, pay for allocated capacity** → **IaaS (`Compute Engine`)**
- **End-user productivity or turnkey business software over the internet (subscription, zero infra)** → **SaaS (`Google Workspace`)**
- **Complex enterprise system mixing media, transactions, real-time state, and analytics** → **Polyglot Architecture** (combine purpose-built GCP services rather than forcing one store/tier)

![Cloud Evolution & GCP Service Abstraction Spectrum](./images/architecture-and-design/01-cloud-evolution-and-service-models.png)
*Visual Bridge: Maps the three waves of cloud infrastructure evolution directly onto Google Cloud's service abstraction spectrum so you can instantly anchor every PCA "minimize operational overhead" question.*

## 2. Decision Matrix / Comparison Table

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **IaaS (`Compute Engine`)** | Lift-and-shift legacy apps, custom OS/kernel tuning, specialized VM appliances, BYOL licensing | Pay for resources **allocated ahead of time**; manual or MIG-based elasticity | Customer owns OS patching, guest firewall, HA topology (Regional MIGs) | Only pick when the prompt requires OS/kernel access or legacy VM migration—otherwise it's an ops-overhead distractor |
| **PaaS (`App Engine`)** | Standard web apps & APIs binding code to managed platform libraries without managing VMs | Pay for resources **actually used**; automatic scaling managed by platform | Google manages OS, runtime patching, and underlying infra resilience | Great for rapid app delivery; on modern PCA questions, compare carefully against `Cloud Run` for container portability |
| **Serverless (`Cloud Run`, `Cloud Run functions`)** | Containerized HTTP microservices (`Cloud Run`) and single-purpose event-driven glue (`Cloud Run functions`) | Pure **pay-as-you-go**; rapid elasticity down to zero; eliminates server config entirely | Fully managed infra, automatic TLS, IAM-native invocation, zero OS patching | **Default PCA winner** for "minimize operational overhead" + "spiky/unpredictable traffic" + container/event workloads |
| **SaaS (`Google Workspace`)** | Email, docs, collaboration, turnkey enterprise apps consumed directly over the internet | Subscription / per-seat end-user licensing; zero infrastructure sizing | Provider manages full stack; customer governs identity, access, and data sharing | Never build custom IaaS/PaaS infrastructure when a turnkey SaaS/managed capability already solves the business need |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Cloud Computing 5 Pillars (NIST Signals):** Exam scenarios justify cloud migration through **on-demand self-service**, **broad remote internet access**, **pooled resource allocation**, **rapid elasticity** (scale up/down automatically), and **usage-based pricing** (pay for what you use or reserve as you go).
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

## 5. Case Study & Real-World Links

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** Modernizes legacy on-premises media ingestion into Wave 3 automated cloud services—combining event-driven `Cloud Run functions` (transcoding/metadata), managed containers (`GKE`), `Cloud Storage`, and `BigQuery` in a polyglot architecture.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** Replaces manual, high-maintenance on-premises retail stacks with elastic serverless/managed tiers (`Cloud Run` / `GKE`) to absorb seasonal e-commerce traffic spikes without paying for idle peak capacity.
- **[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf):** Balances managed cloud services for operational agility against strict HIPAA compliance boundaries, offloading infrastructure patching to Google while retaining strict data governance.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** Transitions fragmented on-premises manufacturing and dealer IT silos to elastic, globally accessible cloud services combining serverless frontends with polyglot IoT/analytics pipelines.
- **Cross-Domain Links:** Pair this architectural foundation with [Networking & Hybrid](./networking-and-hybrid.md) for edge/hybrid connectivity and [Storage & Databases](./storage-and-databases.md) for polyglot data-tier selection.
