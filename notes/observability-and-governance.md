---
title: Observability, Cloud Monitoring, Network Logging & Operational Governance
domain: Observability & Governance
order: 9
examWeight: Medium
tags: [cloud-monitoring, custom-dashboards, metrics, monitored-resources, alerting-policies, uptime-checks, sli-slo-sla, observability, network-monitoring, vpc-flow-logs, flow-analyzer, packet-mirroring, cloud-nat-logging, bigquery-log-export, looker-studio]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide covering Cloud Monitoring (metrics, custom dashboards, proactive alerting policies, global uptime checks for SLIs/SLOs/SLAs) and Network Logging & Traffic Analytics (VPC Flow Logs, Flow Analyzer, Packet Mirroring, Cloud NAT Logging, BigQuery log exports, and Looker Studio dashboards).
---

# Observability, Cloud Monitoring, Network Logging & Operational Governance

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Use **Cloud Monitoring** custom dashboards (with **filters**, **groups**, and **aggregates**) for live visual inspection, but always layer **Alerting Policies** (time-series metrics **or** Cloud Logging logs) + global **Uptime Checks** (`HTTP`, `HTTPS`, `TCP`) for proactive incident detection and availability **SLIs/SLOs/SLAs**. For **network logging & inspection**, default to **VPC Flow Logs** (sampled **5-tuple**, **5-second** updates, **zero packet delay**) paired with **Flow Analyzer** (no-SQL 5-tuple triage) or **BigQuery Export + Looker Studio** (GB–PB SQL forecasting, cost optimization, forensics); escalate to **Packet Mirroring** only when you need **full packet payloads + headers** for IDS/IPS or deep app debugging (accepting **VM host bandwidth** overhead); and use **Cloud NAT Logging** for `TCP`/`UDP` translation events and **egress-only** port-exhaustion drops.

- **Visualize VM utilization & network traffic (CPU, packets/bytes sent & received, firewall-dropped packets) with noise reduction** → **Cloud Monitoring (Custom Dashboards & Charts)** *(customize via **filters**, **groups**, and **aggregates**)*
- **Track quantitative measurements (request latency, available disk space, SQL table count, custom business metrics) tied to specific apps/services** → **Metrics & Monitored Resources**
- **Proactive incident detection & automated notifications (email, SMS, etc.) without watching dashboards manually** → **Alerting Policies** *(evaluates Cloud Monitoring time-series data **or** Cloud Logging logs; triggers on sustained threshold breaches)*
- **Probe external availability & per-location latency of public endpoints (App Engine, Compute Engine, host URLs, or AWS instances/LBs) to track SLIs/SLOs/SLAs** → **Uptime Checks** *(global probes over `HTTP`, `HTTPS`, or `TCP` paired with Alerting Policies)*
- **Zero-overhead near-real-time VM network flow sampling (5-tuple + geo/VPC/VM metadata) for monitoring, forensics, security & expense optimization** → **VPC Flow Logs** *(5s updates, zero packet latency penalty)*
- **Analyze inbound/outbound VPC Flow Logs at 5-tuple granularity without writing complex SQL** → **Flow Analyzer** *(built on Log Analytics + BigQuery)*
- **Clone all ingress & egress traffic (full packet payloads + headers) for security appliances (IDS/IPS) or deep app performance diagnosis** → **Packet Mirroring** *(runs on VM host; consumes additional host bandwidth)*
- **Audit Cloud NAT connection creation or diagnose outbound NAT port exhaustion** → **Cloud NAT Logging** *(TCP/UDP only; logs dropped packets for **egress only**)*
- **Run fast SQL analytics across GB–PB of logs (capacity forecasting, top external IPs for cost optimization, security forensics) & build executive dashboards** → **Export Logs to BigQuery** → **Looker Studio *(formerly Data Studio)***
- **Proactive VPC/hybrid network diagnostics, reachability testing, firewall optimization & misconfiguration root-cause analysis** → **Network Intelligence Center (NIC)** *(see [Networking & Hybrid](./networking-and-hybrid.md))*

### Hard Numbers & SLA Cheat Strip

