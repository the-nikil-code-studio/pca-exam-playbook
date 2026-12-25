# Pillar Prompts, Case Study Hooks, and Well-Architected Evaluation Rubric

Use this reference during `/pca-case-study-architect-review` sessions to generate pillar prompts grounded in the official PCA case studies and to score architectures consistently.

---

## 1. Canonical Sample Prompts by Pillar

Adapt `{Company}` and the legacy context to the chosen case study's actual `Existing Technical Environment`, `Business Requirements`, `Technical Requirements`, and `Executive Statement`.

### 1. Operational Excellence
> **Template Prompt:**
> *"Act as a Google Cloud lead solutions architect. `{Company}` currently relies on legacy manual workflows, fragmented open-source monitoring with ignored email alerts, or bespoke scripts/CI pipelines resulting in high-risk releases and manual rollbacks. Design an automated, cloud-native CI/CD and observability architecture using Cloud Build, Artifact Registry, Cloud Deploy, and Google Cloud Observability (Cloud Monitoring, Cloud Logging, and Managed Service for Prometheus). Detail how to implement canary and blue-green release strategies for containerized microservices to guarantee zero downtime and proactive SLO-based alerting."*

### 2. Security, Privacy, and Compliance
> **Template Prompt:**
> *"Analyze `{Company}`'s legacy security posture (for example: Active Directory / mixed identity providers, perimeter firewalls, past data breaches, regulatory compliance mandates, or static credentials in configuration files). Outline a zero-trust modernization plan implementing Identity and Access Management (IAM) with Workload Identity Federation, Secret Manager with automated rotation, Cloud Key Management Service (Cloud KMS), and VPC Service Controls. Explain how to completely eliminate long-lived service account keys across containerized workloads while satisfying regulatory and data-privacy mandates."*

### 3. Reliability
> **Template Prompt:**
> *"Analyze `{Company}`'s current single points of failure (for example: colocation facilities with expiring leases, single-link hybrid connectivity, or inconsistent disaster recovery). Design a resilient multi-region or high-availability deployment spanning target user regions. Recommend Cloud Load Balancing tiers, redundant hybrid connectivity (Dedicated or Partner Interconnect with 99.99% SLA), cross-region replication strategies, and automatic failover mechanisms that meet the case study's availability SLA and minimize RPO/RTO."*

### 4. Cost Optimization
> **Template Prompt:**
> *"`{Company}` needs to eliminate fixed capital expenditure (CapEx), curb growing storage or data-center hosting costs, and cut idle compute waste by more than 35%. Propose an autoscaling compute and storage architecture across Google Kubernetes Engine (GKE), Cloud Run, and Cloud Storage (Autoclass / Object Lifecycle Management). Detail how to leverage Horizontal Pod Autoscaling (HPA), Cluster Autoscaler / GKE Autopilot, Spot VMs for fault-tolerant batch workloads, and Committed Use Discounts (CUDs) to optimize baseline operational costs."*

### 5. Performance Optimization
> **Template Prompt:**
> *"`{Company}`'s legacy monolithic or siloed relational/NoSQL databases and batch ETL pipelines suffer severe read/write bottlenecks and high latency during peak traffic. Deconstruct this data layer into purpose-built Google Cloud storage and analytics services. Justify the roles of Pub/Sub, Cloud Bigtable (for high-throughput time-series/telemetry data), Cloud Spanner or Cloud SQL (for transactional consistency), Memorystore (for low-latency caching), and BigQuery (for analytical reporting and AI/ML workloads)."*

### 6. Sustainability
> **Template Prompt:**
> *"`{Company}` is expanding globally with a corporate mandate to reduce carbon footprint and operate sustainably. Using Google Cloud's Carbon-Free Energy percentage (CFE%), the Google Cloud Region Picker, Carbon Footprint reporting, and Active Assist (Unattended Project / Idle VM Recommender), recommend optimal deployment regions and workload scheduling patterns that minimize carbon emissions while satisfying latency and data-residency requirements."*

---

## 2. Case Study Quick-Reference Hooks (from `case-studies/pdfs/`)

Always read the target PDF in `case-studies/pdfs/` before starting. Use these verified anchors to keep prompts faithful to each case study:

