---
title: Architecture & Cloud Design Foundations
domain: Architecture & Design
order: 1
examWeight: High
tags: [cloud-fundamentals, iaas, paas, serverless, saas, polyglot-architecture, service-models, well-architected-framework, design-principles, decoupling, stateless, sustainability, anti-patterns]
groundedIn: [NotebookLM, Official GCP Docs]
summary: PCA-level decision framework covering cloud service abstraction models (IaaS, PaaS, Serverless, SaaS), polyglot system design, and the Google Cloud Well-Architected Framework (6 pillars, 5 design principles, and architectural anti-patterns).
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
- **Uncover hidden architectural risks & balance competing production trade-offs** → **Google Cloud Well-Architected Review** across all **6 Pillars** (not a compliance checkbox audit)
- **Repeatable, trackable, reversible infra changes & fast feedback loops** → **Infrastructure as Code (`Terraform` / `Infrastructure Manager`)** *(note: `Deployment Manager` is deprecated)*
- **Isolate failures, independent scaling & tech-agnostic microservices** → **Decoupled Architecture (`Pub/Sub` + `Cloud Run` / `Cloud Run functions` / `GKE`)**
- **Horizontal scaling without session affinity & zero-loss instance recovery** → **Stateless Compute + Externalized State (`Cloud SQL`, `Cloud Spanner`, `Firestore`, `Memorystore`, `Cloud Storage`)**
- **Reduce carbon footprint, meet CSR targets & eliminate idle-resource waste** → **Sustainability Pillar (`Carbon Footprint` dashboard + low-carbon regions + serverless/autoscaling)**

### Hard Numbers & Architectural Benchmarks

| Metric / Signal | Exact Exam Distinction | Why It Matters on PCA |
| --- | --- | --- |
| **Cloud Computing Pillars (NIST)** | **5 traits:** On-demand self-service, Remote internet access, Pooled allocation, Rapid elasticity, Usage-based pricing | Frames business-case justification for cloud modernization over on-prem/colocation |
| **Cloud Evolution Waves** | **Wave 1** Colocation → **Wave 2** Virtualized DC → **Wave 3** Automated Container Cloud (GCP) | Explains why lift-and-shift (Wave 2) alone misses Wave 3 elasticity & TCO benefits |
| **Billing Model Split** | **IaaS** = allocated ahead of time · **PaaS/Serverless** = actual usage / pay-as-you-go · **SaaS** = subscription | Eliminates IaaS distractors on spiky workloads asking to avoid idle capacity spend |
| **Well-Architected Framework** | **6 Pillars · 5 Business Outcomes · 5 Core Principles · 5 Anti-Patterns** | Anchors PCA trade-off questions balancing HA, zero-trust security, spend control, ops, and sustainability |
| **IaC Tooling Exam Cutoff** | **`Terraform` / `Infrastructure Manager`** (`Deployment Manager` is deprecated) | Eliminates outdated Deployment Manager distractors on "repeatable, reversible IaC" questions |
| **Discount Scope (CUD vs. SUD)** | **CUDs** (committed spend/resources) · **SUDs** (select families only: `N1`/`N2`/`N2D`/`C2`/`M1`/`M2`; **not** `E2`/`C3`/`N4`) | Prevents picking SUDs on modern machine families where Sustained Use Discounts do not apply |

![Cloud Evolution & GCP Service Abstraction Spectrum](./images/architecture-and-design/01-cloud-evolution-and-service-models.png)
*Visual Bridge: Maps the three waves of cloud infrastructure evolution directly onto Google Cloud's service abstraction spectrum so you can instantly anchor every PCA "minimize operational overhead" question.*

## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)

> [!NOTE]
> **Study Mode Section (Auto-Hidden in Exam Mode `E`):** Covers foundational cloud concepts and detailed per-model notes from basics upward. Press **`E`** anytime to hide this section for a pure exam quick refresher.

### 2A. Core Building Blocks (What Is What)