| Metric / Cutoff | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **Chart Noise-Reduction Controls** | **Filters** (remove noise) · **Groups** (reduce time-series count) · **Aggregates** (combine time series) | Distinguishes how to declutter high-cardinality dashboards without losing signal |
| **Alerting Policy Data Sources** | **Cloud Monitoring time-series data** OR **Cloud Logging logs** | Eliminates distractors claiming alerts only work on numeric metrics |
| **Uptime Check Protocols & Targets** | **`HTTP`**, **`HTTPS`**, **`TCP`** → **App Engine**, **Compute Engine**, **host URLs**, **AWS instances/LBs** | Confirms multi-cloud & hybrid public endpoint coverage from global locations |
| **Dashboard Visibility Trade-Off** | **Passive only** (visible only while actively viewed) | Decisive signal to pair dashboards with **Alerting Policies** for proactive operations |
| **VPC Flow Logs Update & Overhead** | **`5 seconds`** near-real-time updates · **zero extra delay / zero packet performance penalty** | Eliminates distractors claiming Flow Logs slow down routed IP packets |
| **VPC Flow Logs Core Record** | **5-tuple** (`src IP`, `src port`, `dst IP`, `dst port`, `protocol #`) + start/end time, bytes/packets, VM/VPC/geo details | Distinguishes sampled flow metadata from full-payload **Packet Mirroring** |
| **Packet Mirroring Overhead** | Executes on the **VM host** (not on the network) → **consumes additional host bandwidth** | Decisive performance trade-off vs. zero-overhead **VPC Flow Logs** |
| **Cloud NAT Logging Limits** | **`TCP` & `UDP` only** · error logs capture **egress (outbound) drops only** (no inbound drops) | Classic exam trap when troubleshooting dropped inbound responses or non-TCP/UDP protocols |
| **BigQuery Log Export Scale** | **Gigabytes to petabytes (`GB`–`PB`)** fast SQL analytics | Signal to export logs to BigQuery instead of browsing individual entries in Cloud Logging |

![Cloud Monitoring, Alerting Policies & Global Uptime Checks](./images/observability-and-governance/01-cloud-monitoring-and-alerting.png)
*Visual Bridge: Maps the foundational Cloud Monitoring workflow—from Metrics & Monitored Resources into Custom Dashboards (passive), Proactive Alerting Policies (time-series & logs), and Global Uptime Checks (SLI/SLO/SLA tracking).*

## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)

> [!NOTE]
> **Study Mode Section (Auto-Hidden in Exam Mode `E`):** Start here when learning or revisiting this domain later. Covers "what is what" from basic observability building blocks upward, plus detailed per-service notes from your study material. Press **`E`** anytime to hide this section and view the pure pre-exam quick refresher.

### 2A. Core Building Blocks (What Is What)

