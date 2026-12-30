---
title: Compute, Containers & Serverless (Cloud Run)
domain: Compute & Containers
order: 3
examWeight: High
tags: [cloud-run, cloud-run-services, cloud-run-jobs, array-jobs, resource-model, concurrency, job-executions, regions-and-zones, high-availability, serverless, containers, https, tls, grpc, websockets, revisions, traffic-splitting, serverless-vpc-access, eventarc, cloud-scheduler, cloud-tasks, pubsub, compute]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide to Compute & Containers on Google Cloud, covering Cloud Run's regional multi-zone resource model, 64-bit Linux containers, managed HTTPS/TLS (*.run.app, HTTP/2, gRPC, WebSockets), immutable revisions & concurrency, Services vs. Jobs/Array Jobs (job executions, tasks, timeouts & retries), rapid scaling (up to 1,000 instances), Serverless VPC Access, GCP integrations, and all 7 invocation triggers.
---

# Compute, Containers & Serverless (Cloud Run)

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Default to **Cloud Run** whenever a prompt asks to deploy **containerized 64-bit Linux application code in any language** with **pay-per-use pricing**, **regional multi-zone HA** (`3+` zones per region, surviving zonal failures automatically), and **minimal ops/scaling overhead**. Use **Cloud Run Services** for continuous **HTTPS (`*.run.app` / custom domain), HTTP/2, gRPC, WebSockets, or event/scheduled** workloads (scaling up to **1,000 instances**, each handling parallel requests via **concurrency**, with **immutable revisions** auto-routed to the **latest healthy revision**), and **Cloud Run Jobs** (including parallel **Array jobs**) for regional batch tasks where **1 task = 1 container instance**, **all tasks must succeed**, and failures are managed via **timeouts & retries**—connecting to private VPC resources via a **Serverless VPC Access connector**.

