---
title: Networking, Edge Delivery & Hybrid Connectivity
domain: Networking & Hybrid
order: 2
examWeight: High
tags: [cloud-dns, cloud-cdn, cdn-interconnect, cloud-vpn, cloud-router, dedicated-interconnect, partner-interconnect, cross-cloud-interconnect, peering]
groundedIn: [NotebookLM, Official GCP Docs]
summary: PCA decision tree and SLA rules for Cloud DNS, Cloud CDN, CDN Interconnect, Cloud VPN, Direct/Carrier Peering, and Dedicated/Partner/Cross-Cloud Interconnect.
---

# Networking, Edge Delivery & Hybrid Connectivity

## 1. TL;DR & Exam Signals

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

![Google Cloud Hybrid & Multicloud Connectivity Decision Tree](./images/networking-and-hybrid/01-hybrid-connectivity-decision-tree.png)
*Visual Bridge: Walks through the exact 3-question PCA hybrid connectivity filter (Private IP? → Internet OK? → PoP Footprint / Multicloud?) to eliminate distractors in seconds.*

## 2. Decision Matrix / Comparison Table

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud DNS** | Authoritative public/private DNS hosting for millions of zones & records | Global redundant serving, low latency; programmable via Console/CLI/API | Managed HA on Google infrastructure | Don't confuse with **Google Public DNS (`8.8.8.8`)**, which is a free recursive resolver for end users |
| **Cloud CDN & CDN Interconnect** | Static/cacheable web & media assets (`Cloud Storage` / ALB origins); hybrid 3rd-party CDN setups | Edge caching reduces latency, origin load, and egress cost | Enabled with **1 checkbox** on Application Load Balancer; `CDN Interconnect` integrates partner CDNs | Pair with `Cloud Storage` in [Storage & Databases](./storage-and-databases.md) for global media delivery |
| **Cloud VPN (+ Cloud Router)** | Quick private VPC-to-on-prem or cloud-to-cloud connectivity; encrypted backup to Interconnect | Runs over public internet; bandwidth bounded by internet & tunnel limits | IPsec encrypted tunnel; **Cloud Router (BGP)** exchanges dynamic subnet routes automatically | Best for rapid setup, low-to-moderate bandwidth, or **encrypted failover** behind Interconnect |
| **Dedicated Interconnect** | High-throughput, low-latency private enterprise hybrid links when you have/lease PoP colocation | Direct physical **10 Gbps or 100 Gbps** circuits in a Google PoP | **Up to 99.99% SLA** (requires 4 links across 2 metros × 2 edge domains + 2 regional Cloud Routers + Global routing) | Not encrypted by default at L2/L3—layer HA VPN over Interconnect or MACsec if encryption is required |
| **Partner Interconnect** | Private on-prem-to-VPC links when a Google PoP is unreachable or `<10 Gbps` is needed | Granular bandwidth (**50 Mbps to 10 Gbps+**) via supported service provider | **Up to 99.99% SLA** with redundant topology *(Google is NOT responsible for third-party/external provider issues)* | Exam signal: *"cannot install router in Google PoP"* or *"needs 500 Mbps / 2 Gbps private link"* |
| **Cross-Cloud Interconnect** | High-bandwidth private multicloud VPC connectivity (e.g., GCP ↔ AWS/Azure/OCI) | Dedicated **10 Gbps or 100 Gbps** physical multicloud links | Supports multicloud VPC connectivity, encryption options, and lower operational complexity | Prefer over stitching together DIY VPNs or third-party colocation routers for heavy multicloud traffic |
| **Direct / Carrier Peering** | Reaching Google Workspace & **public-IP** GCP services when standard internet underperforms | Direct router in PoP (`Direct`) or via ISP partner (`Carrier`) | **NO Google SLA**; does **NOT** provide RFC 1918 private VPC access | Classic PCA trap: immediately eliminate Peering if the prompt mentions **private IPs** or **SLA guarantees** |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **99.99% SLA Interconnect Formula:** Single link = **No SLA**. 2 links in 1 metro (2 edge availability domains) = **99.9% SLA**. **99.99% SLA** strictly requires **4 connections across 2 different metros** (2 edge availability domains per metro) + **Cloud Routers in 2 different regions** + **VPC Global Dynamic Routing** enabled.
> - **Capacity Sizing for Failover:** Provision enough **protected bandwidth** so that if an entire metro or edge availability domain fails, the remaining active links carry peak production traffic without packet drops.
> - **Troubleshooting Hybrid Routing:** If new on-prem or VPC subnets aren't reachable over VPN/Interconnect, verify **Cloud Router BGP sessions** and confirm VPC **Dynamic Routing Mode** (`Regional` vs. `Global`) matches your multi-region topology.
> - **Cloud CDN Quick-Enable & Cost Nuance:** Enabling Cloud CDN is a **single checkbox** on an External Application Load Balancer; caching at the edge reduces both origin compute/storage load and network egress costs.