| Concept / Service | 1-Line Definition & Role | Progressive Layer |
| --- | --- | --- |
| **Metric** | A collection of quantitative measurements over time (e.g., request latency, available disk space, SQL database table count, or custom business metrics). | Foundation |
| **Monitored Resource** | The specific application or system service being measured by Cloud Monitoring metrics (e.g., Compute Engine VM, App Engine app, database). | Foundation |
| **Cloud Monitoring (Custom Dashboards & Charts)** | Visual observability layer displaying VM utilization and network traffic metrics, refined with **filters**, **groups**, and **aggregates**; passive visibility only while viewed. | Foundation |
| **DNS (Domain Name System)** | Maps domain names (e.g., `cymbal.com`) to IP addresses via client → ISP DNS → recursive resolver → name server lookup flow (foundational context for interpreting external IPs in network logs; see [Networking & Hybrid](./networking-and-hybrid.md)). | Foundation |
| **VPC Flow Logs** | Records a sample of VM ingress/egress network flows (**5-tuple** + metadata) every **5 seconds** with **zero packet latency/performance penalty** for monitoring, forensics, security, and expense optimization. | Foundation |
| **Alerting Policies** | Proactive incident detection engine evaluating Cloud Monitoring time-series data or Cloud Logging logs to automatically create incidents and send notifications on breach. | Intermediate |
| **Uptime Checks** | Global synthetic availability probes (`HTTP`, `HTTPS`, `TCP`) measuring endpoint reachability and per-location latency across GCP, public URLs, and AWS resources. | Intermediate |
| **Cloud NAT Logging** | Emits Cloud NAT **`TCP`/`UDP`** connection/translation events and **egress-only** dropped-packet error events (when no NAT port is available) to Cloud Logging. | Intermediate |
| **Flow Analyzer** | Opinionated network traffic analysis tool built on **Log Analytics** and powered by **BigQuery** to analyze inbound/outbound **VPC Flow Logs** at 5-tuple granularity without writing complex SQL. | Intermediate |
| **BigQuery Log Export & Looker Studio *(Data Studio)*** | Exports **GB–PB** of Cloud Logging data to BigQuery for fast SQL analytics (capacity forecasting, expense optimization, security forensics), visualized via Looker Studio metrics, dimensions, reports, and dashboards. | Intermediate |
| **Packet Mirroring** | Clones and forwards **all** ingress and egress traffic—including **full packet payloads and headers**—on the VM host for deep security inspection and application performance diagnostics. | Advanced |
| **Availability SLIs, SLOs & SLAs** | Service-level indicators, objectives, and agreements tracked and enforced by pairing **Uptime Checks** with **Alerting Policies** (see also [Architecture & Design](./architecture-and-design.md)). | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Instrument & Collect Signals (Foundation):** Applications and infrastructure components act as **Monitored Resources** emitting **Metrics** (CPU, disk space, network packets/bytes, request latency, SQL table counts), while **VPC Flow Logs** sample 5-tuple VM traffic every 5 seconds with zero packet penalty and **DNS** maps human-readable domains (e.g., `cymbal.com`) to the IP addresses observed in those flows.
2. **Build Targeted Visual Views (Foundation):** Organize Cloud Monitoring metrics into **Custom Dashboards & Charts**—applying **filters** to strip out noise, **groups** to reduce time-series cardinality, and **aggregates** to combine multiple time series into actionable trends.
3. **Shift from Passive to Proactive Operations (Intermediate):** Because dashboards only help while someone is actively looking at them, attach **Alerting Policies** to Cloud Monitoring time-series metrics or Cloud Logging logs so sustained threshold breaches (e.g., VM network egress exceeding a threshold for a specified duration) automatically open incidents and notify responders via email, SMS, or other channels.
4. **Validate External User Experience & Reliability Targets (Intermediate → Advanced):** Deploy global **Uptime Checks** (`HTTP`, `HTTPS`, `TCP`) against public-facing Google Cloud services, external host URLs, or AWS instances/load balancers, and pair them with **Alerting Policies** to continuously verify per-location latency and uphold availability **SLIs, SLOs, and SLAs**.
5. **Analyze Network Logs at Scale & Visualize Insights (Intermediate):** For rapid 5-tuple triage of VPC Flow Logs without complex SQL, use **Flow Analyzer** (Log Analytics + BigQuery). When diagnosing NAT port exhaustion, enable **Cloud NAT Logging** (connection and/or error events). For **GB–PB** historical SQL analysis (capacity forecasting, top external IPs for cost optimization, security forensics), **export logs to BigQuery** and connect **Looker Studio *(formerly Data Studio)*** for reports and dashboards.
6. **Escalate to Full-Payload Inspection & Proactive Network Diagnostics (Advanced):** When sampled 5-tuple logs aren't enough and security appliances or deep app debugging require **full packet payloads and headers**, enable **Packet Mirroring** (budgeting for VM host bandwidth overhead). For routing, firewall, or inter-zone network root-cause analysis, pivot into **Network Intelligence Center (NIC)** in [Networking & Hybrid](./networking-and-hybrid.md).

### 2C. Detailed Service Breakdowns (Study Reference)

- **Metrics & Monitored Resources (Foundation):**
  - *Metrics:* Collections of time-series measurements representing infrastructure, database, application, or business state—for example, **request latency**, **available disk space**, **SQL database table count**, and **custom business metrics**.
  - *Monitored Resources:* The underlying applications and system services being measured so every metric data point is tied to a concrete resource identity.
