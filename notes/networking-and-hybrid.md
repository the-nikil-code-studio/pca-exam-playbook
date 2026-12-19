---
title: Networking, Edge Delivery & Hybrid Connectivity
domain: Networking & Hybrid
order: 2
examWeight: High
tags: [cloud-dns, cloud-cdn, cdn-interconnect, cloud-vpn, cloud-router, dedicated-interconnect, partner-interconnect, cross-cloud-interconnect, peering]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide covering edge delivery (Cloud DNS, Cloud CDN, CDN Interconnect) and hybrid/multicloud VPC connectivity (Cloud VPN, Peering, Dedicated/Partner/Cross-Cloud Interconnect).
---

# Networking, Edge Delivery & Hybrid Connectivity

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Need **private RFC 1918 VPC connectivity**? Pick `Cloud VPN` (internet OK / backup), `Dedicated Interconnect` (PoP footprint, 10/100 Gbps), `Partner Interconnect` (no PoP or `<10 Gbps`), or `Cross-Cloud Interconnect` (GCP ↔ AWS/Azure/other cloud). Need **public-IP Google services only**? Use Public Internet or `Direct`/`Carrier Peering` (remember: **Peering has NO Google SLA**).

- **Managed global DNS zones/records via Console, CLI, or API with low latency & HA** → **Cloud DNS** *(not `8.8.8.8` Public DNS resolver)*
- **Cache HTTP(S) content at Google's edge to lower latency & offload origin** → **Cloud CDN** *(single checkbox on Application Load Balancer)*
- **Keep existing third-party CDN while serving origin traffic from GCP** → **CDN Interconnect**
- **Encrypted private tunnel over internet + dynamic BGP route exchange (or Interconnect failover)** → **Cloud VPN + Cloud Router**
- **Private high-bandwidth link to on-prem with own/leased PoP colocation (10G/100G, up to 99.99% SLA)** → **Dedicated Interconnect**
- **Private on-prem link without PoP access or needing `<10 Gbps` (50 Mbps–10 Gbps via ISP)** → **Partner Interconnect**
- **Dedicated 10G/100G physical multicloud link between GCP and another cloud provider** → **Cross-Cloud Interconnect**
- **Reach Google Workspace / public-IP GCP services off public internet (no VPC private IPs, no SLA)** → **Direct Peering** (own PoP router) or **Carrier Peering** (via service provider)

### Hard Numbers & SLA Cheat Strip

| Metric / Cutoff | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **Dedicated Interconnect Port Speeds** | **10 Gbps or 100 Gbps** | If prompt asks for `<10 Gbps` (e.g., 500 Mbps–5 Gbps), switch to **Partner Interconnect** |
| **Partner Interconnect Bandwidth** | **50 Mbps – 10 Gbps+** (granular via ISP) | Best fit when no Google PoP colocation footprint exists or `<10 Gbps` is needed |
| **Cross-Cloud Interconnect Speeds** | **10 Gbps or 100 Gbps** | Dedicated multicloud physical circuit between GCP and AWS/Azure/OCI |
| **Interconnect 99.99% SLA Formula** | **4 links across 2 metros × 2 edge domains + 2 regional Cloud Routers + Global Dynamic Routing** | 1 link = **No SLA** · 2 links in 1 metro = **99.9% SLA** · 4 links in 2 metros = **99.99% SLA** |
| **Direct & Carrier Peering SLA** | **No Google SLA** (Public IPs only) | Immediately eliminates Peering for private VPC traffic or SLA-backed production workloads |

![Google Cloud Hybrid & Multicloud Connectivity Decision Tree](./images/networking-and-hybrid/01-hybrid-connectivity-decision-tree.png)
*Visual Bridge: Walks through the exact 3-question PCA hybrid connectivity filter (Private IP? → Internet OK? → PoP Footprint / Multicloud?) to eliminate distractors in seconds.*

## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)

> [!NOTE]
> **Study Mode Section (Auto-Hidden in Exam Mode `E`):** Start here to review foundational networking concepts and detailed per-service behavior from basics upward. Press **`E`** anytime to hide this section for a pure exam quick refresher.

### 2A. Core Building Blocks (What Is What)