## 3. Architecture & Flow Diagrams (Connected Visual Storyline)

![Edge Acceleration (DNS + CDN) & 99.99% SLA Interconnect Topology](./images/networking-and-hybrid/02-edge-dns-cdn-and-9999-sla.png)
*Visual Bridge: Connects the connectivity choices from Visual 01 into two exam-critical blueprints—end-user edge acceleration (`Cloud DNS` → ALB → `Cloud CDN`) and the exact 4-link, 2-metro `99.99% SLA` Interconnect topology.*

```mermaid
flowchart TD
    Q1{"Private RFC 1918 VPC<br/>Addressing Needed?"}
    Q1 -->|No: Public IPs Only| Q2{"Current Internet<br/>Meets Perf?"}
    Q2 -->|Yes| PUB["Public Internet"]
    Q2 -->|No| Q3{"Own/Lease PoP<br/>Colocation?"}
    Q3 -->|Yes| DP["Direct Peering (No SLA)"]
    Q3 -->|No| CP["Carrier Peering (No SLA)"]

    Q1 -->|Yes: Private-to-Private| Q4{"Connecting to<br/>Another Cloud?"}
    Q4 -->|Yes: High Bandwidth| CCI["Cross-Cloud Interconnect<br/>(10G / 100G)"]
    Q4 -->|No: On-Premises| Q5{"Internet Bandwidth<br/>Sufficient?"}
    Q5 -->|Yes| VPN["Cloud VPN + Cloud Router (BGP)"]
    Q5 -->|No: High-Perf Private| Q6{"PoP Footprint &<br/>&gt;= 10 Gbps?"}
    Q6 -->|Yes| DI["Dedicated Interconnect<br/>(10G/100G, up to 99.99% SLA)"]
    Q6 -->|No| PI["Partner Interconnect<br/>(50M-10G, up to 99.99% SLA)"]
```

## 4. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT use Direct Peering or Carrier Peering for private VPC traffic or mission-critical SLAs.** Peering only reaches public-IP Google services (like Google Workspace) and carries **no Google SLA**—use Dedicated or Partner Interconnect instead.
- **Do NOT pick Dedicated Interconnect when the prompt specifies `<10 Gbps` bandwidth or no colocation/PoP presence.** Dedicated Interconnect starts at 10 Gbps and requires PoP router access—choose **Partner Interconnect** instead.
- **Do NOT rely on a single Interconnect link (or 2 links in 1 metro) when the prompt demands a 99.99% SLA.** You must span **2 metros × 2 edge availability domains (4 links)** with **Global Dynamic Routing**.
- **Do NOT confuse Google Public DNS (`8.8.8.8`) with Cloud DNS:** `8.8.8.8` is a free public recursive resolver; **Cloud DNS** is Google Cloud's programmable, authoritative managed DNS service for hosting your domains and private zones.
- **Do NOT rip out a contracted third-party CDN unnecessarily:** If a business requirement mandates keeping an existing 3rd-party CDN, use **CDN Interconnect** rather than forcing a migration to Cloud CDN.

## 5. Case Study & Real-World Links

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** Uses **Cloud CDN** (or **CDN Interconnect** for existing broadcast CDN contracts) in front of `Cloud Storage` + External ALB to deliver low-latency global video/audio streams, plus **Dedicated/Partner Interconnect** to ingest large archives from legacy on-premises facilities.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** Uses **Cloud DNS** + **Cloud CDN** to cache product catalog imagery during seasonal traffic spikes, and **Partner/Dedicated Interconnect** (backed by **Cloud VPN**) to bridge legacy on-premises inventory databases during phased migration.
- **[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf):** Requires private, high-availability hybrid links (**Dedicated/Partner Interconnect** at **99.99% SLA** + encrypted **Cloud VPN** / HA VPN over Interconnect) so sensitive HIPAA patient data never traverses unencrypted public internet paths.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** Connects globally distributed manufacturing plants, dealer networks, and multicloud engineering environments using **Partner/Dedicated Interconnect** and **Cross-Cloud Interconnect** with **Cloud Router** dynamic BGP routing.
- **Cross-Domain Links:** See [Architecture & Design](./architecture-and-design.md) for overall service-model selection and [Storage & Databases](./storage-and-databases.md) for pairing `Cloud CDN` with `Cloud Storage` origins.