- **Cloud Monitoring — Custom Dashboards & Charts (Foundation):**
  - *Network & VM Visibility:* Provides operational visibility into VM utilization and network traffic, including **CPU utilization**, **packets/bytes sent and received**, and **packets/bytes dropped by firewall**.
  - *Chart Customization Controls:*
    - **Filters:** Remove unwanted noise from charts.
    - **Groups:** Reduce the total number of displayed time series by grouping related dimensions.
    - **Aggregates:** Combine multiple time series into unified summary statistics.
  - *Operational Trade-Off:* Dashboards provide **passive visibility only while actively viewed**—they do not wake up on-call teams when an anomaly occurs unattended.
- **DNS Lookup Flow — Network Visibility Context (Foundation):**
  - *Role:* Maps domain names (e.g., `cymbal.com`) to IP addresses, typically served via an ISP's DNS service.
  - *Lookup Flow:* Client requests a domain → ISP queries its DNS service → DNS recursive resolver queries a name server for the domain's IP address → name server responds with the IP so the client can be directed to the site *(see [Networking & Hybrid](./networking-and-hybrid.md) for Cloud DNS vs. Google Public DNS)*.
- **VPC Flow Logs (Foundation → Intermediate):**
  - *Purpose:* Records a sample of network flows sent from and received by VM instances for **network monitoring, forensics, real-time security analysis, and expense optimization**.
  - *Performance & Latency:* Delivers near-real-time visibility with log updates every **5 seconds**, adding **zero extra delay and no performance penalty** to routed IP packets.
  - *Scope:* Enabled or disabled per **VPC subnet**, collecting data from all VM instances in that subnet *(current GCP note: also configurable at VPC network, project, folder, organization, and Interconnect/VPN attachment levels)*.
  - *Recorded Fields:* Captures the **5-tuple** (**source IP, source port, destination IP, destination port, protocol number**), start/end time of first and last observed packets, bytes and packets sent, **instance details**, **VPC details**, and **geographic details**.
  - *Bidirectional VM-to-VM Capture:* Captures both ends of a VM-to-VM conversation within the same VPC when **both** communicating VMs reside in subnets with VPC Flow Logs enabled—both the **request and reply** are logged on **both** the requesting and responding VMs.
- **Alerting Policies (Intermediate):**
  - *Proactive Incident Detection:* Continuously evaluates **Cloud Monitoring time-series data** or **Cloud Logging logs** against defined condition rules (for example, **VM network egress exceeding a threshold for a specified duration**).
  - *Automated Response:* Automatically creates an **incident** and dispatches notifications via **email, SMS, or other notification channels** when conditions are breached, eliminating reliance on manual dashboard monitoring.
- **Uptime Checks (Intermediate):**
  - *Global Synthetic Probing:* Probes the availability of **public services from global locations** and reports **per-location latency**.
  - *Supported Protocols:* **`HTTP`**, **`HTTPS`**, and **`TCP`**.
  - *Supported Targets:* **App Engine** applications, **Compute Engine** instances, external **host URLs**, and **AWS instances or load balancers** (enabling unified multi-cloud availability monitoring).
  - *Reliability Integration:* Pairs directly with **Alerting Policies** to track and maintain availability **SLIs, SLOs, and SLAs**.
- **Cloud NAT Logging (Intermediate):**
  - *Event Types:* Sends Cloud NAT connection and error logs to Cloud Logging; you can enable either or both:
    - **Translation / Connection Events:** Generates a log entry when a network connection using NAT is created.
    - **Error Events:** Generates a log entry when a packet is dropped because **no NAT port was available**.
  - *Protocol & Direction Limits:* Supports **`TCP` and `UDP` only**; logs dropped packets strictly for **egress (outbound)** TCP/UDP traffic and does **not** log dropped inbound packets (e.g., a dropped inbound response to an outbound request).
- **Flow Analyzer (Intermediate):**
  - *Architecture:* Opinionated network traffic analysis tool built on **Log Analytics** and powered by **BigQuery**.
  - *Capabilities:* Analyzes **VPC Flow Logs** (inbound and outbound VM traffic) at **5-tuple granularity** **without writing complex SQL queries**; best suited for monitoring, troubleshooting, performance/cost optimization, and security/compliance.