| Concept / Service | 1-Line Definition & Role | Progressive Layer |
| --- | --- | --- |
| **Google Public DNS (`8.8.8.8`)** | Free recursive internet DNS resolver for end users translating hostnames to IP addresses—not an authoritative GCP hosting service. | Foundation |
| **Cloud DNS** | Google Cloud's globally redundant, programmable authoritative DNS service for publishing and managing millions of DNS zones and records. | Foundation |
| **Edge Caching / Cloud CDN** | Caching servers at Google's network edge storing HTTP(S) content closer to end users (enabled with 1 checkbox on an External ALB). | Intermediate |
| **CDN Interconnect** | Partner program allowing organizations to keep using existing third-party CDNs with optimized egress from Google Cloud origins. | Intermediate |
| **Cloud VPN** | Encrypted IPsec tunnel over the public internet connecting a GCP VPC to on-premises or other cloud networks. | Intermediate |
| **Cloud Router** | Distributed, managed BGP control plane that dynamically exchanges subnet routes between your VPC and peer networks over VPN/Interconnect. | Intermediate |
| **Google PoP (Point of Presence)** | Physical colocation/edge facility where external networks interconnect directly with Google's global network backbone. | Intermediate |
| **Direct / Carrier Peering** | Public-IP traffic exchange with Google (via your own router at a PoP or via a carrier partner) for public-IP services like Google Workspace (**no Google SLA**). | Advanced |
| **Dedicated Interconnect** | Direct physical 10G/100G private circuit in a Google PoP linking on-premises networks privately to a GCP VPC (up to **99.99% SLA**). | Advanced |
| **Partner Interconnect** | Private on-prem-to-VPC connectivity (50 Mbps–10 Gbps+) provisioned through a supported service provider when a PoP isn't reachable or `<10 Gbps` is needed. | Advanced |
| **Cross-Cloud Interconnect** | Dedicated 10G/100G physical multicloud connection between Google Cloud and another cloud provider for private multicloud VPC connectivity. | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Edge Resolution & Acceleration (Foundation):** End users resolve hostnames via **Cloud DNS** and hit an **External Application Load Balancer**, where a single checkbox enables **Cloud CDN** (or **CDN Interconnect** for third-party CDNs) to serve cached content from Google's edge.
2. **Encrypted Hybrid Baseline (Intermediate):** When on-premises servers need private RFC 1918 connectivity to a VPC and existing internet bandwidth suffices, **Cloud VPN** + **Cloud Router (BGP)** creates an encrypted tunnel with dynamic route exchange.
3. **Enterprise High-Availability Hybrid & Multicloud (Advanced):** When internet performance isn't enough, enterprises move to **Dedicated Interconnect** (own PoP footprint, 10G/100G), **Partner Interconnect** (via ISP, 50M–10G), or **Cross-Cloud Interconnect** (GCP ↔ AWS/Azure), spanning **2 metros × 2 edge domains + Global Dynamic Routing** for a **99.99% SLA**.

### 2C. Detailed Service Breakdowns (Study Reference)

- **Cloud DNS (Foundation):** Built on Google's global infrastructure for low latency, high availability, and cost-effective redundant serving. Fully programmable—publish and manage millions of DNS zones and records through Cloud Console, CLI, or API.
- **Cloud CDN & CDN Interconnect (Intermediate):** Uses Google's edge caches to lower end-user latency, reduce origin load, and cut egress costs. Enabled with a single checkbox after configuring an Application Load Balancer. If you already rely on a third-party CDN, **CDN Interconnect** lets you retain it seamlessly.
- **Cloud VPN + Cloud Router (Intermediate):** Creates encrypted tunnels over the public internet between VPCs and on-prem/external clouds. Pairs with **Cloud Router (BGP)** so new subnets propagate dynamically without manual static route updates; also widely deployed as a backup failover path to Interconnect.
- **Direct & Carrier Peering (Intermediate/Advanced):** Used strictly for **public-IP** Google services (e.g., Google Workspace, public-IP GCP APIs) when standard internet performance is poor. *Direct Peering* requires your own router/colocation in a Google PoP; *Carrier Peering* routes through a service provider partner. Neither provides RFC 1918 private VPC access and **neither includes a Google SLA**.
- **Dedicated, Partner & Cross-Cloud Interconnect (Advanced):**
  - *Dedicated Interconnect:* Direct private physical circuit (10G/100G) in a Google PoP; supports up to **99.99% SLA** with a compliant multi-metro topology. Best when you already have or are willing to lease PoP colocation space.
  - *Partner Interconnect:* Private on-prem-to-VPC link via a supported provider; ideal when a Google PoP is unreachable or `<10 Gbps` is needed. Supports up to **99.99% SLA**, though Google is not responsible for third-party/external provider outages.
  - *Cross-Cloud Interconnect:* Dedicated high-bandwidth physical circuit (10 Gbps or 100 Gbps) between Google Cloud and another cloud provider for multicloud VPC connectivity, encryption options, and reduced operational complexity.

