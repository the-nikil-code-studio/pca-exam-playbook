---
title: Compute, Containers & Serverless (Cloud Run)
domain: Compute & Containers
order: 3
examWeight: High
tags: [cloud-run, cloud-run-services, cloud-run-jobs, array-jobs, resource-model, autoscaling, scale-to-zero, cold-start, min-instances, max-instances, max-concurrency, concurrency, job-executions, regions-and-zones, high-availability, container-lifecycle, shutdown-hook, yaml-deployment, iam, iam-policies, roles-run-invoker, roles-run-admin, allUsers, service-to-service-auth, service-identity, least-privilege, service-account, environment-variables, secret-manager, secrets, terraform, serverless, containers, https, tls, grpc, websockets, revisions, traffic-splitting, serverless-vpc-access, eventarc, cloud-scheduler, cloud-tasks, pubsub, compute]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide to Compute & Containers on Google Cloud, covering Cloud Run's regional multi-zone resource model, 64-bit Linux containers, service creation (Console, CLI, YAML) & permanent *.run.app HTTPS/TLS endpoints (HTTP/2, gRPC, WebSockets), 5-state container lifecycle & graceful shutdown hooks, autoscaling mechanics (Internal ALB, 60% CPU target, scale to zero, cold starts, min/max instances, max concurrency 80->1,000), IAM authorization, access control & least-privilege service identity, environment variables vs. Secret Manager, immutable revisions, Services vs. Jobs/Array Jobs, Serverless VPC Access, GCP integrations, and all 7 invocation triggers.
---

# Compute, Containers & Serverless (Cloud Run)

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Default to **Cloud Run** whenever a prompt asks to deploy **containerized 64-bit Linux application code in any language** (via **Console, `gcloud` CLI, or YAML**) with **pay-per-use pricing**, **regional multi-zone HA** (`3+` zones per region), and **minimal ops/scaling overhead**. An **Internal Application Load Balancer** routes traffic to **immutable revisions** (auto-routed to the **latest healthy revision**) and autoscales using request rate + **`60%` CPU utilization target** (**scale to zero** vs. **minimum instances** for cold starts; **maximum concurrency** `80`→`1,000`; **maximum instances** `100` default / `1,000` quota). Every deploy (`run.googleapis.com`) and GCP API call is authorized by resource-attached **IAM policies** (`member → single role`): by default only **Owner/Editor** can manage or invoke; **Owner** or **`roles/run.admin`** can modify IAM policies to grant **`roles/run.invoker`** to **`allUsers`** (`--allow-unauthenticated`, public) or to **`serviceAccount:<sa_email>`** (private service-to-service); always replace the **default Compute Engine service account** (`Editor`) with a **dedicated user-managed service account**; pass non-sensitive config via **environment variables** and store sensitive credentials (API keys, passwords) in **Secret Manager** (**Secret** metadata + **Secret Version** payload). Use **Cloud Run Jobs** (**Array jobs**) for regional batch tasks (**1 task = 1 container**, **all tasks must succeed**, **timeouts & retries**) and a **Serverless VPC Access connector** for private VPC access.