- **Exporting Logs to BigQuery & Looker Studio *(formerly Data Studio)* (Intermediate):**
  - *BigQuery Log Export:* Recommended over exploring individual entries in Cloud Logging when running fast SQL analytics across **gigabytes to petabytes** of log data. Key PCA use cases: **capacity forecasting** from traffic growth, **network expense optimization** (e.g., identifying top external IPs exchanging traffic with a web server to guide infrastructure relocation), and **security forensics** (e.g., identifying and denying unwanted IPs).
  - *Looker Studio (Data Studio):* Connects directly to BigQuery tables to transform raw exported log data into **metrics, dimensions, reports, and dashboards** for stakeholder visualization *(see also [Data Engineering & Analytics](./data-engineering-and-analytics.md))*.
- **Packet Mirroring (Advanced):**
  - *Deep Inspection Capture:* Clones and forwards **all ingress and egress traffic**—including **full packet payloads and headers** (not just sampled intervals)—from specific VM instances in a VPC.
  - *Performance Trade-Off:* Mirroring executes on the **VM host** rather than on the network, **consuming additional host bandwidth** (unlike zero-overhead VPC Flow Logs).
  - *Best-Fit Use Cases:* Feeding **security appliances/software** (IDS/IPS) to detect threats and anomalies, and inspecting full traffic flows to **diagnose application performance issues**.

## 3. Decision Matrices & Trade-Offs (Basics → Advanced)

### 3A. Cloud Monitoring Core Capabilities Selection Matrix

| Option / Family | Ideal Use Case | Data Source / Protocols | Operational Mode | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Custom Dashboards & Charts** | Live triage, capacity reviews, inspecting VM CPU & network/firewall packet trends | Cloud Monitoring metrics (refined via **filters**, **groups**, **aggregates**) | **Passive** (requires active human viewing) | Never pick dashboards alone when the prompt asks for *proactive* incident detection or automated on-call paging |
| **Alerting Policies** | Automated breach detection & incident notification (e.g., sustained high VM egress) | **Cloud Monitoring time-series data** OR **Cloud Logging logs** | **Proactive** (auto-creates incidents & notifies via email, SMS, etc.) | Remember alerts can evaluate **both** metrics and logs—require a sustained duration condition to prevent noisy flapping |
| **Uptime Checks (+ Alerting)** | External endpoint availability & per-location latency across GCP, public URLs, and AWS | **`HTTP`**, **`HTTPS`**, **`TCP`** probes from global locations | **Proactive** when paired with Alerting Policies | Best-fit for tracking availability **SLIs/SLOs/SLAs** and multi-cloud public endpoint monitoring (including AWS instances/LBs) |
| **Network Intelligence Center (NIC)** | Isolating app vs. network latency, reachability testing, firewall optimization & VPC misconfig root cause | VPC configs, Firewall Rules Logging, Cloud Monitoring metrics, Recommender | **Proactive & diagnostic** (continuous config analysis + on-demand tests) | Deep-dive covered in [Networking & Hybrid](./networking-and-hybrid.md) — use instead of generic VM charts for network root-cause isolation |

### 3B. Network Logging, Inspection & Traffic Analytics Selection Matrix

