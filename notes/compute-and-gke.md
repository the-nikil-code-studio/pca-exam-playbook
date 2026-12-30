---
title: Compute, Containers & Serverless (Cloud Run)
domain: Compute & Containers
order: 3
examWeight: High
tags: [cloud-run, cloud-run-services, cloud-run-jobs, serverless, containers, compute]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide to Compute & Containers on Google Cloud, covering Cloud Run's fully managed serverless container platform, any-language container execution, native GCP integrations, and choosing between Cloud Run services and Cloud Run jobs.
---

# Compute, Containers & Serverless (Cloud Run)

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Default to **Cloud Run** whenever a prompt asks to deploy **containerized application code in any language** directly on Google's infrastructure with **minimal operational, configuration, and scaling overhead**—choose **Cloud Run services** for continuous code responding to **web requests or events**, and **Cloud Run jobs** for bounded tasks that **perform work and exit when done**.

- **Deploy containerized code written in any language with minimal ops, configuration, and scaling effort** → **Cloud Run** *(fully managed compute platform on Google's infrastructure)*
- **Run continuous containerized code that responds to HTTP web requests or events** → **Cloud Run Services**
- **Run containerized code that executes a discrete unit of work and quits upon completion** → **Cloud Run Jobs**
- **Build full-featured serverless apps using identical runtime environments and native GCP service integrations across both request-driven and batch workloads** → **Cloud Run Services + Cloud Run Jobs** *(shared runtime environment and integrations)*

### Hard Numbers & SLA Cheat Strip

| Metric / Property | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **Platform Abstraction** | **Fully managed** compute platform on Google's infrastructure | Eliminates self-managed cluster/VM overhead when no OS or Kubernetes control is required |
| **Language & Runtime Support** | **Any language** packaged as a **container image** | Removes language-lock-in distractors (unlike fixed-runtime serverless platforms) |
| **Workload Execution Models** | **2 modes:** **Services** *(continuous, web requests/events)* · **Jobs** *(run-to-completion, quit when done)* | Decisive split between serving HTTP/event traffic vs. executing bounded batch/script work |
| **Environment & Integration Parity** | **Identical runtime environment & GCP integrations** for both Services and Jobs | Eliminates distractors claiming Jobs require a separate platform or lack GCP service integrations |

![Cloud Run: Managed Serverless Containers — Services vs. Jobs](./images/compute-and-gke/01-cloud-run-services-vs-jobs.png)
*Visual Bridge: Anchors Cloud Run's fully managed container foundation (any language, minimal ops, native GCP integrations) and splits execution into continuous request/event-driven Services versus run-to-completion Jobs.*

## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)

> [!NOTE]
> **Study Mode Section (Auto-Hidden in Exam Mode `E`):** Start here when learning or revisiting this domain later. Covers "what is what" from basic building blocks upward, plus detailed per-service notes from your study material. Press **`E`** anytime to hide this section and view the pure pre-exam quick refresher.

### 2A. Core Building Blocks (What Is What)

| Concept / Service | 1-Line Definition & Role | Progressive Layer |
| --- | --- | --- |
| **Container Image** | Standardized package containing your application code (in any programming language) and its runtime dependencies, ready to deploy on Cloud Run. | Foundation |
| **Cloud Run** | Fully managed compute platform that deploys and runs containers directly on top of Google's infrastructure with minimal operational, configuration, and scaling overhead. | Foundation |
| **Cloud Run Services** | Continuous Cloud Run workload model designed to run containerized code that responds to **web requests** or **events**. | Intermediate |
| **Cloud Run Jobs** | Run-to-completion Cloud Run workload model designed to run containerized code that performs a discrete unit of work (a job) and **quits when the work is done**. | Intermediate |
| **Shared Cloud Run Environment & GCP Integrations** | Unified execution substrate allowing both Cloud Run services and Cloud Run jobs to use the same Google Cloud integrations to build full-featured applications. | Intermediate |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Package Any Language as a Container (Foundation):** Write application code in whatever language best fits your team and build it into a container image—if it can be built as a container image, it can be deployed to Cloud Run.
2. **Offload Infrastructure Operations to Cloud Run (Foundation):** Deploy the container directly on Google's managed infrastructure without spending time provisioning servers, tuning scaling mechanics, or managing underlying OS/cluster configuration.
3. **Select the Right Execution Model (Intermediate):** Map continuous, incoming-traffic workloads (HTTP web requests or event triggers) to **Cloud Run services**, and map finite, task-based workloads (scripts, migrations, batch processing that exits on completion) to **Cloud Run jobs**.
4. **Compose Full-Featured Cloud Architectures (Intermediate → Advanced):** Connect both services and jobs to surrounding Google Cloud services (storage, databases, messaging, observability) using the same shared Cloud Run runtime environment and native integrations.

### 2C. Detailed Service Breakdowns (Study Reference)

- **Cloud Run Platform Overview (Foundation):**
  - *Managed Serverless Compute:* Runs containers directly on top of Google's infrastructure as a fully managed compute platform.
  - *Language Agnosticism:* Supports application code written in **any programming language**, provided you can package it into a container image.
  - *Low Operational Overhead:* Designed so engineering teams can build full-featured applications without spending significant time operating, configuring, or manually scaling the underlying compute service.
  - *Ecosystem Fit:* Integrates smoothly with other Google Cloud services across storage, databases, networking, and eventing.
- **Cloud Run Services (Intermediate):**
  - *Execution Lifecycle:* Runs continuously to handle incoming workloads on demand.
  - *Trigger Sources:* Purpose-built for code that responds to **web requests** (HTTP/HTTPS) or **events**.
  - *Common Use Cases:* REST/gRPC APIs, web backends, microservices, and event-driven webhook handlers.
- **Cloud Run Jobs (Intermediate):**
  - *Execution Lifecycle:* Starts, executes a bounded piece of work (a job), and **quits when the work is done** (no persistent request-listening loop required).
  - *Shared Platform Parity:* Runs in the **same environment** as Cloud Run services and supports the **same integrations** with other Google Cloud services.
  - *Common Use Cases:* Database migrations, periodic batch scripts, data transformations, and one-off administrative tasks.

## 3. Decision Matrices & Trade-Offs (Basics → Advanced)

> [!NOTE]
> **Modular Sub-Topic Rule:** Additional Compute & Containers matrices (e.g., Cloud Run vs. GKE vs. Compute Engine) will be added as sequential `### 3B.` / `### 3C.` sections as those study notes are merged.

### 3A. Cloud Run Workload Model Selection (Services vs. Jobs)

| Option | Execution Lifecycle | Trigger / Invocation Pattern | Shared Capabilities | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud Run Services** | Runs continuously (on-demand serving) | Responds to **web requests** or **events** | Same Cloud Run runtime environment & GCP service integrations | Choose whenever the app exposes an HTTP endpoint, API, web UI, or event handler |
| **Cloud Run Jobs** | Runs to completion & **quits when work is done** | Executes discrete tasks / batch jobs | Same Cloud Run runtime environment & GCP service integrations | Choose for finite scripts, batch work, or migrations that do **not** serve web requests |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Any Language via Containers:** Whenever an exam prompt mentions a legacy or niche language/binary packaged in a container and asks for minimal operational overhead, **Cloud Run** is the immediate front-runner.
> - **Services vs. Jobs Split:** Don't force a batch script into a web-serving container just to use Cloud Run—use **Cloud Run jobs** for code that performs work and exits, and **Cloud Run services** for code that serves web requests or events.
> - **Unified Platform Parity:** Both **Cloud Run services** and **Cloud Run jobs** execute in the same environment and share the exact same Google Cloud service integrations, simplifying architectures that combine APIs with background jobs.
> - **Build vs. Ops Trade-off:** Cloud Run maximizes velocity by letting teams focus on application code and GCP integrations rather than operating, configuring, and scaling compute infrastructure.

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

```mermaid
flowchart LR
    A["Container Image\n(Any Language)"] --> B{"Workload Pattern?"}
    B -->|"Responds to web requests\nor events (continuous)"| C["Cloud Run Service"]
    B -->|"Performs bounded work\n& quits when done"| D["Cloud Run Job"]
    C --> E["Shared Cloud Run Environment\n& Native GCP Service Integrations"]
    D --> E
```

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT use Cloud Run Services for run-to-completion batch scripts** that don't serve HTTP requests or events—use **Cloud Run Jobs**, which are purpose-built to perform work and exit cleanly when done.
- **Do NOT use Cloud Run Jobs for live web APIs or synchronous HTTP endpoints**—jobs quit when finished and are not designed to continuously serve incoming web requests; use **Cloud Run Services** instead.
- **Do NOT assume Cloud Run restricts you to specific languages**—if you can build a container image of your code in any language, you can deploy it on Cloud Run.
- **Do NOT assume Cloud Run Jobs require a different integration model than Services**—both run in the same environment and use the same integrations with other Google Cloud services.

## 6. Case Study Links & 60-Second Scenario Drill

### Cross-Domain Links
- Connect Cloud Run design principles, networking, persistence, and monitoring across the playbook: [Architecture & Design](./architecture-and-design.md) · [Networking & Hybrid](./networking-and-hybrid.md) · [Storage & Databases](./storage-and-databases.md) · [Observability & Governance](./observability-and-governance.md).

### 60-Second Scenario Drill (Active Recall)

<details>
<summary><strong>Q1:</strong> Your engineering team built a backend API in Rust and packaged it as a container image. They want to deploy it directly on Google's infrastructure without managing servers, scaling configuration, or cluster operations. What should you recommend?</summary>

**Answer:** **Cloud Run Services** — Cloud Run is a fully managed compute platform that runs container images written in any language with minimal ops/scaling overhead, and **services** specifically handle continuous web requests and events.
</details>

<details>
<summary><strong>Q2:</strong> A team already runs their customer-facing web API on Cloud Run services and now needs to run a containerized nightly database cleanup script that performs its task and exits, using the same Google Cloud service integrations. What is the cleanest serverless fit?</summary>

**Answer:** **Cloud Run Jobs** — Cloud Run jobs are designed for code that performs bounded work and quits when done, while running in the exact same environment with the same Google Cloud service integrations as Cloud Run services.
</details>

<details>
<summary><strong>Q3:</strong> A teammate argues you cannot move a nightly batch job to Cloud Run because Cloud Run only supports HTTP request-driven web services. How should you correct this?</summary>

**Answer:** **Cloud Run supports both Services and Jobs** — while **Cloud Run services** respond to web requests and events, **Cloud Run jobs** run containerized code to completion and exit once the work is done.
</details>