| Case Study | Acute Pain Points & Legacy Anchor | Executive Tie-Breaker | Top Pillar Focus Areas |
| :--- | :--- | :--- | :--- |
| **Altostrat Media** (`altostrat_media_case_study.pdf`) | Already on GKE, GCS, BigQuery, Cloud Run functions, but has legacy on-prem ingestion/archival, Cloud Monitoring + Prometheus with email alerts, mixed Google Identity + 3P IdP, growing media storage costs, and needs GenAI (NLU chatbots, summarization, harmful-content detection, auditable/explainable AI). | *"Reliability and cost management are our top priorities"* + GenAI-driven engagement & revenue. | Operational Excellence (hybrid K8s + CI/CD), Cost Optimization (GCS media), Security/AI Governance (auditability, safety), Performance (ingestion & GenAI). |
| **EHR Healthcare** (`ehr_healthcare_case_study.pdf`) | Multi-colocation DCs (one lease expiring), K8s clusters, polyglot DBs (`MySQL`, `MS SQL Server`, `Redis`, `MongoDB`), legacy on-prem file/API insurer integrations (staying for years), MS Active Directory, open-source monitoring with ignored email alerts, 99.9% SLA, regulatory compliance. | Eliminate outages from misconfiguration, traffic spikes, and inconsistent monitoring via a scalable, resilient, consistent multi-environment platform. | Reliability (99.9% SLA, DR, colo exit), Operational Excellence (centralized observability, CI/CD, multi-K8s), Security/Compliance (AD federation, HIPAA/regulatory), Hybrid Networking. |
| **Cymbal Retail** (`cymbal_retail_case_study.pdf`) | Mix of on-prem & cloud, polyglot DBs (`MySQL`, `MS SQL Server`, `Redis`, `MongoDB`), K8s clusters, legacy SFTP/ETL batch, custom web app querying relational DBs, IVR + manual call center agents, Grafana/Nagios/Elastic monitoring, manual catalog errors; wants GenAI catalog enrichment (with HITL review UI) + Conversational Commerce (Discovery AI). | Reduce operational/call-center/hosting costs via automation, speed up catalog onboarding, and drive sales conversion. | Performance Optimization (catalog search/Discovery AI, DB deconstruction), Cost Optimization (call center & DC hosting), Operational Excellence (automating SFTP/ETL & HITL workflow), Security/Compliance. |
| **KnightMotives Automotive** (`knightmotives_automotive_case_study.pdf`) | Largely on-prem with outdated mainframe (supply chain) and ERP, fragmented vehicle codebases, poor plant-to-HQ and rural vehicle connectivity, unreliable online build-to-order dealer system (dealers have no hardware budget), past data breaches, EU data protection / autonomous regulations, obsolete AI infrastructure. | *"Enhancing safety and saving lives"* using data/AI that outperforms national safety statistics, with a consistent experience across all vehicle models. | Security/Privacy/Compliance (past breaches, EU GDPR, autonomous regs), Reliability & Networking (plant/HQ, rural, build-to-order), Performance (autonomous AI/ML simulation, telemetry), Operational Excellence (strangler-fig modernization, upskilling). |

---

## 3. Well-Architected Review Rubric (3 Architectural Tiers)

Use this rubric in **Step 3** to evaluate the proposed design per pillar.

| Pillar | Novice (Lift-and-Shift) | Proficient (Managed / Cloud-Native) | Expert (Resilient / Enterprise-Grade) |
| :--- | :--- | :--- | :--- |
| **Operational Excellence** | Manual deployments, bespoke shell scripts, email-only alerts that get ignored, snowflake VMs/clusters. | Managed CI/CD (Cloud Build, Artifact Registry, Cloud Deploy), Infrastructure as Code (Terraform), centralized Cloud Logging & Cloud Monitoring. | Declarative GitOps, automated canary/blue-green rollouts with automatic rollback, SLO/error-budget-driven alerting and self-healing, fleet-wide policy enforcement (GKE Enterprise / Config Sync). |
| **Security, Privacy & Compliance** | Perimeter-only firewalls, static credentials in config files, long-lived service account JSON keys, broad primitive IAM roles (`Owner`/`Editor`). | Least-privilege predefined/custom IAM, Secret Manager, Workforce/Workload Identity Federation, Cloud KMS, Cloud Armor, audit logging enabled. | Zero-trust architecture (BeyondCorp / IAP), VPC Service Controls data-exfiltration perimeters, CMEK with automated rotation, Binary Authorization, Org Policy constraints, automated compliance & AI auditability/explainability. |
| **Reliability** | Single zone/region deployment, single-link VPN/MPLS SPOF, manual backups and untested DR runbooks. | Multi-zone regional HA, managed databases with HA failover, Cloud Load Balancing, Pub/Sub decoupling buffers, documented DR backups. | Multi-region active-active or warm-standby resilience, 99.99% SLA redundant Interconnects across edge availability domains, Global External Application Load Balancer with automated failover, chaos testing / GameDays, verified RPO/RTO. |
| **Cost Optimization** | Overprovisioned always-on VMs, fixed CapEx sizing, single-tier Standard storage for archival media, no budget visibility. | Autoscaling (HPA, Managed Instance Groups, Cloud Run scale-to-zero), Cloud Storage Lifecycle / Autoclass, billing budgets & alerts, FinOps labels. | GKE Autopilot / right-sized node pools + Spot VMs for fault-tolerant batch, strategic 1-yr/3-yr CUDs for steady baseline, Active Assist recommender automation, BigQuery slot/edition optimization & query cost controls. |
| **Performance Optimization** | Monolithic database handling OLTP + OLAP + caching + search; synchronous tight coupling causing peak-hour bottlenecks. | Purpose-built polyglot data tier (Cloud SQL/Spanner, Memorystore, BigQuery), Cloud CDN for edge caching, Pub/Sub async ingestion. | Globally distributed low-latency architecture (Cloud Spanner multi-region, Bigtable for high-throughput time-series/telemetry, Premium Tier networking + Cloud CDN), continuous profiling (Cloud Profiler/Trace) and load-tested latency SLOs. |
| **Sustainability** | Default region selection ignoring carbon intensity; idle dev/test clusters and orphaned disks left running 24/7. | Region selection informed by Google Cloud Region Picker & CFE%, automated scale-to-zero / off-hours shutdowns, idle resource cleanup. | Carbon-aware region placement & batch workload scheduling (shifting flexible AI/ML or ETL jobs to high-CFE% regions/windows), Carbon Footprint dashboard tracked in FinOps/GreenOps reviews, hardware-efficient serverless/TPU/right-sized compute. |