| Option / Service | What It Captures / Analyzes | Performance & Scope Trade-Off | Best-Fit PCA Use Case | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **VPC Flow Logs** | **Sampled** VM ingress/egress flows (**5-tuple**, start/end time, bytes/packets, instance/VPC/geo metadata) | **5s updates**, **zero extra delay / zero packet penalty**; enabled per subnet *(also VPC/project/folder/org/Interconnect)* | Network monitoring, forensics, real-time security analysis, expense optimization | Bidirectional VM-to-VM capture logs request + reply on **both** VMs when **both** subnets have Flow Logs enabled |
| **Packet Mirroring** | **All** ingress & egress traffic with **full packet payloads + headers** | Runs on the **VM host** → **consumes additional host bandwidth**; scoped to specific VMs | Feeding IDS/IPS security appliances for threat/anomaly detection; deep app performance debugging | Pick over VPC Flow Logs **only** when full payloads or unsampled 100% packet capture is required |
| **Cloud NAT Logging** | NAT **translation/connection** events and **error** events (no NAT port available) | **`TCP` & `UDP` only**; error logs capture **egress (outbound) drops only** | Auditing NAT connections and diagnosing outbound NAT port exhaustion | Never expect it to log dropped **inbound** packets (e.g., dropped inbound response to an outbound request) |
| **Flow Analyzer** | Inbound & outbound **VPC Flow Logs** at **5-tuple** granularity | Built on **Log Analytics + BigQuery**; **no complex SQL** required | Rapid network monitoring, troubleshooting, perf/cost optimization, security/compliance triage | Choose when the prompt wants fast 5-tuple Flow Log insights without writing custom SQL |
| **BigQuery Export + Looker Studio** | Exported Cloud Logging datasets (**GB to PB**) → SQL tables & visual dashboards | Offloads heavy historical queries from Cloud Logging; BI visualization via metrics/dimensions | Capacity forecasting, expense optimization (top external IPs → relocate infra), security forensics (deny unwanted IPs) | Choose over Cloud Logging Explorer for GB–PB SQL analytics; Looker Studio was formerly **Data Studio** |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Passive vs. Proactive Trap:** Custom dashboards are essential for exploring **VM CPU**, **packets/bytes sent & received**, and **firewall-dropped packets**, but they are **passive**—always pair them with **Alerting Policies** whenever the prompt mentions reducing MTTR, catching unattended anomalies, or paging on-call engineers.
> - **Decluttering High-Cardinality Charts:** Know the exact three-part control vocabulary—**Filters** remove noise, **Groups** reduce time-series count, and **Aggregates** combine multiple time series.
> - **Log-Based + Metric-Based Alerting:** **Alerting Policies** evaluate **both** Cloud Monitoring time-series metrics (e.g., VM egress exceeding a threshold for a set duration) **and** Cloud Logging logs—do not assume alerting requires exporting logs elsewhere first.
> - **Multi-Cloud Uptime Probing:** **Uptime Checks** probe public endpoints over **`HTTP`**, **`HTTPS`**, or **`TCP`** from global locations, report **per-location latency**, and natively target **App Engine, Compute Engine, host URLs, and AWS instances/load balancers**—pair them with Alerting Policies to defend availability **SLIs, SLOs, and SLAs**.
> - **VPC Flow Logs vs. Packet Mirroring:** **VPC Flow Logs** = sampled **5-tuple** metadata, **5s** updates, **zero packet delay/overhead**, bidirectional VM-to-VM capture when both subnets enable it. **Packet Mirroring** = **all** ingress/egress traffic with **full packet payloads + headers**, runs on the **VM host** (consumes additional host bandwidth) for security appliances and deep app debugging.
> - **Cloud NAT Logging Gotcha:** Supports **`TCP` and `UDP` only**; you can enable translation/connection events, error events (no NAT port available), or both—and dropped-packet error logs cover **egress (outbound) only** (never dropped inbound packets).
> - **Flow Analyzer vs. BigQuery Export + Looker Studio:** Use **Flow Analyzer** (Log Analytics + BigQuery) for opinionated, **no-SQL** 5-tuple VPC Flow Log analysis; **export logs to BigQuery** for custom **GB–PB** SQL analytics (capacity forecasting, top external IPs for infra relocation, security forensics) and connect **Looker Studio *(Data Studio)*** for dashboards and reports.

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

![Network Logging, Inspection & Traffic Analytics](./images/observability-and-governance/02-network-logging-and-traffic-analytics.png)
*Visual Bridge: Extends Visual 01's Cloud Monitoring layer into the network logging and analytics pipeline—contrasting zero-overhead VPC Flow Logs and Cloud NAT Logging (feeding Flow Analyzer and BigQuery → Looker Studio) against the separate full-payload Packet Mirroring track.*

