---
title: Case Studies Side-by-Side Cheat Sheet
domain: Quick-Recall Overview
order: 1
examWeight: High
tags: [case-studies, altostrat-media, cymbal-retail, ehr-healthcare, knightmotives-automotive, cheat-sheet, executive-tie-breakers]
groundedIn: [Official PCA Case Study PDFs]
summary: Side-by-side quick-recall cheat sheet comparing all 4 official Google Cloud PCA case studies across Existing Technical Environment, Business vs. Technical Requirements, and Executive Statement tie-breakers.
---

# PCA Case Studies — Side-by-Side Quick-Recall Cheat Sheet

## 1. TL;DR, Visual Cheat Sheets & Hard Numbers

> [!TIP]
> **PCA Shortcut:** On exam day, Google tests **2 of these 4 case studies** (~20–30% of your score). Whenever two Google Cloud architectures both look technically valid, **break the tie using that company's Executive Statement**, then verify you did not violate an immovable on-premises constraint or hard target.

![PCA Case Studies Side-by-Side Comparison — Environment and Requirements](./images/01-case-studies-env-and-requirements.png)
*Part 1: Side-by-side comparison of Existing Technical Environment (bottlenecks, SPOFs, on-premises dependencies, compliance scope) and Business vs. Technical Requirements across all 4 official PCA case studies.*

![PCA Case Studies Side-by-Side Comparison — Executive Tie-Breakers and Stack](./images/02-case-studies-executive-tiebreakers.png)
*Part 2: Executive Statement 50/50 exam tie-breakers, signature Google Cloud architecture stack, and the #1 distractor trap to eliminate for each case study.*

### Hard Numbers, Deadlines & Non-Negotiables Strip

| Anchor | Altostrat Media | Cymbal Retail | EHR Healthcare | KnightMotives Automotive |
| :--- | :--- | :--- | :--- | :--- |
| **Hard Quantitative Target** | **24/7** natural-language user support; optimize Cloud Storage costs | Cut **call-center staffing** & **DC hosting** costs | **Minimum 99.9% availability** on all customer-facing systems; reduce latency | Unified in-vehicle AI UX across all models **within 5 years** |
| **Immovable / Legacy Constraint** | On-prem content **ingestion & archival** *(slated for near-future migration)* | Legacy **SFTP** & batch ETL; **MySQL, MS SQL Server, Redis, MongoDB** silos | Legacy on-prem **insurer file & API integrations stay on-prem for years** *(no move plan now)*; **1 colo DC lease expiring soon** | Outdated **mainframe** (supply chain) & **ERP**; **dealers have $0 budget for new hardware** |
| **Mandatory Gate / Compliance** | Harmful content detection + **auditable, explainable AI** | **Human-in-the-Loop (HITL) UI** before catalog updates; retail data compliance | Multi-national **healthcare regulatory compliance** + **log retention** | **Past data breaches**; **EU data protection (GDPR)**; launch autonomous driving first in **favorable regulatory regions** |
| **Executive Tie-Breaker** | **Reliability + cost management** + GenAI growth | **Digital Commerce GenAI** automation, speed & cross-channel consistency | **One scalable, resilient multi-environment platform** (stop config-drift & spike outages) | **Safety & saving lives** (AI beats national safety stats) + consistent UX across all models |

---

## 2. Side-by-Side Comparison Matrix

### 2A. Existing Technical Environment (Bottlenecks, SPOFs, On-Prem & Compliance)

| Dimension | Altostrat Media | Cymbal Retail | EHR Healthcare | KnightMotives Automotive |
| :--- | :--- | :--- | :--- | :--- |
| **Current Cloud / Hosting** | Already on Google Cloud: **GKE**, **Cloud Storage**, **BigQuery**, **Cloud Run functions** | Mix of on-premises and cloud; **Kubernetes clusters**; custom web app querying RDBMS | Multiple **colocation data centers** (**1 lease expiring soon**); recently containerized web apps on **Kubernetes** | Largely **on-premises** with some apps on major cloud platforms |
| **Databases & Data Stores** | Cloud Storage (audio, video, docs) + BigQuery | **MySQL, Microsoft SQL Server, Redis, MongoDB** (fragmented silos) | **MySQL, Microsoft SQL Server, Redis, MongoDB** | Siloed corporate data; obsolete AI infrastructure |
| **On-Prem Dependencies** | Legacy on-prem **content ingestion & archival** (slated to migrate) | Legacy **SFTP file transfers** and **ETL batch processing** with on-prem | Legacy **file- and API-based insurer integrations** on-prem (**no plan to upgrade or move now**) | **Outdated mainframe** (supply chain) & **outdated ERP** (blocks promos/discounts) |
| **Bottlenecks & SPOFs** | Mixed Cloud Monitoring + Prometheus with **email-only alerts**; split Google Identity + 3rd-party IdPs | Manual, error-prone catalog updates; **IVR → call-center agents manually keying orders**; Grafana, Nagios, Elastic | Scattered open-source monitoring + **email alerts often ignored**; **Microsoft Active Directory**; misconfigurations & traffic-spike outages | Unreliable **online build-to-order** system; multiple fragmented vehicle codebases (BEV ahead, Hybrid/ICE lagging); **$0 dealer hardware budget**; poor **plant-to-HQ** & **rural vehicle connectivity** |
| **Compliance & Risk Scope** | Detect/filter harmful content; **auditable & explainable AI** | Secure customer & virtual-agent data under **industry regulations** | Multi-national **healthcare regulatory compliance** (medical offices, hospitals, insurers) | **Past data breaches**; **European Union (EU) data protection**; evolving **autonomous vehicle regulations** |