| Concept / Service | 1-Line Definition & Role | Progressive Layer |
| --- | --- | --- |
| **Cloud Computing (5 NIST Pillars)** | On-demand self-service, broad remote internet access, pooled allocation, rapid elasticity, and usage-based pricing. | Foundation |
| **Colocation (Wave 1)** | Renting physical data center space/power instead of buying real estate, while still owning and managing all hardware. | Foundation |
| **Virtualized DC (Wave 2)** | Virtualizing servers, CPUs, disks, and load balancers into software-defined resources that remain user-configured and user-maintained. | Foundation |
| **Automated Container Cloud (Wave 3)** | Google Cloud's fully automated, elastic platform built on automated services and scalable data that provisions infrastructure automatically. | Intermediate |
| **IaaS (`Compute Engine`)** | Raw virtualized compute, storage, and networking (VMs) billed for allocated capacity with full OS/infrastructure control. | Intermediate |
| **PaaS (`App Engine`)** | Managed platform binding application code to runtime libraries so teams focus on app logic and pay for actual resource usage. | Intermediate |
| **Serverless (`Cloud Run`, `Cloud Run functions`)** | Zero-server-config execution for containerized microservices or event-driven code with pure pay-as-you-go scaling. | Advanced |
| **SaaS (`Google Workspace`)** | Entire cloud-based application stack consumed over the internet on a subscription with zero local install or infra ops. | Advanced |
| **Polyglot Architecture** | Combining multiple purpose-built managed GCP services across compute, networking, and storage rather than forcing one tier to do everything. | Advanced |
| **Well-Architected Framework** | Role-based architectural blueprint across 6 pillars for designing, building, and operating secure, resilient, high-performing, cost-effective, and sustainable workloads. | Foundation |
| **Well-Architected Review** | Structured workload health check across all 6 pillars (distilled from Google's global-scale operations) to uncover hidden risks and balance trade-offs. | Intermediate |
| **Infrastructure as Code (`Terraform` / `Infrastructure Manager`)** | Programmatic infrastructure definition for repeatable, trackable, reversible, and consistent deployments (`Deployment Manager` is deprecated). | Intermediate |
| **Decoupled Architecture (`Pub/Sub`, `Cloud Run`, `GKE`)** | Splitting applications into smaller, independent services to isolate failures, scale independently, and pick best-fit tech stacks. | Advanced |
| **Stateless Architecture + Externalized State** | Keeping compute free of client session data and persisting shared state in managed databases (`Cloud SQL`, `Spanner`, `Firestore`), caches (`Memorystore`), or object storage (`Cloud Storage`). | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Why Cloud Computing Exists:** Moves enterprises from rigid hardware procurement (**Wave 1 Colocation**) and manual virtual infrastructure (**Wave 2 Virtualized DC**) into automated, elastic cloud platforms (**Wave 3 — Google Cloud**).
2. **Choosing Your Abstraction Layer:** Every move right along **IaaS → PaaS → Serverless → SaaS** trades low-level OS/infrastructure control for lower operational burden and tighter pay-for-use billing.
3. **Assembling Production PCA Systems:** Modern enterprise architectures apply the **Polyglot Rule**—pairing serverless/managed compute with purpose-built [Storage & Databases](./storage-and-databases.md) and [Networking & Hybrid](./networking-and-hybrid.md) connectivity.
4. **Operationalizing Production Maturity (Well-Architected Framework):** Moving beyond fast initial deployment (hours) to full-lifecycle maturity shifts teams from ad-hoc one-off setups to a cohesive blueprint balancing **6 pillars** (Operational Excellence, Security/Privacy/Compliance, Reliability, Cost, Performance, Sustainability) for **5 measurable business outcomes**.
5. **Engineering for Scale & Longevity (5 Design Principles):** Sustainable cloud systems embed **Design for Change (IaC)**, **Comprehensive Documentation**, **Fully Managed Simplicity**, **Component Decoupling**, and **Stateless Compute** while actively eliminating the **5 classic architectural anti-patterns**.

### 2C. Detailed Service Breakdowns (Study Reference)

- **NIST Cloud Computing Characteristics (Foundation):**
  - *On-demand & self-service:* Provision compute/storage without human intervention from the provider.
  - *Remote internet access:* Accessible from anywhere over standard network protocols.
  - *Pooled allocation:* Provider allocates shared multi-tenant infrastructure dynamically from a pool.
  - *Elasticity:* Resources scale up and down rapidly to match demand.
  - *Usage-based pricing:* Pay only for what you consume, or reserve capacity as you go.
- **Google Cloud Well-Architected Framework & Business Outcomes (Foundation):**
  - *Production Maturity & Competing Demands:* Balances high availability at peak traffic, zero-trust security boundaries, cloud spend control, and sustainability targets across the full workload lifecycle.
  - *Cohesive Blueprint vs. One-Off Setups:* Replaces localized ad-hoc setups with unified decisions supporting ecosystem-wide stability, efficiency, and governance.
  - *5 Strategic Business Outcomes:*
    1. **Culture of architectural best practices:** Common language across cross-functional teams (finance to engineering) defining what "good" looks like.
    2. **System quality & innovation capabilities:** Resilient, easier-to-change systems accelerate time-to-market and product quality.
    3. **Risk mitigation & compliance adherence:** Proactive security and reliability cut costly breaches/downtime, meet global regulations, and preserve customer trust.
    4. **Streamlined operations & reduced TCO:** Easier lifecycle management cuts spend and reclaims engineering hours lost to manual toil.
    5. **Environmental responsibility:** Meets CSR goals, lowers carbon footprint, prepares for environmental reporting, and strengthens eco-conscious brand reputation.
- **IaaS — Compute Engine (Intermediate):** Mirrors physical data centers virtually (raw VMs, disks, VPC networking). You pay for capacity allocated ahead of time and retain full control over OS, kernels, patching, and guest configuration.
- **PaaS — App Engine (Intermediate):** Binds application code directly to platform libraries that handle underlying infrastructure access. Billing tracks resources actually used, letting developers focus on application logic.
- **The Six Pillars of the Well-Architected Framework (Intermediate):**
  - *Pillar 1 — Operational Excellence:* Automation (deployments, configs, ops tasks), monitoring & logging for deep health visibility, clear incident/problem management processes, and continuous improvement reviews.
  - *Pillar 2 — Security, Privacy, and Compliance:* IAM (who can do what), data protection (encryption at rest and in transit), network security (isolation/protection), regulatory compliance, and proactive threat detection & response.
  - *Pillar 3 — Reliability:* High Availability (HA) for single-component failures, Disaster Recovery (DR) for large-scale disruptions, scalability under varying loads, fault tolerance, and managed services with built-in redundancy/failover.
  - *Pillar 4 — Cost Optimization:* Cost visibility, right-sized resource efficiency, pricing models (Committed Use Discounts `CUDs` and Sustained Use Discounts `SUDs` — *exam note: SUDs apply only to select families like `N1`/`N2`/`N2D`/`C2`/`M1`/`M2`, not newer `E2`/`C3`/`N4`*), autoscaling/lifecycle automation, and financial governance (budgets & alerts).
  - *Pillar 5 — Performance Optimization:* Appropriate resource selection (machine types, storage, network), data optimization (DB tuning & caching), CDNs for global delivery, specialized hardware (GPUs/TPUs), and continuous performance monitoring.
  - *Pillar 6 — Sustainability:* Emissions tracking via the `Carbon Footprint` dashboard, code/infra energy efficiency, deploying in low-carbon regions, and serverless/autoscaling architectures that consume energy only when needed.
- **Serverless — Cloud Run & Cloud Run functions (Advanced):** Eliminates server configuration and infrastructure management entirely. `Cloud Run` runs containerized microservices; `Cloud Run functions` runs event-driven code—both on pure pay-as-you-go billing.
- **SaaS — Google Workspace (Advanced):** Delivers complete end-user software (Gmail, Docs, Drive) over the internet via subscription with zero local installation or infrastructure management.
- **The Five Well-Architected Design Principles (Advanced):**
  - *Design for Change:* Embrace frequent small iterations, establish fast feedback loops, implement IaC via `Terraform` / `Infrastructure Manager` *(Deployment Manager is deprecated)* for repeatable/reversible rollouts, and automate testing, deployment, and ops.
  - *Document Architecture Comprehensively:* Maintain living docs alongside system changes (not just for compliance) to establish a common language, preserve past design context, accelerate onboarding, and improve incident response clarity.
  - *Simplify Designs & Prioritize Fully Managed Services:* Prefer `Cloud Run`, `Cloud SQL`, `BigQuery`, and `Firestore` so Google handles patching, scaling, and maintenance—accelerating feature delivery and lowering operational/security risk.
  - *Decouple Architectural Components:* Break systems into independent parts using `Pub/Sub` (async messaging), `Cloud Run` / `Cloud Run functions` (independent services), and `GKE` (microservices) to isolate failures, deploy/scale independently, and stay technology-agnostic.
  - *Implement Stateless Architectures:* Never store client state on compute instances; every request carries full context for horizontal scaling without session affinity, zero-loss crash tolerance, and rapid recovery. Externalize persistent/shared state to `Cloud SQL`, `Cloud Spanner`, `Firestore`, `Memorystore`, or `Cloud Storage`.

## 3. Decision Matrices & Trade-Offs (Basics → Advanced)

### 3A. Cloud Service Abstraction Models

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **IaaS (`Compute Engine`)** | Lift-and-shift legacy apps, custom OS/kernel tuning, specialized VM appliances, BYOL licensing | Pay for resources **allocated ahead of time**; manual or MIG-based elasticity | Customer owns OS patching, guest firewall, HA topology (Regional MIGs) | Only pick when the prompt requires OS/kernel access or legacy VM migration—otherwise it's an ops-overhead distractor |
| **PaaS (`App Engine`)** | Standard web apps & APIs binding code to managed platform libraries without managing VMs | Pay for resources **actually used**; automatic scaling managed by platform | Google manages OS, runtime patching, and underlying infra resilience | Strong for rapid app delivery; on modern PCA questions, compare against `Cloud Run` for container portability |
| **Serverless (`Cloud Run`, `Cloud Run functions`)** | Containerized HTTP microservices (`Cloud Run`) and single-purpose event-driven glue (`Cloud Run functions`) | Pure **pay-as-you-go**; rapid elasticity down to zero; eliminates server config entirely | Fully managed infra, automatic TLS, IAM-native invocation, zero OS patching | **Default PCA winner** for "minimize operational overhead" + "spiky/unpredictable traffic" + container/event workloads |
| **SaaS (`Google Workspace`)** | Email, docs, collaboration, turnkey enterprise apps consumed directly over the internet | Subscription / per-seat end-user licensing; zero infrastructure sizing | Provider manages full stack; customer governs identity, access, and data sharing | Never build custom IaaS/PaaS infrastructure when a turnkey SaaS/managed capability already solves the business need |

### 3B. Google Cloud Well-Architected Framework — The 6 Pillars

| Pillar | Primary Objective | Core Mechanisms & GCP Capabilities | Key Trade-Off / Balance | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **1. Operational Excellence** | Smooth, consistent delivery of business value | Automation, deep monitoring & logging, incident/problem management, continuous improvement | Upfront automation investment vs. eliminating manual toil | Eliminate "human middleware" for scaling/failover; aim for self-healing systems |
| **2. Security, Privacy & Compliance** | Maximize data/workload security & regulatory adherence | IAM, encryption at rest & in transit, network isolation, compliance controls, threat detection/response | Strict zero-trust controls vs. developer friction | Built proactively across every layer—prevents costly breaches and preserves trust |
| **3. Reliability** | Perform intended functions consistently & recover rapidly | HA (single-component failure), DR (large-scale disruption), scalability, fault tolerance, managed services | Higher redundancy & multi-region spend vs. downtime risk | Prefer managed services with built-in redundancy/failover over DIY clustering |
| **4. Cost Optimization** | Maximize business ROI through efficient spend | Cost visibility, right-sizing, CUDs/SUDs, autoscaling/lifecycle automation, budgets & alerts | Discount lock-in / tight sizing vs. peak headroom | **SUD trap:** SUDs apply only to `N1`/`N2`/`N2D`/`C2`/`M1`/`M2`—not `E2`/`C3`/`N4` |
| **5. Performance Optimization** | Tune resources for optimal app & user experience | Machine/storage/network selection, DB tuning & caching, Cloud CDN, GPUs/TPUs, perf monitoring | Higher-tier compute/accelerators vs. cost & energy | Measure continuously ("if you can't measure it, you can't optimize it") |
| **6. Sustainability** | Minimize environmental impact & carbon emissions | `Carbon Footprint` dashboard, energy-efficient code/infra, low-carbon regions, serverless/autoscaling | Low-carbon region selection vs. user latency & data residency | Serverless/autoscaling + lifecycle cleanup cut both **cloud bills** and **carbon waste** |

### 3C. Well-Architected Design Principles & GCP Realization

| Design Principle | Core Architectural Goal | Key GCP Services & Practices | Operational / Business Benefit | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Design for Change** | Adapt gracefully without rigid bottlenecks | `Terraform` / `Infrastructure Manager` (IaC), frequent small iterations, fast feedback loops, CI/CD automation | Repeatable, trackable, reversible, consistent deployments | Reject `Deployment Manager` (deprecated) in favor of Terraform / Infrastructure Manager |
| **Document Architecture** | Living shared context across engineering & ops | Shared standards, decision logs, runbooks maintained alongside system changes | Faster onboarding, informed decisions, clearer incident troubleshooting | Documentation is for **collaboration & operations**, not merely compliance checklists |
| **Simplify & Prefer Managed** | Focus engineering on business differentiation | `Cloud Run`, `Cloud SQL`, `BigQuery`, `Firestore` (Google handles patching, scaling, maintenance) | Lower ops burden, faster delivery, built-in security/reliability | Balance managed convenience with **portability** (e.g., containers) to avoid excessive lock-in |
| **Decouple Components** | Independent microservices & failure isolation | `Pub/Sub` (async messaging), `Cloud Run` / `Cloud Run functions`, `GKE` | Prevents cascading failures; independent deploy, scale & tech stacks | Use `Pub/Sub` whenever a prompt asks to absorb spikes or isolate downstream outages |
| **Stateless Architecture** | Compute carries zero client session data | Stateless `Cloud Run`/`GKE`/MIGs + external state in `Cloud SQL`, `Spanner`, `Firestore`, `Memorystore`, `Cloud Storage` | Seamless horizontal scaling (no sticky sessions) & zero-loss crash recovery | Any prompt mentioning "session affinity breaks autoscaling" → externalize state to `Memorystore` |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Ops vs. Control Trade-off:** Every step left toward IaaS increases **customer operational burden** (OS patching, capacity planning, idle-resource cost). Every step right toward Serverless reduces ops and idle spend, at the trade-off of less low-level OS/infrastructure customization.
> - **Modernization vs. Lift-and-Shift:** Wave 2 lift-and-shift meets tight data-center exit deadlines, but PCA "optimize cost and operational efficiency" questions favor Wave 3 container/serverless modernization.
> - **Well-Architected Review ≠ Compliance Audit:** A Well-Architected Review is a structured health check across all 6 pillars to uncover hidden risks and balance competing trade-offs—not a pass/fail regulatory checkbox exercise.
> - **Managed Services vs. Portability:** Prioritize fully managed services to cut toil, while preserving workload portability (e.g., standard containers on `Cloud Run`/`GKE`, open IaC with `Terraform`) to avoid excessive vendor lock-in.
> - **Polyglot Architecture Rule:** Production GCP architectures combine purpose-built services across [Storage & Databases](./storage-and-databases.md) and [Networking & Hybrid](./networking-and-hybrid.md).

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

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

![Google Cloud Well-Architected Framework: 6 Pillars, 5 Principles & Anti-Patterns](./images/architecture-and-design/03-well-architected-framework-blueprint.png)
*Visual Bridge: Translates the service abstraction choices above into full-lifecycle production maturity—connecting the 6 Well-Architected Pillars, 5 Core Design Principles, and 5 Anti-Patterns to eliminate on the PCA exam.*

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT use Compute Engine (IaaS) for stateless web APIs or event-driven glue when the prompt asks to "minimize operational overhead" or "pay only for active usage."** IaaS bills for allocated capacity and forces OS/patching management—choose `Cloud Run` or `Cloud Run functions` instead.
- **Do NOT treat Cloud Migration as "Wave 2 Virtualization Only."** Lifting legacy VMs as-is solves immediate exit deadlines, but failing to modernize toward automated Wave 3 managed/containerized services leaves elasticity and TCO gains on the table.
- **Do NOT force a monolithic single-tier design:** Trying to serve media assets, global ACID orders, and analytical BI from one tier violates the **Polyglot Rule**—map each access pattern to its native managed service (see [Storage & Databases](./storage-and-databases.md)).
- **Do NOT confuse PaaS vs. Serverless:** PaaS (`App Engine`) binds code to platform libraries with managed app hosting; Serverless (`Cloud Run` / `Cloud Run functions`) completely eliminates server configuration with pure pay-as-you-go execution for containers or event-driven functions.
- **Anti-Pattern — Excessive Vendor Lock-in:** Do NOT over-rely on tightly coupled proprietary services without considering portability when multi-cloud or future migration is a requirement; balance managed service benefits with portable patterns (containers, open IaC).
- **Anti-Pattern — Idle Resources & Carbon Waste:** Do NOT leave unused compute instances or orphaned storage volumes running—it inflates cloud spend and directly violates the **Sustainability** pillar; enforce automated lifecycle management, autoscaling/serverless, and regular resource audits.
- **Anti-Pattern — The Human Middleware Trap:** Do NOT rely on manual human intervention for critical scaling or failover operations—it adds toil and spikes human-error risk during outages, violating **Operational Excellence**; build automated, self-healing systems instead.
- **Anti-Pattern — Hard-Coded Assumptions:** Do NOT lock applications to a single specific region or fixed resource set—it violates **Design for Change** and blocks shifting workloads to cheaper or lower-carbon regions.
- **Anti-Pattern — Observability Gaps:** Do NOT rely solely on coarse up/down server checks—without granular logging and performance metrics, cost spikes and latency regressions go undiagnosed (*"if you can't measure it, you can't optimize it"*).
- **Do NOT confuse a Well-Architected Review with a Compliance Checkbox Audit:** A Well-Architected Review evaluates architectural health and balances competing trade-offs across all 6 pillars rather than ticking static compliance boxes.

## 6. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** *Modernize legacy on-prem media pipelines with minimal ops* → Wave 3 polyglot, decoupled architecture (`Pub/Sub`, `Cloud Run functions`, `GKE`, `Cloud Storage`, `BigQuery`) prioritizing managed services and stateless scaling.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Handle unpredictable seasonal e-commerce traffic spikes without paying for idle peak capacity* → Elastic Serverless/Managed compute (`Cloud Run` / `GKE`) with externalized state (`Memorystore`/`Cloud SQL`), eliminating idle-resource waste and human middleware.
- **[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf):** *Enforce strict healthcare privacy/compliance while automating legacy manual operations* → Security/Privacy/Compliance + Operational Excellence pillars using IaC (`Terraform`), automated CI/CD, deep observability, and managed HA services.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *Unify fragmented on-prem manufacturing & dealer IT silos* → Cohesive Well-Architected blueprint pairing decoupled microservices (`Pub/Sub` + `GKE`/`Cloud Run`) with managed analytics and low-carbon/cost-optimized regions.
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

<details>
<summary><strong>Q4:</strong> During traffic surges, an on-call engineer manually provisions extra VMs and runs failover scripts, causing frequent configuration drift and outage delays. Which anti-pattern is this, and how does the Well-Architected Framework fix it?</summary>

**Answer:** **The Human Middleware Trap** — Fix via **Operational Excellence** and **Design for Change**: codify infrastructure with `Terraform` / `Infrastructure Manager` (not deprecated `Deployment Manager`) and automate scaling/failover into self-healing managed services.
</details>

<details>
<summary><strong>Q5:</strong> A web tier stores user shopping carts in local VM memory, forcing sticky sessions and causing lost carts whenever an instance crashes during autoscaling. What Well-Architected principle solves this?</summary>

**Answer:** **Stateless Architecture with Externalized State** — Keep compute stateless (`Cloud Run` / `GKE` / MIGs) so any instance can serve any request without session affinity, and externalize session/persistent state to `Memorystore`, `Firestore`, `Cloud SQL`, or `Cloud Spanner`.
</details>

<details>
<summary><strong>Q6:</strong> A company wants to cut both cloud spend and corporate carbon emissions for a batch-and-API workload currently hardcoded to a single high-carbon region with always-on `E2` VMs. Which Well-Architected levers apply, and why won't SUDs help?</summary>

**Answer:** **Sustainability + Cost Optimization + Design for Change** — Remove hard-coded region assumptions to run in low-carbon regions (tracked via the `Carbon Footprint` dashboard), migrate spiky workloads to serverless/autoscaling (`Cloud Run`) to eliminate idle carbon waste, and use **CUDs** rather than **SUDs** (SUDs do not apply to `E2`/`C3`/`N4` machine families).
</details>