```mermaid
flowchart LR
    R["Monitored Resources<br/>(VMs, App Engine, DBs, AWS LBs)"] --> M["Metrics & Logs<br/>(CPU, Latency, Egress, Firewall Drops)"]
    M --> Q{"Operational Goal?"}
    Q -->|Live visual exploration| D["Custom Dashboards & Charts<br/>Filters · Groups · Aggregates<br/>(Passive Visibility)"]
    Q -->|Automated threshold / log breach| A["Alerting Policies<br/>Auto-Create Incident → Email / SMS / Channels<br/>(Proactive)"]
    Q -->|Global public availability & latency| U["Global Uptime Checks<br/>HTTP / HTTPS / TCP → Per-Location Latency"]
    U --> A
    A --> S["Availability SLIs · SLOs · SLAs"]
```
*Visual Bridge: Complements Visual 01 with a rapid PCA decision path separating passive dashboard inspection from proactive alerting policies and global multi-cloud uptime checks.*

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT rely solely on Cloud Monitoring Custom Dashboards for incident detection.** Dashboards provide **passive visibility only while actively viewed**—always configure **Alerting Policies** to automatically create incidents and send notifications (email, SMS, or other channels) on breach.
- **Do NOT assume Alerting Policies only evaluate numeric Cloud Monitoring time-series metrics.** Alerting Policies can evaluate **either** Cloud Monitoring time-series data **or** Cloud Logging logs.
- **Do NOT build custom external synthetic monitoring scripts just to check public HTTP/HTTPS/TCP availability across regions or on AWS.** Native **Uptime Checks** already probe from global locations, report per-location latency, and natively support App Engine, Compute Engine, host URLs, and **AWS instances/load balancers**.
- **Do NOT confuse Filters, Groups, and Aggregates in Cloud Monitoring charts:** **Filters** remove noise, **Groups** reduce time-series count, and **Aggregates** combine multiple time series.
- **Do NOT use VPC Flow Logs when you need full packet payloads or 100% unsampled packet capture (e.g., feeding an IDS/IPS appliance or inspecting HTTP/app payloads).** VPC Flow Logs only capture **sampled 5-tuple metadata**—use **Packet Mirroring** instead.
- **Do NOT enable Packet Mirroring just for routine traffic accounting, top-talker cost attribution, or zero-overhead network monitoring.** Packet Mirroring executes on the **VM host** and **consumes additional host bandwidth**—use **VPC Flow Logs** (zero extra delay/performance penalty) paired with **Flow Analyzer** or **BigQuery Export**.
- **Do NOT expect Cloud NAT Logging to record dropped inbound packets (such as a dropped inbound response to an outbound request) or non-TCP/UDP protocols.** Cloud NAT Logging supports **`TCP` and `UDP` only** and logs dropped packets strictly for **egress (outbound)** traffic.
- **Do NOT manually browse individual log entries in Cloud Logging for GB–PB trend analysis, capacity forecasting, or identifying top external IPs.** Use **Flow Analyzer** for no-SQL 5-tuple Flow Log triage, or **export logs to BigQuery** and visualize with **Looker Studio *(Data Studio)***.
- **Do NOT use generic Cloud Monitoring VM charts alone to prove whether a latency spike is in the application or Google's inter-zone network—or to trace shadowed firewall rules.** Pivot to **Network Intelligence Center (Performance Dashboard, Connectivity Tests, Firewall Insights, Network Analyzer)** in [Networking & Hybrid](./networking-and-hybrid.md).

## 6. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Protect e-commerce availability SLAs during peak shopping events, optimize cross-region network egress costs, and detect abnormal external IPs or firewall drops quickly* → **Cloud Monitoring** custom dashboards + **Alerting Policies** + global **Uptime Checks** (`HTTPS`), paired with **VPC Flow Logs** → **Flow Analyzer** / **BigQuery Export + Looker Studio** to identify top external IPs and forecast capacity.
- **[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf):** *Maintain strict clinical uptime, rapid incident notification, and deep threat/anomaly inspection on sensitive workloads* → **Alerting Policies** (metrics + logs) + **Uptime Checks** for clinical portals, plus **Packet Mirroring** on sensitive VMs feeding security appliances (IDS/IPS) and **VPC Flow Logs** exported to **BigQuery** for security forensics.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *Monitor globally distributed public endpoints across Google Cloud and multicloud (AWS) estates while diagnosing high-volume VM egress and NAT port exhaustion* → Global **Uptime Checks** (`HTTP`/`HTTPS`/`TCP`) targeting both GCP and **AWS instances/load balancers**, **Cloud NAT Logging** (error events for egress port exhaustion), and **VPC Flow Logs** + **BigQuery/Looker Studio** for global traffic optimization.
- **Cross-Domain Links:** See [Networking & Hybrid](./networking-and-hybrid.md) for **Cloud DNS**, **Cloud NAT**, and **Network Intelligence Center (NIC)**, [Data Engineering & Analytics](./data-engineering-and-analytics.md) for **BigQuery** and **Looker Studio** analytics patterns, and [Architecture & Design](./architecture-and-design.md) for **Operational Excellence**, **Reliability**, and **SLI/SLO/SLA** design principles.