## 3. Decision Matrices & Trade-Offs (Basics → Advanced)

### 3A. Edge Delivery & Name Resolution (DNS & CDN)

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud DNS** | Authoritative public/private DNS hosting for millions of zones & records | Global redundant serving, low latency; programmable via Console/CLI/API | Managed HA on Google infrastructure | Don't confuse with **Google Public DNS (`8.8.8.8`)**, which is a free recursive resolver for end users |
| **Cloud CDN** | Static/cacheable web & media assets (`Cloud Storage` / ALB origins) | Edge caching lowers latency, origin load, and egress costs | Enabled with **1 checkbox** on Application Load Balancer | Pair with `Cloud Storage` in [Storage & Databases](./storage-and-databases.md) for global media delivery |
| **CDN Interconnect** | Organizations contractually committed to an existing 3rd-party CDN | Optimizes egress from GCP origins into supported partner CDN networks | Preserves existing 3rd-party CDN security/WAF workflows | Pick whenever a prompt says *"must continue using existing third-party CDN"* |

### 3B. Hybrid & Multicloud Connectivity

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud VPN (+ Cloud Router)** | Quick private VPC-to-on-prem or cloud-to-cloud connectivity; encrypted backup to Interconnect | Runs over public internet; bandwidth bounded by internet & tunnel limits | IPsec encrypted tunnel; **Cloud Router (BGP)** exchanges dynamic subnet routes automatically | Best for rapid setup, low-to-moderate bandwidth, or **encrypted failover** behind Interconnect |
| **Dedicated Interconnect** | High-throughput, low-latency private enterprise hybrid links with own/leased PoP colocation | Direct physical **10 Gbps or 100 Gbps** circuits in a Google PoP | **Up to 99.99% SLA** (4 links across 2 metros × 2 edge domains + Global routing) | Not encrypted by default at L2/L3—layer HA VPN over Interconnect or MACsec if encryption is required |
| **Partner Interconnect** | Private on-prem-to-VPC links when a Google PoP is unreachable or `<10 Gbps` is needed | Granular bandwidth (**50 Mbps to 10 Gbps+**) via supported service provider | **Up to 99.99% SLA** with redundant topology *(Google is NOT responsible for 3rd-party provider issues)* | Exam signal: *"cannot install router in Google PoP"* or *"needs 500 Mbps / 2 Gbps private link"* |
| **Cross-Cloud Interconnect** | High-bandwidth private multicloud VPC connectivity (e.g., GCP ↔ AWS/Azure/OCI) | Dedicated **10 Gbps or 100 Gbps** physical multicloud links | Supports multicloud VPC connectivity, encryption options, and lower ops complexity | Prefer over DIY VPN meshes or third-party colocation routers for heavy multicloud traffic |
| **Direct / Carrier Peering** | Reaching Google Workspace & **public-IP** GCP services when standard internet underperforms | Direct router in PoP (`Direct`) or via ISP partner (`Carrier`) | **NO Google SLA**; does **NOT** provide RFC 1918 private VPC access | Classic PCA trap: immediately eliminate Peering if the prompt mentions **private IPs** or **SLA guarantees** |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Capacity Sizing for Failover:** Provision enough **protected bandwidth** so that if an entire metro or edge availability domain fails, the remaining active links carry peak production traffic without packet drops.
> - **Troubleshooting Hybrid Routing:** If new on-prem or VPC subnets aren't reachable over VPN/Interconnect, verify **Cloud Router BGP sessions** and confirm VPC **Dynamic Routing Mode** (`Regional` vs. `Global`) matches your multi-region topology.
> - **Build vs. Ops Trade-off:** `Direct Peering` and `Dedicated Interconnect` require procuring/managing physical colocation gear in a Google PoP; `Carrier Peering` and `Partner Interconnect` offload PoP hardware to a service provider.
> - **Cost Optimization:** Enabling **Cloud CDN** on an External ALB reduces both origin compute/storage load and network egress costs for cacheable media/assets.

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

![Edge Acceleration (DNS + CDN) & 99.99% SLA Interconnect Topology](./images/networking-and-hybrid/02-edge-dns-cdn-and-9999-sla.png)
*Visual Bridge: Connects the connectivity choices from Visual 01 into two exam-critical blueprints—end-user edge acceleration (`Cloud DNS` → ALB → `Cloud CDN`) and the exact 4-link, 2-metro `99.99% SLA` Interconnect topology.*