### 2B. Business vs. Technical Requirements (Targets, SLAs, Regulations & Cost Caps)

| Dimension | Altostrat Media | Cymbal Retail | EHR Healthcare | KnightMotives Automotive |
| :--- | :--- | :--- | :--- | :--- |
| **SLAs, Latency & Scale Targets** | **24/7** natural-language support; scalable, performant **Kubernetes both on-prem & cloud** | Handle extensive, fast-growing catalog without hurting UX or performance | **Minimum 99.9% availability** for customer-facing systems; **reduce latency** globally; dynamic scaling & provisioning | Consistent AI UX across **all models within 5 years**; real-time **rural AI & telemetry connectivity**; plant-to-HQ network upgrades |
| **Core Business & AI Goals** | GenAI recommendations, **automated summaries**, **NLP + computer vision metadata**, dynamic pricing & virality | GenAI **product attributes & image variations** (color, bg, text overlay); **Discovery AI** conversational commerce (web + mobile) | **Onboard new insurers fast**; **healthcare trend reports & ML predictions** on provider data | **Monetize corporate data** to fund AI; robust **autonomous driving simulation**; reliable **build-to-order**, CRM & dealer tools |
| **Cost & Ops Mandates** | **Optimize Cloud Storage costs** for growing media; modernize container CI/CD with a centralized platform; simplify infra ops | **Reduce call-center staffing costs** and **data-center hosting costs**; reduce manual errors & returns | **Decrease infra administration costs**; consistent logging, **log retention**, monitoring & proactive alerting; multi-cluster container CD | Shift global financial priorities via data monetization; **hybrid cloud + gradual legacy replacement**; upskill staff & attract talent; **no new dealer hardware** |
| **Security, Governance & Rollout** | AI-powered **harmful content detection**; **auditable & explainable AI**; secure high-perf hybrid ingestion | Mandatory **Human-in-the-Loop (HITL) UI** for associates to approve/reject/modify AI content; customer data compliance | Maintain **legacy insurer interfaces** connected to both on-prem & cloud via secure high-perf link; regulatory compliance | Comprehensive **security framework**, **incident response plan**, security training; **EU GDPR** compliance; deploy autonomous first in **favorable regulatory regions** |

### 2C. Executive Statement — The 50/50 Exam Tie-Breaker

| Case Study | Executive Statement Essence | How to Break 50/50 Architecture Ties on the Exam |
| :--- | :--- | :--- |
| **Altostrat Media** | Revolutionize content strategy with generative AI for discovery, personalization, loyalty, and revenue — **"Reliability and cost management are our top priorities."** | Pick **managed, cost-controlled Google Cloud AI + Cloud Storage Autoclass/Lifecycle + reliable hybrid Kubernetes (GKE Enterprise) & centralized CI/CD** over expensive bespoke ML clusters or unmonitored pipelines. |
| **Cymbal Retail** | Implement **Generative AI for Digital Commerce** to cut operational costs, speed product onboarding, keep cross-channel accuracy/consistency, and lift conversion. | Pick **Vertex AI Search for Commerce (Discovery AI), Gemini/Imagen catalog automation, event-driven ingestion (replace SFTP), and a mandatory HITL review UI** over manual call-center/batch processes or unchecked AI publishing. |
| **EHR Healthcare** | Stop wasting money and suffering outages from **misconfigurations, traffic spikes, and inconsistent monitoring** across separate environments — move to **one scalable, resilient multi-environment platform**. | Pick **standardized Regional GKE + GKE Enterprise + IaC (Terraform) + Cloud Observability + HA Dedicated/Partner Interconnect** to guarantee **≥ 99.9%** uptime while leaving legacy insurer APIs on-premises. |
| **KnightMotives Automotive** *(CEO Michael Knight)* | **"Committed to enhancing safety and saving lives"** using driving, road, behavioral, and crash data so AI **outperforms national safety statistics** with a consistent experience across all vehicle models. | Pick **safety-grade Vertex AI/simulation, strict EU security/residency (SCC, VPC-SC, Assured Workloads), gradual hybrid modernization (Apigee strangler-fig), and browser/cloud dealer CRM tools** over risky big-bang mainframe rewrites or new dealer hardware. |