### 60-Second Scenario Drill (Active Recall)

<details>
<summary><strong>Q1:</strong> An operations team built a Cloud Monitoring custom dashboard showing VM CPU utilization and network egress bytes, but a 45-minute egress spike went unnoticed overnight until a customer called. What architectural gap caused this, and what is the native fix?</summary>

**Answer:** **Relying on passive dashboards without Alerting Policies** — Custom dashboards provide visibility only while actively viewed. Configure an **Alerting Policy** on the VM network egress time-series metric (triggering when egress exceeds a threshold for a specified duration) to automatically create an incident and notify on-call responders via email, SMS, or other channels.
</details>

<details>
<summary><strong>Q2:</strong> A high-scale fleet of Compute Engine VMs emits thousands of time series on a custom network dashboard, making charts unreadable. Which Cloud Monitoring chart controls remove irrelevant noise, reduce time-series count, and combine multiple time series?</summary>

**Answer:** **Filters** (remove noise), **Groups** (reduce time-series count), and **Aggregates** (combine multiple time series) — Using all three keeps custom dashboards readable without losing VM utilization or firewall-dropped packet visibility.
</details>

<details>
<summary><strong>Q3:</strong> A hybrid enterprise runs public web frontends on App Engine and Compute Engine alongside legacy public load balancers on AWS, and wants global availability probing with per-location latency to enforce its availability SLOs without building custom scripts. What should you recommend?</summary>

**Answer:** **Cloud Monitoring Uptime Checks paired with Alerting Policies** — Uptime Checks probe public services from global locations over `HTTP`, `HTTPS`, or `TCP`, report per-location latency, natively target App Engine, Compute Engine, host URLs, and **AWS instances/load balancers**, and trigger Alerting Policies to defend availability SLIs, SLOs, and SLAs.
</details>

<details>
<summary><strong>Q4:</strong> A security architect wants automated incident alerts whenever specific critical patterns appear in Cloud Logging, not just when numeric CPU or disk metrics cross a threshold. Can Cloud Monitoring Alerting Policies handle this directly?</summary>

**Answer:** **Yes — Alerting Policies evaluate either Cloud Monitoring time-series data or Cloud Logging logs** — They automatically create an incident and send notifications (email, SMS, or other channels) when defined metric or log conditions are breached.
</details>

<details>
<summary><strong>Q5:</strong> A security team needs to feed full ingress and egress packet payloads from specific sensitive VMs into a third-party IDS appliance, while a FinOps team wants zero-overhead 5-tuple visibility across all subnets to find the top external IPs driving web server egress costs and build executive dashboards. Which two pipelines should you design?</summary>

**Answer:** **Packet Mirroring** for the security team (clones all ingress/egress full packet payloads + headers on the VM host, accepting extra host bandwidth usage) and **VPC Flow Logs** (sampled 5-tuple every 5 seconds, zero packet latency penalty) exported to **BigQuery** and visualized in **Looker Studio *(Data Studio)*** (or **Flow Analyzer** for quick no-SQL 5-tuple triage) for FinOps expense optimization.
</details>

<details>
<summary><strong>Q6:</strong> Private VMs behind Cloud NAT experience intermittent outbound connection failures during peak load, and an engineer also suspects some inbound return packets are being dropped. What can Cloud NAT Logging prove, and what is its key limitation?</summary>

**Answer:** Enable **Cloud NAT Logging (Error Events)** to confirm whether outbound `TCP`/`UDP` packets are being dropped because **no NAT port was available** (and optionally enable Translation/Connection events). However, Cloud NAT Logging supports **`TCP` and `UDP` only** and logs dropped packets strictly for **egress (outbound)** traffic—it will **not** log dropped inbound packets.
</details>