*(Visuals 01 and 02 cover both the complete hybrid decision tree and the 99.99% SLA edge/interconnect topology without redundant Mermaid duplication.)*

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT use Direct Peering or Carrier Peering for private VPC traffic or mission-critical SLAs.** Peering only reaches public-IP Google services (like Google Workspace) and carries **no Google SLA**—use Dedicated or Partner Interconnect instead.
- **Do NOT pick Dedicated Interconnect when the prompt specifies `<10 Gbps` bandwidth or no colocation/PoP presence.** Dedicated Interconnect starts at 10 Gbps and requires PoP router access—choose **Partner Interconnect** instead.
- **Do NOT rely on a single Interconnect link (or 2 links in 1 metro) when the prompt demands a 99.99% SLA.** You must span **2 metros × 2 edge availability domains (4 links)** with **Global Dynamic Routing**.
- **Do NOT confuse Google Public DNS (`8.8.8.8`) with Cloud DNS:** `8.8.8.8` is a free public recursive resolver; **Cloud DNS** is Google Cloud's programmable, authoritative managed DNS service for hosting your domains and private zones.
- **Do NOT rip out a contracted third-party CDN unnecessarily:** If a business requirement mandates keeping an existing 3rd-party CDN, use **CDN Interconnect** rather than forcing a migration to Cloud CDN.

## 6. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** *Low-latency global media streaming + legacy on-prem archive ingestion* → `Cloud CDN` (or `CDN Interconnect` for existing broadcast CDN contracts) + `Dedicated`/`Partner Interconnect`.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Absorb seasonal product-catalog traffic spikes + bridge legacy on-prem DBs* → `Cloud DNS` + `Cloud CDN` at the edge, paired with `Partner`/`Dedicated Interconnect` (and `Cloud VPN` backup).
- **[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf):** *HIPAA-compliant, ultra-high-availability private hybrid connectivity* → `Dedicated`/`Partner Interconnect` at **99.99% SLA** layered with encryption (`Cloud VPN` / HA VPN over Interconnect).
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *Connect globally distributed plants, dealer networks, and multicloud engineering* → `Partner`/`Dedicated Interconnect` + `Cross-Cloud Interconnect` with `Cloud Router` BGP.
- **Cross-Domain Links:** See [Architecture & Design](./architecture-and-design.md) for overall service-model selection and [Storage & Databases](./storage-and-databases.md) for pairing `Cloud CDN` with `Cloud Storage` origins.

### 60-Second Scenario Drill (Active Recall)

<details>
<summary><strong>Q1:</strong> An enterprise needs a 2 Gbps private RFC 1918 connection from its on-premises data center to a GCP VPC, has no presence in a Google PoP, and requires a 99.99% SLA. What do you choose?</summary>

**Answer:** **Partner Interconnect** (redundant topology across 2 metros × 2 edge availability domains + Global Dynamic Routing) — Dedicated Interconnect requires a PoP footprint and starts at 10 Gbps; Carrier Peering has no SLA and no private VPC access.
</details>

<details>
<summary><strong>Q2:</strong> You deployed two Dedicated Interconnect circuits in two different edge availability domains within the same metro (Chicago). Does this qualify for the 99.99% SLA?</summary>

**Answer:** **No — that qualifies for 99.9% SLA only.** Achieving **99.99% SLA** requires **4 connections across at least 2 different metros** (2 edge availability domains per metro), Cloud Routers in 2 regions, and **Global Dynamic Routing** on the VPC.
</details>

<details>
<summary><strong>Q3:</strong> A media company is migrating origin servers to GCP behind an External Application Load Balancer, but has a 3-year contract with an existing third-party CDN. What is the lowest-friction option?</summary>

**Answer:** **CDN Interconnect** — Keeps their contracted third-party CDN while optimizing egress from GCP origins; only switch to `Cloud CDN` (1 checkbox on ALB) if they are ready to replace the third-party CDN.
</details>

<details>
<summary><strong>Q4:</strong> A company needs a dedicated 100 Gbps private link directly between its AWS VPCs and Google Cloud VPCs with minimal operational complexity. Best choice?</summary>

**Answer:** **Cross-Cloud Interconnect** — Purpose-built 10G/100G dedicated physical multicloud connectivity with lower complexity than DIY VPNs or self-managed colocation routers.
</details>