- **Deploy containerized code written in any language (compiled to a 64-bit Linux binary) with minimal ops, configuration, and scaling effort** → **Cloud Run** *(regional, fully managed serverless compute on Google's infrastructure; pay-per-use pricing)*
- **Built-in resilience against a single-zone failure without managing multi-zone clusters** → **Cloud Run Regional Multi-Zone Distribution** *(each region has `3+` zones; containers spread across multiple zones; a single GCP project can run many services across different regions)*
- **Run continuous containerized code responding to HTTPS web requests, HTTP/2, gRPC, WebSockets, or events** → **Cloud Run Services** *(managed TLS cert on `*.run.app` + optional custom domain; decrypts & forwards to your app's TCP port)*
- **Control maximum parallel requests sent simultaneously to a single container instance** → **Concurrency Setting** *(configured per immutable revision alongside container image, environment variables, and memory limits)*
- **Gradual canary rollouts, instant rollbacks, or automatic cutover to healthy deployments** → **Immutable Revisions & Traffic Splitting** *(every deployment creates an immutable revision; traffic auto-routes ASAP to the **latest healthy revision**)*
- **Run containerized code that executes a discrete unit of work and quits when done (via `gcloud`, schedule, or workflow)** → **Cloud Run Jobs & Job Executions** *(regional resource; **Array jobs** run independent tasks in parallel where **1 task = 1 container instance**; **all tasks must succeed**; configure **task timeouts & retries**)*
- **Reach private resources inside a VPC network from Cloud Run container instances** → **Serverless VPC Access Connector**
- **Trigger Cloud Run services asynchronously, on a schedule, or from GCP events** → **Pub/Sub push**, **Cloud Scheduler**, **Cloud Tasks**, or **Eventarc**
- **Automate builds/deployments and monitor Cloud Run with zero manual setup** → **CI/CD** *(GitHub, Bitbucket, Cloud Source Repositories)* + **Automatic Cloud Logging & Error Reporting** + **IAM**

### Hard Numbers & SLA Cheat Strip

| Metric / Property | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **Platform Abstraction & Pricing** | **Fully managed serverless** on Google's infrastructure · **Pay-per-use pricing** for services | Eliminates VM/cluster management and idle-server cost distractors |
| **Resource Scope & Zonal HA** | **Regional resource** (services & jobs) · Region = **`3+` zones** (e.g., `us-central1` in Iowa) · **1 zone = 1 failure domain** | Cloud Run spreads containers across multiple zones automatically for zonal-failure resilience |
| **Language & Binary Requirement** | **Any language** compiled to a **64-bit Linux binary** and packaged in a **container image** | Rules out Windows-only / non-64-bit-Linux binaries and language-lock-in distractors |
| **Managed HTTPS & Protocols** | Unique **`*.run.app`** subdomain (or **custom domain**) + valid **TLS cert** · supports **`HTTP/2`**, **`gRPC`**, **`WebSockets`** | Cloud Run handles TLS termination and forwards traffic to your app's **TCP port** |
| **Rapid Request-Based Autoscaling & Concurrency** | Scales rapidly up to **`1,000` container instances** (removes idle containers) · **Concurrency** sets max parallel requests per container instance | Handles sudden traffic spikes efficiently without forcing 1-request-per-container waste |
| **Revision Anatomy & Routing** | **Immutable revision** = **container image + env vars + memory limits + concurrency** · Auto-routes ASAP to **latest healthy revision** | Enables zero-downtime canary traffic splitting and instant rollback |
| **Job Execution & Task Rule** | **`1 task = 1 container instance`** · **All tasks** in a job execution must succeed · Handle failures via **task timeouts & retries** | Decisive rule for batch reliability and parallel **Array jobs** |
| **Environment & Integration Parity** | **Identical runtime environment & GCP integrations** for both Services and Jobs *(Cloud SQL, GCS, Firestore, IAM, Cloud Logging/Error Reporting, Serverless VPC Access)* | Eliminates distractors claiming Jobs lack GCP service integrations |

![Cloud Run: Managed Serverless Containers — Services vs. Jobs](./images/compute-and-gke/01-cloud-run-services-vs-jobs.png)
*Visual Bridge: Anchors Cloud Run's fully managed container foundation (any language, minimal ops, native GCP integrations) and splits execution into continuous request/event-driven Services versus run-to-completion Jobs.*

## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)

> [!NOTE]
> **Study Mode Section (Auto-Hidden in Exam Mode `E`):** Start here when learning or revisiting this domain later. Covers "what is what" from basic building blocks upward, plus detailed per-service notes from your study material. Press **`E`** anytime to hide this section and view the pure pre-exam quick refresher.

### 2A. Core Building Blocks (What Is What)

| Concept / Service | 1-Line Definition & Role | Progressive Layer |
| --- | --- | --- |
| **Region & Zones (Single Failure Domains)** | A **region** (e.g., `us-central1` in Iowa) is a geographical location containing **`3+` zones**; each **zone** is a deployment area representing a **single failure domain** abstracted over physical data centers. | Foundation |
| **Container Image (64-bit Linux Binary)** | Standardized package containing application code in any programming language compiled to a **64-bit Linux binary**, required for deploying a service or job to Cloud Run. | Foundation |
| **Cloud Run** | Regional, fully managed serverless compute platform that deploys and runs containers directly on top of Google's infrastructure with pay-per-use pricing and multi-zone HA. | Foundation |
| **Managed HTTPS Endpoint (`*.run.app`) & TLS Termination** | Built-in HTTPS infrastructure providing a valid TLS certificate on a unique `*.run.app` subdomain (or custom domain), decrypting incoming requests, and forwarding them to your container's TCP port. | Foundation |
| **Cloud Run Service (Main Resource)** | Regional main resource of Cloud Run exposing a unique endpoint, scaling container instances across multiple zones in the region, and running continuous code for **web requests** (`HTTPS`, `HTTP/2`, `gRPC`, `WebSockets`) or **events**. | Intermediate |
| **Immutable Revision & Concurrency** | Snapshot created on every deployment containing a **container image + environment settings** (env vars, memory limits, **concurrency**—max parallel requests per container instance); requests auto-route ASAP to the **latest healthy revision** or split across revisions. | Intermediate |
| **Cloud Run Jobs, Job Executions & Array Jobs** | Regional run-to-completion resource where each **job execution** starts one or more independent parallel **tasks** (**1 task = 1 container instance**; **Array jobs** run identical parallel instances); **all tasks must succeed**, with **task timeouts & retries** for failure handling. | Intermediate |
| **Cloud Run Invocation Triggers** | The 7 native ways to invoke a Cloud Run service: **HTTPS**, **gRPC**, **WebSockets**, **Pub/Sub push**, **Cloud Scheduler**, **Cloud Tasks**, and **Eventarc**. | Intermediate |
| **Shared Cloud Run Environment & GCP Integrations** | Unified execution substrate connecting both Services and Jobs to **Cloud SQL**, **Cloud Storage**, **Firestore**, **IAM**, **Cloud Logging / Error Reporting**, and CI/CD repos (**GitHub**, **Bitbucket**, **Cloud Source Repositories**). | Intermediate |
| **Serverless VPC Access Connector** | Networking bridge allowing Cloud Run container instances to privately reach resources hosted inside a Google Cloud **VPC network**. | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Choose a Region & Package a 64-bit Linux Container (Foundation):** Pick a Google Cloud **region** (`3+` zones, each a single failure domain; a single project can host many services across multiple regions) and compile your code (any language) into a **64-bit Linux binary** inside a container image—ensuring service code listens on a **TCP port** for HTTP requests.
2. **Deploy with Managed HTTPS, TLS & Immutable Revisions (Foundation → Intermediate):** Deploying creates a **service** (Cloud Run's main resource) with a unique **`*.run.app`** HTTPS endpoint, valid **TLS certificate**, and an **immutable revision** bundling the container image, env vars, memory limits, and **concurrency** setting. Updating code/config creates a new revision, and Cloud Run routes traffic as soon as possible to the **latest healthy revision** (or splits traffic / rolls back).
3. **Scale Across Zones with Concurrency & Autoscaling (Intermediate):** Each container instance handles multiple parallel requests up to its **concurrency** limit, while Cloud Run rapidly scales out up to **1,000 container instances** (removing idle instances when demand drops) and spreads instances across **multiple zones** in the region so a single-zone failure does not take down your service.
4. **Run Parallel Batch Work via Job Executions & Array Jobs (Intermediate):** For finite tasks that exit when done, create a regional **Cloud Run job** (triggered via `gcloud` CLI, schedule, or workflow). Each run creates a **job execution** launching independent parallel **tasks** (`1 task = 1 container instance`, e.g., **Array jobs** processing multiple Cloud Storage images concurrently), requiring **all tasks to succeed** and recovering from failures using **task timeouts and retries**.
5. **Integrate Privately & Operate End-to-End (Advanced):** Invoke services via any of the **7 triggers** (`HTTPS`, `gRPC`, `WebSockets`, `Pub/Sub push`, `Cloud Scheduler`, `Cloud Tasks`, `Eventarc`), restrict access with **IAM**, reach private VPC resources via a **Serverless VPC Access connector**, connect to **Cloud SQL / Cloud Storage / Firestore**, rely on **automatic Cloud Logging & Error Reporting**, and automate CI/CD from **GitHub, Bitbucket, or Cloud Source Repositories**.

### 2C. Detailed Service Breakdowns (Study Reference)

- **Regions, Zones & Cloud Run Resource Model (Foundation → Intermediate):**
  - *Regions & Zones:* A **region** (e.g., `us-central1` in Iowa, North America) is a geographical location composed of **three or more zones**. Regions and zones are logical abstractions of physical resources across one or more data centers. Each **zone** is a deployment area representing a **single failure domain**.
  - *Main Resource — Cloud Run Service:* The **service** is Cloud Run's primary resource, scoped to a specific **region** (and a single GCP project can run many services across different regions). Each service exposes a unique endpoint and scales automatically.
  - *Automatic Multi-Zone Redundancy:* Container instances of a service can start in **any zone** within the chosen region. Services with high traffic and many instances are **spread out across multiple zones**, keeping the application resilient if one zone experiences an outage.
- **Running Containers on Cloud Run (Foundation):**
  - *Mandatory Packaging:* Every Cloud Run service or job must be packaged as a **container image**.
  - *Language Freedom & Binary Constraint:* Develop in **any programming language**, provided the code compiles to a **64-bit Linux binary** inside the container image.
  - *Low Operational Overhead:* Serverless execution removes infrastructure provisioning, server management, and manual scaling configuration; services use **pay-per-use pricing**.
- **Cloud Run HTTPS, TLS & Protocol Support (Foundation → Intermediate):**
  - *Developer Contract:* Your application code only needs to **listen on a TCP port** and handle HTTP requests—Cloud Run provides the reliable HTTPS infrastructure.
  - *Managed Endpoint & TLS:* Automatically provisions a valid **TLS certificate** and a unique HTTPS endpoint on **`*.run.app`** (with **custom domain** support if needed).
  - *TLS Termination:* Receives incoming HTTPS requests, **decrypts** them, and forwards them to your application container.
  - *Modern Protocols:* Natively supports **WebSockets**, **HTTP/2**, and **gRPC**.
- **Cloud Run Revisions, Concurrency & Autoscaling (Intermediate):**
  - *Revision Composition:* Each deployment creates a **service revision** consisting of a **specific container image** plus **environment settings** (such as **environment variables**, **memory limits**, and the **concurrency value**).
  - *Immutability & Lifecycle:* Revisions are **immutable**—once created, they cannot be modified. Deploying updated code or a different container image creates a **new revision** (e.g., revision 1 → revision 2).
  - *Traffic Routing & Rollouts:* Incoming requests are **automatically routed as soon as possible to the latest healthy service revision**. You can also **roll back** to a previous revision or **split traffic** across multiple revisions simultaneously for gradual rollouts.
  - *Concurrency & Scaling:* A single container instance can receive **many requests simultaneously**—the **concurrency** setting defines the maximum number of parallel requests sent to one container instance. Each revision receiving traffic automatically scales out rapidly up to **1,000 container instances** and **removes idle containers** when demand decreases.
  - *Public & Private Services:* Services can be reachable from the public internet or restricted via access controls (IAM/ingress).
- **Cloud Run Jobs, Job Executions, Tasks & Array Jobs (Intermediate):**
  - *Regional Resource & Lifecycle:* Each **job** is located in a specific Google Cloud **region** and runs containerized code (e.g., a script) that performs bounded work and **stops/quits when done**.
  - *Execution Methods:* Trigger manually via the **`gcloud` CLI**, schedule as a **recurring job**, or execute as **part of a workflow**.
  - *Job Executions & Parallel Tasks (**Array Jobs**):* Executing a job creates a **job execution** that starts **one or multiple independent tasks in parallel**, where **each task runs one container instance**. Jobs running multiple identical container instances in parallel are called **Array jobs** (e.g., processing multiple image files from **Cloud Storage** simultaneously to finish faster).
  - *Success & Failure Handling:* **All tasks** in a job execution must complete successfully for the job execution to succeed. Configure **task timeouts** and **number of retries** to handle task failures.
  - *Platform Parity:* Runs in the **same environment** and uses the **same Google Cloud service integrations** as Cloud Run services.
- **Cloud Run Invocations (7 Trigger Patterns) (Intermediate):**
  - *Synchronous Protocols:* Direct **HTTPS** requests, **gRPC** (service-to-service), and **WebSockets** (persistent bidirectional connections).
  - *Asynchronous, Scheduled & Event-Driven:* **Pub/Sub push messages**, **Cloud Scheduler** (cron-based schedules), **Cloud Tasks** (explicit async task queues), and **Eventarc** (event-driven triggers across GCP).
- **VPC Connectivity, GCP Ecosystem & CI/CD (Intermediate → Advanced):**
  - *Private VPC Access:* Container instances reach resources inside a VPC network through the **Serverless VPC Access connector**.
  - *Data Storage Integrations:* Seamless integration with **Cloud SQL**, **Cloud Storage**, **Firestore**, and other Google Cloud databases/storage services.
  - *Observability & Security:* **Automatic Cloud Logging** for log ingestion and **Error Reporting**, plus **IAM** for service identification and authentication.
  - *Continuous Integration & Delivery (CI/CD):* Native support for continuous delivery from **GitHub**, **Bitbucket**, and **Cloud Source Repositories**.

## 3. Decision Matrices & Trade-Offs (Basics → Advanced)

> [!NOTE]
> **Modular Sub-Topic Rule:** Additional Compute & Containers matrices (e.g., Cloud Run vs. GKE vs. Compute Engine) will be added as sequential `### 3E.` / `### 3F.` sections as those study notes are merged.

### 3A. Cloud Run Workload Model Selection (Services vs. Jobs)

| Option | Execution Lifecycle | Trigger / Invocation Pattern | Parallelism & Scaling | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud Run Services** | Regional; runs continuously (on-demand serving) | **HTTPS**, **HTTP/2**, **gRPC**, **WebSockets**, **Pub/Sub push**, **Cloud Scheduler**, **Cloud Tasks**, **Eventarc** | Multi-zone autoscaling up to **`1,000` instances**; **concurrency** sets parallel requests per instance | Main Cloud Run resource; uses **immutable revisions**, auto-routes to **latest healthy revision**, supports traffic splitting |
| **Cloud Run Jobs** | Regional; runs to completion & **quits when work is done** | **`gcloud` CLI**, **scheduled recurring job**, or **workflow** | **Job execution** launches 1 or multiple parallel tasks (**1 task = 1 container instance**; **Array jobs**) | **All tasks must succeed** for execution success; handle failures with **task timeouts & retries** |

### 3B. Cloud Run Invocation & Trigger Selection Matrix

| Invocation Trigger | Communication Style | Best-Fit Workload / Signal | Key Cloud Run Capability |
| --- | --- | --- | --- |
| **HTTPS / HTTP/2** | Synchronous request-response | Web apps, REST APIs, webhooks | Managed TLS cert on `*.run.app` (or custom domain) |
| **gRPC** | Synchronous high-perf RPC | Low-latency microservice-to-microservice calls | Native `gRPC` & `HTTP/2` support |
| **WebSockets** | Bidirectional persistent connection | Real-time chat, live dashboards, streaming updates | Native `WebSockets` support over managed TLS |
| **Pub/Sub Push** | Asynchronous decoupled messaging | Event fan-out, buffered ingestion pipelines | Pushes messages directly to Cloud Run HTTP endpoint |
| **Cloud Scheduler / Cloud Tasks** | Scheduled cron / explicit async queue | Recurring jobs, rate-limited or deferred background calls | Triggers Cloud Run on schedule or via queued tasks |
| **Eventarc** | Event-driven routing | Reacting to GCP service events or Cloud Audit Logs | Standard eventing bridge directly into Cloud Run |

### 3C. Cloud Run Core Features vs. Operational Benefits

| Capability Area | Platform Feature | Architectural / Operational Benefit |
| --- | --- | --- |
| **Endpoints & Security** | Unique `*.run.app` HTTPS endpoint (custom domain optional), TLS termination, public or private access | Zero manual cert management; **IAM** handles service identity & auth |
| **Scaling & Rollouts** | Multi-zone HA, **concurrency**, autoscaling up to **`1,000` instances**, **immutable revisions** (traffic splitting & rollback) | **Pay-per-use pricing** with zero idle waste, zonal-failure resilience, and safe gradual rollouts |
| **Networking** | **Serverless VPC Access connector** | Securely reach private VPC resources (e.g., private DBs, internal services) |
| **Ecosystem & Delivery** | **Cloud SQL / GCS / Firestore**, **Cloud Logging & Error Reporting**, **GitHub / Bitbucket / Cloud Source Repos** | Build full-featured apps with **automatic logging/error reporting** and built-in **CI/CD** |

### 3D. Cloud Run Resource Hierarchy, Concurrency & Failure-Handling Reference

| Resource / Concept | Scope & Cardinality | Mutability / Lifecycle | Key Exam Behavior |
| --- | --- | --- | --- |
| **Region & Zones** | `1` Region = **`3+` Zones** (e.g., `us-central1`) | Each zone = **1 single failure domain** | Cloud Run distributes containers across zones automatically for HA |
| **Service** | **Regional** (many services per project across regions) | Long-lived; owns unique endpoint & traffic routing | Main Cloud Run resource; spreads high-traffic instances across zones |
| **Revision** | Belongs to a **Service** (1 created per deployment) | **Immutable** (image + env vars + memory + **concurrency**) | Traffic auto-routes ASAP to **latest healthy revision** (or splits/rolls back) |
| **Container Instance** | Runs inside any zone in the Service's region | Ephemeral; scales up to `1,000` and down to zero | Handles **multiple parallel requests** up to the revision's **concurrency** setting |
| **Job Execution & Tasks** | **Regional** (1 execution per Job run; **1 task = 1 container**) | Runs all independent tasks in parallel until exit | **All tasks must succeed**; mitigate failures with **task timeouts & retries** |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Regional Multi-Zone HA Built-In:** Both Cloud Run **services** and **jobs** are **regional** resources (`3+` zones per region, where each zone is a single failure domain). Cloud Run spreads container instances across multiple zones automatically—making services resilient to a **zonal failure** with zero extra setup.
> - **Container Contract & Binary Rule:** Any language works on Cloud Run **as long as it compiles to a 64-bit Linux binary** in a container image—and for services, your app simply **listens on a TCP port** while Cloud Run handles TLS termination.
> - **Immutable Revisions & Concurrency:** A revision locks together the **container image + env vars + memory limits + concurrency**. Requests auto-route ASAP to the **latest healthy revision**, and **concurrency** lets a single container instance serve multiple parallel requests (maximizing efficiency alongside 1,000-instance autoscaling).
> - **Job Execution All-or-Nothing Rule:** In a Cloud Run **job execution**, **1 task = 1 container instance**, tasks run in parallel (**Array jobs**), and **all tasks must succeed** for the execution to succeed—always configure **task timeouts** and **retries** for resilient batch processing.
> - **Private VPC & Built-In Ops:** Use a **Serverless VPC Access connector** to reach private VPC resources; rely on **pay-per-use pricing**, **automatic Cloud Logging & Error Reporting**, **IAM**, and **CI/CD** (GitHub, Bitbucket, Cloud Source Repositories).

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

![Cloud Run: Invocation Triggers, Revisions, Scaling & GCP Integrations](./images/compute-and-gke/02-cloud-run-architecture-and-triggers.png)
*Visual Bridge: Expands Visual 01 into Cloud Run's end-to-end production flow—linking all 7 synchronous and async/event invocation triggers through TLS termination, immutable revisions, 1,000-instance autoscaling / Array jobs, and out to private VPC resources and the GCP ecosystem.*

![Cloud Run: Resource Model, Concurrency, Job Executions & Multi-Zone HA](./images/compute-and-gke/03-cloud-run-resource-model-and-ha.png)
*Visual Bridge: Zooms inside a single Google Cloud Region (`3+` zones) to show Cloud Run's exact resource hierarchy—how immutable Service revisions with concurrency spread across zones for zonal-failure HA, alongside regional Job Executions running parallel 1-container tasks with timeouts and retries.*

```mermaid
flowchart LR
    A["Container Image\n(Any Language -> 64-bit Linux Binary)"] --> B{"Workload Pattern?"}
    B -->|"Continuous: HTTPS, HTTP/2,\ngRPC, WebSockets, or Events"| C["Cloud Run Service (Regional)\n(Immutable Revisions + Concurrency,\nMulti-Zone HA, Scale up to 1,000)"]
    B -->|"Bounded work &\nquits when done"| D["Cloud Run Job (Regional)\n(Job Execution -> Parallel Tasks,\n1 Task = 1 Container, Timeouts & Retries)"]
    C --> E["Shared Cloud Run Environment\n(Serverless VPC Access, Cloud SQL/GCS/Firestore,\nIAM, Auto Logging & Error Reporting)"]
    D --> E
```

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT use Cloud Run Services for run-to-completion batch scripts** that don't serve HTTP requests or events—use **Cloud Run Jobs** (and **Array jobs** for parallel item processing), which perform work and exit cleanly when done.
- **Do NOT use Cloud Run Jobs for live web APIs or synchronous HTTP endpoints**—jobs quit when finished and are not designed to continuously serve incoming web requests; use **Cloud Run Services** instead.
- **Do NOT treat Cloud Run as a zonal resource or assume a single zone outage breaks it**—Cloud Run is a **regional** service (`3+` zones per region) that spreads container instances across multiple zones automatically for zonal-failure resilience.
- **Do NOT assume one Cloud Run container instance can only handle one request at a time**—a single instance can process **multiple parallel requests** simultaneously up to the revision's **concurrency** setting.
- **Do NOT assume a Cloud Run Job execution succeeds if only most tasks pass**—**all tasks** in a job execution must complete successfully for the execution to succeed; configure **task timeouts** and **retries** to handle transient failures.
- **Do NOT deploy Windows-only or non-64-bit-Linux binaries to Cloud Run**—Cloud Run supports any programming language **only if it can be compiled to a 64-bit Linux binary** and packaged in a container image.
- **Do NOT terminate TLS manually inside your Cloud Run container**—Cloud Run provisions the TLS certificate (`*.run.app` or custom domain), decrypts incoming HTTPS traffic, and forwards it to your app listening on a **TCP port**.
- **Do NOT try to mutate an existing Cloud Run revision in-place**—every deployment creates a **new immutable revision** (locking image, env vars, memory, and concurrency); use **traffic splitting** for gradual rollouts or route traffic back to a previous revision for rollbacks.
- **Do NOT assume Cloud Run can reach private VPC IPs out of the box**—container instances require a **Serverless VPC Access connector** to reach resources inside a VPC network.
- **Do NOT assume Cloud Run Jobs require a different integration model than Services**—both run in the same environment and use the same integrations with other Google Cloud services.

## 6. Case Study Links & 60-Second Scenario Drill

### Cross-Domain Links
- Connect Cloud Run design principles, networking, persistence, and monitoring across the playbook: [Architecture & Design](./architecture-and-design.md) · [Networking & Hybrid](./networking-and-hybrid.md) · [Storage & Databases](./storage-and-databases.md) · [Observability & Governance](./observability-and-governance.md).

### 60-Second Scenario Drill (Active Recall)

<details>
<summary><strong>Q1:</strong> Your engineering team built a backend API in Rust and packaged it as a 64-bit Linux container image. They want to deploy it directly on Google's infrastructure without managing servers, TLS certificates, scaling configuration, or cluster operations. What should you recommend?</summary>

**Answer:** **Cloud Run Services** — Cloud Run is a fully managed serverless compute platform that runs 64-bit Linux container images written in any language with pay-per-use pricing, automatic TLS (`*.run.app` or custom domain), and rapid request-based scaling up to 1,000 instances.
</details>

<details>
<summary><strong>Q2:</strong> A team already runs their customer-facing web API on Cloud Run services and now needs to run a containerized nightly database cleanup script that performs its task and exits, using the same Google Cloud service integrations. What is the cleanest serverless fit?</summary>

**Answer:** **Cloud Run Jobs** — Cloud Run jobs are designed for code that performs bounded work and quits when done (triggered via `gcloud`, schedule, or workflow), while running in the exact same environment with the same Google Cloud service integrations as Cloud Run services.
</details>

<details>
<summary><strong>Q3:</strong> A teammate argues you cannot move a nightly batch job to Cloud Run because Cloud Run only supports HTTP request-driven web services. How should you correct this?</summary>

**Answer:** **Cloud Run supports both Services and Jobs** — while **Cloud Run services** respond to web requests and events, **Cloud Run jobs** run containerized code to completion and exit once the work is done.
</details>

<details>
<summary><strong>Q4:</strong> You need to resize and watermark thousands of uploaded images stored in Cloud Storage as fast as possible using a containerized Python script, without managing a cluster or exposing an HTTP endpoint. Which Cloud Run pattern fits best?</summary>

**Answer:** **Cloud Run Array Jobs** — Array jobs run multiple identical container instances in parallel to complete batch work (such as processing multiple Cloud Storage image files simultaneously) faster, then exit when done.
</details>

<details>
<summary><strong>Q5:</strong> Your Cloud Run service needs to roll out a new release to 10% of users first, support instant rollback if error rates spike, and query an internal database hosted on a private IP inside your VPC. Which two Cloud Run features enable this?</summary>

**Answer:** **Immutable Revisions (with Traffic Splitting)** and a **Serverless VPC Access Connector** — each deployment creates an immutable revision for gradual traffic splits and instant rollbacks, while the Serverless VPC Access connector enables container instances to reach private VPC resources.
</details>

<details>
<summary><strong>Q6:</strong> A Cloud Run microservice must communicate with another service over gRPC, support real-time browser updates over WebSockets, and also be triggered asynchronously when new Cloud Audit Log events occur. Are all three supported natively on Cloud Run?</summary>

**Answer:** **Yes** — Cloud Run natively supports **gRPC**, **HTTP/2**, and **WebSockets** over its managed HTTPS/TLS endpoint, and can be triggered by **Eventarc** for GCP events (alongside **Pub/Sub push**, **Cloud Scheduler**, and **Cloud Tasks**).
</details>

<details>
<summary><strong>Q7:</strong> You update an environment variable and increase the memory limit and concurrency setting on an existing Cloud Run service without changing the container image. What happens to the existing revision, and how is traffic routed?</summary>

**Answer:** **A new immutable revision is created** — revisions bundle the container image *and* environment settings (env vars, memory limits, concurrency) and cannot be modified in-place; Cloud Run automatically routes requests as soon as possible to the **latest healthy revision**, with each container instance handling parallel requests up to the new **concurrency** value.
</details>

<details>
<summary><strong>Q8:</strong> A regional Cloud Run job execution launches 20 parallel tasks (1 container instance per task). 19 tasks finish cleanly, but 1 task fails due to a transient downstream blip. What is the status of the job execution, and how should you harden it?</summary>

**Answer:** **The job execution fails** — **all tasks** in a Cloud Run job execution must complete successfully for the execution to succeed; configure **task timeouts** and **number of retries** so transient task failures recover automatically.
</details>