---

## 3. When NOT to Use (Case Study Exam Traps)

> [!CAUTION]
> Eliminate these classic case-study distractors immediately when you see them on the PCA exam:

- **Altostrat Media:** Do **NOT** keep email-only alerting, deploy unexplainable black-box AI models, or leave growing archival media in Standard Cloud Storage without **Autoclass / Object Lifecycle Management** cost controls.
- **Cymbal Retail:** Do **NOT** auto-publish generative AI product attributes or images directly to the live catalog **without an associate Human-in-the-Loop (HITL) approval UI**, and do **NOT** retain legacy SFTP batch transfers or manual IVR-to-call-center order entry.
- **EHR Healthcare:** Do **NOT** propose migrating legacy on-premises insurance provider integrations right away (the PDF explicitly states **no plan to upgrade or move them at the current time**), and do **NOT** use zonal GKE or a single non-redundant VPN tunnel (fails **≥ 99.9%** availability).
- **KnightMotives Automotive:** Do **NOT** propose a big-bang mainframe/ERP rip-and-replace or require dealerships to buy new hardware (**dealers have no budget for new equipment**), and do **NOT** overlook **EU data protection (GDPR)** residency or incident response controls after past data breaches.

---

## 4. Official Case Study PDFs & 60-Second Recall Drill

### Open the Official Case Study PDFs
- **[Altostrat Media Official PDF](./pdfs/altostrat_media_case_study.pdf)** — Media & GenAI content platform *(Reliability + Cost + Hybrid K8s + Explainable AI)*
- **[Cymbal Retail Official PDF](./pdfs/cymbal_retail_case_study.pdf)** — Online retailer *(Discovery AI + GenAI Catalog + Mandatory HITL UI + Cut Call-Center/DC Costs)*
- **[EHR Healthcare Official PDF](./pdfs/ehr_healthcare_case_study.pdf)** — Multi-national EHR SaaS *(Expiring Colo Lease + ≥ 99.9% SLA + Keep Legacy Insurer APIs On-Prem + Active Directory)*
- **[KnightMotives Automotive Official PDF](./pdfs/knightmotives_automotive_case_study.pdf)** — Autonomous/BEV/ICE OEM *(Safety CEO Mandate + 5-Yr Unified UX + Mainframe/ERP + $0 Dealer HW + EU GDPR)*

### 60-Second Tie-Breaker Drill (Active Recall)

<details>
<summary><strong>Q1 (Altostrat Media):</strong> Two architectures both deliver AI-generated podcast summaries and media storage—Option A uses custom GPU VMs with Standard Cloud Storage, while Option B uses Vertex AI managed Gemini APIs with Cloud Storage Autoclass and Model Armor. Which wins and why?</summary>

**Answer:** **Option B** — Altostrat's Executive Statement explicitly sets **reliability and cost management as top priorities**, and Technical Requirements demand **Cloud Storage cost optimization** plus **harmful content detection and auditable AI**.
</details>

<details>
<summary><strong>Q2 (Cymbal Retail):</strong> An architect proposes an automated Cloud Run pipeline that uses Gemini and Imagen to write enriched product descriptions and color-swapped images directly into Cymbal's production catalog database upon supplier upload. What critical requirement is violated?</summary>

**Answer:** **Human-in-the-Loop (HITL) Review** — Cymbal's Technical Requirements explicitly require a **UI for associates to review, approve, reject, or modify** generative AI catalog suggestions before updating the product catalog.
</details>

<details>
<summary><strong>Q3 (EHR Healthcare):</strong> Because one colocation lease is expiring, a teammate proposes lifting and shifting EHR's legacy file- and API-based insurance provider integrations into Compute Engine right away alongside GKE. Why should you reject this option?</summary>

**Answer:** **Violates the Existing Technical Environment & Technical Requirements** — EHR explicitly has **no plan to upgrade or move** those legacy on-premises insurer systems right now; instead, build a **secure, high-performance hybrid connection (Dedicated/Partner Interconnect)** so cloud workloads interoperate seamlessly with them.
</details>

<details>
<summary><strong>Q4 (KnightMotives Automotive):</strong> To improve dealer order reliability and technician diagnostics, Option A deploys edge appliances inside every dealership while Option B delivers a cloud-hosted SaaS/browser CRM and build-to-order portal backed by Apigee strangler-fig APIs over the legacy ERP/mainframe. Which wins?</summary>

**Answer:** **Option B** — The PDF explicitly states **dealers have no budget for new equipment**, and IT modernization requires a **hybrid cloud strategy** that gradually modernizes legacy mainframe/ERP systems without a risky big-bang cutover.
</details>
