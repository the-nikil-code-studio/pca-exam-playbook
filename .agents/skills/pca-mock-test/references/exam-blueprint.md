# PCA Mock Test — Official Exam Blueprint & Question-Writing Rubric

Reference specification grounded in the official [Google Cloud Professional Cloud Architect Exam Guide](https://services.google.com/fh/files/misc/professional_cloud_architect_exam_guide_english.pdf) and Google's official *Professional Cloud Architect Sample Questions*.

---

## 1. Official Exam Guide Section Weights & Scope

| Section | Weight | 50-Q Target | 60-Q Target | Core Exam Topics (Official PCA Exam Guide) |
| :--- | :---: | :---: | :---: | :--- |
| **Section 1:** Designing and planning a cloud solution architecture | **~25%** | 12–13 | 15 | Business & technical requirements, Google Cloud Well-Architected Framework (6 pillars), HA/failover, scalability, latency, Gemini Cloud Assist, Gemini LLMs / Agent Builder / Model Garden / AI Hypercomputer, cloud-native networking (VPC, Shared VPC, PSC, LBs), storage/DB & compute mapping (GKE, Cloud Run, Spot VMs), Migration Center & migration plans, license/financial impact. |
| **Section 2:** Managing and provisioning a cloud solution infrastructure | **~17.5%** | 9 | 10–11 | Hybrid & multicloud networking, firewalls/intrusion protection, VPC & LB design, storage allocation/transfer/retention/lifecycle/backup, compute provisioning & volatility (Spot vs. standard, GKE, serverless networking, Google Cloud VMware Engine), Gemini Enterprise Agent Platform pipelines, AI Hypercomputer (GPUs/TPUs), Google AI APIs, NotebookLM & Model Garden integration. |
| **Section 3:** Designing for security and compliance | **~17.5%** | 9 | 10–11 | IAM, resource hierarchy (Org/Folders/Projects), separation of duties, Cloud KMS & CMEK, Secret Manager, VPC Service Controls, Context-Aware Access, Org Policy, Hierarchical Firewall Policy, IAP, service account impersonation, Chrome Enterprise Premium, Workload Identity Federation, software supply chain security, Securing AI (Model Armor, Sensitive Data Protection), compliance (HIPAA/health, children's privacy, data sovereignty, PCI/PII, SOC 2, Audit Logs). |
| **Section 4:** Analyzing and optimizing technical and business processes | **~15%** | 7–8 | 9 | SDLC, CI/CD, troubleshooting & root cause analysis, testing/validation, service catalog, disaster recovery (RTO/RPO), stakeholder & change management, team readiness, CapEx/OpEx cost optimization, business continuity. |
| **Section 5:** Managing implementation | **~12.5%** | 6 | 7–8 | Advising dev/ops on deployment, API management (Apigee), load/unit/integration testing frameworks, migration tooling, Gemini Cloud Assist, programmatic Google Cloud (Cloud Shell/Cloud Code, `gcloud`/`gsutil`/`bq`, Cloud Emulators for Bigtable/Spanner/Pub/Sub/Firestore, Terraform/IaC, Google API best practices & client libraries). |
| **Section 6:** Ensuring solution and operations excellence | **~12.5%** | 6 | 7–8 | Well-Architected Operational Excellence pillar, Cloud Observability (Cloud Monitoring, Cloud Logging, Cloud Trace, Cloud Profiler, Error Reporting, alerting strategies), deployment/release management (canary, blue/green, rollbacks), production support, quality control, production reliability (chaos engineering, penetration testing, load testing). |

---

## 2. Official Google Cloud Case Studies (v6.1 — ONLY Valid Case Studies)

| Case Study Title | Official Google Cloud PDF URL |
| :--- | :--- |
| **Altostrat Media** | https://services.google.com/fh/files/misc/v6.1_pca_altostrat_media_case_study_english.pdf |
| **Cymbal Retail** | https://services.google.com/fh/files/misc/v6.1_pca_cymbal_retail_case_study_english.pdf |
| **EHR Healthcare** | https://services.google.com/fh/files/misc/v6.1_pca_ehr_healthcare_case_study_english.pdf |
| **KnightMotives Automotive** | https://services.google.com/fh/files/misc/v6.1_pca_knightmotives_automotive_case_study_english.pdf |

### Full Exam Mode Case-Study Allocation
- Pick **2** of the 4 case studies above (rotate across exams if the user runs multiple full mocks).
- Allocate **20–30%** of total questions to those 2 case studies:
  - **50-question exam:** 12–14 case-study questions (6–7 per case study) + 36–38 standalone questions.
  - **60-question exam:** 14–16 case-study questions (7–8 per case study) + 44–46 standalone questions.
- Present case-study questions grouped together at the start (mirroring the official sample form) or clearly badged with the case-study header block above each question:
  ```markdown
  > **Case Study:** For this question, refer to the **<Case Study Title>** case study:
  > <Official Google Cloud PDF URL>
  ```

---

## 3. Question-Writing Quality Checklist (Official Patterns 2–6 + Common)

Before presenting any question, verify every item:

- [ ] **Scenario richness:** 3–6 sentences with real constraints (scale, RPO/RTO, latency, budget, compliance, team skill, or legacy integration). No trivia.
- [ ] **Google terminology:** Uses `Google Cloud` (never `GCP`), spells out acronyms on first mention (`Virtual Private Cloud (VPC)`, `Google Kubernetes Engine (GKE)`, `Identity and Access Management (IAM)`), quotes regions/roles/CLI flags inline (`"europe-west2"`, `"roles/storage.objectViewer"`, `"gcloud --auto-delete"`).
- [ ] **Google constraint anchors:** Includes realistic exam qualifiers where appropriate (*"while following Google-recommended practices"*, *"with minimal operational overhead"*, *"in a cost-effective manner"*, *"meeting business and technical requirements"*).
- [ ] **Option lettering & counts:**
  - Single-select: `A.`, `B.`, `C.`, `D.` (exactly 4 options).
  - Multi-select: `A.`, `B.`, `C.`, `D.`, `E.` (exactly 5 options) AND prompt ends with exact suffix `(Choose two)`.
- [ ] **2×2 Paired Distractor Design (MUST):**
  - Single-select options are balanced in length and structure—ideally two architectural pairs (`A/B` vs. `C/D`) where each pair shares a plausible foundation and diverges on one critical architectural, security, or operational choice.
  - Example of good 2×2 pairing:
    - `A. Deploy an external Application Load Balancer, configure VPC firewall rules, and migrate the application to Compute Engine virtual machines.`
    - `B. Deploy an external Application Load Balancer, configure Google Cloud Armor, and migrate the application to Compute Engine virtual machines.`
    - `C. Containerize the application on Google Kubernetes Engine (GKE), expose the pods with a ClusterIP service, and configure a GKE NetworkPolicy.`
    - `D. Containerize the application on Google Kubernetes Engine (GKE), expose the pods with an internal load balancer, and configure Identity-Aware Proxy (IAP).`
- [ ] **No anti-patterns in authoring:** No `"All of the above"`, `"None of the above"`, obvious joke distractors, or length bias giving away the correct choice.
- [ ] **Grounded facts:** Every service capability, IAM role, limit, and recommendation is accurate for current Google Cloud (referencing official Google Cloud documentation and the Well-Architected Framework).

---

## 4. Mistakes Log Reference Mapping & Standalone Template

### Reference Mapping
Use official Google Cloud PDF URLs for case-study misses and Exam Guide sections for standalone topic misses:

| Domain / Case Study | Reference Value |
| :--- | :--- |
| Case Study (Altostrat Media) | `[Altostrat Media](https://services.google.com/fh/files/misc/v6.1_pca_altostrat_media_case_study_english.pdf)` |
| Case Study (Cymbal Retail) | `[Cymbal Retail](https://services.google.com/fh/files/misc/v6.1_pca_cymbal_retail_case_study_english.pdf)` |
| Case Study (EHR Healthcare) | `[EHR Healthcare](https://services.google.com/fh/files/misc/v6.1_pca_ehr_healthcare_case_study_english.pdf)` |
| Case Study (KnightMotives Automotive) | `[KnightMotives Automotive](https://services.google.com/fh/files/misc/v6.1_pca_knightmotives_automotive_case_study_english.pdf)` |
| Architecture & Design | `Exam Guide — Section 1` |
| Networking & Hybrid | `Exam Guide — Section 1 / 2` |
| Compute & Containers | `Exam Guide — Section 1 / 2` |
| Storage & Databases | `Exam Guide — Section 1 / 2` |
| Data Engineering & Analytics | `Exam Guide — Section 1 / 2` |
| AI, ML & Generative AI | `Exam Guide — Section 1 / 2` |
| Security & Compliance | `Exam Guide — Section 3` |
| DevOps & Implementation | `Exam Guide — Section 4 / 5` |
| Observability & Governance | `Exam Guide — Section 6` |

### Standalone `pca-mistakes-log.md` Starter Template (When Running Outside the Playbook Repo)

```markdown
# PCA Practice Exam Mistakes Log

## 2. Decision Matrix / Logged Mistakes

| Date | Domain | Missed Topic | My Wrong Choice (Distractor) | Correct GCP Answer | Decisive Exam Signal | Related Reference |
| --- | --- | --- | --- | --- | --- | --- |

## 3. When NOT to Use (Personal Trap Checklist)

- *(Add recurring exam trap patterns here as they emerge.)*
```