- **Deploy containerized code written in any language (compiled to a 64-bit Linux binary) with minimal ops, configuration, and scaling effort** → **Cloud Run** *(regional, fully managed serverless compute on Google's infrastructure; pay-per-use pricing)*
- **Deploy a service interactively or declaratively with a URL that never changes across revisions** → **Google Cloud Console, `gcloud` CLI, or YAML Configuration File** *(first deployment creates the service + Revision 1 and a **unique, permanent `*.run.app` HTTPS URL**; `gcloud run deploy` calls `run.googleapis.com`)*
- **Inject non-sensitive runtime configuration (key-value pairs) into a Cloud Run service, job, or revision** → **Environment Variables** *(managed via **Console, `gcloud` CLI, YAML, or Terraform**; read at runtime via Python `os.environ.get()`, Node.js `process.env`, Java `System.getenv()`)*
- **Store and manage sensitive downstream credentials (API keys, passwords) for Cloud Run** → **Secret Manager** *(**Secret** = metadata object [replication locations, labels, permissions] + **Secret Version** = actual text string or binary blob payload)*
- **Enforce least privilege for a Cloud Run service's runtime identity (avoiding the over-privileged default Compute Engine SA)** → **Dedicated User-Managed Service Account** *(default is the **Compute Engine service account** with broad **Project Editor** read/write permissions via policy binding inheritance → create a user-managed SA via Console/`gcloud` CLI, assign as service identity via Console/`gcloud` CLI/YAML/Terraform, and bind predefined or custom roles only on needed resources)*
- **Make a Cloud Run service publicly accessible (allow unauthenticated invocations)** → **Grant `roles/run.invoker` to `allUsers`** *(or pass `--allow-unauthenticated` on `gcloud run deploy`; configure via **Console, `gcloud` CLI, YAML, or Terraform**; requires **Project Owner** or **`roles/run.admin`**)*
- **Authorize a specific user or service account to invoke a private Cloud Run service or job (service-to-service auth)** → **`gcloud run [services | jobs] add-iam-policy-binding <name> --member=serviceAccount:<sa_email> --role=roles/run.invoker`** *(or via Google Cloud console)*
- **Modify IAM policies on a project or an individual Cloud Run service/job** → **Project Owner** or **Cloud Run Admin (`roles/run.admin`)** *(by default only **Owner** or **Editor** can create, update, delete, or invoke)*
- **Built-in resilience against a single-zone failure without managing multi-zone clusters** → **Cloud Run Regional Multi-Zone Distribution** *(each region has `3+` zones; containers spread across multiple zones; a single GCP project can run many services across different regions)*
- **Run continuous containerized code responding to HTTPS web requests, HTTP/2, gRPC, WebSockets, or events** → **Cloud Run Services** *(managed TLS cert on `*.run.app` + optional custom domain; decrypts & forwards to your app's TCP port)*
- **Eliminate cold-start request queuing latency after idle periods (trading off idle billing cost)** → **Minimum Instances** *(overrides default **scale to zero** by keeping warm idle instances ready)*
- **Cap runaway compute costs or protect downstream databases with limited concurrent open connections** → **Maximum Instances** *(default **`100`** per service; default service quota **`1,000`** increasable via quota request — setting too low can block peak traffic)*
- **Reduce CPU/memory cost by packing more parallel requests into each container instance** → **Maximum Concurrency** *(default **`80`** concurrent requests/instance; configurable up to **`1,000`**)*
- **Gracefully flush buffers or close DB connections before a container terminates** → **Container Lifecycle Shutdown Hook** *(5 states: **Starting → Serving requests ↔ Idle → Shutting down → Stopped**)*
- **Gradual canary rollouts, instant rollbacks, or automatic cutover to healthy deployments** → **Immutable Revisions & Traffic Splitting** *(every deployment creates an immutable revision; traffic auto-routes ASAP to the **latest healthy revision**)*
- **Run containerized code that executes a discrete unit of work and quits when done (via `gcloud`, schedule, or workflow)** → **Cloud Run Jobs & Job Executions** *(regional resource; **Array jobs** run independent tasks in parallel where **1 task = 1 container instance**; **all tasks must succeed**; configure **task timeouts & retries**)*
- **Reach private resources inside a VPC network from Cloud Run container instances** → **Serverless VPC Access Connector**
- **Trigger Cloud Run services asynchronously, on a schedule, or from GCP events** → **Pub/Sub push**, **Cloud Scheduler**, **Cloud Tasks**, or **Eventarc**
- **Automate builds/deployments and monitor Cloud Run with zero manual setup** → **CI/CD** *(GitHub, Bitbucket, Cloud Source Repositories)* + **Automatic Cloud Logging & Error Reporting** + **IAM**

### Hard Numbers & SLA Cheat Strip

| Metric / Property | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **Platform Abstraction & Pricing** | **Fully managed serverless** on Google's infrastructure · **Pay-per-use pricing** for services | Eliminates VM/cluster management and idle-server cost distractors |
| **Deployment Methods & URL Permanence** | **3 methods:** **Console**, **`gcloud` CLI** (`run.googleapis.com`), **YAML config** · Unique **`*.run.app` URL is permanent** | First deploy creates Service + Rev 1; endpoint URL never changes across deployments |
| **Environment Variables** | **Key-value pairs** injected into Service/Job/Revision (Console, CLI, YAML, Terraform) · Read via `os.environ.get` (Python), `process.env` (Node.js), `System.getenv()` (Java) | Standard mechanism for non-sensitive runtime configuration |
| **Secret Manager Anatomy** | **Secret** = metadata (replication locations, labels, permissions) + versions · **Secret Version** = actual payload (**text string or binary blob**) | Recommended way to store API keys, passwords & sensitive credentials for Cloud Run |
| **IAM Policy Structure** | Always **attached to a resource** · List of **policy bindings** (`1 binding = member + single role`; a member can hold multiple bindings) | Controls every GCP API call identically (deploying Cloud Run, publishing to Pub/Sub, invoking services) |
| **Default Access vs. Policy Admin** | Default create/update/delete/invoke = **Project Owner or Editor** · Modify IAM policies = **Project Owner or `roles/run.admin`** | Editor cannot change IAM policies or make a service public—need Owner or Cloud Run Admin |
| **Public vs. Private Invocation** | Public = **`roles/run.invoker` → `allUsers`** (or `--allow-unauthenticated`; Console/CLI/YAML/Terraform) · Private = **`roles/run.invoker` → `serviceAccount:<sa_email>`** | Decisive least-privilege pattern for public APIs vs. private service-to-service calls |
| **Default Service Identity vs. Least Privilege** | Default = **Compute Engine default SA** (**Project Editor** via policy binding inheritance = high risk) · Best practice = **dedicated user-managed SA** + predefined/custom roles | Classic PCA security trap—never leave production Cloud Run services on the default Editor SA |
| **Autoscaling LB & CPU Target** | **Internal Application Load Balancer** · Target **`60%` CPU utilization** (plus incoming request rate) | Explains why Cloud Run adds instances before containers saturate at 100% CPU |
| **Scale to Zero & Minimum Instances** | Default **`0`** (**scale to zero** → zero idle cost; first requests queue = **cold start**) · **`min instances > 0`** keeps warm idle instances (incurs billing cost) | Decisive latency vs. cost knob on PCA |
| **Maximum Instances & Service Quota** | Default max instances = **`100`** · Default service quota = **`1,000` instances** (quota increase available) | Controls cost & protects downstream DB connection limits; setting too low starves spikes |
| **Maximum Concurrency per Instance** | Default = **`80` concurrent requests/instance** · Max = **`1,000` concurrent requests/instance** | Cloud Run auto-adjusts up to max; higher concurrency = fewer instances = lower CPU/memory cost |
| **Container Lifecycle States** | **5 states:** `Starting` → `Serving requests` ↔ `Idle` → `Shutting down` *(graceful via **shutdown hook**)* → `Stopped` | Implement the **shutdown hook** for graceful connection/state cleanup |
| **Resource Scope & Zonal HA** | **Regional resource** (services & jobs) · Region = **`3+` zones** (e.g., `us-central1` in Iowa) · **1 zone = 1 failure domain** | Cloud Run spreads containers across multiple zones automatically for zonal-failure resilience |
| **Language & Binary Requirement** | **Any language** compiled to a **64-bit Linux binary** and packaged in a **container image** | Rules out Windows-only / non-64-bit-Linux binaries and language-lock-in distractors |
| **Managed HTTPS & Protocols** | Unique **`*.run.app`** subdomain (or **custom domain**) + valid **TLS cert** · supports **`HTTP/2`**, **`gRPC`**, **`WebSockets`** | Cloud Run handles TLS termination and forwards traffic to your app's **TCP port** |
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
| **Managed HTTPS Endpoint (`*.run.app`) & TLS Termination** | Built-in HTTPS infrastructure providing a valid TLS certificate on a **unique, permanent `*.run.app` URL** (does not change over time; custom domain optional), decrypting incoming requests and forwarding them to your container's TCP port. | Foundation |
| **Environment Variables** | Key-value pairs injected into a Cloud Run container (configured on create/update/revision via Console, `gcloud` CLI, YAML, or Terraform) and accessed at runtime via language libraries (`os.environ.get`, `process.env`, `System.getenv()`). | Foundation |
| **IAM Policy & Policy Bindings** | Resource-attached authorization document consisting of a **list of policy bindings** (each binding maps a **member/identity** to a **single role**; a member can hold multiple bindings) verified by IAM on every GCP API call (e.g., `run.googleapis.com` or Pub/Sub). | Foundation |
| **Cloud Run Service (Main Resource)** | Regional main resource of Cloud Run (deployed via **Console**, **`gcloud` CLI**, or **YAML**); first deploy creates the service + Revision 1, and you interact with it to deploy images, roll back, or update env vars/scaling. | Intermediate |
| **Secret Manager (Secret vs. Secret Version)** | Google Cloud service for storing, managing, and accessing sensitive configuration (API keys, passwords): a **Secret** holds metadata (replication locations, labels, permissions) and versions, while each **Secret Version** stores the actual payload as a **text string or binary blob**. | Intermediate |
| **5-State Container Lifecycle & Shutdown Hook** | Runtime state machine (**Starting → Serving requests ↔ Idle → Shutting down → Stopped**); handling the **shutdown hook** allows Cloud Run to stop your application **gracefully**. | Intermediate |
| **Internal Application Load Balancer & Autoscaler** | Distributes incoming requests across a revision's container instances and scales instance count dynamically based on request rate, **`60%` CPU utilization target**, max concurrency, and min/max instance settings. | Intermediate |
| **Scale to Zero & Request Queuing (Cold Start)** | Default behavior shutting down even the last idle container for **$0 idle cost**; the first few incoming requests queue while the first container starts (**cold start**). | Intermediate |
| **Minimum Instances** | Overrides scale-to-zero by keeping a specified floor of warm idle instances ready to serve requests immediately, eliminating cold-start latency while **incurring idle billing costs**. | Intermediate |
| **Maximum Instances** | Caps the total number of container instances started by a service revision (default **`100`**; default service quota **`1,000`**, increasable) for **cost control** and **downstream resource protection** (e.g., DB connection limits). | Intermediate |
| **Immutable Revision & Maximum Concurrency** | Deployment snapshot bundling **container image + env vars + memory limits + max concurrency** (default **`80`**, max **`1,000`** parallel requests/instance); requests auto-route ASAP to the **latest healthy revision** or split across revisions. | Intermediate |
| **Cloud Run Admin (`roles/run.admin`) & Cloud Run Invoker (`roles/run.invoker`)** | Core Cloud Run IAM roles: **`roles/run.admin`** (alongside Project Owner) modifies IAM policies on projects/services/jobs; **`roles/run.invoker`** grants invocation rights to **`allUsers`** (public) or specific users / **`serviceAccount:<sa_email>`** (private). | Intermediate |
| **Cloud Run Service Identity (Default vs. User-Managed SA)** | Runtime identity of a Cloud Run service: defaults to the over-privileged **Compute Engine service account** (broad **Project Editor** role via policy binding inheritance); best practice is a **dedicated user-managed service account** with least-privilege predefined/custom roles. | Intermediate |
| **Cloud Run Jobs, Job Executions & Array Jobs** | Regional run-to-completion resource where each **job execution** starts one or more independent parallel **tasks** (**1 task = 1 container instance**; **Array jobs** run identical parallel instances); **all tasks must succeed**, with **task timeouts & retries** for failure handling. | Intermediate |
| **Cloud Run Invocation Triggers** | The 7 native ways to invoke a Cloud Run service: **HTTPS**, **gRPC**, **WebSockets**, **Pub/Sub push**, **Cloud Scheduler**, **Cloud Tasks**, and **Eventarc**. | Intermediate |
| **Shared Cloud Run Environment & GCP Integrations** | Unified execution substrate connecting both Services and Jobs to **Cloud SQL**, **Cloud Storage**, **Firestore**, **IAM**, **Cloud Logging / Error Reporting**, and CI/CD repos (**GitHub**, **Bitbucket**, **Cloud Source Repositories**). | Intermediate |
| **Serverless VPC Access Connector** | Networking bridge allowing Cloud Run container instances to privately reach resources hosted inside a Google Cloud **VPC network**. | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Choose a Region & Package a 64-bit Linux Container (Foundation):** Pick a Google Cloud **region** (`3+` zones, each a single failure domain; a single project can host many services across multiple regions) and compile your code (any language) into a **64-bit Linux binary** inside a container image—ensuring service code listens on a **TCP port** for HTTP requests.
2. **Deploy via IAM-Authorized API Calls & Configure Runtime Settings (Foundation):** Deploy via Console, `gcloud run deploy` (`run.googleapis.com`), or YAML—authorized by resource-attached **IAM policies** (`member → single role` bindings). Inject non-sensitive key-value **environment variables** (Console, CLI, YAML, Terraform; read via `os.environ.get`, `process.env`, `System.getenv()`) and store sensitive downstream credentials (API keys, passwords) in **Secret Manager** (**Secret** metadata + **Secret Version** payload). First deploy creates Service + Revision 1 with a **permanent `*.run.app` HTTPS URL**.
3. **Handle Requests Across the 5-State Container Lifecycle (Intermediate):** Incoming requests pass through an **Internal Application Load Balancer** to container instances, driving the 5-state lifecycle: **Starting** (materializing image & starting app) → **Serving requests** ↔ **Idle** → **Shutting down** (graceful stop via **shutdown hook**) → **Stopped**.
4. **Tune Autoscaling, Concurrency & Cold Starts (Intermediate → Advanced):** Cloud Run scales instances across **multiple zones** based on request rate and a **`60%` CPU utilization target**. By default, services **scale to zero** (zero idle cost, but initial requests queue in a **cold start**) unless you set **minimum instances** (warm idle instances, incurs billing). Control instance sprawl and costs via **maximum concurrency** (default **`80`**, max **`1,000`** req/instance) and **maximum instances** (default **`100`**, default service quota **`1,000`** increasable) to cap spend and protect connection-limited downstream databases.
5. **Control Inbound Access & Enforce Least-Privilege Runtime Identity (Intermediate → Advanced):** For *inbound* access, only **Owner/Editor** can manage/invoke by default, and only **Owner** or **`roles/run.admin`** can modify IAM policies to grant **`roles/run.invoker`** to **`allUsers`** (public) or `serviceAccount:<sa_email>` (private service-to-service). For *outbound* runtime identity, replace the default **Compute Engine service account** (`Editor` via policy binding inheritance) with a **dedicated user-managed service account** (Console/`gcloud` CLI/YAML/Terraform) bound to least-privilege predefined/custom roles. Combine with **Cloud Run jobs / Array jobs**, the **7 invocation triggers**, **Serverless VPC Access connector**, **Cloud SQL / GCS / Firestore**, **automatic Cloud Logging & Error Reporting**, and CI/CD.

### 2C. Detailed Service Breakdowns (Study Reference)

- **Regions, Zones & Cloud Run Resource Model (Foundation → Intermediate):**
  - *Regions & Zones:* A **region** (e.g., `us-central1` in Iowa, North America) is a geographical location composed of **three or more zones**. Regions and zones are logical abstractions of physical resources across one or more data centers. Each **zone** is a deployment area representing a **single failure domain**.
  - *Main Resource — Cloud Run Service:* The **service** is Cloud Run's primary resource, scoped to a specific **region** (and a single GCP project can run many services across different regions). Each service exposes a unique endpoint and scales automatically.
  - *Automatic Multi-Zone Redundancy:* Container instances of a service can start in **any zone** within the chosen region. Services with high traffic and many instances are **spread out across multiple zones**, keeping the application resilient if one zone experiences an outage.
- **Creating a Cloud Run Service & 5-State Container Lifecycle (Foundation → Intermediate):**
  - *First Deployment & Management:* Deploying a container image for the first time creates both the **service** and its **first revision**. You can deploy via the **Google Cloud console**, the **`gcloud` CLI** (making an API call to **`run.googleapis.com`**), or a **YAML configuration file**. You interact primarily with the **service resource** to deploy a new container image, roll back to a previous revision, or update configuration settings (such as environment variables and scaling).
  - *Permanent Endpoint & Request Forwarding:* Each service receives a **unique and permanent HTTPS endpoint URL** on a subdomain of `run.app` (`*.run.app`) that **does not change over time**. When requests arrive at the URL, Cloud Run starts a container and forwards the requests to it.
  - *5-State Container Lifecycle:*
    1. **Starting:** Cloud Run materializes the container image and starts your application.
    2. **Serving requests:** The container is actively handling incoming web requests.
    3. **Idle:** The container is not currently handling web requests.
    4. **Shutting down:** If your application handles the **shutdown hook**, Cloud Run lets it stop **gracefully**.
    5. **Stopped:** The final state when the container is stopped.
- **Cloud Run Environment Variables & Secret Manager (Foundation → Intermediate):**
  - *Environment Variables:*
    - Configured as **key-value pairs**, injected directly into your application container, and accessed by application code at runtime.
    - Set when creating or updating a **service or job**, or deploying a **new revision** of a service.
    - Set, updated, or removed via the **Google Cloud console**, **`gcloud` CLI**, **YAML file**, or **Terraform**.
    - *Runtime Access Examples:* **Python** → `os.environ.get(...)` (`environ.get` in `os` module); **Node.js** → `process.env`; **Java** → `System.getenv()`.
  - *Using Secrets with Secret Manager:*
    - Recommended for storing sensitive downstream configuration such as **API keys**, **passwords**, and other credentials.
    - **Secret Manager** is Google Cloud's managed service to store, manage, and access secrets.
    - **Secret:** An object containing **metadata** (such as **replication locations**, **labels**, and **permissions**) along with its collection of **secret versions**.
    - **Secret Version:** Stores the **actual secret data** (e.g., an API key or password) as a **text string** or **binary blob**.
- **Running Containers on Cloud Run (Foundation):**
  - *Mandatory Packaging:* Every Cloud Run service or job must be packaged as a **container image**.
  - *Language Freedom & Binary Constraint:* Develop in **any programming language**, provided the code compiles to a **64-bit Linux binary** inside the container image.
  - *Low Operational Overhead:* Serverless execution removes infrastructure provisioning, server management, and manual scaling configuration; services use **pay-per-use pricing**.
- **Cloud Run HTTPS, TLS & Protocol Support (Foundation → Intermediate):**
  - *Developer Contract:* Your application code only needs to **listen on a TCP port** and handle HTTP requests—Cloud Run provides the reliable HTTPS infrastructure.
  - *Managed Endpoint & TLS:* Automatically provisions a valid **TLS certificate** and a unique HTTPS endpoint on **`*.run.app`** (with **custom domain** support if needed).
  - *TLS Termination:* Receives incoming HTTPS requests, **decrypts** them, and forwards them to your application container.
  - *Modern Protocols:* Natively supports **WebSockets**, **HTTP/2**, and **gRPC**.
- **Cloud Run Automatic Scaling, Cold Starts & Tuning Knobs (Intermediate → Advanced):**
  - *Internal Application Load Balancer & Scaling Signals:* Incoming requests to a service revision are distributed by an **Internal Application Load Balancer** across container instances. When all instances are busy, Cloud Run adds instances; when demand drops, it stops sending traffic to excess instances and shuts them down. Beyond incoming request rate, instance count is governed by:
    - **CPU utilization** of existing instances while processing requests (**target: `60%` utilization**).
    - **Maximum concurrency** setting.
    - **Minimum and maximum container instances** settings (default service quota is **`1,000` instances**, with quota increases available by request).
  - *Scale to Zero & Request Queuing (Cold Start):* With no incoming requests, even the last container shuts down (**scale to zero**), avoiding billing for idle instances. When a new request arrives, the first few requests **queue** while the first container instance starts—this startup latency is a **cold start**.
  - *Minimum Instances:* Overrides scale-to-zero by keeping a specified minimum number of container instances **warm/idle** and ready to handle requests immediately, reducing cold-start latency. As traffic arrives, active instances rise and idle instances decrease. **Trade-off:** Idle instances kept running via minimum instances **incur billing costs**.
  - *Maximum Instances:* Caps the total number of container instances a revision can start (default: **`100` instances** per service). Used for **cost control** and **protecting downstream systems** that cannot absorb sudden traffic spikes (for example, a database with a limited number of concurrent open connections). **Warning:** Setting maximum instances too low impairs Cloud Run's ability to scale up and serve all incoming requests.
  - *Maximum Concurrency:* Sets the maximum number of requests processed simultaneously by a single container instance (default: **`80` requests/instance**; configurable up to **`1,000`**). Cloud Run automatically adjusts concurrency up to the configured maximum—packing more parallel requests per instance reduces total container count, lowering CPU and memory costs.
- **Cloud Run IAM Authorization, Access Control & Service Identity (Intermediate → Advanced):**
  - *Every Action Is an IAM-Authorized API Call:* Deploying a container image via `gcloud run deploy` makes an API call to **`run.googleapis.com`**. **IAM** verifies the caller's identity and checks permissions—rejecting unauthorized calls. IAM works identically whether you deploy a Cloud Run revision or your application code publishes a message to a **Pub/Sub** topic.
  - *IAM Policies & Policy Bindings:* An **IAM policy** is always **attached to a resource** (e.g., a Pub/Sub topic or Cloud Run service/job) and consists of a **list of policy bindings**. Each **policy binding** binds a **member (identity)** to a **single role** (e.g., `Pub/Sub Publisher`). A member can appear in **multiple policy bindings** in an IAM policy to hold multiple roles. Authorization succeeds when: (1) you are a member in a policy binding, (2) the binding grants the required role, and (3) the binding belongs to the IAM policy attached to the target resource.
  - *Default Cloud Run Permissions & Policy Administration:* By default, only identities with project **Owner** or **Editor** roles can create, update, delete, or invoke Cloud Run services and jobs. Only **Project Owners** and identities with **Cloud Run Admin (`roles/run.admin`)** can modify IAM policies on the project or an individual Cloud Run service or job.
  - *Making a Cloud Run Service Public (Unauthenticated):* Assign **Cloud Run Invoker (`roles/run.invoker`)** to the **`allUsers`** member type on the service (requires **Project Owner** or **`roles/run.admin`**), or pass **`--allow-unauthenticated`** with `gcloud run deploy`. Configurable via **Google Cloud console**, **`gcloud` CLI**, **YAML configuration file**, or **Terraform**.
  - *Controlling Access to Services & Jobs (Private / Service-to-Service):* Add individual users or principals (such as service accounts) in the Google Cloud console or via:
    `gcloud run [services | jobs] add-iam-policy-binding my-service --member=serviceAccount:sa_email --role=roles/run.invoker`
  - *Default Service Account Security Risk:* If you deploy a Cloud Run service without specifying a service account, Cloud Run uses the **Compute Engine default service account**, which holds the broad **Project Editor** role. Through **policy binding inheritance**, it has read and write permissions on most resources in the project—creating an inherent security risk where resources can be created, modified, or deleted by the service.
  - *Principle of Least Privilege (3-Step Mitigation):*
    1. **Create a new user-managed service account** dedicated to the Cloud Run service (via **Google Cloud console** or **`gcloud` CLI**).
    2. **Configure it as the Cloud Run service's identity** when creating or updating the service, or when deploying a new revision (via **Google Cloud console**, **`gcloud` CLI**, a **YAML file**, or **Terraform**).
    3. **Add policy bindings** granting **predefined or custom roles** *only* on the specific resources the service needs to access.
- **Cloud Run Revisions & Traffic Routing (Intermediate):**
  - *Revision Composition:* Each deployment creates a **service revision** consisting of a **specific container image** plus **environment settings** (such as **environment variables**, **memory limits**, and the **concurrency value**).
  - *Immutability & Lifecycle:* Revisions are **immutable**—once created, they cannot be modified. Deploying updated code or a different container image creates a **new revision** (e.g., revision 1 → revision 2).
  - *Traffic Routing & Rollouts:* Incoming requests are **automatically routed as soon as possible to the latest healthy service revision**. You can also **roll back** to a previous revision or **split traffic** across multiple revisions simultaneously for gradual rollouts.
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
> **Modular Sub-Topic Rule:** Additional Compute & Containers matrices (e.g., Cloud Run vs. GKE vs. Compute Engine) will be added as sequential `### 3I.` / `### 3J.` sections as those study notes are merged.

### 3A. Cloud Run Workload Model Selection (Services vs. Jobs)

| Option | Execution Lifecycle | Trigger / Invocation Pattern | Parallelism & Scaling | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud Run Services** | Regional; runs continuously (on-demand serving) | **HTTPS**, **HTTP/2**, **gRPC**, **WebSockets**, **Pub/Sub push**, **Cloud Scheduler**, **Cloud Tasks**, **Eventarc** | Multi-zone autoscaling (default max `100`, quota `1,000`, `60%` CPU target); **concurrency** default `80` (max `1,000`) | Main Cloud Run resource; permanent `*.run.app` URL; **immutable revisions**, auto-routes to **latest healthy revision** |
| **Cloud Run Jobs** | Regional; runs to completion & **quits when work is done** | **`gcloud` CLI**, **scheduled recurring job**, or **workflow** | **Job execution** launches 1 or multiple parallel tasks (**1 task = 1 container instance**; **Array jobs**) | **All tasks must succeed** for execution success; handle failures with **task timeouts & retries** |

### 3B. Cloud Run Invocation & Trigger Selection Matrix

| Invocation Trigger | Communication Style | Best-Fit Workload / Signal | Key Cloud Run Capability |
| --- | --- | --- | --- |
| **HTTPS / HTTP/2** | Synchronous request-response | Web apps, REST APIs, webhooks | Permanent `*.run.app` URL (or custom domain) + managed TLS |
| **gRPC** | Synchronous high-perf RPC | Low-latency microservice-to-microservice calls | Native `gRPC` & `HTTP/2` support |
| **WebSockets** | Bidirectional persistent connection | Real-time chat, live dashboards, streaming updates | Native `WebSockets` support over managed TLS |
| **Pub/Sub Push** | Asynchronous decoupled messaging | Event fan-out, buffered ingestion pipelines | Pushes messages directly to Cloud Run HTTP endpoint |
| **Cloud Scheduler / Cloud Tasks** | Scheduled cron / explicit async queue | Recurring jobs, rate-limited or deferred background calls | Triggers Cloud Run on schedule or via queued tasks |
| **Eventarc** | Event-driven routing | Reacting to GCP service events or Cloud Audit Logs | Standard eventing bridge directly into Cloud Run |

### 3C. Cloud Run Core Features vs. Operational Benefits

| Capability Area | Platform Feature | Architectural / Operational Benefit |
| --- | --- | --- |
| **Endpoints & Security** | Permanent `*.run.app` HTTPS endpoint (custom domain optional), TLS termination, public (`allUsers`) or private (`IAM`), **dedicated user-managed SA**, **Secret Manager** | Zero manual cert management; **IAM** handles service identity, least privilege & service-to-service auth |
| **Scaling & Rollouts** | Internal ALB, `60%` CPU target, multi-zone HA, **min/max instances**, **concurrency**, **immutable revisions** | **Pay-per-use pricing** with scale-to-zero, zonal-failure resilience, and safe gradual rollouts |
| **Networking** | **Serverless VPC Access connector** | Securely reach private VPC resources (e.g., private DBs, internal services) |
| **Ecosystem & Delivery** | **Console / CLI / YAML / Terraform**, **Cloud SQL / GCS / Firestore**, **Cloud Logging & Error Reporting**, **GitHub / Bitbucket / Cloud Source Repos** | Build full-featured apps with **automatic logging/error reporting** and built-in **CI/CD** |

### 3D. Cloud Run Resource Hierarchy, Concurrency & Failure-Handling Reference

| Resource / Concept | Scope & Cardinality | Mutability / Lifecycle | Key Exam Behavior |
| --- | --- | --- | --- |
| **Region & Zones** | `1` Region = **`3+` Zones** (e.g., `us-central1`) | Each zone = **1 single failure domain** | Cloud Run distributes containers across zones automatically for HA |
| **Service** | **Regional** (many services per project across regions) | Long-lived; owns **permanent** `*.run.app` URL & traffic routing | Primary management resource (deploy, roll back, update env vars/scaling/SA) |
| **Revision** | Belongs to a **Service** (1 created per deployment) | **Immutable** (image + env vars + memory + **concurrency**) | Traffic auto-routes ASAP to **latest healthy revision** (or splits/rolls back) |
| **Container Instance** | Runs inside any zone in the Service's region | Ephemeral 5-state lifecycle; default max `100` (quota `1,000`) | Handles **multiple parallel requests** up to **concurrency** (default `80`, max `1,000`) |
| **Job Execution & Tasks** | **Regional** (1 execution per Job run; **1 task = 1 container**) | Runs all independent tasks in parallel until exit | **All tasks must succeed**; mitigate failures with **task timeouts & retries** |

### 3E. Cloud Run 5-State Container Lifecycle

| State | What Happens | Exam / Architecture Signal |
| --- | --- | --- |
| **1. Starting** | Cloud Run materializes the container image and starts your application | First requests after scale-to-zero queue here (**cold start**); keep images lean |
| **2. Serving requests** | Container actively receives and processes forwarded web requests | Internal ALB distributes traffic; scales on request rate + **`60%` CPU target** |
| **3. Idle** | Container is alive but not currently handling web requests | Shuts down automatically (**scale to zero**) unless held warm by **minimum instances** |
| **4. Shutting down** | Cloud Run signals container termination before stopping | Implement the **shutdown hook** to stop your application **gracefully** (flush buffers, close DB connections) |
| **5. Stopped** | Final state—container is completely terminated | Ephemeral compute ends cleanly; next request starts a fresh container |

### 3F. Cloud Run Autoscaling Knobs & Trade-Offs

| Tuning Knob | Default / Limit | Primary Goal | Key Trade-Off / Exam Trap |
| --- | --- | --- | --- |
| **Scale to Zero (Default)** | `min = 0` instances | Zero billing cost when idle | First few incoming requests **queue** while container starts (**cold start**) |
| **Minimum Instances** | User-configured floor (`> 0`) | Eliminate **cold-start** latency by keeping warm idle instances ready | Idle instances kept running **incur billing costs** |
| **Maximum Instances** | Default **`100`** · Service quota **`1,000`** *(increasable)* | **Cost control** & **protecting downstream systems** (e.g., DB open-connection limits) | Setting too low prevents Cloud Run from scaling up to handle peak traffic |
| **Maximum Concurrency** | Default **`80`** req/instance · Max **`1,000`** | Reduce instance count & lower CPU/memory costs by handling parallel requests per instance | Cloud Run auto-adjusts up to max; ensure app code is thread-safe/concurrent |

### 3G. Cloud Run IAM Roles, Access Control & Service Identity Patterns

| Access Scenario | Required Role / Member | How to Configure | Exam Pro Tip |
| --- | --- | --- | --- |
| **Default Access (Out of the Box)** | Project **Owner** or **Editor** | Inherited at project level | Only Owner/Editor can create, update, delete, or invoke by default |
| **Modify Cloud Run IAM Policies** | Project **Owner** or **Cloud Run Admin (`roles/run.admin`)** | Project or per-service/job IAM | **Editor cannot** modify IAM policies or make a service public |
| **Public (Unauthenticated) Service** | **`roles/run.invoker`** → member **`allUsers`** | Console, `gcloud run deploy --allow-unauthenticated`, YAML, or Terraform | Requires Owner or `roles/run.admin` to configure |
| **Private / Service-to-Service Invocation** | **`roles/run.invoker`** → user or **`serviceAccount:<sa_email>`** | Console or `gcloud run [services \| jobs] add-iam-policy-binding` | Least-privilege pattern for internal microservices & jobs |
| **Service Runtime Identity (Least Privilege)** | **Dedicated user-managed SA** + predefined/custom roles on target resources | Create SA (Console/`gcloud` CLI); assign on create/update/deploy (Console, CLI, YAML, Terraform) | Avoids default **Compute Engine SA** (**Project Editor** via policy binding inheritance) |

### 3H. Cloud Run Configuration: Environment Variables vs. Secret Manager

| Mechanism | What It Stores | Management & Access | Exam Pro Tip |
| --- | --- | --- | --- |
| **Environment Variables** | Non-sensitive **key-value pairs** injected into container | Console, `gcloud` CLI, YAML, Terraform · Read via Python `os.environ.get()`, Node.js `process.env`, Java `System.getenv()` | Ideal for plain runtime config; never store passwords or API keys here |
| **Secret Manager — Secret** | **Metadata object** (replication locations, labels, IAM permissions) + versions | Managed in Secret Manager | Container/wrapper for governance & access control—does **not** hold the raw payload directly |
| **Secret Manager — Secret Version** | **Actual secret data** (API keys, passwords) as a **text string or binary blob** | Versioned payload inside a Secret | Recommended place for all sensitive downstream credentials in Cloud Run |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Plain Config vs. Sensitive Credentials:** Use **Environment Variables** (key-value pairs via Console, CLI, YAML, or Terraform; accessed via `os.environ.get`, `process.env`, `System.getenv()`) for non-sensitive runtime settings, and **Secret Manager** for sensitive credentials (API keys, passwords)—remembering that a **Secret** holds metadata/permissions while a **Secret Version** holds the actual text string or binary blob.
> - **Default Service Account Trap:** Deploying Cloud Run without specifying a service account attaches the **Compute Engine default service account**, which inherits the broad **Project Editor** role (read/write across most project resources). Always apply the **principle of least privilege**: (1) create a dedicated user-managed SA, (2) set it as the service identity (Console, `gcloud` CLI, YAML, or Terraform), and (3) bind predefined or custom roles *only* on required resources.
> - **IAM Policy Admin Trap (`Editor` vs. `roles/run.admin`):** By default, Project **Owner** and **Editor** can create, update, delete, or invoke Cloud Run services/jobs—but **modifying IAM policies** (including enabling public access via `allUsers` or `--allow-unauthenticated`) requires **Project Owner** or **Cloud Run Admin (`roles/run.admin`)**.
> - **Public vs. Service-to-Service Auth:** Grant **`roles/run.invoker`** to **`allUsers`** (via Console, `gcloud`, YAML, or Terraform) for public endpoints, or bind **`roles/run.invoker`** to **`serviceAccount:<sa_email>`** via `gcloud run [services | jobs] add-iam-policy-binding` for authenticated service-to-service calls.
> - **Autoscaling Math & Exact Numbers:** Requests pass through an **Internal Application Load Balancer** targeting **`60%` CPU utilization**; default **maximum concurrency** is **`80`** (up to **`1,000`**), default **maximum instances** is **`100`**, and the default **service quota** is **`1,000` instances** (increasable via quota request).
> - **Cold Start vs. Cost Trade-Off:** Default **scale to zero** saves money when idle, but the first few requests queue during a **cold start**. Set **minimum instances** to eliminate cold-start latency—remembering that kept-warm idle instances **incur billing costs**.
> - **Downstream Protection Rule:** Whenever an exam prompt mentions Cloud Run scaling so fast that it **exhausts a downstream database's concurrent open connections** (or blows a compute budget), tune **maximum instances**—while avoiding setting it so low that legitimate peak requests get dropped.
> - **Permanent URL & Graceful Shutdown:** First deploy creates Service + Rev 1 with a **permanent `*.run.app` URL**; implement the **shutdown hook** during **Shutting down** so containers close connections cleanly before **Stopped**.
> - **Regional Multi-Zone HA & Job Execution Rule:** Both services and jobs are **regional** (`3+` zones, single failure domains); in a **job execution**, **1 task = 1 container**, **all tasks must succeed**, and failures use **task timeouts & retries**.

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

![Cloud Run: Invocation Triggers, Revisions, Scaling & GCP Integrations](./images/compute-and-gke/02-cloud-run-architecture-and-triggers.png)
*Visual Bridge: Expands Visual 01 into Cloud Run's end-to-end production flow—linking all 7 synchronous and async/event invocation triggers through TLS termination, immutable revisions, 1,000-instance autoscaling / Array jobs, and out to private VPC resources and the GCP ecosystem.*

![Cloud Run: Resource Model, Concurrency, Job Executions & Multi-Zone HA](./images/compute-and-gke/03-cloud-run-resource-model-and-ha.png)
*Visual Bridge: Zooms inside a single Google Cloud Region (`3+` zones) to show Cloud Run's exact resource hierarchy—how immutable Service revisions with concurrency spread across zones for zonal-failure HA, alongside regional Job Executions running parallel 1-container tasks with timeouts and retries.*

![Cloud Run: Service Creation & 5-State Container Lifecycle](./images/compute-and-gke/04-cloud-run-container-lifecycle.png)
*Visual Bridge: Connects service creation (Console, CLI, or YAML → permanent `*.run.app` URL + Revision 1) directly into the 5-state runtime container lifecycle from Starting through Serving, Idle, graceful Shutting down (shutdown hook), and Stopped.*

![Cloud Run: Autoscaling Mechanics, Cold Starts & Tuning Knobs](./images/compute-and-gke/05-cloud-run-autoscaling-and-tuning.png)
*Visual Bridge: Details the exact autoscaling engine behind Visual 04's Serving ↔ Idle transitions—Internal ALB, `60%` CPU target, scale-to-zero cold starts vs. minimum instances, maximum concurrency (`80` → `1,000`), and maximum instances (`100` default / `1,000` quota) for cost and downstream DB protection.*

![Cloud Run: IAM Authorization, Public Access, Service-to-Service Control & Least-Privilege Service Identity](./images/compute-and-gke/06-cloud-run-iam-and-access-control.png)
*Visual Bridge: Layers IAM authorization over Cloud Run deployments (`run.googleapis.com`), downstream GCP API calls, service invocations (Owner/Editor default, `roles/run.admin`, public `allUsers`, private `serviceAccount`), and outbound runtime identity (replacing the default Compute Engine Editor SA with a dedicated least-privilege user-managed SA).*

![Cloud Run: Environment Variables vs. Secret Manager](./images/compute-and-gke/07-cloud-run-env-vars-and-secrets.png)
*Visual Bridge: Separates runtime configuration into non-sensitive Environment Variables (key-value pairs read via Python/Node.js/Java standard libraries) versus sensitive credentials stored in Secret Manager (Secret metadata object wrapping versioned text/binary Secret Versions).*

```mermaid
flowchart LR
    A["Container Image\n(Any Language -> 64-bit Linux Binary)"] --> B{"Workload Pattern?"}
    B -->|"Continuous: HTTPS, HTTP/2,\ngRPC, WebSockets, or Events"| C["Cloud Run Service (Regional)\n(IAM Auth, Dedicated SA, Env Vars & Secrets,\nInternal ALB, 60% CPU Target, Min/Max Instances)"]
    B -->|"Bounded work &\nquits when done"| D["Cloud Run Job (Regional)\n(Job Execution -> Parallel Tasks,\n1 Task = 1 Container, Timeouts & Retries)"]
    C --> E["Shared Cloud Run Environment\n(Serverless VPC Access, Secret Manager, Cloud SQL/GCS/Firestore,\nIAM, Auto Logging & Error Reporting)"]
    D --> E
```

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT store sensitive API keys, passwords, or downstream credentials in plain Cloud Run environment variables or hardcoded inside container images**—store sensitive configuration in **Secret Manager** and reserve environment variables for non-sensitive key-value configuration.
- **Do NOT confuse a Secret Manager `Secret` with a `Secret Version`**—the **Secret** holds metadata (replication locations, labels, permissions) and pointers to versions, whereas the **Secret Version** stores the actual secret data as a **text string or binary blob**.
- **Do NOT leave a Cloud Run service using the default Compute Engine service account in production**—via **policy binding inheritance**, it holds the broad **Project Editor** role (read/write permissions on most project resources, risking unintended creation, modification, or deletion); always create and assign a **dedicated user-managed service account** with least-privilege predefined or custom roles.
- **Do NOT assume a Project Editor can make a Cloud Run service public or modify its IAM policy**—while **Owner** and **Editor** can create/update/delete/invoke by default, modifying IAM policies (such as granting `roles/run.invoker` to `allUsers` or using `--allow-unauthenticated`) requires **Project Owner** or **Cloud Run Admin (`roles/run.admin`)**.
- **Do NOT grant `roles/run.invoker` to `allUsers` (or use `--allow-unauthenticated`) for internal service-to-service APIs**—instead bind `roles/run.invoker` to the specific calling **`serviceAccount:<sa_email>`** via `gcloud run [services | jobs] add-iam-policy-binding`.
- **Do NOT confuse a single IAM policy binding with a multi-role object**—each **policy binding** binds a member (identity) to a **single role**; a member holds multiple roles by appearing in **multiple policy bindings** within a resource-attached IAM policy.
- **Do NOT use Cloud Run Services for run-to-completion batch scripts** that don't serve HTTP requests or events—use **Cloud Run Jobs** (and **Array jobs** for parallel item processing), which perform work and exit cleanly when done.
- **Do NOT use Cloud Run Jobs for live web APIs or synchronous HTTP endpoints**—jobs quit when finished and are not designed to continuously serve incoming web requests; use **Cloud Run Services** instead.
- **Do NOT assume `minimum instances` is free**—idle container instances kept warm via **minimum instances** to eliminate cold-start request queuing **incur billing costs** even when not serving requests.
- **Do NOT leave `maximum instances` unconfigured when fronting a connection-limited database**—rapid scale-out can overwhelm downstream databases with too many concurrent open connections; conversely, **do NOT set `maximum instances` too low**, or Cloud Run cannot scale up to serve all incoming requests.
- **Do NOT confuse default `maximum instances` (`100`) with the default service instance quota (`1,000`, increasable) or default `maximum concurrency` (`80`, max `1,000`)**—know which knob caps total containers vs. parallel requests per container.
- **Do NOT assume deploying a new revision changes the service's `*.run.app` URL**—each Cloud Run service receives a **unique and permanent HTTPS endpoint URL** that does not change over time.
- **Do NOT ignore the shutdown hook when your app holds open connections or in-memory buffers**—handling the **shutdown hook** during the **Shutting down** state lets Cloud Run terminate your application **gracefully** before reaching **Stopped**.
- **Do NOT treat Cloud Run as a zonal resource or assume a single zone outage breaks it**—Cloud Run is a **regional** service (`3+` zones per region) that spreads container instances across multiple zones automatically for zonal-failure resilience.
- **Do NOT assume one Cloud Run container instance can only handle one request at a time**—a single instance can process **multiple parallel requests** simultaneously up to the revision's **concurrency** setting (default `80`, up to `1,000`).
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

**Answer:** **Cloud Run Services** — Cloud Run is a fully managed serverless compute platform that runs 64-bit Linux container images written in any language with pay-per-use pricing, automatic TLS (`*.run.app` or custom domain), and rapid request-based scaling.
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

<details>
<summary><strong>Q9:</strong> Your team deploys a Cloud Run service via a YAML configuration file and later rolls out a new revision. Will clients need a new `*.run.app` URL, and how should the app cleanly flush logs and close database pools when an idle container scales down?</summary>

**Answer:** **No—the `*.run.app` URL is unique and permanent** (it never changes across revisions). To close connections cleanly when an idle container enters the **Shutting down** state before **Stopped**, implement the **shutdown hook** so Cloud Run stops your application gracefully.
</details>

<details>
<summary><strong>Q10:</strong> Users complain that the first few requests to a low-traffic Cloud Run API experience noticeable latency spikes after quiet periods because requests queue while a container boots. How do you eliminate this latency, and what is the cost trade-off?</summary>

**Answer:** **Configure Minimum Instances** — keeping a minimum number of warm idle container instances overrides default **scale to zero** and removes **cold-start** request queuing latency, at the cost of **incurring billing charges for those kept-idle instances**.
</details>

<details>
<summary><strong>Q11:</strong> During a flash sale, a Cloud Run service rapidly scales out and exhausts the maximum concurrent open connections on its downstream SQL database, while also driving up CPU/memory bills. Which two Cloud Run settings should you tune?</summary>

**Answer:** **Maximum Instances** (default `100`, service quota `1,000`) to cap total container count so downstream database connection limits aren't overwhelmed (without setting it so low that peak traffic fails), and **Maximum Concurrency** (default `80`, up to `1,000` req/instance) so each container handles more parallel requests, reducing total instances and CPU/memory costs.
</details>

<details>
<summary><strong>Q12:</strong> Service A on Cloud Run needs to call internal Service B on Cloud Run securely without exposing Service B to the public internet. How should you grant access following least privilege?</summary>

**Answer:** **Bind `roles/run.invoker` to Service A's service account** — run `gcloud run services add-iam-policy-binding <service-b> --member=serviceAccount:<sa_email> --role=roles/run.invoker` (never use `allUsers` or `--allow-unauthenticated` for internal service-to-service APIs).
</details>

<details>
<summary><strong>Q13:</strong> A developer with the Project Editor role successfully deploys a new Cloud Run service, but gets a permission error when trying to make the service publicly accessible via `--allow-unauthenticated` (`allUsers`). Why, and which least-privilege role fixes this?</summary>

**Answer:** **Assign Cloud Run Admin (`roles/run.admin`)** — while Project **Editor** can create, update, delete, or invoke Cloud Run services by default, modifying IAM policies on a Cloud Run service (to bind `roles/run.invoker` to `allUsers`) requires **Project Owner** or **Cloud Run Admin (`roles/run.admin`)**.
</details>

<details>
<summary><strong>Q14:</strong> A security audit flags a newly deployed Cloud Run service because it can read, modify, and delete almost any resource in the GCP project, even though it only needs to read from one Cloud Storage bucket. Why did this happen, and how should you remediate it?</summary>

**Answer:** **It is using the default Compute Engine service account** — when no service account is specified on Cloud Run, it defaults to the Compute Engine SA, which has the broad **Project Editor** role via policy binding inheritance. Remediate in 3 steps: (1) create a **dedicated user-managed service account** (Console or `gcloud` CLI), (2) assign it as the Cloud Run service's identity (Console, `gcloud` CLI, YAML, or Terraform), and (3) bind a least-privilege predefined or custom role *only* on the required Cloud Storage bucket.
</details>

<details>
<summary><strong>Q15:</strong> A Python Cloud Run service needs a non-sensitive feature flag (`LOG_LEVEL=INFO`) and a third-party payment gateway API key. How should you pass each, and where is the actual API key string stored in Secret Manager?</summary>

**Answer:** **Environment Variables for `LOG_LEVEL` (read via `os.environ.get`) and Secret Manager for the API key** — in Secret Manager, the **Secret** object stores metadata (replication locations, labels, permissions), while the **Secret Version** stores the actual API key payload as a text string or binary blob.
</details>
