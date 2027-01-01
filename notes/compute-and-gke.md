---
title: Compute Engine, GKE, App Engine & Serverless (GCE, GKE, GAE & Cloud Run)
domain: Compute & Containers
order: 3
examWeight: High
tags: [compute-engine, gce, virtual-machines, virtualization, instance-groups, managed-instance-groups, unmanaged-instance-groups, mig, zonal-mig, regional-mig, autohealing, self-healing, initialization-period, scale-in-controls, rolling-update, rolling-restart, rolling-replace, canary-deployment, max-surge, max-unavailable, machine-families, machine-types, e2-standard-4, e2-highmem-4, vm-images, custom-images, public-images, image-families, image-deprecation, startup-scripts, instance-templates, internal-ip, ephemeral-ip, static-ip, availability-policies, live-migration, on-host-maintenance, automatic-restart, pay-as-you-go, sustained-use-discounts, committed-use-discounts, spot-vms, cost-optimization, benchmarking, kubernetes, k8s, gke, google-kubernetes-engine, gke-standard, gke-autopilot, shared-responsibility, pod-requests, node-management, regional-cluster, zonal-cluster, hardened-defaults, cluster-management-fee, direct-node-access, hybrid-clusters, spot-pods, container-orchestration, clusters, nodes, workloads, deployment, pod, service, loadbalancer-service, replicas, kubectl, two-layer-scaling, hpa, horizontal-pod-autoscaler, cluster-autoscaler, node-pool-scaling, kubectl-autoscale, gcloud-container-clusters-resize, hybrid-kubernetes, yaml, compute-spectrum, control-plane, master-nodes, worker-nodes, spof, control-plane-ha, edge-kubernetes, openshift, eks, aks, portability, language-agnostic, app-engine, gae, paas, app-engine-standard, app-engine-flexible, app-engine-hierarchy, microservices, app-yaml, env-flex, instance-class, automatic-scaling, basic-scaling, manual-scaling, warmup-requests, dispatch-yaml, request-routing, custom-domains, gcloud-app-deploy, no-promote, set-traffic, traffic-migration, zero-downtime, sandbox, instance-hours, ssh-access, versioning, traffic-splitting, instant-rollback, health-monitoring, iaas-vs-paas, cloud-run, cloud-run-services, cloud-run-jobs, array-jobs, resource-model, autoscaling, scale-to-zero, cold-start, min-instances, max-instances, max-concurrency, concurrency, job-executions, regions-and-zones, high-availability, container-lifecycle, shutdown-hook, yaml-deployment, iam, iam-policies, roles-run-invoker, roles-run-admin, allUsers, service-to-service-auth, service-identity, least-privilege, service-account, environment-variables, secret-manager, secrets, buildpacks, source-deployment, in-memory-filesystem, filestore, second-generation, cloud-code, local-testing, docker, terraform, serverless, containers, https, tls, grpc, websockets, revisions, serverless-vpc-access, client-libraries, memorystore, redis, memcached, pubsub, ack-deadline, cloud-sql, cloud-sql-client, eventarc, cloud-scheduler, cloud-tasks, compute]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide to Compute & Containers on Google Cloud, covering Google Compute Engine (GCE) fundamentals (managed virtualization vs. on-prem, flexible VM lifecycle, global deployment, Instance Groups [Managed vs. Unmanaged, Zonal vs. Regional], Managed Instance Group [MIG] core capabilities [self-healing/autohealing, autoscaling, load balancing, regional HA, rolling & canary updates], MIG configuration essentials [instance template, autoscaling min/max bounds, initialization period, scale-in controls], 3 MIG VM change methods [Rolling Update with proactive/opportunistic mode, max surge & max unavailable vs. Rolling Restart vs. Rolling Replace], VM availability policies [live migration, on-host maintenance MIGRATE/TERMINATE, automatic restart], pay-as-you-go pricing & stopped-VM billing rules, 3 VM cost-reduction options [Sustained Use Discounts, Committed Use Discounts for 1- or 3-year terms, and Spot VMs], 5 machine families, machine types like e2-standard-4/e2-highmem-4, VM IP address types [internal, external ephemeral, external static], startup scripts vs. custom images [creation sources, stopping source VM, multi-regional & cross-project sharing, deprecation], immutable instance templates & image families, and workload benchmarking), Google Kubernetes Engine (GKE) & Kubernetes fundamentals (container orchestration for containerized apps & microservices built on Google's experience running containers at scale for Gmail and YouTube; 2-component Kubernetes architecture: Control Plane [master nodes] scheduling workloads by node capacity, continuous workload monitoring, self-healing automatic replacement, and multi-node Control Plane HA eliminating single-master SPOF vs. Worker Nodes executing workloads; Kubernetes Core Workload Objects [Deployment managing app lifecycle & desired replica count via kubectl create deployment <name> --replicas=<count>, Pod as the smallest deployable compute unit mapping 1:1 to replicas and strictly cluster-internal with no direct external access, and Service providing stable network access including LoadBalancer Service via kubectl expose deployment <name> --type=LoadBalancer to expose a deployment externally and distribute traffic across backing pods]; Two-Layer Kubernetes Scaling separating application scaling [Horizontal Pod Autoscaler (HPA) auto-adjusting pod replicas within min/max bounds on target metrics like 70% CPU via kubectl autoscale deployment <name> --max=<max> --cpu-percent=70 and inspected via kubectl get hpa] from infrastructure scaling [Manual Worker-Node Scaling via gcloud container clusters resize <cluster> --node-pool=<pool> --num-nodes=<count> and Cluster Autoscaler automatically adjusting node-pool worker nodes between min/max counts via gcloud container clusters update] so GKE Standard traffic spikes do not stall with unschedulable pods, vs. GKE Autopilot managing node provisioning automatically; GKE Standard vs. GKE Autopilot operational modes, 3-step lifecycle workflow, workload fit, and shared responsibility split [Google manages underlying infra, Kubernetes installation, and Control Plane & Worker Node setup in both modes, while customers always own Workloads; Standard gives full node-level control—Choose Region and/or Zone + configure node count, machine type, and size, deploy apps, and manage/scale nodes manually—ideal for direct node access, custom software on nodes, hybrid clusters, or direct Spot VM node-pool control, with higher ops effort and entire-node billing regardless of pod utilization plus applicable GKE cluster management fee, whereas Autopilot provides Google-managed worker node operations covering node creation, sizing, security, and repairs with hardened defaults and regional availability—Choose Region only + take defaults, deploy apps, and zero node management—supporting Spot Pods for fault-tolerant workloads, with very low ops effort and per-second Pod resource-request billing for vCPU, memory, and ephemeral storage plus applicable cluster management fee]; "Operating System of the Cloud" popularity drivers including on-prem/public cloud/hybrid/edge-IoT deployments, cross-platform portability across GKE/EKS/AKS and enterprise OpenShift with provider-adaptation migration caveats, language-agnostic execution, scalability, and varied workloads [microservices, batch jobs, ML, analytics]; GKE's middle position between IaaS and PaaS on the management spectrum [eliminating manual VM/software setup vs. Compute Engine while requiring more cluster configuration & monitoring than App Engine]; GKE Console capabilities [clusters, workloads, deployment history, logs, errors, YAML configuration, workload metrics, and cost-optimization recommendations]; and 5 core GKE/Kubernetes focus areas [security, networking, hybrid Kubernetes, storage, and YAML]), Google App Engine (GAE) PaaS (4-level Application Hierarchy [1 App per GCP project -> Services (microservices) -> concurrent Versions -> independent Instance pools], zero-downtime deployments [gcloud app deploy, --no-promote, gcloud app services set-traffic, --migrate, traffic splitting e.g. 50/50 or 75/25, instant rollback without redeploying], 3 request-routing methods [URL patterns for direct service/version access, dispatch.yaml host/path rules with fallback to default service, and Cloud Load Balancing], app.yaml configuration [runtime, instance_class, service, default Standard vs. env: flex, env_variables], 3 scaling modes [automatic_scaling, basic_scaling with idle_timeout, manual_scaling], warmup requests [inbound_services: - warmup] to minimize cold starts, Standard language-specific sandboxes with seconds-level startup/scaling, scale-to-zero, no SSH, and instance-hour billing vs. Flexible containerized apps on GCE VMs with slower scaling for steadier traffic, min 1 running instance, SSH access, and vCPU/memory/disk billing; built-in automatic load balancing, auto-scaling, health monitoring, and App Engine PaaS vs. Compute Engine IaaS trade-offs), alongside Cloud Run's workload fit (<=8 CPU / 32 GiB RAM), regional multi-zone resource model, 64-bit Linux containers & Buildpacks source-based deployment, in-memory vs. 2nd-gen Filestore/NFS filesystems, Cloud Code & Docker local testing, service creation & permanent *.run.app HTTPS/TLS endpoints, 5-state container lifecycle, autoscaling mechanics, IAM & least-privilege service identity, environment variables vs. Secret Manager, immutable revisions, Services vs. Jobs/Array Jobs, Serverless VPC Access, GCP integrations, and all 7 invocation triggers.
---

# Compute Engine, GKE, App Engine & Serverless (GCE, GKE, GAE & Cloud Run)

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Choose **Google Compute Engine (GCE)** *(IaaS)* when you need full control over **region, OS, installed software, CPU, memory, disk, or GPUs** (Google manages physical hardware, maintenance & virtualization, while you own OS security & scaling); match workloads to the **5 machine families**, pick **Internal IPs** (free, VPC) vs. **External Static IPs** (persistent; release unused to avoid higher idle charges) vs. **Ephemeral IPs** (change on restart; in-use IPv4 billed hourly), prefer **Custom Images** over **Startup Scripts** for fast consistent boots (**stop the source VM** first; share across regions/projects; deprecate old images with replacements), standardize fleets with **immutable Instance Templates** referencing **image families**, group and scale VMs with **Instance Groups** (**Managed Instance Groups [MIGs]** for identical VMs with **self-healing**, **autoscaling**, **load balancing**, **regional multi-zone HA**, **rolling/canary updates**, **initialization period**, and **scale-in controls** vs. **Unmanaged Instance Groups** for legacy/heterogeneous VMs; remember **Rolling Update** changes the instance template [proactive/opportunistic, **max surge** & **max unavailable**], while **Rolling Restart** and **Rolling Replace** keep the existing template), minimize planned-maintenance and hardware-failure interruptions with **VM Availability Policies** (**Live Migration** within the same zone + **On-Host Maintenance `MIGRATE` vs. `TERMINATE`** + **Automatic Restart** for non-user-initiated stops), benchmark under realistic load, remember **stopped VMs still incur charges for attached persistent disks & reserved static external IPs**, and cut VM spend using **Sustained Use Discounts** (automatic for regular monthly usage), **Committed Use Discounts** (1- or 3-year term commitments), or **Spot VMs** (lower-cost interruptible VMs for flexible, non-critical workloads). Choose **Google Kubernetes Engine (GKE)** *(managed Kubernetes, built on Google's experience running containers at scale for **Gmail** and **YouTube**)* when you need **container orchestration** for containerized applications and **microservices** (plus **batch jobs, ML workloads, and analytics**)—sitting **between IaaS and PaaS** on the compute management spectrum (**eliminating manual VM and much of the software setup overhead vs. Compute Engine**, while **requiring more cluster configuration and monitoring than App Engine**); know Kubernetes's 2-part architecture (**Control Plane [master nodes]** managing the cluster, scheduling workloads by node capacity, continuously monitoring state, and triggering **self-healing** automatic replacement—deployed across **multiple control-plane nodes** to eliminate a single-master **SPOF**—paired with **Worker Nodes** executing workloads), its **3 Core Workload Objects** (**Deployment** managing app lifecycle & desired replica count via **`kubectl create deployment <name> --replicas=<count>`**, **Pod** as the smallest deployable compute unit mapping **1:1** to replicas and strictly **cluster-internal only** [not directly accessible externally], and **Service** providing stable network access—e.g., **`LoadBalancer` Service** via **`kubectl expose deployment <name> --type=LoadBalancer`** to expose a deployment externally and distribute traffic across backing pods), its **Two-Layer Kubernetes Scaling** model (**Application layer**: **Horizontal Pod Autoscaler [HPA]** scales pod replicas within min/max limits on target metrics like `70%` CPU via **`kubectl autoscale deployment <name> --max=<max> --cpu-percent=70`** & inspected via **`kubectl get hpa`**; **Infrastructure layer**: in **GKE Standard**, pair HPA with **Cluster Autoscaler** [configured via **`gcloud container clusters update`** to auto-adjust node-pool counts between min/max] or **Manual Worker-Node Scaling** [**`gcloud container clusters resize <cluster> --node-pool=<pool> --num-nodes=<count>`**] so traffic spikes do not stall with **unschedulable pods**—or use **GKE Autopilot** for Google-managed node provisioning), its **Standard vs. Autopilot** operational split and 3-step workflow (in **both modes**, Google manages underlying infra [servers, compute, storage, networking, security], Kubernetes installation, and Control Plane & Worker Node setup, while customers always own **Workloads**; pick **GKE Standard** when you need granular node-level control—**direct node access, custom software on nodes, hybrid clusters, or direct Spot VM node-pool control**—and accept higher management responsibility: **1. Create Cluster** [choose **Region and/or Zone** + configure node count, machine type & size] → **2. Deploy Apps** → **3. Manage Apps & Scale/Manage Nodes Manually**, with **higher ops effort** and **entire-node billing regardless of pod utilization + applicable GKE cluster management fee**; or pick **GKE Autopilot** when you want **Google-managed Worker Node operations [node creation, sizing, security, and repairs] with hardened defaults and regional availability**—plus **Spot Pods** for fault-tolerant workloads: **1. Create Cluster** [choose **Region only** + take defaults, no node config] → **2. Deploy Apps** → **3. Manage Apps** [no node management], with **very low ops effort** and **per-second Pod resource-request billing** [vCPU, memory, ephemeral storage + applicable cluster management fee]), its **"Operating System of the Cloud"** portability across **on-premises, public cloud (GKE, Amazon EKS, Azure AKS), hybrid, and edge/IoT** (plus **OpenShift** enterprise tooling; remember migration still requires adapting provider-specific services & configs), its **language-agnostic** scalability, GKE Console visibility (**clusters/workloads, deployment history, logs, errors, YAML, workload metrics, cost-optimization recommendations**), and the **5 core GKE focus areas** (**security, networking, hybrid Kubernetes, storage, and YAML**). Choose **Google App Engine (PaaS)** when you want to offload most infrastructure management (built-in **automatic load balancing**, **auto-scaling**, **versioning & traffic splitting** [e.g., `50%/50%` or `75%/25%` + **instant rollback without redeploying**], and **health monitoring**) and focus on application code & configuration without managing servers or always building containers—organizing microservices in a **4-level hierarchy** (**`1` Application per GCP project** → **Services** [microservices] → concurrent **Versions** → independent **Instance** pools), deploying without downtime via **`gcloud app deploy --no-promote`** (keeps existing version serving all traffic) and **`gcloud app services set-traffic`** (add **`--migrate`** for gradual migration), routing traffic via **URL patterns** (direct service/version access), **`dispatch.yaml`** (host/path rules; unmatched routes to **`default`** service), or **Cloud Load Balancing** (additional routing config), configuring each service in **`app.yaml`** (`runtime`, `instance_class`, `service`, `env_variables`; **Standard is the default**, specify **`env: flex`** for Flexible; choose **`automatic_scaling`**, **`basic_scaling`** [with `idle_timeout`], or **`manual_scaling`**; enable **`inbound_services: - warmup`** so blank warmup requests launch resident instances ahead of live traffic to minimize cold starts), and picking **App Engine Standard** (**language-specific sandboxes** for **Go, Java, Node.js, PHP, Python, Ruby**; starts/scales in **seconds** for sudden bursts, **scales to zero**, **no SSH**, billed by **instance hours**) vs. **App Engine Flexible** (**containerized apps on GCE VMs** for custom runtimes/frameworks incl. **.NET**; slower scaling for **steadier traffic**, **min `1` running instance** [no scale-to-zero], **SSH access**, billed by **vCPUs + VM memory & persistent disk**). Default to **Cloud Run** whenever a workload fits its 5 criteria (**HTTP/HTTP2/WebSockets/gRPC or Job**, **no local persistent disk**, **multi-instance ready**, **`≤ 8` CPU & `32 GiB` memory** per instance, and **containerized**—or deployed directly from source via **Buildpacks** for Go, Node.js, Python, Java, .NET Core, or Ruby). Cloud Run delivers **pay-per-use pricing**, **regional multi-zone HA** (`3+` zones), **permanent `*.run.app` HTTPS URLs**, **immutable revisions**, and **Internal ALB autoscaling** (`60%` CPU target; **scale to zero** vs. **min instances**; **max concurrency** `80`→`1,000`; **max instances** `100` default / `1,000` quota). Local files use a **writable in-memory ephemeral FS** (consumes container RAM); mount **Filestore/NFS** using the **second generation execution environment** for persistent POSIX storage. Secure services with **IAM** (`roles/run.admin`, `roles/run.invoker` for `allUsers` or `serviceAccount`), a **dedicated per-service identity** (never default Compute Engine `Editor` SA), **environment variables** (plain config), and **Secret Manager** (credentials). Integrate cleanly using **GCP client libraries** (transparent SA auth), **Memorystore for Redis** (**Serverless VPC Access connector** + host IP/port env vars), **IAM-protected Pub/Sub push** (HTTP trigger, **`600s`** max ack deadline), and **Cloud SQL** (**`Cloud SQL Client`/`Admin`** + **instance connection name**), and test locally with **Cloud Code** (Cloud Run emulator) or **Docker**.

- **Deploy customizable virtual machines globally in minutes without managing physical servers or hypervisors (unlike on-prem VMware)** → **Google Compute Engine (GCE)** *(Google manages physical hardware, maintenance & virtualization; you configure region, OS, CPU, memory & storage and create/start/stop/resize/delete on demand)*
- **Choose the right IP address type for VPC-internal traffic vs. persistent public endpoints on GCE** → **Internal IP** *(auto-assigned for VPC, free)* vs. **External Ephemeral IP** *(changes on stop/restart; in-use IPv4 billed hourly)* vs. **External Static IP** *(reserved, persists across restarts; release unused IPs to avoid higher idle charges)*
- **Minimize VM boot latency and eliminate repetitive software installation across fleets** → **Custom Images** *(preferred over **Startup Scripts**, which run on every boot and increase boot time; create from VM boot/persistent disk, disk copy/snapshot, or Cloud Storage; **stop source VM** first for filesystem consistency; share multi-regionally & across projects; deprecate outdated images with replacements)*
- **Standardize reusable VM configurations for standalone VMs or Managed Instance Groups (MIGs)** → **Immutable Instance Templates + Image Families** *(defines machine type, boot image, labels & startup scripts; cannot update in-place—create new or copy & modify; specify an **image family** instead of a pinned version to auto-pull the latest non-deprecated image)*
- **Keep Compute Engine VMs available and minimize interruptions during planned host maintenance or hardware failures** → **VM Availability Policies** *(pair **Live Migration** [moves running VM to another host in the **same availability zone** without changing properties] + **On-Host Maintenance** [`MIGRATE` vs. `TERMINATE`] + **Automatic Restart** [restarts VM after **non-user-initiated** stops such as host maintenance or hardware failure])*
- **Group identical Compute Engine VMs for autoscaling, autohealing, load balancing, and automated updates vs. grouping heterogeneous/legacy VMs** → **Managed Instance Groups (MIGs)** *(created from a shared **instance template**; **Regional MIGs** spread across multiple zones for zonal-failure resilience vs. **Zonal** in a single zone)* vs. **Unmanaged Instance Groups** *(existing heterogeneous VMs; no autoscaling, autohealing, or template enforcement)*
- **Configure MIG stability, sizing bounds, and safe scale-in behavior** → **MIG Configuration Essentials** *(**Instance Template** blueprint + **Autoscaling Policy** via Cloud Monitoring CPU/LB metrics with `min`/`max` bounds [e.g., `min = 3, max = 3` = fixed-size group] + **Initialization Period** grace window before health checks recreate slow-booting VMs + **Scale-in Controls** capping removal rate during fluctuating demand)*
- **Roll out VM changes across a MIG with vs. without changing the instance template** → **Rolling Update** *(transitions to a **new instance template**; **proactive** or **opportunistic**; uses **Max Surge** & **Max Unavailable**; also supports **Canary deployments**)* vs. **Rolling Restart** *(restarts existing VMs in batches, **keeps existing template**)* vs. **Rolling Replace** *(recreates/replaces VMs in batches, **keeps existing template**, supports **Max Surge**)*
- **Match Compute Engine hardware to workload profiles for optimal performance-to-cost** → **5 GCE Machine Families + Machine Types** *(**General-purpose** [balanced/web apps, e.g., `e2-standard-4`, `e2-highmem-4`], **Memory-optimized** [in-memory DBs & analytics], **Compute-optimized** [CPU-heavy], **Storage-optimized** [high disk I/O], **Accelerator-optimized** [AI/ML, gaming & GPU graphics]) + **benchmark under realistic load***
- **Launch VMs with ready-to-use OS vs. pre-configured apps and organization security hardening** → **Public VM Images** *(Debian, Ubuntu)* vs. **Custom VM Images** *(pre-configured OS, apps & security hardening)*
- **Control Compute Engine costs while avoiding surprise bills on stopped VMs** → **Pay-as-You-Go VM Lifecycle Management** *(stop/delete unused VMs; **attached persistent disks and reserved static external IPs continue incurring charges while a VM is stopped**)*
- **Automatically reduce Compute Engine costs for eligible VMs running regularly without upfront commitment** → **Sustained Use Discounts (SUDs)** *(automatically applied when eligible VMs run for a significant portion of the billing month)*
- **Save on predictable, steady-state Compute Engine usage in exchange for a set commitment term** → **Committed Use Discounts (CUDs)** *(commit to eligible resource usage for a set term, typically **`1` or `3` years**)*
- **Run flexible, non-critical Compute Engine workloads at lower cost using available spare capacity** → **Spot VMs** *(lower-cost VMs that **may be interrupted**; suited to workloads that can handle interruptions)*
- **Deploy and orchestrate containerized applications and microservices on a managed Kubernetes cluster** → **Google Kubernetes Engine (GKE)** *(Google Cloud's managed **Kubernetes** container-orchestration service built on Google's experience running containers at scale for **Gmail** and **YouTube**; create a **cluster** composed of **nodes [instances]** and deploy **workloads** to it)*
- **Run, scale, and maintain the desired number of application instances in Kubernetes** → **Deployment → Pods (1:1 Replica Mapping)** *(create a **Deployment** with container image & replica count via **`kubectl create deployment <name> --replicas=<count>`** [e.g., `hello-world-rest-api`]; Kubernetes schedules **1 Pod per replica** [e.g., `2` replicas = `2` Pods]; **Pods** are the smallest deployable compute unit and are **cluster-internal only**)*
- **Expose a Kubernetes Deployment externally and distribute traffic across backing Pods** → **Service (`--type=LoadBalancer`)** *(provides stable network access to a set of **Pods**, which are not directly accessible from outside the cluster; run **`kubectl expose deployment <name> --type=LoadBalancer`** to expose the deployment externally and load-balance incoming requests across available backing Pods)*
- **Automatically scale Kubernetes Deployment pod replicas up or down based on CPU utilization** → **Horizontal Pod Autoscaler (HPA)** *(application-layer scaling within configured min/max limits; create via **`kubectl autoscale deployment <deployment-name> --max=<maximum-pods> --cpu-percent=70`** [e.g., `70%` CPU on `hello-world-rest-api`] and inspect via **`kubectl get hpa`**)*
- **Scale GKE Standard worker-node capacity when pod replicas exceed available cluster resources** → **Manual Node-Pool Resize vs. Cluster Autoscaler (Infrastructure Layer)** *(adding pods increases demand, while adding nodes supplies scheduling capacity; manually resize via **`gcloud container clusters resize <cluster-name> --node-pool=<node-pool-name> --num-nodes=<count>`**, or enable **Cluster Autoscaler** via **`gcloud container clusters update`** to auto-adjust worker nodes between configured min/max counts)*
- **Prevent traffic spikes from stalling with unschedulable pods in GKE** → **Pair HPA + Cluster Autoscaler (GKE Standard) or Choose GKE Autopilot** *(in **GKE Standard**, pair **HPA** [pod-level elasticity] with **Cluster Autoscaler** or node-pool scaling [node-level capacity]; use **GKE Autopilot** when you want Google to manage node provisioning automatically)*
- **Need granular node-level control (direct node access, custom software on nodes, hybrid clusters, direct Spot VM node-pool control, custom machine types/sizes, or Zonal/Regional placement) with ops capacity** → **GKE Standard Mode** *(3-step workflow: **1. Create Cluster** [choose **Region and/or Zone** + configure node count, machine type & size] → **2. Deploy Applications** → **3. Manage Applications** + **Scale/Manage Nodes Manually**; **higher ops effort**; billed for **entire provisioned nodes regardless of pod utilization + applicable GKE cluster management fee**)*
- **Minimize GKE operational overhead with Google-managed node creation, sizing, security, and repairs, hardened regional defaults, and capacity matched to workload demand** → **GKE Autopilot Mode** *(3-step workflow: **1. Create Cluster [no node config]** [choose **Region only** + take hardened defaults] → **2. Deploy Applications** → **3. Manage Applications [no node management]**; Google provisions, scales, secures & repairs Worker Nodes based on app CPU/memory requirements; supports **Spot Pods** for fault-tolerant workloads; **very low ops effort**; billed **per-second for running Pod vCPU, memory & ephemeral storage requests + applicable cluster management fee**)*
- **Understand Kubernetes cluster roles, continuous monitoring, self-healing, and Control Plane HA** → **Control Plane (Master Nodes) vs. Worker Nodes** *(**Control Plane** receives deployment instructions, schedules workloads onto **Worker Nodes** by available capacity, continuously monitors state, and triggers **self-healing** automatic replacement of failed microservice instances; deploy **multiple control-plane nodes** to eliminate a single-master **Single Point of Failure [SPOF]**)*
- **Run language-agnostic containerized workloads consistently across on-prem, public cloud, hybrid, or edge/IoT environments** → **Kubernetes ("Operating System of the Cloud")** *(portable across **GKE, Amazon EKS, Azure AKS**, and enterprise **OpenShift**; reduces single-vendor lock-in—though migrating workloads still requires adapting provider-specific services & configs; specialized **edge K8s** handles limited compute/intermittent connectivity; supports **microservices, batch jobs, ML, and analytics**)*
- **Balance control vs. operational overhead between IaaS VMs and higher-level PaaS** → **Compute Abstraction Spectrum (`Compute Engine ↔ GKE ↔ App Engine`)** *(**GKE** sits between IaaS and PaaS: **vs. Compute Engine** it eliminates manual VM and much of the software setup overhead; **vs. App Engine** it requires more cluster configuration and monitoring)*
- **Inspect GKE clusters, workloads, YAML, diagnostics, and cost savings from one UI** → **GKE Console / Interface Capabilities** *(inspect **clusters and workloads**, view **deployment history**, **logs**, **errors**, **YAML configuration**, and **workload metrics**, plus review **cost-optimization recommendations**)*
- **Structure enterprise GKE / Kubernetes architecture around core PCA domains** → **5 Core GKE / Kubernetes Focus Areas** *(**Security**, **Networking**, **Hybrid Kubernetes**, **Storage**, and **YAML**)*
- **Deploy web applications on a fully managed PaaS without managing underlying servers or building containers for every use case** → **Google App Engine (PaaS)** *(lets teams focus on application code & configuration with built-in **automatic load balancing**, **auto-scaling**, **versioning & traffic splitting**, and **health monitoring**)*
- **Structure microservices and perform zero-redeploy canary rollouts, A/B tests, or instant rollbacks on App Engine** → **App Engine 4-Level Hierarchy (`Application → Services → Versions → Instances`) + Traffic Splitting** *(hard limit of **`1` App Engine application per GCP project**; map each microservice to a **Service**; run concurrent **Versions** [`V1`, `V2`] with independent **Instance** pools; split traffic e.g. **`50%`/`50%`** or **`75%`/`25%`** and **instantly roll back** without redeploying)*
- **Deploy a new App Engine version without downtime while controlling traffic cutover** → **`gcloud app deploy` (`--no-promote`) + `gcloud app services set-traffic` (`--migrate`)** *(plain `gcloud app deploy` shifts all traffic once ready; **`--no-promote`** keeps the existing version serving `100%` of traffic; **`gcloud app services set-traffic`** shifts or splits traffic, and **`--migrate`** performs a **gradual migration**)*
- **Direct incoming HTTP requests to specific App Engine services or versions** → **3 App Engine Request Routing Methods** *(**URL patterns** for direct service/version access [default URL → `default` service; include service or version + service; custom domains supported], **`dispatch.yaml`** for host/path-based routing rules [e.g., customer paths → `customer`, checkout → `billing`; unmatched → **`default` service**], or **Cloud Load Balancing** for additional routing configuration)*
- **Configure App Engine runtime, environment, instance class, env vars, and scaling behavior declaratively** → **`app.yaml` Configuration & 3 Scaling Modes** *(defines `runtime`, `instance_class` [e.g., `F1`], `service`, `env_variables`, environment [**Standard is default**; **`env: flex`** for Flexible], and scaling: **`automatic_scaling`** [`target_cpu_utilization`, `min_instances`, `max_instances`, `max_concurrent_requests`], **`basic_scaling`** [`max_instances`, `idle_timeout`], or **`manual_scaling`** [`instances`])*
- **Reduce user-facing cold-start latency when App Engine launches new instances** → **Warmup Requests (`inbound_services: - warmup` in `app.yaml`)** *(App Engine sends a blank request to launch a **resident instance** ahead of live traffic, preparing instances before regular requests arrive)*
- **Handle sudden traffic bursts with seconds-level startup and scale-to-zero cost savings on App Engine** → **App Engine Standard** *(runs in **language-specific sandboxes** isolating the app from the OS for **Go, Java, Node.js, PHP, Python, Ruby**; **scales to zero**, **no SSH access**, billed by **instance hours**)*
- **Run custom containerized runtimes/frameworks on App Engine with SSH access on steadier, predictable traffic** → **App Engine Flexible** *(runs containerized apps on **GCE VMs**; slower startup/scaling than Standard, **requires at least `1` running instance** [no scale-to-zero], supports **SSH access**, billed by **vCPUs + VM memory & persistent disk**)*
- **Balance full OS/software control against minimal infrastructure management overhead** → **Compute Engine (IaaS) vs. App Engine (PaaS)** *(**Compute Engine** gives full OS & installed software control while shifting security/scaling/infra management to you; **App Engine** offloads most infra management to Google at the trade-off of less underlying environment control)*
- **Verify whether an application is a good fit for Cloud Run** → **5-Point App Fit Checklist** *(serves HTTP/HTTP2/WebSockets/gRPC or executes to completion; no local persistent FS; multi-instance ready; **`≤ 8` CPU & `32 GiB` memory** per instance; containerized or Go/Java/Node.js/Python/.NET)*
- **Deploy source code to Cloud Run without manually building a container image** → **Source-Based Deployment with Buildpacks** *(auto-builds & packages container image for **Go, Node.js, Python, Java, .NET Core, and Ruby**)*
- **Persist files beyond container lifetime with standard filesystem semantics on Cloud Run** → **Filestore or Self-Managed Network File System (NFS)** *(requires specifying the **second generation execution environment**; default local FS is writable **in-memory**, consumes allocated RAM, and is **ephemeral**)*
- **Run and debug Cloud Run containers locally with representative CPU/memory, env vars, and Cloud SQL connections** → **Cloud Code IDE Plugin (Cloud Run Emulator)** *(supports **Kubernetes & Cloud Run** full dev cycle; **Docker** also supports local container testing)*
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
- **Call supported Google Cloud services from Cloud Run application code with least privilege** → **Google Cloud Client Libraries + Per-Service Identity** *(client libraries transparently authenticate using the attached SA; replace the default `Project > Editor` SA with a dedicated per-service identity)*
- **Connect Cloud Run to a Memorystore for Redis in-memory cache** → **Serverless VPC Access Connector + Redis Host IP & Port Env Vars** *(Memorystore = HA cache for **Redis & Memcached**; connector grants access to the Redis instance's **authorized VPC network**; deploy with connector name + host/port env vars)*
- **Trigger a private Cloud Run service asynchronously from a Pub/Sub topic** → **Pub/Sub Push (IAM-Protected HTTP Endpoint, `600s` Max Ack Deadline)** *(delivers messages as HTTP requests without making the endpoint public; acknowledge within **`600` seconds** or Pub/Sub redelivers)*
- **Connect Cloud Run to a Cloud SQL instance (MySQL, PostgreSQL, or SQL Server)** → **`Cloud SQL Client` (or `Cloud SQL Admin`) SA Role + Instance Connection Name** *(default new Cloud SQL instance gets a **public IP**; configure instance connection name via Console, `gcloud` CLI, or Terraform)*
- **Trigger Cloud Run services asynchronously, on a schedule, or from GCP events** → **Pub/Sub push**, **Cloud Scheduler**, **Cloud Tasks**, or **Eventarc**
- **Automate builds/deployments and monitor Cloud Run with zero manual setup** → **CI/CD** *(GitHub, Bitbucket, Cloud Source Repositories)* + **Automatic Cloud Logging & Error Reporting** + **IAM**

### Hard Numbers & SLA Cheat Strip

| Metric / Property | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **GCE 5 Machine Families** | **General-purpose** (balanced/web) · **Memory-optimized** (in-memory DBs/analytics) · **Compute-optimized** (CPU-heavy) · **Storage-optimized** (high disk I/O) · **Accelerator-optimized** (AI/ML/GPU graphics) | Eliminates mismatched VM hardware distractors; always match family to workload profile |
| **GCE Sample Machine Types** | **`e2-standard-4`** = **`4` vCPUs, `16 GB` memory** · **`e2-highmem-4`** = **`4` vCPUs, `32 GB` memory** | Illustrates vCPU-to-memory ratios within a family (standard vs. high-memory) |
| **GCE VM IP Address Billing & Persistence** | **Internal IP** = auto-assigned, **free** · **External Ephemeral IP** = changes on stop/restart, in-use IPv4 **billed hourly** · **External Static IP** = persists across restarts, **unused reservations incur higher idle charges** | Decides VPC vs. consistent public endpoint and prevents idle static IP cost leaks |
| **GCE Stopped-VM Billing Rule** | VM compute billed on **running time** · **Attached persistent disks** & **reserved static external IPs** **continue incurring charges while stopped** | Classic PCA cost-control trap—stopping a VM does not zero out disk or static IP charges |
| **GCE Cost-Reduction Options (3 Ways)** | **Sustained Use Discounts** (automatic, significant portion of billing month) · **Committed Use Discounts** (typically **`1` or `3` years**) · **Spot VMs** (lower cost, **may be interrupted**) | Matches workload predictability & interruption tolerance to the right GCE discount lever |
| **GCE VM Availability Policies** | **Live Migration** (same availability zone, no property changes) · **On-Host Maintenance** (`MIGRATE` vs. `TERMINATE`) · **Automatic Restart** (non-user-initiated stops only) | Minimizes VM interruptions during planned host maintenance or hardware failures |
| **GCE VM Image Options & Integrity** | **Public images** (Debian, Ubuntu) · **Custom images** (hardened OS + apps; from VM disk, snapshot/copy, or Cloud Storage; **stop source VM** before imaging; multi-regional & cross-project sharing; deprecate with replacement) | Faster, more consistent boot than startup scripts; enforces filesystem consistency & org compliance |
| **GCE Instance Templates & Image Families** | **Immutable** reusable blueprints (machine type, image, labels, startup scripts) for standalone VMs or MIGs · Specify **image family** (not pinned version) | Cannot edit in-place (create new or copy & modify); image family auto-pulls latest non-deprecated version |
| **GCE Instance Group Types & Scope** | **Managed (MIG)** = identical VMs from shared **instance template** (autoscaling, autohealing, LB, automated updates) · **Unmanaged** = existing heterogeneous/legacy VMs (no autoscaling/autohealing/template) · **Zonal** (1 zone) vs. **Regional** (multi-zone HA) | Decides fleet consistency, legacy grouping, and single-zone outage protection |
| **GCE MIG Configuration Controls** | **Instance Template** (blueprint) · **Autoscaling** (`min`/`max` bounds via Cloud Monitoring CPU/LB metrics; e.g., `min = 3, max = 3` = fixed-size) · **Initialization Period** (boot grace period before health checks) · **Scale-in Controls** (caps removal speed) | Prevents premature autohealing loops, enforces sizing guarantees, and avoids abrupt capacity drops |
| **GCE MIG Update Methods (3 Ways)** | **Rolling Update** = **new instance template** (**proactive** or **opportunistic**; **Max Surge** & **Max Unavailable**; supports **Canary**) · **Rolling Restart** = restart existing VMs (**same template**) · **Rolling Replace** = recreate VMs (**same template**; supports **Max Surge**) | Golden PCA exam distinction: only Rolling Update changes the instance template |
| **GCE Benchmarking** | **Benchmark under realistic load** | Validates optimal performance-to-cost ratio instead of guessing VM sizing |
| **GKE & Kubernetes Architecture** | **Kubernetes** = container orchestration (apps & **microservices**) · **GKE** = managed K8s built on Google's **Gmail & YouTube** container scale (**cluster** of **nodes [instances]** running **workloads**) | Core Google Cloud managed container-orchestration platform |
| **GKE Managed Baseline (Both Modes)** | Google Cloud always manages **underlying infra** (servers, compute, storage, networking, security), **Kubernetes installation**, and **Control Plane & Worker Node setup** · Customer always owns **Workloads** | Primary differentiator between Standard and Autopilot is **who manages Worker Node configuration** |
| **GKE Standard vs. Autopilot** | **Standard:** **Region and/or Zone** (Zonal or Regional) · Customer configures & manually scales/manages **Worker Nodes (count, machine type, size, scaling)** · Best for **direct node access, custom software on nodes, hybrid clusters, or direct Spot VM node-pool control** · **Higher** ops effort · Billed for **entire provisioned nodes regardless of pod utilization + applicable GKE cluster management fee** · **Autopilot:** **Region only** (regional availability + **hardened defaults**) · Google manages **node creation, sizing, security, and repairs** (provisions/scales nodes to app CPU & memory needs; supports **Spot Pods** for fault-tolerant workloads) · **Very low** ops effort · Billed **per-second for running Pod vCPU, memory & ephemeral storage requests + applicable cluster management fee** | Golden PCA GKE mode split: **granular node-level control (direct access, custom node software, hybrid, Spot VM node pools) vs. Google-managed node ops & Spot Pods** + **entire-node vs. Pod-request cost model** |
| **Kubernetes Cluster Components & HA** | **2 main components:** **Control Plane (master nodes)** (schedules by node capacity, continuous monitoring, **self-healing** replacement) + **Worker Nodes** (run workloads) · **Multiple control-plane nodes** eliminate single-master **SPOF** | Classic PCA HA rule: single master node = SPOF interrupting cluster management & monitoring |
| **Kubernetes Core Workload Objects (3)** | **Deployment** (manages lifecycle & desired replica count from container image) · **Pod** (smallest deployable compute unit; **1:1 replica mapping** [e.g., `2` replicas = `2` Pods]; **cluster-internal only**) · **Service** (stable network access; **`LoadBalancer`** exposes externally & distributes traffic across backing Pods) | Core Kubernetes primitive trio: **Deployment** scales → **Pods** run internally → **Service** exposes externally |
| **Core `kubectl` Deploy & Expose CLI** | **`kubectl create deployment <name> --replicas=<count>`** *(e.g., `hello-world-rest-api`)* · **`kubectl expose deployment <name> --type=LoadBalancer`** | Exact CLI workflow to deploy replicas as internal Pods and expose them via an external LoadBalancer Service |
| **Kubernetes Two-Layer Scaling & HPA CLI** | **2 independent layers:** Application (**Pod replicas**) adds demand vs. Infrastructure (**Worker Nodes**) supplies capacity · **HPA** scales Deployment pods within min/max on target metric (e.g., **`70%` CPU**): **`kubectl autoscale deployment <name> --max=<max> --cpu-percent=70`** · Inspect: **`kubectl get hpa`** | HPA alone scales pods; without enough worker-node capacity, new pods stall as **unschedulable** |
| **GKE Standard Node Scaling (Manual vs. Auto)** | **Manual:** **`gcloud container clusters resize <cluster> --node-pool=<pool> --num-nodes=<count>`** · **Cluster Autoscaler:** auto-adjusts node-pool worker nodes between configured min/max via **`gcloud container clusters update`** · **Autopilot:** Google manages node provisioning automatically | Pair **HPA + Cluster Autoscaler** in GKE Standard for full-stack elasticity, or choose **GKE Autopilot** |
| **Kubernetes Deployment & Portability** | **"OS of the Cloud"** · **On-prem, public cloud, hybrid, edge/IoT** (limited compute / intermittent connectivity) · **GKE, Amazon EKS, Azure AKS** & **OpenShift** · **Language-agnostic** | Reduces single-vendor lock-in, **but migration still requires adapting provider-specific services & configs** |
| **Kubernetes Varied Workload Fit** | **Microservices** · **Batch jobs** · **Machine-learning (ML) workloads** · **Analytics applications** | Scales across large numbers of worker nodes for diverse containerized workloads |
| **Compute Abstraction Spectrum** | **GKE sits between IaaS & PaaS** · **vs. Compute Engine:** eliminates manual VM & much software setup · **vs. App Engine:** requires more cluster config & monitoring | Golden PCA compute-selection trade-off across GCE, GKE, and App Engine |
| **GKE Console Capabilities** | Inspect **clusters & workloads** · **deployment history** · **logs & errors** · **YAML config** · **workload metrics** · **cost-optimization recommendations** | Built-in operational visibility, troubleshooting, and cost governance in one UI |
| **5 Core GKE / K8s Focus Areas** | **Security** · **Networking** · **Hybrid Kubernetes** · **Storage** · **YAML** | Primary architectural pillars tested across PCA GKE scenarios |
| **App Engine Hierarchy & Project Limit** | **4 levels:** `Application → Services → Versions → Instances` · Hard limit: **`1` App Engine application per GCP project** · Traffic splitting (e.g., `50%`/`50%` or `75%`/`25%`) + **instant rollback without redeploying** | Classic PCA limit trap: map multiple microservices to **Services** inside 1 App (not multiple Apps per project) |
| **App Engine Zero-Downtime Deploy CLI** | **`gcloud app deploy`** (shifts all traffic once ready) · **`--no-promote`** (keeps existing version serving `100%`) · **`gcloud app services set-traffic`** (shifts/splits traffic) · **`--migrate`** (gradual migration) | Exact `gcloud` flags tested for zero-downtime releases, staging verification, and gradual rollouts |
| **App Engine Request Routing (3 Ways)** | **1. URL patterns** (default URL → `default` service; include service or version+service; custom domains) · **2. `dispatch.yaml`** (host/path rules; unmatched → **`default` service**) · **3. Cloud Load Balancing** (additional routing config) | Matches direct service/version access vs. app-level host/path rules vs. advanced LB routing |
| **App Engine `app.yaml` & 3 Scaling Modes** | Default env = **Standard** (set **`env: flex`** for Flexible) · `runtime`, `instance_class` (e.g., `F1`), `service`, `env_variables` · **`automatic_scaling`** (`target_cpu_utilization`, `min_instances`, `max_instances`, `max_concurrent_requests`) · **`basic_scaling`** (`max_instances`, `idle_timeout`) · **`manual_scaling`** (`instances`) | Main declarative config file controlling environment, sizing, and scaling behavior |
| **App Engine Warmup & Cold Starts** | **`inbound_services: - warmup`** in `app.yaml` → sends blank request to launch a **resident instance** ahead of live traffic | Minimizes user-facing **cold-start** delay when no instance is ready |
| **App Engine Standard (Sandbox)** | **Language-specific sandboxes** (**Go, Java, Node.js, PHP, Python, Ruby**) · Starts/scales in **seconds** · **Scales to `0`** · **No SSH** · Billed by **instance hours** | Best for **sudden traffic bursts** & idle-cost savings within supported runtimes |
| **App Engine Flexible (GCE VMs)** | **Containerized apps on GCE VMs** (custom runtimes/frameworks incl. **.NET**) · Slower startup/scaling · **Min `1` running instance** (no scale-to-zero) · **SSH access** · Billed by **vCPUs** (+ VM memory & persistent disk) | Best for **steadier, predictable traffic** needing custom runtimes or SSH access |
| **App Engine Managed Capabilities (4)** | **Automatic load balancing** · **Auto-scaling** · **Versioning & traffic splitting** (canary, A/B, rapid rollback) · **Health monitoring** | Eliminates manual LB, scaling, and rollout ops for web workloads |
| **App Engine (PaaS) vs. Compute Engine (IaaS)** | **App Engine (PaaS)** = Google manages most infra, less OS/env control · **Compute Engine (IaaS)** = full OS & installed software control, you manage security & scaling | Core PCA control vs. management overhead decision rule |
| **Per-Instance Compute Ceiling** | Max **`8` CPU** & **`32 GiB` memory** per container instance | Hard workload-fit cutoff—apps exceeding this need GKE or Compute Engine |
| **Source-Based Deploy (Buildpacks)** | Optional container build for **Go, Node.js, Python, Java, .NET Core, Ruby** | Eliminates manual Dockerfiles when deploying supported languages from source |
| **Local vs. Persistent Filesystem** | Default = **writable in-memory FS** (consumes container RAM; **ephemeral** on stop) · **Filestore / NFS** = **requires 2nd generation execution environment** | Classic PCA trap: NFS mount requires 2nd gen; local writes eat RAM and vanish on shutdown |
| **Local Testing & IDE Tooling** | **Cloud Code** (IDE plugins for **Kubernetes & Cloud Run**; **Cloud Run emulator** with CPU/RAM, env vars, Cloud SQL) or **Docker** | Representative local debugging before deploying to Google Cloud |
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
| **Environment & Integration Parity** | **Identical runtime environment & GCP integrations** for both Services and Jobs *(Cloud SQL, Memorystore, GCS, Firestore, IAM, Cloud Logging/Error Reporting, Serverless VPC Access)* | Eliminates distractors claiming Jobs lack GCP service integrations |
| **GCP Client Libraries Auth** | Authenticate transparently via attached **service account** *(default = `Project > Editor`; best practice = **per-service identity**)* | Enforces least privilege across downstream Google Cloud APIs |
| **Memorystore for Redis Access** | **Memorystore** = HA in-memory cache (**Redis & Memcached**) · Requires **Serverless VPC Access connector** (authorized VPC network) + **host IP & port** env vars | Classic PCA trap: Redis on private VPC needs connector name + host/port env vars on deploy |
| **Pub/Sub Push Trigger & Ack Deadline** | Delivers messages as **HTTP requests** to an **IAM-protected** endpoint (no public access needed) · Max ack deadline = **`600` seconds** | Failing to acknowledge within `600s` causes Pub/Sub **redelivery** (re-triggering Cloud Run) |
| **Cloud SQL Connection Requirements** | Managed **MySQL, PostgreSQL, SQL Server** *(default new instance = **public IP**)* · Needs SA role **`Cloud SQL Client`** or **`Cloud SQL Admin`** + **instance connection name** | Both IAM role and instance connection name (Console, `gcloud` CLI, or Terraform) are required |

![Cloud Run: Managed Serverless Containers — Services vs. Jobs](./images/compute-and-gke/01-cloud-run-services-vs-jobs.png)
*Visual Bridge: Anchors Cloud Run's fully managed container foundation (any language, minimal ops, native GCP integrations) and splits execution into continuous request/event-driven Services versus run-to-completion Jobs.*

## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)

> [!NOTE]
> **Study Mode Section (Auto-Hidden in Exam Mode `E`):** Start here when learning or revisiting this domain later. Covers "what is what" from basic building blocks upward, plus detailed per-service notes from your study material. Press **`E`** anytime to hide this section and view the pure pre-exam quick refresher.

### 2A. Core Building Blocks (What Is What)

| Concept / Service | 1-Line Definition & Role | Progressive Layer |
| --- | --- | --- |
| **Google Compute Engine (GCE) & Cloud Virtualization** | On-demand virtual machines deployed globally in minutes; unlike on-prem virtualization (e.g., VMware), Google manages physical hardware, maintenance, and the virtualization layer while you configure region, OS, CPU, memory, and storage (create, start, stop, resize, delete). | Foundation |
| **GCE Machine Families & Machine Types** | Five hardware tiers tailored to workload patterns (**General-purpose**, **Memory-optimized**, **Compute-optimized**, **Storage-optimized**, **Accelerator-optimized**) subdivided into specific vCPU-to-memory machine types (e.g., **`e2-standard-4`**: `4` vCPUs / `16 GB` RAM; **`e2-highmem-4`**: `4` vCPUs / `32 GB` RAM). | Foundation |
| **VM Images (Public vs. Custom)** | Templates defining a VM's OS and pre-installed software: **Public images** offer ready-to-use OS options (e.g., Debian, Ubuntu), while **Custom images** bundle pre-configured OS, apps, and org security hardening (created from VM boot/persistent disk, disk copy/snapshot, or Cloud Storage; shareable multi-regionally & across projects; supports deprecation with replacement). | Foundation |
| **Compute Engine VM IP Addresses (Internal, Ephemeral, Static)** | Three VM networking address types: **Internal IP** (auto-assigned for VPC traffic, free), **External Ephemeral IP** (public access, changes on VM stop/restart, in-use IPv4 billed hourly), and **External Static IP** (reserved persistent public IP across restarts; release unused IPs to avoid higher idle charges). | Foundation |
| **Startup Scripts** | Boot-time scripts that automatically install software, apply patches, or run initialization tasks on VM startup; reduces manual setup but **increases boot time** compared to pre-baked custom images. | Intermediate |
| **Instance Templates & Image Families** | **Immutable** reusable Compute Engine VM blueprints (machine type, boot image, labels, startup scripts) used to launch standalone VMs or **MIGs**; cannot be edited after creation (create new or copy & modify), and should reference an **image family** instead of a pinned version to auto-pull the latest non-deprecated image. | Intermediate |
| **GCE Pay-as-You-Go Pricing & Stopped-VM Charges** | Billing model charging based on VM running time (stop or delete unused instances to control cost), with the critical caveat that **attached persistent disks and reserved static external IPs continue incurring charges while a VM is stopped**. | Foundation |
| **Sustained Use Discounts (SUDs)** | Automatic Compute Engine discounts applied when eligible VMs run for a **significant portion of the billing month**, benefiting workloads that run regularly with zero upfront commitment. | Foundation |
| **Committed Use Discounts (CUDs)** | Compute Engine savings offered in exchange for committing to eligible resource usage for a set term—typically **`1` or `3` years**—suited to predictable, steady-state workloads. | Intermediate |
| **Spot VMs** | Lower-cost Compute Engine VMs running on available capacity that **may be interrupted**, suited to flexible, non-critical workloads that can handle interruptions. | Intermediate |
| **Instance Groups (Managed vs. Unmanaged & Zonal vs. Regional)** | Logical groupings for managing multiple Compute Engine VMs typically supporting the same application: **Managed Instance Groups (MIGs)** create/manage identical VMs from a shared **instance template** (autoscaling, autohealing, load balancing, automated updates), whereas **Unmanaged Instance Groups** group existing heterogeneous/legacy VMs without autoscaling, autohealing, or template enforcement; **Zonal** places VMs in a single zone while **Regional** spreads VMs across multiple zones for zonal-failure resilience. | Intermediate |
| **MIG Self-Healing (Autohealing) & Initialization Period** | Uses health checks to detect unhealthy VMs in a MIG and automatically recreates/replaces them; **Initialization Period** sets a grace period allowing apps to boot and initialize before health checks evaluate and potentially recreate the VM. | Intermediate |
| **MIG Autoscaling Policy, Sizing Bounds & Scale-in Controls** | Scales MIG VM count via Cloud Monitoring metrics (CPU utilization, load-balancing metrics) within required `min` and `max` bounds (e.g., `min = 3` guarantees ≥3 VMs; `min = 3, max = 3` enforces a fixed-size group), while **Scale-in Controls** cap how quickly instances are removed when demand drops to prevent abrupt capacity loss. | Intermediate |
| **MIG VM Change Methods (Rolling Update vs. Restart vs. Replace)** | Three batch rollout operations: **Rolling Update** transitions VMs to a **new instance template** (**proactive** or **opportunistic**, using **Max Surge** & **Max Unavailable**, plus **Canary deployments** on a small subset); **Rolling Restart** restarts existing VMs keeping the existing template; **Rolling Replace** recreates/replaces VMs keeping the existing template and supports **Max Surge**. | Advanced |
| **Compute Engine VM Availability Policies** | Host maintenance and restart settings (**Live Migration**, **On-Host Maintenance**, and **Automatic Restart**) configured together to keep VMs available and minimize workload interruptions during planned maintenance or certain hardware failures. | Intermediate |
| **Live Migration** | Moves a running Compute Engine VM to another host in the **same availability zone** without changing its properties. | Intermediate |
| **On-Host Maintenance (`MIGRATE` vs. `TERMINATE`)** | Availability policy setting controlling whether a VM is live-migrated (**`MIGRATE`**) or stopped/terminated (**`TERMINATE`**) when its underlying physical host requires maintenance. | Intermediate |
| **Automatic Restart** | Availability policy setting that automatically restarts a VM if it stops due to **non-user-initiated events**, such as host maintenance or a hardware failure. | Intermediate |
| **Kubernetes** | Container-orchestration system ("**Operating System of the Cloud**") for deploying and managing **language-agnostic** containerized applications—including **microservices, batch jobs, ML workloads, and analytics**—consistently across diverse infrastructure. | Foundation |
| **Kubernetes Control Plane (Master Nodes) & Worker Nodes** | Two-component cluster architecture: the **Control Plane (master nodes)** manages the cluster, receives deployment instructions, and schedules workloads onto **Worker Nodes** based on available node capacity, while **Worker Nodes** execute and host application workloads. | Foundation |
| **Kubernetes Deployment** | Core workload object that manages an application's lifecycle and maintains the **desired number of running instances** based on a specified container image and replica count (CLI: **`kubectl create deployment <name> --replicas=<count>`**, e.g., `hello-world-rest-api`). | Foundation |
| **Kubernetes Pod** | **Smallest deployable compute unit** in Kubernetes running each application instance; replica count maps **1:1** to Pods created (e.g., `2` replicas = `2` Pods), and Pods are **cluster-internal only** (not directly accessible from outside the cluster). | Foundation |
| **Kubernetes Service (`LoadBalancer`)** | Networking abstraction providing **stable network access** to a set of backing Pods; a **`LoadBalancer` Service** (CLI: **`kubectl expose deployment <name> --type=LoadBalancer`**) exposes a Deployment **externally** and distributes incoming traffic across available backing Pods. | Foundation |
| **Two-Layer Kubernetes Scaling (Pods vs. Nodes)** | Separation of **application scaling** (pod replicas—adding pods increases demand) and **infrastructure scaling** (worker nodes—adding nodes supplies the compute capacity required to schedule and run those pods); related but independent layers. | Intermediate |
| **Horizontal Pod Autoscaler (HPA)** | Automatically increases or decreases Deployment **pod replicas** within configured min/max limits based on a target metric such as CPU utilization (create: **`kubectl autoscale deployment <deployment-name> --max=<maximum-pods> --cpu-percent=70`**; inspect: **`kubectl get hpa`**). | Intermediate |
| **Worker-Node Scaling (Manual Resize vs. Cluster Autoscaler)** | GKE Standard infrastructure-layer scaling supplying compute capacity when pod scaling exceeds cluster resources: **Manual** via **`gcloud container clusters resize <cluster-name> --node-pool=<node-pool-name> --num-nodes=<count>`**, or **Cluster Autoscaler** (configured via **`gcloud container clusters update`**) to automatically adjust node-pool worker nodes between min/max counts (vs. **GKE Autopilot**, where Google manages node provisioning automatically). | Intermediate |
| **Continuous Workload Monitoring & Self-Healing** | The **control plane** continuously monitors cluster state to ensure desired workloads remain running and available; when a microservice instance fails, Kubernetes automatically spins up a healthy replacement instance (**self-healing**) to preserve availability. | Intermediate |
| **Control Plane High Availability (HA)** | Deploying **multiple control-plane nodes** eliminates the **Single Point of Failure (SPOF)** created by relying on a single master node (whose failure interrupts cluster management and monitoring). | Intermediate |
| **Flexible Kubernetes Deployments (On-Prem, Cloud, Hybrid, Edge/IoT)** | Runs across **on-premises**, **public cloud**, **hybrid (on-prem + cloud)**, and **edge** environments, with specialized **edge Kubernetes distributions** supporting **limited compute resources** or **intermittent connectivity**. | Intermediate |
| **Cross-Platform Portability (GKE, EKS, AKS) & OpenShift** | Vendor-neutral orchestration via managed services (**GKE**, **Amazon EKS**, **Azure AKS**) and enterprise platforms like **OpenShift** (adds tooling for building, deploying, and managing apps); reduces single-vendor lock-in, though **migrating workloads still requires adapting provider-specific services and configurations**. | Intermediate |
| **Google Kubernetes Engine (GKE) & Origin** | Google Cloud's managed **Kubernetes** service—built on Google's experience running containers at scale for **Gmail** and **YouTube**—where you create a **cluster** composed of **nodes (instances)** and deploy, scale, and manage containerized **workloads**. | Foundation |
| **GKE Managed Baseline (Both Modes)** | Shared foundation across Standard and Autopilot: Google Cloud handles **underlying infrastructure** (servers, compute, storage, networking, security), **Kubernetes installation**, and **setting up the Control Plane and Worker Nodes**, while the customer always owns **Workloads**. | Foundation |
| **GKE Standard Mode** | User-configured cluster infrastructure providing **full node-level control** (Control Plane + Worker Nodes): **1. Create Cluster** (choose **Region and/or Zone** + configure node count, machine type & size) → **2. Deploy Applications** → **3. Manage Applications** (**scale & manage nodes manually**); ideal for **direct node access, custom software on nodes, hybrid clusters, or direct Spot VM node-pool control**; **higher ops effort**, billed for **entire provisioned nodes regardless of pod utilization + applicable GKE cluster management fee**. | Intermediate |
| **GKE Autopilot Mode** | Google-managed node operations with **hardened defaults** and **regional availability** where Google manages **node creation, sizing, security, and repairs** based on app CPU/memory needs: **1. Create Cluster** (no node config—choose **Region only** + take defaults) → **2. Deploy Applications** → **3. Manage Applications** (no node management); supports **Spot Pods** for fault-tolerant workloads; **very low ops effort**, billed **per-second for running Pod vCPU, memory & ephemeral storage requests + applicable cluster management fee**. | Intermediate |
| **Compute Abstraction Trade-Offs (GCE vs. GKE vs. App Engine)** | Positions **GKE** between **IaaS** and **PaaS** on the management spectrum: **vs. Compute Engine**, GKE eliminates manual VM and much of the software setup overhead; **vs. App Engine**, GKE requires more cluster configuration and monitoring. | Foundation |
| **GKE Console / Interface Capabilities** | Built-in management UI to inspect **clusters and workloads**, view **deployment history**, **logs**, **errors**, **YAML configuration**, and **workload metrics**, plus review **cost-optimization recommendations**. | Intermediate |
| **Core GKE / Kubernetes Focus Areas (5 Pillars)** | The five foundational architectural areas for running production Kubernetes on GKE: **Security**, **Networking**, **Hybrid Kubernetes**, **Storage**, and **YAML**. | Intermediate |
| **Google App Engine (GAE — PaaS)** | Fully managed Platform as a Service for deploying applications on Google Cloud without managing underlying servers or building containers for every use case; lets teams focus on application code and configuration. | Foundation |
| **App Engine Application Hierarchy (4 Levels)** | Four-level microservices model (`Application → Services → Versions → Instances`): hard limit of **`1` Application per GCP project**, multiple **Services** (independent microservices, e.g., `5` microservices = `5` services), multiple concurrent **Versions** (`V1`, `V2`), each scaling on its own independent pool of **Instances**. | Foundation |
| **App Engine Standard vs. Flexible Environments** | Two deployment models balancing rapid burst scaling vs. runtime control: **Standard** runs in **language-specific sandboxes** isolating the app from the OS (**Go, Java, Node.js, PHP, Python, Ruby**; starts/scales in **seconds**, **scales to `0`**, **no SSH**, billed by **instance hours**), while **Flexible** runs **containerized apps on GCE VMs** for custom runtimes/frameworks (incl. **.NET**; slower scaling for **steadier traffic**, **min `1` running instance**, **SSH access**, billed by **vCPUs + VM memory & persistent disk**). | Foundation |
| **App Engine Managed Operational Capabilities** | Built-in web workload management features: **automatic load balancing**, **auto-scaling**, **versioning & traffic splitting** (routing across coexisting versions, e.g., `75%` V1 / `25%` V2, for canary/staged rollouts, A/B testing, and **instant rollback without redeploying**), and continuous **health monitoring**. | Intermediate |
| **App Engine `app.yaml` Configuration** | Primary declarative configuration file for an App Engine service defining **`runtime`** (language & version), **`instance_class`** (e.g., `F1`), **`service`** name, environment (**Standard is default**; specify **`env: flex`** for Flexible), **`env_variables`**, **`inbound_services`**, and scaling behavior. | Foundation |
| **App Engine Scaling Modes (Automatic, Basic, Manual)** | Three `app.yaml` scaling strategies: **`automatic_scaling`** (demand-based via `target_cpu_utilization`, `min_instances`, `max_instances`, `max_concurrent_requests`), **`basic_scaling`** (creates instances as needed & shuts down after **`idle_timeout`**; sets `max_instances`), and **`manual_scaling`** (runs a fixed number of `instances`). | Intermediate |
| **App Engine Warmup Requests & Cold Starts** | A **cold start** occurs when a request arrives with no ready instance; enabling **`inbound_services: - warmup`** in `app.yaml` sends a blank request to launch a **resident instance** ahead of live user traffic, minimizing user-facing startup delay. | Intermediate |
| **App Engine Request Routing (URL, `dispatch.yaml`, Cloud LB)** | Three ways to route incoming requests to App Engine services: **URL patterns** (direct service or version+service access; default URL → `default` service; custom domains supported), **`dispatch.yaml`** (host/path-based routing rules with unmatched fallback to **`default` service**), and **Cloud Load Balancing** (additional routing capabilities). | Intermediate |
| **App Engine Zero-Downtime Deployments (`--no-promote` & `set-traffic`)** | Controlled version releases keeping the existing version available: plain **`gcloud app deploy`** shifts all traffic once ready, **`--no-promote`** deploys while keeping `100%` traffic on the existing version, and **`gcloud app services set-traffic`** shifts/splits traffic (e.g., `50%`/`50%`) or adds **`--migrate`** for gradual migration. | Intermediate |
| **Region & Zones (Single Failure Domains)** | A **region** (e.g., `us-central1` in Iowa) is a geographical location containing **`3+` zones**; each **zone** is a deployment area representing a **single failure domain** abstracted over physical data centers. | Foundation |
| **Container Image (64-bit Linux Binary)** | Standardized package containing application code in any programming language compiled to a **64-bit Linux binary**, required for deploying a service or job to Cloud Run. | Foundation |
| **Source-Based Deployment (Buildpacks)** | Optional containerless developer workflow for **Go, Node.js, Python, Java, .NET Core, and Ruby** where Cloud Run uses **Buildpacks** to automatically build source code + dependencies into a container image and deploy it. | Foundation |
| **Cloud Code & Local Cloud Run Emulator** | Set of IDE plugins supporting the full **Kubernetes & Cloud Run** dev cycle (samples, config snippets, debugging) with a built-in **Cloud Run emulator** configuring CPU/memory, env vars, and Cloud SQL connections locally (alongside local **Docker** testing). | Foundation |
| **Cloud Run** | Regional, fully managed serverless compute platform that deploys and runs containers directly on top of Google's infrastructure with pay-per-use pricing and multi-zone HA (`≤ 8` CPU & `32 GiB` memory per instance). | Foundation |
| **Managed HTTPS Endpoint (`*.run.app`) & TLS Termination** | Built-in HTTPS infrastructure providing a valid TLS certificate on a **unique, permanent `*.run.app` URL** (does not change over time; custom domain optional), decrypting incoming requests and forwarding them to your container's TCP port. | Foundation |
| **Environment Variables** | Key-value pairs injected into a Cloud Run container (configured on create/update/revision via Console, `gcloud` CLI, YAML, or Terraform) and accessed at runtime via language libraries (`os.environ.get`, `process.env`, `System.getenv()`). | Foundation |
| **IAM Policy & Policy Bindings** | Resource-attached authorization document consisting of a **list of policy bindings** (each binding maps a **member/identity** to a **single role**; a member can hold multiple bindings) verified by IAM on every GCP API call (e.g., `run.googleapis.com` or Pub/Sub). | Foundation |
| **Cloud Run Service (Main Resource)** | Regional main resource of Cloud Run (deployed via **Console**, **`gcloud` CLI**, or **YAML**); first deploy creates the service + Revision 1, and you interact with it to deploy images, roll back, or update env vars/scaling. | Intermediate |
| **In-Memory Ephemeral Filesystem** | Writable local filesystem inside every Cloud Run container that consumes the container's **allocated memory** and **does not persist** when the container stops (used for cache, disposable per-request data, or temp config). | Intermediate |
| **Network File System (Filestore) & 2nd Gen Execution Environment** | Persistent shared filesystem option (using **Filestore** or self-managed NFS) providing standard file system semantics beyond container lifetime—**requires specifying the second generation execution environment** when deploying to Cloud Run. | Intermediate |
| **Secret Manager (Secret vs. Secret Version)** | Google Cloud service for storing, managing, and accessing sensitive configuration (API keys, passwords): a **Secret** holds metadata (replication locations, labels, permissions) and versions, while each **Secret Version** stores the actual payload as a **text string or binary blob**. | Intermediate |
| **5-State Container Lifecycle & Shutdown Hook** | Runtime state machine (**Starting → Serving requests ↔ Idle → Shutting down → Stopped**); handling the **shutdown hook** allows Cloud Run to stop your application **gracefully**. | Intermediate |
| **Internal Application Load Balancer & Autoscaler** | Distributes incoming requests across a revision's container instances and scales instance count dynamically based on request rate, **`60%` CPU utilization target**, max concurrency, and min/max instance settings. | Intermediate |
| **Scale to Zero & Request Queuing (Cold Start)** | Default behavior shutting down even the last idle container for **$0 idle cost**; the first few incoming requests queue while the first container starts (**cold start**). | Intermediate |
| **Minimum Instances** | Overrides scale-to-zero by keeping a specified floor of warm idle instances ready to serve requests immediately, eliminating cold-start latency while **incurring idle billing costs**. | Intermediate |
| **Maximum Instances** | Caps the total number of container instances started by a service revision (default **`100`**; default service quota **`1,000`**, increasable) for **cost control** and **downstream resource protection** (e.g., DB connection limits). | Intermediate |
| **Immutable Revision & Maximum Concurrency** | Deployment snapshot bundling **container image + env vars + memory limits + max concurrency** (default **`80`**, max **`1,000`** parallel requests/instance); requests auto-route ASAP to the **latest healthy revision** or split across revisions. | Intermediate |
| **Cloud Run Admin (`roles/run.admin`) & Cloud Run Invoker (`roles/run.invoker`)** | Core Cloud Run IAM roles: **`roles/run.admin`** (alongside Project Owner) modifies IAM policies on projects/services/jobs; **`roles/run.invoker`** grants invocation rights to **`allUsers`** (public) or specific users / **`serviceAccount:<sa_email>`** (private). | Intermediate |
| **Cloud Run Service Identity (Default vs. User-Managed SA)** | Runtime identity of a Cloud Run service: defaults to the over-privileged **Compute Engine service account** (broad **Project Editor** role via policy binding inheritance); best practice is a **dedicated user-managed service account** (**per-service identity**) with least-privilege predefined/custom roles. | Intermediate |
| **Google Cloud Client Libraries** | Official service SDKs used by Cloud Run apps to call Google Cloud APIs; transparently authenticate using the service's attached **service account** (should be a least-privilege **per-service identity**). | Intermediate |
| **Cloud Run Jobs, Job Executions & Array Jobs** | Regional run-to-completion resource where each **job execution** starts one or more independent parallel **tasks** (**1 task = 1 container instance**; **Array jobs** run identical parallel instances); **all tasks must succeed**, with **task timeouts & retries** for failure handling. | Intermediate |
| **Cloud Run Invocation Triggers & Pub/Sub Push** | The 7 native ways to invoke a Cloud Run service (**HTTPS**, **gRPC**, **WebSockets**, **Pub/Sub push**, **Cloud Scheduler**, **Cloud Tasks**, **Eventarc**); **Pub/Sub push** delivers messages as **HTTP requests** to an **IAM-protected** (non-public) endpoint with a **`600`-second** max acknowledgement deadline. | Intermediate |
| **Memorystore (Redis & Memcached)** | Highly available, scalable, and secure **in-memory cache** service for **Redis and Memcached**; Cloud Run connects to **Memorystore for Redis** via a **Serverless VPC Access connector** on the Redis instance's **authorized VPC network** plus host IP & port env vars. | Intermediate |
| **Cloud SQL (MySQL, PostgreSQL, SQL Server)** | Fully managed relational database service (assigns a **public IP** by default); Cloud Run connects using a service account with **`Cloud SQL Client`** or **`Cloud SQL Admin`** plus the **instance connection name** (Console, `gcloud` CLI, or Terraform). | Intermediate |
| **Shared Cloud Run Environment & GCP Integrations** | Unified execution substrate connecting both Services and Jobs to **Cloud SQL**, **Memorystore**, **Cloud Storage**, **Firestore**, **IAM**, **Cloud Logging / Error Reporting**, and CI/CD repos (**GitHub**, **Bitbucket**, **Cloud Source Repositories**). | Intermediate |
| **Serverless VPC Access Connector** | Networking bridge allowing Cloud Run container instances to privately reach resources inside a Google Cloud **VPC network** (such as a **Memorystore for Redis** instance's **authorized VPC network**). | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Provision, Network, Automate, Group, Protect Availability & Optimize Costs on Google Compute Engine (Foundation → Advanced):** When workloads need custom OS/kernel control, specialized GPUs, or lift-and-shift VMs, deploy on **Google Compute Engine (GCE)**—Google manages the physical hardware, maintenance, and virtualization layer (eliminating on-prem VMware server ops) while you pick **region, OS, CPU, memory, and storage**. Configure VPC traffic with free **Internal IPs** and public access with **External Ephemeral IPs** (change on restart; in-use IPv4 billed hourly) or **External Static IPs** (persistent; release unused IPs to avoid higher idle charges). Automate software setup via **Startup Scripts** (boot-time install/patching, slower boot) or preferably **Custom Images** (faster, consistent boot; **stop source VM** before imaging; share multi-regionally & across projects; deprecate old images with replacements), package blueprints into **immutable Instance Templates** referencing **image families** (not pinned versions), match hardware across the **5 machine families** (`e2-standard-4` vs. `e2-highmem-4`), and **benchmark under realistic load**. Group fleets using **Instance Groups**: choose **Managed Instance Groups (MIGs)** (**Regional** across multiple zones for zonal-outage resilience, or **Zonal** in one zone) for identical VMs with **self-healing (autohealing)** + an **initialization period**, **autoscaling** via Cloud Monitoring metrics (`min`/`max` bounds + **scale-in controls**), **Cloud Load Balancing** to healthy instances, and safe rollouts (**Rolling Update** to transition to a *new* instance template—proactively or opportunistically with **Max Surge**, **Max Unavailable**, and **Canary deployments**—vs. **Rolling Restart** and **Rolling Replace** [with **Max Surge**], which keep the *existing* template), or **Unmanaged Instance Groups** for existing heterogeneous/legacy VM fleets. Minimize planned-maintenance and hardware-failure interruptions with **VM Availability Policies** (pairing **Live Migration** within the same zone, **On-Host Maintenance `MIGRATE` vs. `TERMINATE`**, and **Automatic Restart** for non-user-initiated stops), manage **pay-as-you-go** costs by stopping/deleting unused VMs (remembering attached persistent disks and reserved static external IPs still bill when stopped), and further lower VM spend with **Sustained Use Discounts** (automatic for regular monthly usage), **Committed Use Discounts** (`1`- or `3`-year terms), or **Spot VMs** (lower-cost interruptible capacity for flexible, non-critical workloads).
2. **Orchestrate Containerized Workloads on Managed Kubernetes with GKE (Foundation → Intermediate):** Between IaaS VMs (Compute Engine) and higher-level PaaS (App Engine), **Google Kubernetes Engine (GKE)**—built on Google's experience running containers at scale for **Gmail** and **YouTube**—provides Google Cloud's managed **Kubernetes** ("**Operating System of the Cloud**") container-orchestration service for **language-agnostic** containerized applications—including **microservices, batch jobs, ML workloads, and analytics**. Every Kubernetes cluster separates into two main components: the **Control Plane (master nodes)** (receives deployment instructions, schedules workloads onto worker nodes based on available node capacity, continuously monitors cluster state, and triggers **self-healing** automatic replacement when a microservice instance fails—deployed across **multiple control-plane nodes** to eliminate a single-master **Single Point of Failure [SPOF]** for HA) and **Worker Nodes** (execute and host workloads, scaling to large node counts as demand grows). Inside a cluster, three foundational **Kubernetes Core Workload Objects** work together end-to-end: create a **Deployment** (defining the container image and desired replica count via **`kubectl create deployment <name> --replicas=<count>`**, e.g., `hello-world-rest-api`) to manage the application's lifecycle and maintain the desired instance count → Kubernetes schedules each replica **1:1** as a **Pod** (the smallest deployable compute unit; e.g., `2` replicas = `2` Pods, strictly **cluster-internal only** and not directly accessible from outside the cluster) → expose the Deployment through a **Service** (e.g., **`LoadBalancer` Service** via **`kubectl expose deployment <name> --type=LoadBalancer`**) to provide stable external network access and distribute incoming traffic across available backing Pods. When traffic grows, Kubernetes uses **Two-Layer Scaling** across related but independent layers: **Application scaling** uses **Horizontal Pod Autoscaler (HPA)** (`kubectl autoscale deployment <deployment-name> --max=<maximum-pods> --cpu-percent=70`; inspect with `kubectl get hpa`) to automatically adjust pod replicas within min/max bounds—increasing demand—while **Infrastructure scaling** supplies the worker-node capacity required to schedule and run those pods: in **GKE Standard**, either resize node pools manually (`gcloud container clusters resize <cluster-name> --node-pool=<node-pool-name> --num-nodes=<count>`) or enable **Cluster Autoscaler** (`gcloud container clusters update`) to auto-adjust worker nodes between configured min/max counts so traffic spikes do not stall with **unschedulable pods**; or choose **GKE Autopilot** to let Google manage node provisioning automatically. On GKE, choose between two operational modes anchored by a shared baseline—in **both modes**, Google Cloud manages **underlying infrastructure** (servers, compute, storage, networking, security), **Kubernetes installation**, and **Control Plane & Worker Node setup**, while customers always own **Workloads**: pick **GKE Standard** when you need full node-level control (**direct node access, custom software on nodes, hybrid clusters, or direct Spot VM node-pool control**) and accept higher management responsibility—following the 3-step workflow (**1. Create Cluster** [choose **Region and/or Zone** + configure node count, machine type & size] → **2. Deploy Applications** → **3. Manage Applications** + **Scale & Manage Nodes Manually**)—with **higher operational effort** and **entire-node billing regardless of pod utilization + applicable GKE cluster management fee**; or pick **GKE Autopilot** for **Google-managed Worker Node operations (node creation, sizing, security, and repairs) with hardened defaults and regional availability**—automatically provisioning and scaling nodes to application CPU and memory requirements (and supporting **Spot Pods** for fault-tolerant workloads)—following the streamlined 3-step workflow (**1. Create Cluster [no node config]** [choose **Region only** + take defaults] → **2. Deploy Applications** → **3. Manage Applications [no node management]**)—with **very low operational effort** and **per-second Pod resource-request billing** (vCPU, memory, ephemeral storage + applicable cluster management fee rather than unused node capacity). Kubernetes runs consistently across **on-premises**, **public cloud** (**GKE, Amazon EKS, Azure AKS**), **hybrid (on-prem + cloud)**, and **edge/IoT** environments (specialized edge distributions handle **limited compute resources** or **intermittent connectivity**), alongside enterprise platforms like **OpenShift**—reducing single-vendor lock-in (though **migrating workloads still requires adapting provider-specific services and configurations**). On GCP, **GKE** eliminates manual VM and much of the software setup overhead compared to **Compute Engine**, while requiring more **cluster configuration and monitoring** than **App Engine**; use the **GKE Console** to inspect **clusters and workloads**, view **deployment history, logs, errors, YAML configuration, and workload metrics**, and review **cost-optimization recommendations**, organizing production design around the **5 core GKE focus areas** (**Security, Networking, Hybrid Kubernetes, Storage, and YAML**).
3. **Offload Server & Scaling Management with Google App Engine PaaS (Foundation → Intermediate):** When you want to focus on application code and configuration without managing underlying servers or building containers for every use case, move up from Compute Engine (IaaS) to **Google App Engine (PaaS)**. Organize microservices using the **4-level Application Hierarchy** (**`1` Application per GCP project** → multiple **Services** [each representing an independent microservice] → multiple concurrent **Versions** [`V1`, `V2`] → independent **Instance** pools scaling per version), and direct incoming requests using **URL patterns** (default URL → `default` service; include service or version + service; custom domains supported), **`dispatch.yaml`** (host/path-based rules with unmatched requests routed to the **`default` service**), or **Cloud Load Balancing** (for additional routing configuration). Configure each service declaratively in **`app.yaml`** (`runtime`, `instance_class`, `service`, `env_variables`; **Standard is the default**, specify **`env: flex`** for Flexible), choose between **`automatic_scaling`** (`target_cpu_utilization`, `min_instances`, `max_instances`, `max_concurrent_requests`), **`basic_scaling`** (`max_instances`, `idle_timeout`), or **`manual_scaling`** (`instances`), and enable **`inbound_services: - warmup`** so blank warmup requests launch resident instances ahead of live traffic to reduce **cold starts**. Select **App Engine Standard** when your workload fits a supported preconfigured runtime (**Go, Java, Node.js, PHP, Python, Ruby** inside **language-specific sandboxes** isolated from the OS) and needs **rapid startup/scaling (often in seconds)** for sudden traffic bursts, **scale-to-zero** idle cost savings, and **instance-hour** billing (**no SSH** access); or choose **App Engine Flexible** (**containerized apps on GCE VMs**) when you need custom runtimes/frameworks (including **.NET**) or **SSH access** on **steadier, more predictable traffic** (slower scaling, **requires at least `1` running instance**, billed by **vCPUs + VM memory & persistent disk**). Roll out new versions without downtime using **`gcloud app deploy --no-promote`** (keeping `100%` traffic on the existing version until verified) and **`gcloud app services set-traffic`** (splitting traffic e.g. `50%`/`50%` or `75%`/`25%`, or passing **`--migrate`** for gradual migration), alongside built-in **automatic load balancing**, **auto-scaling**, **instant rollback without redeploying**, and continuous **health monitoring**—trading off lower-level OS/environment control for minimal operational overhead.
4. **Validate App Fit & Choose Dev/Testing Workflow for Cloud Run (Foundation):** Verify all 5 Cloud Run fit criteria (HTTP/HTTP2/WebSockets/gRPC or Job; no local persistent disk; multi-instance ready; **`≤ 8` CPU & `32 GiB` memory** per instance; containerized or Go/Java/Node.js/Python/.NET). Develop and test locally with **Docker** or the **Cloud Code** IDE plugin (**Cloud Run emulator** with CPU/RAM, env vars, and Cloud SQL connections). Build a **64-bit Linux container image**—or skip manual image building with **source-based deployment (Buildpacks)** for Go, Node.js, Python, Java, .NET Core, or Ruby.
5. **Deploy via IAM-Authorized API Calls & Configure Runtime Settings (Foundation):** Pick a Google Cloud **region** (`3+` zones, each a single failure domain) and deploy via Console, `gcloud run deploy` (`run.googleapis.com`), or YAML—authorized by resource-attached **IAM policies** (`member → single role` bindings). Inject non-sensitive key-value **environment variables** (`os.environ.get`, `process.env`, `System.getenv()`) and store sensitive credentials in **Secret Manager** (**Secret** metadata + **Secret Version** payload). First deploy creates Service + Revision 1 with a **permanent `*.run.app` HTTPS URL**.
6. **Handle Requests Across the 5-State Container Lifecycle & Filesystems (Intermediate):** Incoming requests pass through an **Internal Application Load Balancer** to container instances, driving the 5-state lifecycle: **Starting** → **Serving requests** ↔ **Idle** → **Shutting down** (graceful stop via **shutdown hook**) → **Stopped**. Local container writes hit a **writable in-memory ephemeral filesystem** (consuming container RAM, lost on stop); for persistent POSIX file storage, mount **Filestore** or another NFS using the **second generation execution environment**.
7. **Tune Autoscaling, Concurrency & Cold Starts (Intermediate → Advanced):** Cloud Run scales instances across **multiple zones** based on request rate and a **`60%` CPU utilization target**. By default, services **scale to zero** (zero idle cost, but initial requests queue in a **cold start**) unless you set **minimum instances** (warm idle instances, incurs billing). Control instance sprawl and costs via **maximum concurrency** (default **`80`**, max **`1,000`** req/instance) and **maximum instances** (default **`100`**, default service quota **`1,000`** increasable) to cap spend and protect connection-limited downstream databases.
8. **Control Inbound Access & Enforce Least-Privilege Runtime Identity (Intermediate → Advanced):** For *inbound* access, only **Owner/Editor** can manage/invoke by default, and only **Owner** or **`roles/run.admin`** can modify IAM policies to grant **`roles/run.invoker`** to **`allUsers`** (public) or `serviceAccount:<sa_email>` (private service-to-service). For *outbound* runtime identity, replace the default **Compute Engine service account** (`Editor` via policy binding inheritance) with a **dedicated user-managed service account** (Console/`gcloud` CLI/YAML/Terraform) bound to least-privilege predefined/custom roles.
9. **Integrate with Google Cloud Services, Caches, Databases & Event Triggers (Intermediate → Advanced):** Call GCP APIs via **Google Cloud client libraries** (authenticating transparently through the service's **per-service identity**). Connect to **Memorystore for Redis** via a **Serverless VPC Access connector** on the Redis instance's **authorized VPC network** (passing connector name + Redis host IP & port env vars on deploy). Trigger Cloud Run asynchronously via **IAM-protected Pub/Sub push** (HTTP requests; acknowledge within **`600s`** max ack deadline to avoid redelivery), and connect to **Cloud SQL** (`MySQL`, `PostgreSQL`, `SQL Server`) by granting **`Cloud SQL Client`** (or **`Cloud SQL Admin`**) to the SA and configuring the **instance connection name** (Console, `gcloud` CLI, or Terraform).

### 2C. Detailed Service Breakdowns (Study Reference)

- **Google Compute Engine (GCE): Virtualization, Lifecycle, Machine Families, Images, MIGs, Availability Policies & Cost Optimization (Foundation → Intermediate):**
  - *Managed Cloud Virtualization vs. On-Prem:* Traditional on-premises virtualization (e.g., **VMware**) runs multiple isolated VMs per physical server but still requires managing underlying physical servers and hypervisor infrastructure. **Google Compute Engine (GCE)** delivers on-demand virtual machines deployed globally in minutes—**Google manages physical hardware, maintenance, and the virtualization layer**, while you configure **region, OS, CPU, memory, and storage**.
  - *Flexible VM Configuration, Lifecycle & Global Scalability:* Customize CPU, memory, disk, and OS to fit workload needs; **create, start, stop, resize, and delete** instances on demand. Deploy VMs in regions worldwide and adjust instance counts dynamically as demand changes.
  - *Managed Instance Groups (MIGs):* Groups of identically or similarly configured VMs providing **autoscaling** and **load balancing integration** to handle fluctuating traffic seamlessly.
  - *VM Availability Policies (Minimizing Planned Maintenance & Hardware Failure Interruptions):*
    - **Purpose:** Configure host maintenance and restart settings to keep VMs available and minimize workload interruptions during planned maintenance or certain hardware failures.
    - **Live Migration:** Moves a running VM to another host in the **same availability zone** without changing its properties.
    - **On-Host Maintenance:** Controls whether a VM is live-migrated (**`MIGRATE`**) or terminated (**`TERMINATE`**) when its underlying host requires maintenance.
    - **Automatic Restart:** Restarts a VM automatically if it stops due to **non-user-initiated events**, such as host maintenance or a hardware failure.
    - **Combined Availability Behavior:** Pairing **live migration**, **on-host maintenance**, and **automatic restart** reduces interruptions to VM workloads.
  - *Pay-as-You-Go Pricing & Stopped-VM Billing Rule:* Compute Engine bills based on **VM running time**—stop or delete unused instances to control cost. **Critical cost caveat:** **attached persistent disks** and **reserved static external IPs** continue incurring charges even while a VM is stopped.
  - *Reducing Compute Engine VM Costs (3 Mechanisms):*
    - **Sustained use discounts:** **Automatically applied** when eligible VMs run for a **significant portion of the billing month**; ideal for workloads that **run regularly** without requiring an upfront commitment.
    - **Committed use discounts:** Offer savings in exchange for **committing to eligible resource usage for a set term**, typically **one or three years**; suited to predictable, steady-state baseline workloads.
    - **Spot VMs:** **Lower-cost VMs** that use **available capacity**, but **may be interrupted**; best suited to **flexible, non-critical workloads** that can handle interruptions.
  - *Workload-to-Hardware Matching & Benchmarking:* Align hardware to workload profiles for optimal performance-to-cost:
    - **Web applications** → balanced CPU and memory.
    - **Analytics** → higher memory capacity.
    - **Gaming & AI** → high-performance CPUs or GPUs.
    - *Experiment & Measure:* Always **benchmark** suitable VM configurations under **realistic load** to validate the best performance-to-cost ratio.
  - *GCE Machine Families (5 Hardware Tiers) & Machine Types:*
    - **General-purpose:** Common, balanced applications. Specific vCPU-to-memory **machine types** within a family include **`e2-standard-4`** (`4` vCPUs, `16 GB` memory) and **`e2-highmem-4`** (`4` vCPUs, `32 GB` memory).
    - **Memory-optimized:** In-memory databases and analytics.
    - **Compute-optimized:** CPU-heavy workloads.
    - **Storage-optimized:** High disk I/O workloads.
    - **Accelerator-optimized:** AI, machine learning, and graphics workloads.
  - *VM Images (Boot OS & Pre-Installed Software):*
    - **Public images:** Ready-to-use OS options (e.g., **Debian**, **Ubuntu**).
    - **Custom images:** Pre-configured OS, applications, and **security hardening** tailored to your organization.
- **Google Compute Engine (GCE): VM IP Addresses, Automated Software Setup, Custom Images & Instance Templates (Foundation → Intermediate):**
  - *Compute Engine VM IP Addresses (VPC vs. Public Networking & Billing):*
    - **Internal IP Addresses:** Automatically assigned by default for communication within a **VPC**; **free of charge**.
    - **External Ephemeral IP Addresses:** Provide public internet access but **can change when a VM is stopped or restarted**; unsuitable for workloads requiring a consistent public endpoint *(Note: external IPv4 addresses in use are billed hourly)*.
    - **External Static IP Addresses:** Reserved public IPs that **persist across VM restarts**; assign to a VM when a stable public address is required, and **release unused static IPs** to avoid higher idle reservation charges.
  - *Automating Compute Engine VM Software Setup (Alternatives to Manual Configuration):*
    - **Startup Scripts:** Automatically execute on VM boot to install software, apply patches, or run initialization tasks. Reduces manual effort, but **increases boot time** compared to pre-baked images.
    - **Custom Images (Preferred for Fast, Consistent Boots):** Pre-configured OS/software disk images enabling faster, more consistent VM boot times than running startup scripts on every launch; preferred over startup scripts when suitable to minimize provisioning latency.
      - *Creation Sources:* Existing VM boot/persistent disk, a disk copy or snapshot, or image files stored in **Cloud Storage**.
      - *Data Integrity Best Practice:* **Stop the source VM** before creating an image from its disk to ensure **filesystem consistency and data integrity**.
      - *Availability & Cross-Project Sharing:* Can be made available across regions (**multi-regional storage location**) and **shared across GCP projects** to enforce consistent configurations.
      - *Security & Lifecycle Management:* Harden custom images to meet organizational security/compliance standards; **deprecate outdated images** and specify **replacement images** to guide consumers.
  - *Instance Templates (Reusable VM Configuration Blueprints):*
    - *Blueprint Contents & Deployment Scope:* Defines machine type, boot image, labels, startup scripts, and other VM settings to launch multiple VMs with consistent configurations—either as **standalone/individual VM instances** or across a **Managed Instance Group (MIG)**.
    - *Immutability:* Templates **cannot be updated after creation**; to change any configuration, create a **new instance template** or **copy and modify** an existing one.
    - *Image Family Best Practice:* Specify an **image family** instead of a pinned image version so newly created VMs automatically pull the **latest suitable (non-deprecated) image version**.
- **Google Compute Engine (GCE): Instance Groups, MIG Core Capabilities, Configuration Essentials & Managing VM Changes (Intermediate → Advanced):**
  - *Instance Groups (Logical VM Groupings & Scope):* Logical groupings for managing multiple Compute Engine VMs typically supporting the same application; select group type and location based on **VM consistency needs** and **availability requirements**:
    - **Managed Instance Groups (MIGs):** Create and manage **identical VMs** from a shared **instance template**; support **autoscaling**, **autohealing**, **load balancing**, and **automated updates**.
    - **Unmanaged Instance Groups:** Group existing VMs with **different/heterogeneous configurations**; provide **no autoscaling, autohealing, or instance template enforcement** (useful for legacy or varied VM fleets).
    - **Zonal vs. Regional Instance Groups:** **Zonal** places all VMs in a **single zone**; **Regional** distributes VMs across **multiple zones within a region** for higher availability and resilience against zonal failures.
  - *Managed Instance Group (MIG) Core Capabilities:* Maintains consistent VM fleets with high availability, dynamic capacity, and safer rollouts:
    - **Self-healing (Autohealing):** Uses **health checks** to detect unhealthy VMs and automatically recreates/replaces them.
    - **Autoscaling:** Automatically adds or removes VMs in response to workload demand.
    - **Load Balancing Integration:** Works with **Cloud Load Balancing** to distribute incoming requests **exclusively across healthy instances**.
    - **Regional MIGs:** Spreads identical instances across **multiple zones in a region** to protect against single-zone outages.
    - **Application Updates:** Supports **Rolling updates** (upgrading instances incrementally in batches) and **Canary deployments** (testing a new version on a small subset of instances before wider rollout).
  - *MIG Configuration Essentials (Provisioning, Scaling & Stability Controls):*
    - **Instance Template:** Required blueprint defining VM configuration (**machine type, image, disks, metadata**, etc.) used to spin up identical VMs.
    - **Autoscaling Policy & Sizing:** Scales VM count based on workload metrics such as **CPU utilization** or **load-balancing metrics** via **Cloud Monitoring**; requires **minimum and maximum instance bounds** (e.g., `min = 3` guarantees at least 3 running VMs; `min = 3` and `max = 3` enforces a **fixed-size group**).
    - **Initialization Period:** Grace period allowing an application to boot and initialize before health checks evaluate and potentially recreate the VM.
    - **Scale-in Controls:** Caps how quickly instances can be removed when demand drops, preventing **abrupt capacity loss** during fluctuating traffic.
  - *Managing VM Changes in a MIG (3 Methods — Key Exam Distinction):* **Rolling update** changes the **instance template**; **Rolling restart** and **Rolling replace** keep the **existing template**:
    - **Rolling Update:** Gradually transitions instances to a **new instance template**; can be applied immediately (**proactive**) or **opportunistically** during a future resize:
      - **Max Surge:** Maximum number of extra temporary instances that can be created above target size during an update.
      - **Max Unavailable:** Maximum number of instances allowed to be unavailable simultaneously during an update, preserving minimum service capacity.
    - **Rolling Restart:** Restarts existing VMs in batches **without changing the instance template**.
    - **Rolling Replace:** Recreates/replaces instances in batches while **retaining the existing instance template**; supports **Max surge** to control how many replacement instances are spun up ahead of time.
- **Google Kubernetes Engine (GKE) & Kubernetes: Architecture, Portability, Compute Abstraction Spectrum, Console Capabilities & Core Focus Areas (Foundation → Intermediate):**
  - *Kubernetes (Container Orchestration — "Operating System of the Cloud"):* Container-orchestration system for deploying and managing containerized applications—including **microservices, batch jobs, machine-learning (ML) workloads, and analytics applications**—consistently across diverse infrastructure, combining portability, flexibility, and scalability.
  - *Kubernetes Architecture (2 Main Components):*
    - **Control Plane (Master Nodes):** Manages the cluster; receives deployment instructions and **schedules workloads onto worker nodes based on available node capacity**.
    - **Worker Nodes:** Execute and host application workloads (e.g., containerized microservices).
    - **Continuous Workload Monitoring:** The control plane continuously monitors cluster state to ensure desired workloads remain running and available.
    - **Self-Healing (Automatic Replacement):** When a microservice instance fails, Kubernetes automatically spins up a healthy replacement instance to preserve application availability.
    - **Control Plane High Availability (HA):** Relying on a **single master node** creates a **Single Point of Failure (SPOF)** that interrupts cluster management and monitoring if it fails; deploying **multiple control-plane nodes** mitigates this SPOF for HA.
  - *Kubernetes Core Workload Objects (Deployment, Pod, Service) & End-to-End Flow:* Three foundational primitives that work together to run, scale, and expose containerized applications in a cluster:
    - **Deployment:** Manages an application's lifecycle and maintains the **desired number of running instances** based on a specified container image and replica count.
      - *CLI:* `kubectl create deployment <name>` (e.g., `hello-world-rest-api`) with `--replicas=<count>` to define the desired instance count.
    - **Pod:** The **smallest deployable compute unit** running each application instance; replica count maps **1:1** to Pods created (e.g., **`2` replicas = `2` Pods**).
      - *Networking & Security Behavior:* Pods are **cluster-internal only** and are **not directly accessible from outside the cluster**.
    - **Service:** Provides **stable network access** to a set of Pods.
      - *`LoadBalancer` Service:* Exposes a Deployment **externally** and distributes incoming traffic across available backing Pods.
      - *CLI:* `kubectl expose deployment <name> --type=LoadBalancer` (demonstrated via `kubectl expose deployment`).
    - **End-to-End Flow:** Create **Deployment** (define container image + desired replicas) → Kubernetes schedules replicas **1:1** as internal **Pods** → Expose Deployment via a **Service** (e.g., `LoadBalancer`) so external requests reach and load-balance across the application Pods.
  - *Two-Layer Kubernetes Scaling (Application Pods vs. Infrastructure Worker Nodes):*
    - **Two-Layer Mental Model:** **Application scaling** (pod replicas) and **infrastructure scaling** (worker nodes) are related but **independent layers**—adding pods increases demand, while adding nodes supplies the compute capacity required to schedule and run those pods.
    - **Horizontal Pod Autoscaler (HPA) — Application Layer:** Automatically increases or decreases Deployment **pod replicas** within configured min/max limits based on a target metric such as CPU utilization:
      - *Create HPA:* `kubectl autoscale deployment <deployment-name> --max=<maximum-pods> --cpu-percent=70` (e.g., targeting **`70%` CPU utilization** on `hello-world-rest-api`).
      - *Inspect HPA:* `kubectl get hpa` (displays current CPU utilization alongside min/max pod counts).
    - **Manual Worker-Node Scaling (GKE Standard) — Infrastructure Layer:** Required when pod scaling exceeds available cluster capacity, since additional replicas cannot run without sufficient worker-node resources:
      - *Resize Node Pool:* `gcloud container clusters resize <cluster-name> --node-pool=<node-pool-name> --num-nodes=<count>`.
    - **Cluster Autoscaler (Automatic Worker-Node Scaling — GKE Standard):** Automatically adjusts the number of worker nodes in a GKE node pool between configured minimum and maximum node counts as workload demand fluctuates:
      - *Configure via CLI:* `gcloud container clusters update` (sets min and max node counts for a target node pool).
    - **PCA Exam Takeaway:** Pair **HPA** (pod-level elasticity) with **Cluster Autoscaler** or node-pool scaling (node-level capacity) in **GKE Standard** so traffic spikes do not stall with **unschedulable pods**; use **GKE Autopilot** if you want Google to manage node provisioning automatically.
  - *Why Kubernetes Is Popular (Portability, Flexibility & Scale):*
    - **Flexible Deployment Options:** Runs across **on-premises**, **public cloud**, **hybrid (on-prem + cloud)**, and **edge** environments.
    - **Edge / IoT Deployments:** Specialized **edge Kubernetes distributions** support environments with **limited compute resources** or **intermittent connectivity**.
    - **Cross-Platform Portability:** Vendor-neutral orchestration available via managed services like **Google Kubernetes Engine (GKE)**, **Amazon EKS**, and **Azure AKS**; reduces single-vendor lock-in, **though migrating workloads still requires adapting provider-specific services and configurations**.
    - **OpenShift:** Enterprise Kubernetes-based platform that layers additional tooling and capabilities for building, deploying, and managing applications.
    - **Language-Agnostic:** Runs containerized applications regardless of underlying programming languages or frameworks.
    - **Scalability & Varied Workload Support:** Clusters scale to support large numbers of worker nodes and growing application demand across **microservices**, **batch jobs**, **machine-learning (ML) workloads**, and **analytics applications**.
  - *Google Kubernetes Engine (GKE) & Origin:* Google Cloud's managed Kubernetes service for running Kubernetes and containerized applications—simplifies deploying, scaling, and managing container-based workloads by creating a **cluster** composed of **nodes (instances)** and deploying **workloads** to it. Built on Google's experience running containers at scale for services like **Gmail** and **YouTube**, which informed Kubernetes and Google's approach to managing large container systems.
  - *Google Cloud Managed Baseline (Both Modes):* In both GKE Standard and GKE Autopilot, Google Cloud handles **underlying infrastructure** (**servers, compute, storage, networking, security**), **Kubernetes installation**, and **setting up the Control Plane and Worker Nodes**, while the customer always manages **Workloads**; the **primary differentiator** between modes is **who manages Worker Node configuration**.
  - *GKE Standard Mode (Full Node-Level Control):* User-configured cluster infrastructure giving full node-level control (**Control Plane [Master Nodes]** + **Worker Nodes**) where you choose the region or zone, node count, machine types, and sizes, and scale node counts as workload needs change:
    - **3-Step Workflow:** **1. Create Cluster** (**A:** Choose **Region and/or Zone** [Zonal or Regional] · **B:** Configure nodes [**no. of nodes, machine type, size**]) → **2. Deploy Applications** → **3. Manage Applications** (**A: Scale & Manage Nodes Manually**).
    - **Ops & Cost Model:** Higher flexibility and control over node configuration with **higher hands-on operational effort** and greater infrastructure management responsibility on your team; **billed for all provisioned nodes** (**"Nodes — you pay for entire node, regardless of pod utilization, plus applicable GKE cluster management fee"**).
    - **Best-Fit Use Cases:** Workloads needing **direct node access**, **custom software on nodes**, **hybrid clusters**, or **Spot VMs** for cost savings via **direct Spot VM node-pool control** *(Note: Autopilot also supports **Spot Pods** for fault-tolerant workloads, while Standard provides direct Spot VM node-pool control)*.
  - *GKE Autopilot Mode (Google-Managed & Hardened):* Google-managed node operations with **hardened defaults and regional availability** where you pick a region and deploy applications without configuring individual nodes; GKE automatically provisions and scales nodes based on application CPU and memory requirements:
    - **3-Step Workflow:** **1. Create Cluster (No need to configure nodes)** (**A:** Choose **Region** [always regional] · **B:** **Take Defaults**) → **2. Deploy Applications** → **3. Manage Applications** (**No need to manage nodes**).
    - **Cluster Architecture & Managed Node Ops:** Composed of **Master Nodes (Control Plane)** and **Worker Nodes (provisioned and managed by Google)**—Google Cloud manages **node creation, sizing, security, and repairs**.
    - **Ops & Cost Model:** Delivers **very low operational effort** and is **billed based on application resource consumption (CPU/Memory pod requests)** *(current GKE Autopilot billing charges **per-second for running Pod vCPU, memory, and ephemeral storage requests, plus applicable cluster management fee**, rather than the number of provisioned nodes)*.
    - **Best-Fit Use Cases:** Teams prioritizing **low operational overhead** and **efficient cluster capacity automatically matched to workload demand**, including **Spot Pods** for fault-tolerant workloads.
  - *Standard vs. Autopilot Trade-Off (PCA Exam Takeaway):* Pick **Standard** for teams requiring **granular node-level control** (direct node access, custom software on nodes, hybrid clusters, Zonal/Regional choice, or direct Spot VM node-pool control) who accept **higher management responsibility** and **provisioned-node billing**; pick **Autopilot** for teams wanting **GKE to manage node operations** (creation, sizing, security, repairs) and automatically scale infrastructure to application requirements with **Pod resource-request billing** (both plus applicable cluster management fee).
  - *Shared Responsibility Breakdown (GKE Standard vs. GKE Autopilot):*
    - **Setting up infra. - servers etc.:** GKE Standard = **Google Cloud's Responsibility** | GKE Autopilot = **Google Cloud's Responsibility**.
    - **Installing Kubernetes:** GKE Standard = **Google Cloud's Responsibility** | GKE Autopilot = **Google Cloud's Responsibility**.
    - **Setting up Control Plane & Worker Nodes:** GKE Standard = **Google Cloud's Responsibility** | GKE Autopilot = **Google Cloud's Responsibility**.
    - **Configuration of Worker Nodes (Type, Scaling):** GKE Standard = **Customer's Responsibility** | GKE Autopilot = **Google Cloud's Responsibility**.
    - **Workloads:** GKE Standard = **Customer's Responsibility** | GKE Autopilot = **Customer's Responsibility**.
    - **Key Cost Factor:** GKE Standard = **Nodes (You pay for entire node, regardless of pod utilization, plus applicable GKE cluster management fee)** | GKE Autopilot = **CPU/Memory requests** *(per-second running Pod vCPU, memory, ephemeral storage requests + applicable cluster management fee)*.
    - **Operational Effort:** GKE Standard = **Higher** | GKE Autopilot = **Very low**.
  - *Compute Abstraction Trade-Offs (Compute Engine vs. GKE vs. App Engine):* GKE sits **between IaaS and PaaS** on the management spectrum:
    - **vs. Compute Engine (IaaS):** Eliminates manual VM provisioning and much of the software setup overhead by providing a managed container-orchestration platform.
    - **vs. App Engine (PaaS):** Requires **more cluster configuration and monitoring** than higher-level managed platforms like App Engine.
  - *GKE Console / Interface Capabilities:* Inspect **clusters and workloads**, view **deployment history**, **logs**, **errors**, **YAML configuration**, and **workload metrics**, plus review **cost-optimization recommendations**.
  - *Core GKE / Kubernetes Focus Areas (5 Pillars):* **Security**, **Networking**, **Hybrid Kubernetes**, **Storage**, and **YAML**.
- **Google App Engine (GAE — PaaS): Application Hierarchy, Traffic Splitting, Standard vs. Flexible Mechanics, Managed Capabilities & IaaS Trade-Off (Foundation → Intermediate):**
  - *Fully Managed Platform as a Service (PaaS):* Enables deploying applications on Google Cloud **without managing underlying servers or building containers for every use case**, letting teams focus on **application code and configuration**.
  - *App Engine Application Hierarchy (4-Level Microservices Model: `Application → Services → Versions → Instances`):*
    - **Application:** Top-level container associated **1:1 with a Google Cloud project**; hard limit of **`1` App Engine application per project**.
    - **Services:** Multiple services can run inside a single application, each representing an **independent microservice** (e.g., **`5` microservices** mapped to **`5` App Engine services**).
    - **Versions:** Each service supports **multiple concurrent versions** (e.g., **`V1`**, **`V2`**) deployed and available at the same time.
    - **Instances:** Each version runs on its **own pool of instances**, scaling independently with different instance counts to match each version's resource needs.
  - *Zero-Downtime Deployments, Traffic Splitting & Instant Rollback:*
    - **Shift All Traffic After Deployment (`gcloud app deploy`):** Default behavior—once the new version is ready, App Engine directs all traffic to it while keeping the previous version available.
    - **Deploy Without Promoting (`gcloud app deploy --no-promote`):** Deploys the new version while the **existing version continues receiving `100%` of live traffic**, allowing safe verification before exposing users.
    - **Move or Gradually Migrate Traffic (`gcloud app services set-traffic` / `--migrate`):** Use **`gcloud app services set-traffic`** to shift traffic to the new version, or include **`--migrate`** for a **gradual migration** that ramps traffic smoothly.
    - **Split Traffic Between Versions:** Route requests natively across coexisting versions (e.g., **`50%`/`50%`** or **`75%` to `V1` / `25%` to `V2`**) to test stability, run **gradual canary / staged rollouts**, or support **A/B testing** before moving all traffic.
    - **Instant Rollback:** If a new version introduces issues, shift traffic directly back to the previous working version **without redeploying**.
  - *App Engine Request Routing (3 Ways to Direct Requests to Services):*
    - **1. Use the URL (Direct Service / Version Access):**
      - The **default application URL** routes requests to the **`default` service**.
      - To target another service, include its **service name** in the URL.
      - To target a specific version, include both the **version and service names** in the URL.
      - **Custom domains** follow a similar pattern, with domain formatting adjusted accordingly.
    - **2. Configure `dispatch.yaml` (Application-Level Host & Path Rules):**
      - Defines routing rules based on **hostnames or URL paths**.
      - Example: route customer-related paths to a **`customer` service** and checkout requests to a **`billing` service**.
      - **Fallback Rule:** Any request that does **not match a rule** automatically goes to the **`default` service**.
    - **3. Use Cloud Load Balancing (Additional Routing Capabilities):**
      - Place **Cloud Load Balancing** in front of App Engine when you need additional routing configuration beyond URL patterns and `dispatch.yaml`.
  - *`app.yaml` Configuration, 3 Scaling Options & Warmup Requests:*
    - **Core `app.yaml` Directives:** The primary configuration file for an App Engine service defining:
      - `runtime` — Language runtime and version (e.g., `python39`).
      - `instance_class` — Instance hardware tier (e.g., `F1`).
      - `service` — Service (microservice) name.
      - Environment selection — **Standard is the default** (when `env:` is omitted); specify **`env: flex`** to deploy to **App Engine Flexible**.
      - `env_variables` — Key-value environment variables injected into the service.
    - **3 Scaling Options (Choose One per Service in `app.yaml`):**
      - **`automatic_scaling`:** Dynamically adjusts instance count based on demand using settings such as `target_cpu_utilization` (e.g., `0.65`), `min_instances` (e.g., `5`), `max_instances` (e.g., `100`), and `max_concurrent_requests` (e.g., `50`).
      - **`basic_scaling`:** Creates instances as needed and shuts them down after an idle timeout; configured with `max_instances` (e.g., `11`) and `idle_timeout` (e.g., `10m` — amount of time an instance remains running after processing its last request before shutdown).
      - **`manual_scaling`:** Runs a fixed, specified number of instances (`instances: 5`).
    - **Warmup Requests & Cold Starts:** A **cold start** happens when a request arrives with no ready instance, forcing App Engine to spin one up and adding latency. Enabling **`inbound_services: - warmup`** in `app.yaml` instructs App Engine to send a **blank warmup request** to launch a **resident instance** ahead of live user traffic, minimizing cold-start delays.
    - *Annotated `app.yaml` Reference:*
      ```yaml
      runtime: python39         # Runtime environment & language version
      instance_class: F1        # Instance class tier
      service: service-name     # Microservice name
      # env: flex               # Standard is default; uncomment for Flexible

      inbound_services:
      - warmup                  # Launches resident instance via blank request to minimize cold starts

      env_variables:
        ENV_VARIABLE: "value"

      automatic_scaling:
        target_cpu_utilization: 0.65
        min_instances: 5
        max_instances: 100
        max_concurrent_requests: 50
      # basic_scaling:
      #   max_instances: 11
      #   idle_timeout: 10m     # Time instance stays running after last request before shutdown
      # manual_scaling:
      #   instances: 5
      ```
  - *Deployment Environments (Standardization vs. Customization):*
    - **App Engine Standard Environment (Language-Specific Sandboxes):**
      - **Architecture & Isolation:** Runs applications inside **language-specific sandboxes** that **isolate the application from the underlying OS**, using preconfigured language runtimes for direct code deployment: **Java, Python, PHP, Node.js, Ruby, and Go** *(note: earlier study input also listed .NET, which in current official GCP docs runs on **App Engine Flexible** rather than Standard)*.
      - **Startup & Scaling:** Starts and scales **rapidly (often in seconds)**, making it a strong fit for **sudden traffic bursts** and rapid demand changes.
      - **Scale to Zero:** **Scales down to zero instances** when there is no traffic, reducing idle costs.
      - **Constraints & Access:** Restricted to **supported runtimes and sandbox constraints**; **no SSH access** to underlying instances.
      - **Pricing Basis:** Billed by **instance hours**.
    - **App Engine Flexible Environment (Containerized Apps on GCE VMs):**
      - **Architecture & Runtimes:** Runs **containerized applications on Google Compute Engine (GCE) VMs**, supporting a **broader range of languages, frameworks, and custom runtime configurations** (including **.NET**) via **custom container images**.
      - **Startup & Scaling:** **Slower to start and scale** than Standard; better suited for workloads with **steadier, more predictable traffic** than sudden spikes.
      - **Scale to Zero:** **Does not scale to zero** in the same way as Standard *(requires **at least `1` running instance**)*.
      - **Access & Control:** Greater access to the underlying environment, including **SSH access into instances**.
      - **Pricing Basis:** Billed based on **virtual CPUs** *(alongside underlying **VM memory and persistent disk resources**)*.
    - **Standard vs. Flexible Selection Trade-Off:** Choose **Standard** when **fast startup, rapid scaling, and scale-to-zero cost efficiency** matter and the workload fits a supported runtime; choose **Flexible** when you need **custom runtime/containerized control or SSH access** and can accept **slower scaling on steadier traffic**.
  - *Key Managed Operational Capabilities (Built-In for Web Workloads):*
    - **Automatic Load Balancing:** Distributes incoming requests across application instances automatically.
    - **Auto-Scaling:** Automatically adjusts the number of running instances as workload demand changes.
    - **Versioning and Traffic Splitting:** Runs **multiple application versions concurrently** and directs or splits traffic between them—supporting **canary rollouts**, **A/B testing**, and **rapid rollback**.
    - **Health Monitoring:** Continuously tracks application and instance health state.
  - *App Engine (PaaS) vs. Compute Engine (IaaS) — Core PCA Trade-Off:*
    - **Compute Engine (IaaS):** Provides **full control over the operating system and installed software**, but shifts **infrastructure management responsibilities (including security and scaling)** to your team.
    - **App Engine (PaaS):** Offloads **most infrastructure management to Google** so you focus on **application code and configuration**, at the trade-off of **less control over the underlying environment**.
- **Cloud Run Workload Fit, Source Deployment (Buildpacks), Filesystems & Local Testing (Foundation → Intermediate):**
  - *Application Fit Criteria (All 5 Must Be Met):*
    1. Serves requests, streams, or events over **HTTP, HTTP/2, WebSockets, or gRPC**, OR executes to completion (Jobs).
    2. Does **not** require a local persistent file system (uses either a **local ephemeral file system** or a **network file system**).
    3. Built to handle **multiple instances** running simultaneously.
    4. Does **not** require more than **`8` CPU** and **`32 GiB` of memory** per instance.
    5. Meets one of: already **containerized**, written in **Go, Java, Node.js, Python, or .NET**, or can otherwise be containerized.
  - *Developer Workflow & Source-Based Deployment (Buildpacks):* Building container images manually is **optional**. For **Go, Node.js, Python, Java, .NET Core, or Ruby**, deploy source code directly—Cloud Run uses **Buildpacks** to build your source and package the application + dependencies into a container image automatically.
  - *File System & Data Storage Access:*
    - **Writable In-Memory Filesystem:** Every container has a writable in-memory filesystem; writing files consumes the container's **allocated memory**, and data **does not persist** when the container stops. Best used as a **cache**, for **disposable per-request data**, or temporary configuration.
    - **Network File System (Filestore / Self-Managed NFS):** To persist data beyond a container instance's lifetime with standard file system semantics, use **Filestore** or another self-managed network file system—**requires specifying the second generation execution environment** when deploying your service to Cloud Run.
  - *Cloud Code & Local Testing:*
    - **Cloud Code:** IDE plugins for popular IDEs supporting the full development cycle of **Kubernetes and Cloud Run** apps (sample templates, configuration snippets, tailored debugging).
    - **Local Testing:** Run and test containers locally prior to deploying using **Cloud Code** or locally installed **Docker**. The Cloud Code plugin provides a **Cloud Run emulator** inside your IDE where you can configure a representative Cloud Run environment—including **CPU and memory allocation**, **environment variables**, and **Cloud SQL database connections**.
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
  - *Data Storage Integrations:* Seamless integration with **Cloud SQL**, **Cloud Storage**, **Firestore**, **Memorystore**, and other Google Cloud databases/storage services.
  - *Observability & Security:* **Automatic Cloud Logging** for log ingestion and **Error Reporting**, plus **IAM** for service identification and authentication.
  - *Continuous Integration & Delivery (CI/CD):* Native support for continuous delivery from **GitHub**, **Bitbucket**, and **Cloud Source Repositories**.
- **Integrating Your Cloud Run Service with Google Cloud Services (Intermediate → Advanced):**
  - *Connect to Google Cloud Services (Client Libraries & Per-Service Identity):* Connect to supported Google Cloud services from application code using the **client libraries** provided by those services. Client libraries use the **built-in service account** to transparently authenticate with Google Cloud services. Because the default service account holds the broad **Project > Editor** role (calling all Google Cloud APIs with read/write access across all project resources), use a **per-service identity** (dedicated user-managed service account) to restrict which APIs and resources your Cloud Run service can access.
  - *Connect Cloud Run to Memorystore:* **Memorystore** is a highly available, scalable, and secure **in-memory cache** service for **Redis and Memcached**. To connect from Cloud Run to a **Memorystore for Redis** instance:
    1. Enable access to the Redis instance's **authorized VPC network** using a **Serverless VPC Access connector** (**Serverless VPC Access**).
    2. Deploy the Cloud Run service specifying the **name of the connector** along with **environment variables** for the Redis instance's **host IP address and port**.
    3. Application code reads those environment variables to instantiate a client that connects to the Redis instance.
  - *Trigger Cloud Run from Pub/Sub:* Use **Pub/Sub push** to deliver messages from a Pub/Sub topic to your Cloud Run service endpoint as **HTTP requests**. The Cloud Run endpoint can be **protected using IAM** and **does not need to be public**. Your service must acknowledge each Pub/Sub message by returning a response within **`600` seconds** (**maximum acknowledgement deadline**); otherwise Pub/Sub **redelivers** the message, triggering the Cloud Run service again.
  - *Connect Cloud Run to Cloud SQL:* **Cloud SQL** is a fully managed relational database service for **MySQL, PostgreSQL, and SQL Server** (setup, management, administration). By default, Cloud SQL assigns a **public IP address** when creating a new instance. To connect from Cloud Run:
    1. Ensure the Cloud Run service's **service account** has the appropriate Cloud SQL role/permissions (**`Cloud SQL Client`** or **`Cloud SQL Admin`**).
    2. Deploy or update the Cloud Run service with the **instance connection name** of your Cloud SQL instance (via the **Google Cloud console**, **`gcloud` CLI**, or **Terraform**).

## 3. Decision Matrices & Trade-Offs (Basics → Advanced)

> [!NOTE]
> **Modular Sub-Topic Rule:** Additional Compute & Containers matrices (e.g., Cloud Run vs. GKE vs. Compute Engine) will be added as sequential `### 3K.` / `### 3L.` sections as those study notes are merged.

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
| **Ecosystem & Delivery** | **Console / CLI / YAML / Terraform**, **Buildpacks**, **Cloud Code**, **Cloud SQL / GCS / Firestore**, **Cloud Logging & Error Reporting**, **GitHub / Bitbucket / Cloud Source Repos** | Fast source-to-cloud workflow with local emulation, **automatic logging/error reporting**, and built-in **CI/CD** |

### 3D. Cloud Run Resource Hierarchy, Concurrency & Failure-Handling Reference

| Resource / Concept | Scope & Cardinality | Mutability / Lifecycle | Key Exam Behavior |
| --- | --- | --- | --- |
| **Region & Zones** | `1` Region = **`3+` Zones** (e.g., `us-central1`) | Each zone = **1 single failure domain** | Cloud Run distributes containers across zones automatically for HA |
| **Service** | **Regional** (many services per project across regions) | Long-lived; owns **permanent** `*.run.app` URL & traffic routing | Primary management resource (deploy, roll back, update env vars/scaling/SA) |
| **Revision** | Belongs to a **Service** (1 created per deployment) | **Immutable** (image + env vars + memory + **concurrency**) | Traffic auto-routes ASAP to **latest healthy revision** (or splits/rolls back) |
| **Container Instance** | Runs inside any zone in the Service's region | Ephemeral 5-state lifecycle; `≤ 8` CPU / `32 GiB` RAM; default max `100` (quota `1,000`) | Handles **multiple parallel requests** up to **concurrency** (default `80`, max `1,000`) |
| **Job Execution & Tasks** | **Regional** (1 execution per Job run; **1 task = 1 container**) | Runs all independent tasks in parallel until exit | **All tasks must succeed**; mitigate failures with **task timeouts & retries** |

### 3E. Cloud Run 5-State Container Lifecycle

| State | What Happens | Exam / Architecture Signal |
| --- | --- | --- |
| **1. Starting** | Cloud Run materializes the container image and starts your application | First requests after scale-to-zero queue here (**cold start**); keep images lean |
| **2. Serving requests** | Container actively receives and processes forwarded web requests | Internal ALB distributes traffic; scales on request rate + **`60%` CPU target** |
| **3. Idle** | Container is alive but not currently handling web requests | Shuts down automatically (**scale to zero**) unless held warm by **minimum instances** |
| **4. Shutting down** | Cloud Run signals container termination before stopping | Implement the **shutdown hook** to stop your application **gracefully** (flush buffers, close DB connections) |
| **5. Stopped** | Final state—container is completely terminated | Ephemeral compute ends cleanly; in-memory FS is discarded |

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

### 3I. Cloud Run App Fit, Deployment Workflow, Filesystems & Local Testing

| Dimension | Option / Rule | Scope / Requirement | Exam Pro Tip |
| --- | --- | --- | --- |
| **Workload Fit Ceiling** | **`≤ 8` CPU & `32 GiB` memory** per instance + multi-instance + no local persistent disk | Must meet **all 5** Cloud Run app fit criteria | Exceeding `8` CPU / `32 GiB` RAM or needing local persistent disk → choose GKE or Compute Engine |
| **Container vs. Source Deploy** | **Container image** (any language → 64-bit Linux) OR **Source-based (Buildpacks)** | Buildpacks supports **Go, Node.js, Python, Java, .NET Core, Ruby** | Building a Dockerfile is **optional** for supported Buildpacks languages |
| **Local Filesystem** | **Writable in-memory filesystem** (built-in default) | Consumes container's **allocated memory**; **ephemeral** on stop | Use only for cache, disposable per-request data, or temp config |
| **Persistent Filesystem** | **Filestore** or self-managed **network file system (NFS)** | **Requires 2nd generation execution environment** | Standard POSIX file semantics beyond container lifetime |
| **Local Testing & Dev** | **Cloud Code** IDE plugin (**Cloud Run emulator**) or **Docker** | Emulates CPU/RAM, env vars, and **Cloud SQL** connections locally | Cloud Code covers full dev cycle for both **Kubernetes & Cloud Run** |

### 3J. Cloud Run Service Integration Patterns (GCP APIs, Memorystore, Pub/Sub, Cloud SQL)

| Target Service | Connection / Trigger Mechanism | Required IAM / Network Config | Deployment Config & Exam Pro Tip |
| --- | --- | --- | --- |
| **Google Cloud APIs (General)** | Official **Google Cloud Client Libraries** | Transparent auth via built-in SA (`Project Editor` default) → replace with **per-service identity** | Restrict APIs & resources with a dedicated user-managed SA (least privilege) |
| **Memorystore (Redis & Memcached)** | **Serverless VPC Access** (for **Memorystore for Redis**) | **Serverless VPC Access connector** on the Redis instance's **authorized VPC network** | Deploy specifying **connector name** + **env vars** for Redis **host IP & port** to instantiate client |
| **Pub/Sub (Trigger Cloud Run)** | **Pub/Sub push** delivers messages as **HTTP requests** | Endpoint can be **IAM-protected** (**no public access needed**) | Must acknowledge within **`600` seconds** (max ack deadline) or Pub/Sub **redelivers** & re-triggers |
| **Cloud SQL (MySQL, PostgreSQL, SQL Server)** | Built-in Cloud SQL integration *(default new instance has **public IP**)* | Cloud Run SA needs **`Cloud SQL Client`** or **`Cloud SQL Admin`** role | Deploy/update with the **instance connection name** (via **Console**, **`gcloud` CLI**, or **Terraform**) |

### 3K. Compute Engine (GCE) Machine Families & Workload Matching

| Machine Family | Ideal Workload Profile | Hardware Focus & Sample Machine Types | Exam Pro Tip |
| --- | --- | --- | --- |
| **General-Purpose** | Common, balanced applications & **web applications** | Balanced CPU & memory (e.g., **`e2-standard-4`**: `4` vCPUs, `16 GB` RAM; **`e2-highmem-4`**: `4` vCPUs, `32 GB` RAM) | Default starting tier—switch to `highmem` subtype when balanced apps need more RAM per vCPU |
| **Memory-Optimized** | **In-memory databases** and **analytics** | High memory-to-vCPU capacity | Match when workload bottlenecks on RAM rather than raw CPU clock speed |
| **Compute-Optimized** | **CPU-heavy workloads** | High-performance compute / CPU throughput | Choose over general-purpose when compute intensity dominates |
| **Storage-Optimized** | **High disk I/O** workloads | High storage throughput & disk I/O performance | Target I/O-bound storage tiers rather than over-provisioning CPU |
| **Accelerator-Optimized** | **AI, machine learning, gaming & graphics** | High-performance CPUs paired with **GPUs** | Required when workloads demand GPU acceleration |

### 3L. Compute Engine (GCE) VM Images, Scaling & Cost Controls

| Capability | Option / Mechanism | Primary Use Case | Exam Pro Tip |
| --- | --- | --- | --- |
| **Public VM Images** | Ready-to-use OS images (e.g., **Debian**, **Ubuntu**) | Rapid prototyping and standard OS bootstrapping | Fast start, but requires runtime configuration/hardening |
| **Custom VM Images** | Organization-specific pre-configured images | Pre-installed OS, applications & **security hardening** | Ensures consistent, hardened, fast-booting VMs across teams and MIGs |
| **Managed Instance Groups (MIGs)** | Groups of identically/similarly configured VMs | **Autoscaling** + **load balancing integration** for fluctuating traffic | Dynamically adjusts VM count globally across regions as demand changes |
| **Pay-as-You-Go & Benchmarking** | Billed on VM running time + load testing | Cost control & optimal performance-to-cost ratio | **Stopped VMs still incur charges for attached persistent disks & reserved static external IPs**; always **benchmark under realistic load** |

### 3M. Compute Engine (GCE) VM IP Address Selection & Billing

| IP Address Type | Connectivity & Persistence | Pricing & Cost Caveat | Exam Pro Tip |
| --- | --- | --- | --- |
| **Internal IP Address** | Auto-assigned by default for **VPC-internal** communication | **Free of charge** | Default choice for private intra-VPC traffic without internet exposure |
| **External Ephemeral IP Address** | Public internet access; **can change when a VM is stopped/restarted** | External IPv4 addresses **in use are billed hourly** | Unsuitable for workloads requiring a consistent public endpoint |
| **External Static IP Address** | Reserved public IP that **persists across VM restarts** | Higher **idle reservation charges** when unattached/unused | Assign when a stable public endpoint is required; **release unused static IPs** |

### 3N. Compute Engine (GCE) Automated Provisioning (Startup Scripts vs. Custom Images vs. Instance Templates)

| Mechanism | How It Works | Boot Speed & Mutability | Exam Pro Tip |
| --- | --- | --- | --- |
| **Startup Scripts** | Auto-run on VM boot to install software, apply patches, or initialize | **Increases boot time** (runs on every launch) | Cuts manual effort, but prefer pre-baked **Custom Images** for faster, consistent boots |
| **Custom Images** | Pre-configured OS/app disk image from VM disk, snapshot/copy, or Cloud Storage | **Fastest, most consistent boot time** | **Stop source VM** before imaging (data integrity); share multi-regionally & across projects; **deprecate outdated images** with replacements |
| **Instance Templates** | Reusable blueprint (machine type, boot image, labels, startup scripts) for standalone VMs or **MIGs** | **Immutable** (cannot update after creation—create new or copy & modify) | Always specify an **image family** (not a pinned version) to auto-pull the latest non-deprecated image |

### 3O. Reducing Compute Engine (GCE) VM Costs (SUDs vs. CUDs vs. Spot VMs)

| Cost-Reduction Option | How It Works | Commitment / Risk | Best Workload Fit | Exam Pro Tip |
| --- | --- | --- | --- | --- |
| **Sustained Use Discounts (SUDs)** | **Automatically applied** when eligible VMs run for a significant portion of the billing month | **Zero upfront commitment**; no manual signup | Workloads that **run regularly** month-to-month | Default automatic savings when usage is regular but not locked into a multi-year term |
| **Committed Use Discounts (CUDs)** | Savings in exchange for committing to eligible resource usage for a set term | **Set term** (typically **`1` or `3` years**) | Predictable, steady-state baseline workloads | Best when you can reliably forecast multi-year Compute Engine resource consumption |
| **Spot VMs** | **Lower-cost VMs** running on available Google Cloud capacity | **May be interrupted** at any time | **Flexible, non-critical workloads** that can handle interruptions | Never use for mission-critical or interruption-sensitive production workloads |

### 3P. Compute Engine (GCE) VM Availability Policies (Maintenance & Failure Recovery)

| Policy Setting / Mechanism | Behavior & Scope | Trigger / Event | Exam Pro Tip |
| --- | --- | --- | --- |
| **Live Migration** | Moves a **running VM** to another host in the **same availability zone** without changing its properties | Planned host maintenance | Intra-zone move only (preserves VM properties with minimal interruption) |
| **On-Host Maintenance (`MIGRATE` vs. `TERMINATE`)** | Controls whether a VM is live-migrated (**`MIGRATE`**) or terminated (**`TERMINATE`**) | Underlying host requires maintenance | Choose **`MIGRATE`** to keep workloads running; **`TERMINATE`** stops the VM during maintenance |
| **Automatic Restart** | Restarts a VM automatically if it stops unexpectedly | **Non-user-initiated events** (host maintenance or hardware failure) | Does **not** restart VMs stopped intentionally by a user |
| **Combined Availability Behavior** | Pairs **Live Migration** + **On-Host Maintenance** + **Automatic Restart** | Planned maintenance & certain hardware failures | Standard GCE availability configuration to minimize workload interruptions |

### 3Q. Compute Engine (GCE) Instance Groups & MIG Configuration Essentials

| Option / Control | Scope / Mechanism | Key Capabilities & Behavior | Exam Pro Tip |
| --- | --- | --- | --- |
| **Managed Instance Group (MIG)** | Identical VMs built from a shared **instance template** | **Autoscaling**, **autohealing (self-healing)**, **Cloud Load Balancing** (healthy instances only), **rolling & canary updates** | Default choice for scalable, consistent, self-healing stateless VM fleets |
| **Unmanaged Instance Group** | Existing VMs with **heterogeneous configurations** | Logical grouping only—**no autoscaling, autohealing, or template enforcement** | Use only for **legacy or varied VM fleets** that cannot share a template |
| **Zonal vs. Regional Instance Groups** | **Zonal** = single zone · **Regional** = multiple zones in one region | **Regional MIGs** spread identical VMs across zones to survive single-zone outages | Always pick **Regional MIG** for production HA against zonal failures |
| **Autoscaling Policy & Scale-in Controls** | Scales on **Cloud Monitoring** metrics (CPU utilization, LB metrics) within `min`/`max` bounds | `min = 3` guarantees ≥3 VMs; `min = 3, max = 3` = **fixed-size group**; **Scale-in controls** cap removal speed | Use **scale-in controls** to prevent abrupt capacity loss during fluctuating traffic |
| **Self-Healing & Initialization Period** | Health checks detect unhealthy VMs and recreate/replace them | **Initialization Period** gives apps a boot/init grace window before health checks evaluate | Always set an **Initialization Period** for slow-booting apps to avoid premature recreation |

### 3R. Managing VM Changes in a MIG (Rolling Update vs. Rolling Restart vs. Rolling Replace)

| Change Method | Changes Instance Template? | How It Works | Timing & Capacity Controls | Best Use Case |
| --- | --- | --- | --- | --- |
| **Rolling Update** | **Yes** *(new instance template)* | Gradually transitions VMs in batches to a **new instance template** (also supports **Canary deployments** on a small subset) | **Proactive** (immediate) or **Opportunistic** (on future resize); **`Max Surge`** (extra temp VMs above target) & **`Max Unavailable`** (max offline VMs) | Deploying new app versions, OS images, or machine-type changes safely |
| **Rolling Restart** | **No** *(keeps existing template)* | Restarts existing VMs in batches | Batch-controlled restarts preserving existing VM definitions | Applying OS/app restarts or reloading config without changing the template |
| **Rolling Replace** | **No** *(keeps existing template)* | Recreates/replaces instances in batches from the existing template | Supports **`Max Surge`** to spin up replacement VMs ahead of time | Refreshing degraded VMs or re-running startup/boot initialization without a new template |

### 3S. Google App Engine (PaaS): Standard vs. Flexible & Compute Engine (IaaS) Trade-Off

| Option / Model | Runtime / Packaging | Managed Operational Features | Infrastructure Control vs. Ops Overhead | Exam Pro Tip |
| --- | --- | --- | --- | --- |
| **App Engine Standard (PaaS)** | **Preconfigured language runtimes** for direct code deployment (**Go, Java, Node.js, PHP, Python, Ruby**) | **Automatic load balancing**, **auto-scaling**, **versioning & traffic splitting** (canary, A/B, rapid rollback), **health monitoring** | Google manages underlying servers & infra; focus purely on **application code & configuration** (less underlying environment control) | Pick for standardized web apps when you don't need custom containers or OS access *(note: **.NET** runs on Flexible in current GCP docs)* |
| **App Engine Flexible (PaaS)** | **Custom container images** supporting a wider range of languages & runtimes (including **.NET**) | Same built-in PaaS capabilities (**auto load balancing**, **auto-scaling**, **versioning & traffic splitting**, **health monitoring**) | Managed PaaS with greater runtime customization than Standard, still offloading server ops to Google | Pick when you want App Engine PaaS features with custom runtimes/dependencies or **.NET** |
| **Compute Engine (IaaS)** | Customizable VMs (**Public/Custom OS images**, startup scripts, instance templates) | Optional **MIGs** for autoscaling, autohealing & load balancing (you configure & manage) | **Full control** over OS & installed software; shifts **infrastructure management (security & scaling)** to you | Choose over App Engine only when the workload demands OS/kernel/installed-software control |

### 3T. App Engine Standard vs. Flexible Deep-Dive Comparison

| Dimension | App Engine Standard | App Engine Flexible | Exam Selection Rule |
| --- | --- | --- | --- |
| **Architecture & Isolation** | **Language-specific sandboxes** isolating the app from the underlying OS (**Java, Python, PHP, Node.js, Ruby, Go**) | **Containerized applications on Compute Engine (GCE) VMs** supporting broader languages, frameworks & custom runtimes (incl. **.NET**) | Pick **Standard** for supported runtimes; pick **Flexible** for custom runtimes/containers |
| **Startup & Scaling Speed** | Starts & scales **rapidly (often in seconds)** | **Slower to start & scale** than Standard | Pick **Standard** for **sudden traffic bursts**; pick **Flexible** for **steadier, predictable traffic** |
| **Scale to Zero** | **Yes** — scales down to **`0` instances** when idle | **No** — requires **at least `1` running instance** | Pick **Standard** when zero-traffic idle cost reduction is critical |
| **Access & Constraints** | Restricted to supported runtimes & sandbox constraints; **no SSH access** | Greater underlying environment access, including **SSH access into instances** | Pick **Flexible** when **SSH access** or escaping sandbox constraints is required |
| **Pricing Basis** | Billed by **instance hours** | Billed by **virtual CPUs** *(alongside underlying **VM memory & persistent disk** resources)* | Know exact billing units to eliminate pricing-model distractors |

### 3U. App Engine 4-Level Application Hierarchy & Traffic Splitting

| Hierarchy Level | Cardinality & Scope | Architectural Role | Exam Pro Tip |
| --- | --- | --- | --- |
| **1. Application** | **1:1 with GCP Project** *(hard limit: **`1` App per project**)* | Top-level container scoping all App Engine services in a project | Never plan multiple App Engine applications in one project—use **Services** (or separate projects) |
| **2. Services** | Multiple services inside **1 Application** | Each service represents an **independent microservice** (e.g., `5` microservices → `5` services) | Enables clean microservice isolation under a single App Engine application |
| **3. Versions** | Multiple concurrent versions per **Service** (e.g., `V1`, `V2`) | Deployed and available simultaneously for **traffic splitting** (e.g., **`75%` V1 / `25%` V2**) | Powers **canary/staged rollouts**, **A/B testing**, and **instant rollback without redeploying** |
| **4. Instances** | Independent pool per **Version** | Scales independently with different instance counts per version | Traffic splits automatically align with each version's own scaling pool |

### 3V. App Engine Scaling Modes (`app.yaml`: Automatic vs. Basic vs. Manual)

| Scaling Mode (`app.yaml`) | How Instances Scale | Key `app.yaml` Parameters | Best Workload Fit & Exam Pro Tip |
| --- | --- | --- | --- |
| **`automatic_scaling`** | Dynamically adjusts instance count continuously based on demand | `target_cpu_utilization` (e.g., `0.65`), `min_instances`, `max_instances`, `max_concurrent_requests` | Default choice for variable web traffic; pair with **`inbound_services: - warmup`** to minimize cold starts |
| **`basic_scaling`** | Creates instances as needed on demand and shuts them down after an idle timeout | `max_instances` (e.g., `11`), **`idle_timeout`** (e.g., `10m` after last request before shutdown) | Good for intermittent workloads where you want instances spun down after a defined idle window |
| **`manual_scaling`** | Runs a fixed, specified number of instances continuously | **`instances`** (e.g., `5`) | Suited to workloads requiring a static, predictable instance count without autoscaling changes |

### 3W. App Engine Request Routing (URL Patterns vs. `dispatch.yaml` vs. Cloud Load Balancing)

| Routing Method | How Requests Are Directed | Best-Fit Use Case | Exam Pro Tip |
| --- | --- | --- | --- |
| **1. URL Patterns** | Default URL → **`default` service**; include **service name** to target a service, or **version + service** to target a specific version (custom domains supported with adjusted formatting) | Direct service or version targeting (testing, internal calls, explicit endpoints) | Zero extra routing config files needed when direct URL addressing fits |
| **2. `dispatch.yaml`** | Application-level routing rules based on **hostnames or URL paths** (e.g., customer paths → `customer` service; checkout → `billing` service) | Clean host/path-based microservice routing inside an App Engine app | Requests that do **not match any rule** automatically fall back to the **`default` service** |
| **3. Cloud Load Balancing** | External/managed load balancer fronting App Engine | When you need **additional routing configuration** beyond URL patterns and `dispatch.yaml` | Choose when advanced LB routing capabilities are required in front of App Engine |

### 3X. App Engine Zero-Downtime Deployment & Traffic Control CLI

| Command / Flag | Traffic Behavior | Best-Fit Release Pattern | Exam Pro Tip |
| --- | --- | --- | --- |
| **`gcloud app deploy`** | Deploys new version and **shifts all traffic** to it once ready | Standard direct cutover while keeping prior version available | Default promotes immediately—do **not** use if you must test before live exposure |
| **`gcloud app deploy --no-promote`** | Deploys new version while **existing version keeps `100%` of live traffic** | Dark launch / pre-release verification before shifting users | Combine with direct version URLs (`<version>-dot-<service>...`) to test safely |
| **`gcloud app services set-traffic`** | Directs or **splits traffic** across versions (e.g., `50%`/`50%` or `75%`/`25%`) | Stability testing, **A/B testing**, canary rollouts, or **instant rollback** | Shift `100%` back to prior working version immediately with zero redeploy |
| **`gcloud app services set-traffic --migrate`** | **Gradually migrates** traffic from the existing version to the new version | Smooth zero-downtime cutover avoiding sudden cold-start spikes | Preferred over an abrupt traffic switch when ramping up a new release |

### 3Y. Compute Abstraction Spectrum (Compute Engine vs. GKE vs. App Engine)

| Platform | Abstraction Layer | Operational Overhead & Trade-Off | Best-Fit Workload / Signal |
| --- | --- | --- | --- |
| **Compute Engine (GCE)** | **IaaS** *(Virtual Machines)* | Full VM, OS & software control; requires manual VM and software setup overhead | Workloads demanding full OS/kernel control, custom software, or lift-and-shift VMs |
| **Google Kubernetes Engine (GKE)** | **Between IaaS & PaaS** *(Managed Kubernetes)* | **vs. Compute Engine:** eliminates manual VM & much software setup overhead · **vs. App Engine:** requires **more cluster configuration and monitoring** | Containerized applications & **microservices** needing managed **container orchestration** across a **cluster of nodes (instances)** |
| **App Engine (GAE)** | **PaaS** *(Higher-Level Managed Platform)* | Highest managed abstraction among the three; minimal cluster configuration and infrastructure monitoring | Web apps & microservices where teams want to focus on code/config without cluster management |

### 3Z. GKE Console Capabilities & Core Kubernetes Focus Areas

| Dimension | Built-In Capabilities / Pillars | Operational & PCA Exam Value |
| --- | --- | --- |
| **GKE Console — Visibility & Diagnostics** | Inspect **clusters and workloads**, view **deployment history**, **logs**, **errors**, **YAML configuration**, and **workload metrics** | Central UI for tracking rollout history, troubleshooting errors/logs, and inspecting declarative YAML state |
| **GKE Console — FinOps / Cost** | Built-in **cost-optimization recommendations** | Surfaces actionable cluster/workload right-sizing and cost-reduction guidance directly in the Console |
| **5 Core GKE / Kubernetes Focus Areas** | **Security** · **Networking** · **Hybrid Kubernetes** · **Storage** · **YAML** | Core architectural pillars governing production GKE design and PCA scenario questions |

### 3AA. Kubernetes Cluster Architecture & Control Plane HA

| Component / Mechanism | Role & Behavior | Availability / Failure Impact | Exam Pro Tip |
| --- | --- | --- | --- |
| **Control Plane (Master Nodes)** | Manages the cluster, receives deployment instructions, and **schedules workloads onto worker nodes based on available node capacity** | Single master node = **Single Point of Failure (SPOF)** interrupting cluster management & monitoring | Deploy **multiple control-plane nodes** for **Control Plane HA** |
| **Worker Nodes** | Execute and host application workloads (e.g., containerized **microservices**) | Scales to large numbers of worker nodes to absorb growing demand | Separates workload execution from cluster orchestration |
| **Continuous Workload Monitoring & Self-Healing** | Control plane continuously monitors cluster state and **automatically spins up a healthy replacement instance** when a microservice instance fails | Preserves application availability without manual intervention | Core Kubernetes resilience loop—distinct from manual VM recovery |

### 3AB. Why Kubernetes ("OS of the Cloud"): Deployment, Portability & Workload Fit

| Adoption Driver | Core Capability / Ecosystem | Key Nuance or Caveat | Exam Signal |
| --- | --- | --- | --- |
| **Flexible Deployment Options** | Runs across **on-premises**, **public cloud**, **hybrid (on-prem + cloud)**, and **edge** | Specialized **edge Kubernetes distributions** support **limited compute** or **intermittent connectivity** | Consistent container orchestration from data center to cloud to edge/IoT |
| **Cross-Platform Portability** | Managed services (**GKE**, **Amazon EKS**, **Azure AKS**) & enterprise **OpenShift** (extra build/deploy/manage tooling) | Reduces single-vendor lock-in, **but migrating workloads still requires adapting provider-specific services & configurations** | Never treat Kubernetes portability as "zero-effort lift across clouds" |
| **Language-Agnostic & Scalable** | Runs containerized apps regardless of language/framework; scales to large worker-node counts | Decouples runtime language choice from cluster orchestration | Supports polyglot teams at high scale |
| **Varied Workload Support** | **Microservices**, **batch jobs**, **machine-learning (ML) workloads**, and **analytics applications** | Unified orchestration platform across stateless, batch, and data/ML containers | Choose when one cluster strategy must serve diverse containerized workloads |

### 3AC. GKE Operational Modes: Standard vs. Autopilot

| Mode | Cluster Setup & Worker Node Management | Key Cost Factor (Billing Model) | Operational Effort | Best-Fit PCA Signal |
| --- | --- | --- | --- | --- |
| **GKE Standard** | **Choose Region and/or Zone** (Zonal or Regional) · **Customer configures & manually scales/manages Worker Nodes** *(node count, machine type, size, scaling)* | **Nodes (You pay for entire node, regardless of pod utilization)** + applicable GKE cluster management fee | **Higher** *(hands-on node + app management)* | Granular node-level control: **direct node access**, **custom software on nodes**, **hybrid clusters**, **direct Spot VM node-pool control**, custom machine types, or zonal placement |
| **GKE Autopilot** | **Choose Region only** (regional availability + **hardened defaults**; no node config) · **Google manages node creation, sizing, security, and repairs** *(provisions/scales nodes to app CPU & memory needs; no manual node ops)* | **CPU/Memory requests** — billed **per-second for running Pod resource requests** (vCPU, memory, ephemeral storage) + applicable cluster management fee *(no billing for unused node capacity)* | **Very low** *(teams focus solely on workloads)* | Minimize ops overhead & auto-match capacity to workload demand; supports **Spot Pods** for fault-tolerant workloads |

### 3AD. GKE Shared Responsibility Breakdown (Standard vs. Autopilot)

| Feature / Task | GKE Standard | GKE Autopilot | Key PCA Takeaway |
| --- | --- | --- | --- |
| **Setting up infra. — servers, compute, storage, networking, security** | **Google Cloud's Responsibility** | **Google Cloud's Responsibility** | Managed baseline in **both** modes |
| **Installing Kubernetes** | **Google Cloud's Responsibility** | **Google Cloud's Responsibility** | Managed baseline in **both** modes |
| **Setting up Control Plane & Worker Nodes** | **Google Cloud's Responsibility** | **Google Cloud's Responsibility** | Managed baseline in **both** modes |
| **Configuration of Worker Nodes (Type, Scaling)** | **Customer's Responsibility** | **Google Cloud's Responsibility** | **Primary differentiator** between Standard and Autopilot |
| **Workloads** | **Customer's Responsibility** | **Customer's Responsibility** | Customer always deploys & manages applications in **both** modes |

### 3AE. Kubernetes Core Workload Objects (Deployment vs. Pod vs. Service)

| Object | Core Role & Scope | Network Access & Replica Behavior | Core `kubectl` CLI & Exam Signal |
| --- | --- | --- | --- |
| **Deployment** | Manages an application's **lifecycle** and maintains the **desired number of running instances** from a specified container image + replica count | Reconciles desired replica count across the cluster (e.g., `hello-world-rest-api`) | **`kubectl create deployment <name> --replicas=<count>`** — always use a Deployment (not bare Pods) to maintain desired instance counts |
| **Pod** | **Smallest deployable compute unit** running each individual application instance | **1:1 replica mapping** (e.g., `2` replicas = `2` Pods); **cluster-internal only** — **not directly accessible from outside the cluster** | Execution unit behind a Deployment; never expect direct external traffic to reach a Pod without a Service |
| **Service (`LoadBalancer`)** | Provides **stable network access** to a set of backing Pods | **`LoadBalancer` Service** exposes a Deployment **externally** and **distributes incoming traffic** across available backing Pods | **`kubectl expose deployment <name> --type=LoadBalancer`** — required bridge from external clients to internal Pods |

### 3AF. Two-Layer Kubernetes Scaling (Application Pods vs. Infrastructure Nodes)

| Scaling Mechanism | Layer & Scope | How It Works | CLI Command & Exam Signal |
| --- | --- | --- | --- |
| **Horizontal Pod Autoscaler (HPA)** | **Application Layer** *(Pod Replicas)* | Automatically increases or decreases Deployment **pod replicas** within configured min/max limits based on a target metric (e.g., **`70%` CPU utilization**); adding pods increases compute demand | **`kubectl autoscale deployment <deployment-name> --max=<maximum-pods> --cpu-percent=70`** · Inspect: **`kubectl get hpa`** (shows current CPU + min/max pods) |
| **Manual Worker-Node Scaling (GKE Standard)** | **Infrastructure Layer** *(Manual Node Pool)* | Manually adds/removes worker nodes when pod scaling exceeds available cluster capacity so additional replicas can schedule and run | **`gcloud container clusters resize <cluster-name> --node-pool=<node-pool-name> --num-nodes=<count>`** |
| **Cluster Autoscaler (GKE Standard)** | **Infrastructure Layer** *(Automatic Node Pool)* | Automatically adjusts the number of worker nodes in a GKE node pool between configured **minimum and maximum** node counts as workload demand fluctuates | **`gcloud container clusters update`** *(sets min/max node counts on a target node pool)* — pair with **HPA** in GKE Standard so spikes do not stall with **unschedulable pods** |
| **GKE Autopilot Node Provisioning** | **Infrastructure Layer** *(Google-Managed)* | Google automatically provisions and scales worker nodes based on pod requirements with zero manual node-pool scaling | Choose **GKE Autopilot** when you want Google to manage node provisioning automatically instead of tuning node pools |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Two-Layer Kubernetes Scaling (HPA + Node Scaling / Cluster Autoscaler):** **Application scaling** (pod replicas—increases demand) and **infrastructure scaling** (worker nodes—supplies scheduling capacity) are related but **independent layers**. Configure **HPA** via **`kubectl autoscale deployment <deployment-name> --max=<maximum-pods> --cpu-percent=70`** (e.g., `hello-world-rest-api`) and inspect with **`kubectl get hpa`**. In **GKE Standard**, pair **HPA** with **Cluster Autoscaler** (**`gcloud container clusters update`** to set min/max node counts) or **Manual Node-Pool Resize** (**`gcloud container clusters resize <cluster-name> --node-pool=<node-pool-name> --num-nodes=<count>`**) so traffic spikes never stall with **unschedulable pods**—or pick **GKE Autopilot** for Google-managed node provisioning.
> - **Kubernetes Core Workload Objects (`Deployment → Pod → Service`) & End-to-End CLI Flow:** Three foundational primitives run, scale, and expose containerized apps: **(1) Deployment** manages application lifecycle and maintains the desired instance count from a container image + replica count (**`kubectl create deployment <name> --replicas=<count>`**, e.g., `hello-world-rest-api`); **(2) Pod** is the smallest deployable compute unit running each instance with **1:1 replica mapping** (`2` replicas = `2` Pods) and is **cluster-internal only** (not directly accessible externally); **(3) Service** provides stable network access to backing Pods—specifically, a **`LoadBalancer` Service** (**`kubectl expose deployment <name> --type=LoadBalancer`**) exposes a Deployment externally and distributes incoming traffic across available backing Pods.
> - **GKE Standard vs. Autopilot (3-Step Workflow, Workload Fit & Shared Responsibility Split):** Built on Google's experience running containers at scale for **Gmail** and **YouTube**, GKE always manages **underlying infra** (servers, compute, storage, networking, security), **Kubernetes installation**, and **Control Plane & Worker Node setup** in both modes, while customers always own **Workloads**. The **sole responsibility split** is **Configuration of Worker Nodes (count, machine type, size, scaling)**: **GKE Standard** gives granular node-level control (**1. Create Cluster** [choose **Region and/or Zone** + configure nodes] → **2. Deploy Apps** → **3. Manage Apps & Scale/Manage Nodes Manually**; **higher** ops effort; billed for **entire provisioned nodes regardless of pod utilization + applicable GKE cluster management fee**) — pick for **direct node access, custom software on nodes, hybrid clusters, or direct Spot VM node-pool control**; **GKE Autopilot** delegates **node creation, sizing, security, and repairs** to Google with **hardened defaults** and **regional availability** (**1. Create Cluster** [choose **Region only** + take defaults, no node config] → **2. Deploy Apps** → **3. Manage Apps** [no node management]; **very low** ops effort; billed **per-second for running Pod vCPU, memory & ephemeral storage requests + applicable cluster management fee**) — pick for low ops overhead, capacity auto-matched to app CPU/memory demand, and **Spot Pods** for fault-tolerant workloads.
> - **Kubernetes Architecture & Control Plane HA:** Every cluster has two main parts: the **Control Plane (master nodes)** (receives deployment instructions, schedules workloads onto worker nodes by **available node capacity**, continuously monitors cluster state, and triggers **self-healing** automatic replacement when a microservice instance fails) and **Worker Nodes** (host/execute workloads). Relying on a single master creates a **Single Point of Failure (SPOF)** interrupting cluster management and monitoring—deploy **multiple control-plane nodes** for HA.
> - **Why Kubernetes ("Operating System of the Cloud") & Portability Caveat:** Runs **language-agnostic** containers across **on-premises, public cloud (GKE, Amazon EKS, Azure AKS), hybrid, and edge/IoT** (specialized edge distributions handle **limited compute** or **intermittent connectivity**), alongside enterprise **OpenShift** (adds build/deploy/manage tooling), scaling across large worker-node fleets for **microservices, batch jobs, ML workloads, and analytics**. Reduces single-vendor lock-in, **but migrating workloads still requires adapting provider-specific services and configurations**.
> - **GKE & Kubernetes Fundamentals:** **Kubernetes** is a container-orchestration system for deploying and managing containerized applications, including **microservices**. **Google Kubernetes Engine (GKE)** is Google Cloud's managed Kubernetes service where you create a **cluster** composed of **nodes (instances)** and deploy **workloads** to it.
> - **Compute Abstraction Spectrum (Compute Engine vs. GKE vs. App Engine):** Remember **GKE sits between IaaS and PaaS**—compared to **Compute Engine**, it eliminates manual VM and much of the software setup overhead via managed container orchestration; compared to **App Engine**, it requires **more cluster configuration and monitoring**.
> - **GKE Console Capabilities & 5 Focus Areas:** Use the **GKE Console** to inspect **clusters and workloads**, view **deployment history**, **logs**, **errors**, **YAML configuration**, and **workload metrics**, and review **cost-optimization recommendations**. Anchor deeper GKE exam prep around the **5 core focus areas**: **Security**, **Networking**, **Hybrid Kubernetes**, **Storage**, and **YAML**.
> - **App Engine Zero-Downtime Deployment CLI:** Plain **`gcloud app deploy`** shifts all traffic once the new version is ready. Pass **`--no-promote`** so the existing version keeps receiving `100%` of traffic while you verify the new release; then use **`gcloud app services set-traffic`** to split traffic (e.g., `50%`/`50%` for stability/A/B testing) or add **`--migrate`** for a **gradual migration**.
> - **App Engine Request Routing (3 Ways):** Use **URL patterns** for direct service or version+service access (default URL → `default` service; custom domains follow a similar pattern), **`dispatch.yaml`** for application-level **hostname or URL path** routing rules (remember: **unmatched requests go to the `default` service**), and **Cloud Load Balancing** when you need additional routing configuration.
> - **App Engine `app.yaml`, `env: flex`, 3 Scaling Modes & Warmup Requests:** `app.yaml` is the main service config file (`runtime`, `instance_class` e.g. `F1`, `service`, `env_variables`). **Standard is the default**—you must specify **`env: flex`** for App Engine Flexible. Pick **`automatic_scaling`** (`target_cpu_utilization`, `min_instances`, `max_instances`, `max_concurrent_requests`), **`basic_scaling`** (`max_instances`, `idle_timeout`), or **`manual_scaling`** (`instances`), and enable **`inbound_services: - warmup`** so App Engine sends a blank request to launch a **resident instance** ahead of live traffic, minimizing **cold starts**.
> - **App Engine 4-Level Hierarchy & Zero-Redeploy Rollback:** Remember the strict 4-level model (**`Application → Services → Versions → Instances`**) and the hard limit of **`1` App Engine application per GCP project**. Map each microservice to its own **Service** (e.g., `5` microservices = `5` services), run concurrent **Versions** (`V1`, `V2`) on independent **Instance** pools, split traffic natively (e.g., **`75%` V1 / `25%` V2**) for canary/staged rollouts or A/B testing, and perform **instant rollback without redeploying** by shifting traffic back to the prior working version.
> - **App Engine (PaaS) Standard vs. Flexible & IaaS Trade-Off:** Pick **Google App Engine (PaaS)** to deploy web apps without managing servers or always building containers, leveraging built-in **automatic load balancing**, **auto-scaling**, **versioning & traffic splitting** (canary rollouts, A/B testing, rapid rollback), and **health monitoring**. Choose **Standard** (**language-specific sandboxes** for **Java, Python, PHP, Node.js, Ruby, Go**; starts/scales in **seconds** for sudden bursts; **scales to `0`**; **no SSH**; billed by **instance hours**) vs. **Flexible** (**containerized apps on GCE VMs** for custom runtimes/frameworks incl. **.NET**; slower scaling for **steadier traffic**; **min `1` running instance**; **SSH access**; billed by **vCPUs + VM memory & persistent disk**). Contrast with **Compute Engine (IaaS)**, which gives full OS & installed-software control while shifting infrastructure management (security & scaling) to you.
> - **GCE Instance Groups (Managed vs. Unmanaged & Zonal vs. Regional):** Choose **Managed Instance Groups (MIGs)** for identical VMs from a shared **instance template** (autoscaling, autohealing, load balancing across healthy VMs, rolling/canary updates); use **Unmanaged Instance Groups** only for heterogeneous/legacy VM fleets (no autoscaling, autohealing, or template enforcement). Use **Regional MIGs** (multi-zone) over **Zonal** for resilience against single-zone outages.
> - **GCE MIG Configuration Essentials:** Set `min` and `max` bounds on the **autoscaling policy** (CPU/LB metrics via Cloud Monitoring; e.g., `min = 3, max = 3` enforces a fixed-size group), configure an **Initialization Period** so health checks don't prematurely recreate booting VMs, and enable **Scale-in Controls** to cap removal speed and prevent abrupt capacity loss.
> - **GCE MIG Change Methods (Golden Exam Distinction):** **Rolling Update** changes the **instance template** (applied **proactively** or **opportunistically**, governed by **Max Surge** and **Max Unavailable**, plus **Canary deployments** for testing on a small subset); **Rolling Restart** (restarts existing VMs) and **Rolling Replace** (recreates VMs in batches, supporting **Max Surge**) both **keep the existing instance template**.
> - **GCE VM Availability Policies:** Pair **Live Migration** (moves a running VM to another host in the **same availability zone** without changing properties), **On-Host Maintenance** (`MIGRATE` vs. `TERMINATE`), and **Automatic Restart** (restarts VMs after **non-user-initiated** stops like host maintenance or hardware failure) to minimize workload interruptions.
> - **GCE VM IP Billing & Persistence Rules:** **Internal IPs** are auto-assigned and **free**; **External Ephemeral IPs** can change on VM stop/restart (in-use external IPv4 billed hourly); **External Static IPs** persist across restarts—**release unused static IPs** to avoid higher idle reservation charges.
> - **GCE Automated Provisioning & Custom Image Integrity:** Prefer **Custom Images** over **Startup Scripts** when fast, consistent boot times matter (startup scripts increase boot time). Always **stop the source VM** before creating a custom image from its disk for filesystem consistency; create images from a VM boot/persistent disk, disk copy/snapshot, or Cloud Storage, share them multi-regionally and across projects, and **deprecate outdated images** with explicit replacements.
> - **GCE Immutable Instance Templates & Image Families:** **Instance Templates** launch consistent standalone VMs or **MIGs**, are **immutable** (create a new template or copy & modify to change settings), and should specify an **image family** rather than a pinned version so new VMs automatically pull the latest non-deprecated image.
> - **GCE Stopped-VM Cost Trap:** Compute Engine bills based on VM running time—stop or delete unused instances to save money, **but remember attached persistent disks and reserved static external IPs continue incurring charges while a VM is stopped**.
> - **GCE 3 Ways to Reduce VM Costs:** Use **Sustained Use Discounts (SUDs)** for automatic monthly savings on eligible VMs running regularly (zero commitment), **Committed Use Discounts (CUDs)** for predictable **`1`- or `3`-year** resource commitments, and **Spot VMs** for lower-cost available capacity on flexible, non-critical, interruption-tolerant workloads.
> - **GCE Virtualization vs. On-Prem & Sizing:** Unlike on-prem virtualization (e.g., **VMware**), Google manages the **physical hardware, maintenance, and virtualization layer** while you control region, OS, CPU, memory, and storage. Match workloads to the **5 machine families** (e.g., `e2-standard-4` = `4` vCPUs/`16 GB` vs. `e2-highmem-4` = `4` vCPUs/`32 GB`), use **Custom images** for org security hardening, scale with **MIGs**, and **benchmark under realistic load** to validate performance-to-cost.
> - **Hard App Fit Limits (`8` CPU / `32 GiB` RAM):** An app fits Cloud Run only if it needs **`≤ 8` CPU & `≤ 32 GiB` memory** per instance, handles multiple simultaneous instances, does not require a local persistent disk, and speaks HTTP/HTTP2/WebSockets/gRPC or runs as a Job.
> - **No Dockerfile Needed (Buildpacks):** For **Go, Node.js, Python, Java, .NET Core, or Ruby**, **source-based deployment** uses **Buildpacks** to build and containerize your source automatically.
> - **In-Memory FS vs. 2nd-Gen Filestore:** Cloud Run's local filesystem is **in-memory** (counts against your container's RAM allocation and vanishes on stop). For persistent POSIX file storage, mount **Filestore** or NFS—and remember it **requires the second generation execution environment**.
> - **Local Cloud Run Emulation:** Use **Cloud Code** (IDE plugins for **Kubernetes & Cloud Run**) to run and debug containers in a local **Cloud Run emulator** with configurable CPU/memory, env vars, and **Cloud SQL** connections (or test containers directly with **Docker**).
> - **Plain Config vs. Sensitive Credentials:** Use **Environment Variables** (`os.environ.get`, `process.env`, `System.getenv()`) for non-sensitive settings, and **Secret Manager** (**Secret** = metadata, **Secret Version** = actual text/binary payload) for API keys and passwords.
> - **Default Service Account & IAM Admin Traps:** Never leave production Cloud Run on the default **Compute Engine SA** (`Editor` via inheritance)—assign a **dedicated user-managed SA** (per-service identity) so **Google Cloud client libraries** transparently authenticate with least-privilege roles. Remember **Editor cannot** modify Cloud Run IAM policies (need **Owner** or **`roles/run.admin`** to bind **`roles/run.invoker`** to `allUsers` or `serviceAccount:<sa_email>`).
> - **Memorystore, Pub/Sub Push & Cloud SQL Integration Rules:** Connect to **Memorystore for Redis** via a **Serverless VPC Access connector** (attached to Redis's **authorized VPC network**) + **host IP & port** env vars. Trigger Cloud Run via **IAM-protected Pub/Sub push** (HTTP requests, no public endpoint needed) and acknowledge within **`600s`** (max ack deadline) to prevent redelivery. Connect to **Cloud SQL** (`MySQL`, `PostgreSQL`, `SQL Server`; public IP by default) by granting the SA **`Cloud SQL Client`** (or **`Cloud SQL Admin`**) and deploying with the **instance connection name** (Console, `gcloud` CLI, or Terraform).
> - **Autoscaling Math & Exact Numbers:** **Internal ALB** targets **`60%` CPU utilization**; default **max concurrency** = **`80`** (max **`1,000`**); default **max instances** = **`100`** (service quota **`1,000`**, increasable); **scale to zero** causes **cold starts** (fix with **minimum instances**, which incurs idle billing).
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

![Cloud Run: Workload Fit, Source Deploy (Buildpacks), Filesystems & Local Testing](./images/compute-and-gke/08-cloud-run-app-fit-storage-and-dev.png)
*Visual Bridge: Completes the Cloud Run developer lifecycle—verifying the 5-point app fit checklist (`≤ 8` vCPU / `32 GiB` RAM), choosing Container vs. Buildpacks source deployment, pairing ephemeral in-memory FS with 2nd-gen Filestore/NFS persistence, and testing locally via Cloud Code or Docker.*

![Cloud Run: Integrating with Google Cloud Services (Client Libraries, Memorystore, Pub/Sub, Cloud SQL)](./images/compute-and-gke/09-cloud-run-gcp-integrations.png)
*Visual Bridge: Details the four core production integration patterns—authenticating GCP Client Libraries with a per-service identity, reaching Memorystore for Redis via Serverless VPC Access + host/port env vars, handling IAM-protected Pub/Sub push HTTP triggers within the `600s` ack deadline, and connecting to Cloud SQL via `Cloud SQL Client`/`Admin` + instance connection name.*

![Google Compute Engine (GCE): VM Fundamentals & Machine Families](./images/compute-and-gke/10-compute-engine-fundamentals-and-machine-families.png)
*Visual Bridge: Anchors Google Cloud's IaaS VM foundation alongside Cloud Run—showing how GCE removes physical hardware/hypervisor management while giving full OS/CPU/RAM/disk control across 5 machine families, public vs. custom VM images, MIG autoscaling, pay-as-you-go billing caveats, and load benchmarking.*

![Compute Engine (GCE): VM IPs, Custom Images & Instance Templates](./images/compute-and-gke/11-compute-engine-ips-images-and-templates.png)
*Visual Bridge: Expands Visual 10 into production GCE networking and automated provisioning—contrasting Internal, External Ephemeral, and External Static IP billing rules alongside Startup Scripts vs. Custom Images (stop source VM, cross-project sharing, deprecation) and immutable Instance Templates using image families.*

![Google Compute Engine (GCE): 3 Ways to Reduce VM Costs](./images/compute-and-gke/12-compute-engine-cost-reduction.png)
*Visual Bridge: Extends Visual 10's pay-as-you-go cost controls into Google Cloud's three Compute Engine VM cost-reduction levers—Sustained Use Discounts (automatic monthly usage), Committed Use Discounts (1- or 3-year terms), and Spot VMs (lower-cost interruptible capacity).*

![Compute Engine (GCE): VM Availability Policies](./images/compute-and-gke/13-compute-engine-vm-availability-policies.png)
*Visual Bridge: Adds operational resilience over Visuals 10–12—showing how Live Migration (same availability zone, zero property changes), On-Host Maintenance (`MIGRATE` vs. `TERMINATE`), and Automatic Restart (non-user-initiated stops) work together to minimize VM workload interruptions.*

![Compute Engine (GCE): Instance Groups, MIG Controls & Rolling VM Change Methods](./images/compute-and-gke/14-compute-engine-instance-groups-and-migs.png)
*Visual Bridge: Scales Visuals 11–13 from single-VM blueprints to resilient multi-VM fleets—contrasting Managed vs. Unmanaged and Zonal vs. Regional Instance Groups, MIG core capabilities and configuration controls (autoscaling bounds, initialization period, scale-in controls), and the 3 rolling VM change methods (Rolling Update vs. Rolling Restart vs. Rolling Replace).*

![Google App Engine (PaaS): Deployment Environments, Managed Capabilities & IaaS Trade-Off](./images/compute-and-gke/15-app-engine-paas-environments-and-iaas-tradeoff.png)
*Visual Bridge: Bridges Compute Engine (IaaS) in Visuals 10–14 to Google Cloud's fully managed PaaS layer—contrasting App Engine Standard's preconfigured runtimes against App Engine Flexible's custom container images, summarizing its 4 built-in managed capabilities, and framing the core PaaS vs. IaaS control-versus-overhead trade-off.*

![App Engine Standard vs. Flexible: Sandbox vs. GCE VMs, Scaling, Access & Pricing](./images/compute-and-gke/16-app-engine-standard-vs-flexible.png)
*Visual Bridge: Zooms into Visual 15's two App Engine environments across all 5 PCA decision dimensions—contrasting Standard's language-specific sandboxes, seconds-level burst scaling, scale-to-zero, no-SSH constraints, and instance-hour billing against Flexible's GCE VM containers, steadier-traffic scaling, min-1-instance floor, SSH access, and vCPU/memory/disk billing.*

![App Engine Application Hierarchy (4 Levels), Zero-Downtime Deployments & Traffic Splitting](./images/compute-and-gke/17-app-engine-hierarchy-and-traffic-splitting.png)
*Visual Bridge: Organizes Visuals 15–16 into App Engine's 4-level microservices hierarchy (`1` Application per GCP project → multiple Services → concurrent Versions → independent Instance pools) and shows zero-downtime deployment commands (`gcloud app deploy --no-promote`, `gcloud app services set-traffic`, `--migrate`), traffic splitting (e.g., `50%`/`50%` or `75%`/`25%`), and instant rollback without redeploying.*

![App Engine app.yaml Reference, 3 Scaling Modes & Warmup Requests](./images/compute-and-gke/18-app-engine-yaml-scaling-and-warmup.png)
*Visual Bridge: Operationalizes Visuals 15–17 into declarative `app.yaml` syntax—showing core service directives (default Standard vs. `env: flex`), comparing Automatic vs. Basic (`idle_timeout`) vs. Manual scaling, and illustrating how `inbound_services: - warmup` launches resident instances ahead of live traffic to minimize cold starts.*

![App Engine Request Routing: URL Patterns, dispatch.yaml & Cloud Load Balancing](./images/compute-and-gke/19-app-engine-request-routing.png)
*Visual Bridge: Completes the App Engine architecture by showing the 3 ways incoming traffic reaches microservices—direct URL patterns (service or version+service), application-level `dispatch.yaml` host/path rules (unmatched fallback to `default` service), and Cloud Load Balancing for additional routing capabilities.*

![Google Kubernetes Engine (GKE): Fundamentals, Compute Abstraction Spectrum & Core Focus Areas](./images/compute-and-gke/20-gke-fundamentals-and-compute-spectrum.png)
*Visual Bridge: Anchors Google Kubernetes Engine (GKE) squarely between Compute Engine (IaaS) and App Engine (PaaS) on the compute management spectrum—illustrating managed Kubernetes clusters (nodes → workloads), GKE Console observability and cost-optimization capabilities, and the 5 core GKE focus areas (Security, Networking, Hybrid Kubernetes, Storage, and YAML).*

![Kubernetes Architecture, Control Plane HA & Cross-Platform Portability](./images/compute-and-gke/21-kubernetes-architecture-and-portability.png)
*Visual Bridge: Opens the hood of Visual 20's GKE cluster to show the two-component Kubernetes architecture (multi-node HA Control Plane eliminating single-master SPOF, capacity-based scheduling, continuous monitoring & self-healing onto Worker Nodes) alongside why Kubernetes is the "Operating System of the Cloud" (on-prem/cloud/hybrid/edge-IoT, GKE/EKS/AKS & OpenShift portability with provider-adaptation caveats, language-agnostic scale, and microservices/batch/ML/analytics workloads).*

![GKE Standard vs. GKE Autopilot: Shared Responsibility, Billing & Ops Trade-Off](./images/compute-and-gke/22-gke-standard-vs-autopilot.png)
*Visual Bridge: Translates Visual 21's Control Plane and Worker Nodes into GKE's two operational modes—showing the shared Google-managed baseline (infra, K8s install, Control Plane & Worker Node setup), customer-owned Workloads, and the exact Worker Node configuration split separating GKE Standard (higher ops, entire-node billing, direct node access, custom node software, hybrid clusters, and Spot VM node-pool control) from GKE Autopilot (very low ops, Google-managed node creation/sizing/security/repairs, Spot Pods, and per-second Pod resource-request billing).*

![Using GKE Standard vs. GKE Autopilot: 3-Step Workflow & Cluster Architecture](./images/compute-and-gke/23-gke-standard-vs-autopilot-workflow.png)
*Visual Bridge: Walks through the end-to-end 3-step operator workflow (Create Cluster → Deploy Applications → Manage Applications) and cluster architecture side-by-side—contrasting GKE Standard's Region/Zone choice, manual node sizing & management, and entire-node + cluster-fee billing against GKE Autopilot's Regional-only hardened defaults, Google-provisioned Worker Nodes, zero node ops, and per-second Pod-request + cluster-fee billing.*

![Kubernetes Core Workload Objects: Deployment, Pod & Service](./images/compute-and-gke/24-kubernetes-core-workload-objects.png)
*Visual Bridge: Zooms into Step 2 ("Deploy Applications") of Visual 23 to show how Kubernetes's three foundational workload primitives work end-to-end—creating a Deployment (`kubectl create deployment <name> --replicas=<count>`) that schedules internal Pods 1:1 (cluster-internal only) and exposing them externally via a `LoadBalancer` Service (`kubectl expose deployment <name> --type=LoadBalancer`) to distribute incoming traffic across backing Pods.*

![Two-Layer Kubernetes Scaling: HPA, Manual Node Resize & Cluster Autoscaler](./images/compute-and-gke/25-gke-two-layer-scaling-hpa-and-cluster-autoscaler.png)
*Visual Bridge: Extends Visual 24's Deployment and Pods into dynamic traffic growth—showing how application-layer scaling (HPA via `kubectl autoscale deployment` and `kubectl get hpa`) increases pod demand while infrastructure-layer scaling in GKE Standard (manual `gcloud container clusters resize` or automatic Cluster Autoscaler via `gcloud container clusters update`) supplies worker-node capacity so traffic spikes never stall with unschedulable pods (or GKE Autopilot manages node provisioning automatically).*

```mermaid
flowchart LR
    A["Source Code (Buildpacks)\nor 64-bit Linux Container Image"] --> B{"Workload Pattern?\n(<=8 CPU, <=32 GiB RAM)"}
    B -->|"Continuous: HTTPS, HTTP/2,\ngRPC, WebSockets, Pub/Sub Push (600s)"| C["Cloud Run Service (Regional)\n(IAM Auth, Per-Service Identity, Env Vars & Secrets,\nInternal ALB, 60% CPU Target, Min/Max Instances)"]
    B -->|"Bounded work &\nquits when done"| D["Cloud Run Job (Regional)\n(Job Execution -> Parallel Tasks,\n1 Task = 1 Container, Timeouts & Retries)"]
    C --> E["Shared Cloud Run Environment\n(Client Libraries, In-Memory FS / 2nd-Gen Filestore,\nServerless VPC Access -> Memorystore,\nCloud SQL [Client/Admin + Conn Name], GCS/Firestore)"]
    D --> E
```

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT rely on Horizontal Pod Autoscaler (HPA) alone in GKE Standard to absorb large traffic spikes without sufficient worker-node capacity**—application scaling (pod replicas) increases demand while infrastructure scaling (worker nodes) supplies scheduling capacity; without **Cluster Autoscaler** (`gcloud container clusters update`) or **manual node-pool scaling** (`gcloud container clusters resize`), new pod replicas stall as **unschedulable pods** (or choose **GKE Autopilot** for Google-managed node provisioning).
- **Do NOT confuse `kubectl autoscale deployment` with `gcloud container clusters resize` / `update`**—`kubectl autoscale deployment` creates an **HPA** (application layer: scales pod replicas within min/max limits on a target metric such as `70%` CPU, inspected via `kubectl get hpa`), whereas `gcloud container clusters resize` (manual) and `gcloud container clusters update` (**Cluster Autoscaler** min/max) scale **GKE Standard worker nodes** at the infrastructure layer.
- **Do NOT expect Kubernetes Pods to be directly accessible from outside the cluster**—**Pods** are the smallest deployable compute unit and are **cluster-internal only**; to expose a Deployment externally and distribute incoming traffic across backing Pods, create a **`LoadBalancer` Service** (e.g., `kubectl expose deployment <name> --type=LoadBalancer`).
- **Do NOT confuse a Kubernetes `Deployment` with a `Service` (or manage bare Pods when you need desired replica counts)**—a **Deployment** manages an application's lifecycle and maintains the **desired number of running instances** (`kubectl create deployment <name> --replicas=<count>`, mapping **1:1** to Pods such as `2` replicas = `2` Pods), whereas a **Service** provides **stable network access** and traffic distribution to those backing Pods.
- **Do NOT choose GKE Standard when your team wants to minimize operational overhead, delegate worker node management (creation, sizing, security, and repairs), and avoid paying for underutilized nodes**—**GKE Standard** requires hands-on **Customer** management of **Worker Node configuration (node count, machine type, size, scaling)** and bills for **entire provisioned nodes regardless of pod utilization + applicable GKE cluster management fee**; choose **GKE Autopilot** (**very low** ops effort, Google manages **node creation, sizing, security, and repairs** with **hardened defaults and regional availability**, billed **per-second for running Pod vCPU, memory & ephemeral storage requests + applicable cluster management fee**).
- **Do NOT choose GKE Autopilot when the workload requires direct node access, custom software installed on nodes, hybrid clusters, direct Spot VM node-pool control, custom node-level scaling, or a Zonal cluster**—**GKE Autopilot** enforces **regional availability** with **hardened defaults** (`Choose Region → Take Defaults`, no node configuration or manual node management); choose **GKE Standard** (`Choose Region and/or Zone` + manual node config/management) when granular node-level control is required and the team accepts higher management responsibility.
- **Do NOT assume Spot cost savings are exclusive to GKE Standard**—while **GKE Standard** provides **direct Spot VM node-pool control**, **GKE Autopilot** also supports **Spot Pods** for fault-tolerant workloads without requiring manual node-pool management.
- **Do NOT misattribute GKE's Shared Responsibility boundaries**—in **both** Standard and Autopilot, Google Cloud always manages **underlying infrastructure (servers, compute, storage, networking, security)**, **Kubernetes installation**, and **setting up Control Plane & Worker Nodes**, while the **Customer** always owns **Workloads**; the **only** responsibility line that shifts between modes is **Configuration of Worker Nodes (Type, Scaling)**.
- **Do NOT rely on a single Kubernetes master (control-plane) node for production clusters**—a single master node creates a **Single Point of Failure (SPOF)** that interrupts cluster management and monitoring if it fails; deploy **multiple control-plane nodes** for **Control Plane HA**.
- **Do NOT assume Kubernetes portability means zero-effort, drop-in migration between GKE, Amazon EKS, and Azure AKS**—while vendor-neutral orchestration reduces single-vendor lock-in, **migrating workloads across clouds still requires adapting provider-specific services and configurations**.
- **Do NOT restrict Kubernetes to web microservices only, or deploy standard full-weight clusters blindly to resource-constrained edge sites**—Kubernetes supports **microservices, batch jobs, ML workloads, and analytics** regardless of language, and **edge/IoT** environments with **limited compute resources or intermittent connectivity** should use **specialized edge Kubernetes distributions**.
- **Do NOT choose GKE when the team wants minimal cluster configuration and monitoring on a higher-level managed platform**—GKE sits **between IaaS and PaaS** and requires **more cluster configuration and monitoring than App Engine** (choose **App Engine** or **Cloud Run** when full Kubernetes orchestration isn't needed).
- **Do NOT manage Kubernetes or containerized microservices manually on raw Compute Engine VMs when GKE fits**—**GKE** eliminates manual VM and much of the software setup overhead compared to **Compute Engine** by providing a managed container-orchestration platform (cluster of nodes running workloads).
- **Do NOT overlook the GKE Console's built-in operational and FinOps visibility**—the GKE interface directly lets teams inspect **clusters and workloads**, view **deployment history**, **logs**, **errors**, **YAML configuration**, and **workload metrics**, and review **cost-optimization recommendations** without stitching together ad-hoc tooling.
- **Do NOT run plain `gcloud app deploy` when you want to verify a new App Engine version before live users hit it**—by default, `gcloud app deploy` shifts all traffic to the new version once ready; pass **`--no-promote`** so the existing version continues receiving `100%` of live traffic while you test the new release.
- **Do NOT force an abrupt traffic cutover when you want a smooth zero-downtime release on App Engine**—use **`gcloud app services set-traffic`** with **`--migrate`** for a **gradual migration**, or split traffic (e.g., `50%`/`50%`) to validate stability or run A/B tests before moving all traffic.
- **Do NOT assume requests unmatched by `dispatch.yaml` rules are dropped or fail automatically**—any request that does not match a hostname or URL path rule in `dispatch.yaml` is automatically routed to the **`default` service**.
- **Do NOT rely solely on `dispatch.yaml` when you need advanced load-balancing or routing capabilities beyond host/path rules**—place **Cloud Load Balancing** in front of App Engine for additional routing configuration; conversely, use **URL patterns** (including service or version + service names) for direct targeting without extra routing files.
- **Do NOT omit `env: flex` in `app.yaml` when intending to deploy to App Engine Flexible**—**Standard is the default** environment when `env:` is omitted; you must explicitly set **`env: flex`** in `app.yaml` for App Engine Flexible.
- **Do NOT confuse App Engine's 3 `app.yaml` scaling modes**—use **`automatic_scaling`** (`target_cpu_utilization`, `min_instances`, `max_instances`, `max_concurrent_requests`) for continuous demand-based scaling, **`basic_scaling`** (`max_instances`, `idle_timeout`) when you want instances created as needed and shut down after an idle timeout, and **`manual_scaling`** (`instances`) only when you want a fixed, static number of instances.
- **Do NOT overlook `inbound_services: - warmup` in `app.yaml` when cold-start latency affects users**—a **cold start** happens when a request arrives with no ready instance; enabling **warmup requests** lets App Engine send a blank request to launch a **resident instance** ahead of live user traffic.
- **Do NOT try to create multiple App Engine applications inside a single Google Cloud project**—there is a hard limit of **`1` App Engine application per GCP project**; model multiple microservices as separate **Services** inside that single application (e.g., `5` microservices → `5` App Engine services), or use separate GCP projects if full application isolation is required.
- **Do NOT redeploy previous source code to roll back a faulty App Engine release**—because multiple **Versions** (`V1`, `V2`) coexist simultaneously with their own independent **Instance** pools, shift traffic directly back to the previous working version for **instant rollback without redeploying**.
- **Do NOT choose App Engine Flexible for workloads with sudden, unpredictable traffic bursts or strict zero-idle-cost requirements**—Flexible runs containerized apps on GCE VMs, starts/scales **slower** than Standard, and **does not scale to zero** (requires **at least `1` running instance**); choose **App Engine Standard** (starts/scales in **seconds** and **scales down to `0` instances**) when the workload fits a supported runtime.
- **Do NOT choose App Engine Standard when developers require SSH access into running instances or must bypass sandbox/runtime constraints**—Standard isolates apps from the underlying OS inside language-specific sandboxes with **no SSH access**; choose **App Engine Flexible** for **SSH access** and custom container/runtime control.
- **Do NOT confuse App Engine Standard vs. Flexible billing models**—**App Engine Standard** is billed by **instance hours**, whereas **App Engine Flexible** is billed based on **virtual CPUs** *(alongside underlying **VM memory and persistent disk** resources)*.
- **Do NOT choose App Engine (PaaS) when the workload requires full control over the underlying operating system or custom installed software**—App Engine offloads infrastructure management to Google at the trade-off of **less control over the underlying environment**; choose **Compute Engine (IaaS)** when OS-level customization is required.
- **Do NOT choose Compute Engine (IaaS) for a standard web application when the team wants to focus purely on application code and configuration without managing servers, security patching, or scaling**—Compute Engine shifts infrastructure management responsibilities (including security and scaling) to your team; choose **App Engine (PaaS)** (or **Cloud Run**) instead.
- **Do NOT pick App Engine Standard when you need custom container images or runtimes outside Standard's preconfigured list (such as `.NET` in current GCP docs)**—**App Engine Standard** is limited to preconfigured language runtimes (**Go, Java, Node.js, PHP, Python, Ruby**); use **App Engine Flexible** for **custom container images** and broader runtime support.
- **Do NOT build custom load balancing, manual traffic routers, or separate deployment clusters just to run canary rollouts or A/B tests on App Engine**—App Engine provides built-in **automatic load balancing**, **auto-scaling**, **versioning & traffic splitting** (concurrent versions for canary rollouts, A/B testing, rapid rollback), and **health monitoring** out of the box.
- **Do NOT use an Unmanaged Instance Group when you need autoscaling, autohealing, or standardized VMs**—Unmanaged Instance Groups only group existing heterogeneous/legacy VMs with **no autoscaling, autohealing, or instance template enforcement**; use a **Managed Instance Group (MIG)** instead.
- **Do NOT deploy a Zonal MIG when the workload must survive a single-zone outage**—Zonal groups place all VMs in one zone; use a **Regional MIG** to distribute identical VMs across multiple zones in a region.
- **Do NOT enable MIG Autohealing without configuring an appropriate Initialization Period for slow-booting apps**—without a sufficient **Initialization Period** grace window, health checks can evaluate booting VMs too early and repeatedly recreate healthy instances.
- **Do NOT omit Scale-in Controls on fluctuating workloads where sudden drops in demand risk abrupt capacity loss**—**Scale-in Controls** cap how quickly instances are removed during scale-in.
- **Do NOT confuse Rolling Update vs. Rolling Restart vs. Rolling Replace**—only **Rolling Update** transitions instances to a **new instance template** (applied **proactively** or **opportunistically** with **Max Surge** and **Max Unavailable**, plus **Canary deployments**); **Rolling Restart** (restarts existing VMs) and **Rolling Replace** (recreates VMs in batches, supporting **Max Surge**) both **retain the existing instance template**.
- **Do NOT assume Live Migration moves a VM across zones or regions**—**Live Migration** moves a running VM to another physical host within the **same availability zone** without changing its properties (it does not protect against a full zone outage).
- **Do NOT set On-Host Maintenance to `TERMINATE` if your workload requires staying online during planned host maintenance**—`TERMINATE` stops the VM during maintenance; use **`MIGRATE`** (paired with **Live Migration**) to keep workloads running with minimal interruption.
- **Do NOT expect Automatic Restart to restart a VM after a user-initiated shutdown or stop**—**Automatic Restart** only restarts a VM when it stops due to **non-user-initiated events**, such as host maintenance or a hardware failure.

- **Do NOT rely on an External Ephemeral IP for workloads requiring a consistent public endpoint, and do NOT leave unused External Static IPs reserved**—ephemeral IPs can change when a VM stops/restarts (and in-use external IPv4 addresses are billed hourly), while unattached static external IPs incur **higher idle reservation charges** (release unused static IPs; use free **Internal IPs** for VPC-internal traffic).
- **Do NOT run heavy software installations via Startup Scripts on every VM launch when fast, consistent boot times matter**—startup scripts execute on boot and **increase boot time**; pre-bake a **Custom Image** instead to minimize provisioning latency.
- **Do NOT create a Custom Image from a running VM's disk without stopping it first**—always **stop the source VM** before creating an image from its disk to guarantee filesystem consistency and data integrity (and deprecate outdated images with replacement images to guide consumers).
- **Do NOT attempt to edit an existing Instance Template in-place or pin static image versions when you want automatic OS updates**—Instance Templates are **immutable** (create a new template or copy & modify an existing one), and specifying an **image family** instead of a pinned version ensures new VMs automatically pull the latest non-deprecated image.
- **Do NOT assume stopping a Compute Engine VM eliminates all billing charges**—while VM compute stops billing when stopped, **attached persistent disks and reserved static external IP addresses continue incurring charges** (delete unused instances, disks, and static IPs to eliminate idle spend).
- **Do NOT use Spot VMs for mission-critical, latency-sensitive, or non-interruptible production workloads**—Spot VMs run on available capacity and **may be interrupted**; reserve them for flexible, non-critical workloads that can handle interruptions.
- **Do NOT purchase a 1- or 3-year Committed Use Discount (CUD) for short-lived, unpredictable, or experimental workloads**—CUDs require committing to eligible resource usage for a set term (typically 1 or 3 years); rely on **Sustained Use Discounts** (applied automatically for regular monthly usage) or pay-as-you-go for uncommittable workloads.
- **Do NOT assume you must manually sign up for or configure Sustained Use Discounts (SUDs)**—SUDs are **automatically applied** when eligible VMs run for a significant portion of the billing month.
- **Do NOT budget for physical server maintenance or hypervisor management on Compute Engine**—unlike traditional on-premises virtualization (e.g., **VMware**), Google manages the **physical hardware, maintenance, and virtualization layer** while you manage region, OS, CPU, memory, and storage.
- **Do NOT pick a Compute Engine machine family or machine type by guesswork alone**—match the workload profile across the **5 machine families** (General-purpose, Memory-optimized, Compute-optimized, Storage-optimized, Accelerator-optimized) and **experiment & benchmark candidate configurations under realistic load** to validate performance-to-cost.
- **Do NOT rely on bare public OS images (Debian, Ubuntu) for standardized, security-hardened enterprise VM fleets**—build **Custom VM images** with pre-configured OS, applications, and security hardening, and deploy them via **Managed Instance Groups (MIGs)** for autoscaling and load balancing.
- **Do NOT deploy workloads requiring `> 8` CPU, `> 32 GiB` memory per instance, single-instance stateful locks, or a local persistent disk to Cloud Run**—Cloud Run requires `≤ 8` CPU / `≤ 32 GiB` RAM per instance, multi-instance readiness, and no local persistent filesystem (use GKE or Compute Engine instead).
- **Do NOT store durable data on Cloud Run's local filesystem**—it is a **writable in-memory, ephemeral** filesystem that consumes your container's allocated memory and is lost when the container stops (use it only for cache, disposable per-request data, or temp config).
- **Do NOT attempt to mount Filestore or a network file system on Cloud Run without specifying the second generation execution environment**—persistent NFS mounts require the **2nd generation** execution environment during deployment.
- **Do NOT assume you must always write a Dockerfile and build a container image manually for Cloud Run**—for **Go, Node.js, Python, Java, .NET Core, or Ruby**, **source-based deployment** uses **Buildpacks** to build and containerize your source automatically.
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
- **Do NOT assume Cloud Run can reach private VPC IPs out of the box**—container instances require a **Serverless VPC Access connector** to reach resources inside a VPC network (such as a **Memorystore for Redis** instance on its **authorized VPC network**, along with host IP and port environment variables).
- **Do NOT make a Cloud Run service public (`allUsers`) just to receive Pub/Sub push messages**—Pub/Sub push endpoints can be **protected using IAM** and do not need to be publicly accessible.
- **Do NOT let a Pub/Sub-triggered Cloud Run handler run longer than `600` seconds before acknowledging**—`600` seconds is the **maximum acknowledgement deadline**; failing to return a response in time causes Pub/Sub to **redeliver** the message and trigger Cloud Run again.
- **Do NOT attempt to connect Cloud Run to Cloud SQL without both IAM permissions and the instance connection name**—the Cloud Run service account must hold **`Cloud SQL Client`** (or **`Cloud SQL Admin`**), and the service must be deployed/updated with the **instance connection name** (Console, `gcloud` CLI, or Terraform).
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

<details>
<summary><strong>Q16:</strong> A Cloud Run service writes large temporary files locally and is hitting out-of-memory errors, while another service needs durable shared files with standard POSIX filesystem semantics across restarts. What explains the OOM error, and how do you solve the durable storage requirement?</summary>

**Answer:** **Cloud Run's default local filesystem is writable in-memory (consuming allocated container RAM and disappearing when stopped)**—avoid writing large files there. For durable POSIX file semantics beyond container lifetime, mount **Filestore** (or another self-managed NFS) and specify the **second generation execution environment** when deploying.
</details>

<details>
<summary><strong>Q17:</strong> A team wants to deploy a Python web app to Cloud Run without writing a Dockerfile, and locally debug it with realistic CPU/memory limits, environment variables, and Cloud SQL connections before deploying. Which two tools/features should they use, and what per-instance resource ceiling must the app stay within?</summary>

**Answer:** **Source-based deployment (Buildpacks)** to automatically build/package the Python source into a container image, and the **Cloud Code** IDE plugin's **Cloud Run emulator** for local debugging with CPU/RAM, env vars, and Cloud SQL connections—ensuring the app stays within Cloud Run's **`8` CPU and `32 GiB` memory** per-instance limit.
</details>

<details>
<summary><strong>Q18:</strong> Your Cloud Run service needs low-latency access to a Memorystore for Redis instance in a private VPC network. What networking resource must you configure during deployment, and how should the application code discover the Redis endpoint?</summary>

**Answer:** **Serverless VPC Access Connector + Host IP & Port Environment Variables** — deploy the Cloud Run service specifying the name of a **Serverless VPC Access connector** attached to the Redis instance's **authorized VPC network**, and pass the Redis instance's **host IP address and port** as environment variables so application code can instantiate the Redis client.
</details>

<details>
<summary><strong>Q19:</strong> A Cloud Run service is triggered by a Pub/Sub push subscription and processes messages that occasionally take 12 minutes to finish, causing duplicate executions. A teammate also insists the Cloud Run endpoint must be public (`allUsers`) for Pub/Sub to push to it. What are the two mistakes here?</summary>

**Answer:** **(1) Exceeding the `600`-second (10-minute) maximum Pub/Sub acknowledgement deadline** causes Pub/Sub to **redeliver** the message and re-trigger Cloud Run—services must acknowledge within `600s`; **(2) Pub/Sub push endpoints can be protected with IAM** and do **not** need to be public.
</details>

<details>
<summary><strong>Q20:</strong> A Cloud Run service uses Google Cloud client libraries to access a Cloud SQL for PostgreSQL database, and you want to follow least privilege without leaving it on the default Project Editor service account. What three things must be configured?</summary>

**Answer:** **(1) Assign a dedicated per-service identity (user-managed SA)** so client libraries transparently authenticate with least-privilege permissions instead of the default **Project Editor** SA, **(2) grant that SA `Cloud SQL Client` (or `Cloud SQL Admin`)**, and **(3) deploy/update the Cloud Run service with the Cloud SQL instance connection name** (via Console, `gcloud` CLI, or Terraform).
</details>

<details>
<summary><strong>Q21:</strong> To save money over the weekend, an operations team stops 20 unused Compute Engine VMs, yet the billing report still shows ongoing charges tied to those stopped instances. Why is this happening?</summary>

**Answer:** **Attached persistent disks and reserved static external IP addresses continue incurring charges while a VM is stopped** — pay-as-you-go VM compute billing pauses when a VM is stopped, but you must delete unused VMs, disks, or static external IPs to stop those associated resource charges.
</details>

<details>
<summary><strong>Q22:</strong> You are migrating three workloads to Compute Engine: (1) a balanced web application needing `4` vCPUs and `32 GB` RAM instead of `16 GB`, (2) an in-memory analytics engine, and (3) a GPU-accelerated AI/ML training job. How should you map them to GCE machine families/types, and how do you confirm the best performance-to-cost ratio?</summary>

**Answer:** **(1) General-purpose `e2-highmem-4` (`4` vCPUs, `32 GB` RAM vs. `e2-standard-4`'s `16 GB`), (2) Memory-optimized, and (3) Accelerator-optimized** — and always **experiment and benchmark** candidate VM configurations under realistic load to validate the optimal performance-to-cost ratio.
</details>

<details>
<summary><strong>Q23:</strong> An enterprise moving off on-premises VMware wants to eliminate physical server management while deploying identically configured, security-hardened Linux VMs with pre-installed apps that automatically scale and balance fluctuating global traffic. Which Compute Engine capabilities should they combine?</summary>

**Answer:** **Compute Engine Custom VM Images + Managed Instance Groups (MIGs)** — Compute Engine removes physical hardware and virtualization-layer management, **Custom images** package the organization's pre-configured OS, apps, and security hardening, and **MIGs** provide autoscaling and load balancing integration across identically configured VMs.
</details>

<details>
<summary><strong>Q24:</strong> A partner firewall allowlists your Compute Engine VM's public IP, but connectivity breaks every time the VM is stopped and restarted. Meanwhile, your billing audit flags unexpected IP charges from old retired test environments. What are the two root causes and fixes?</summary>

**Answer:** **(1) The VM is using an External Ephemeral IP** (which can change on stop/restart)—assign a reserved **External Static IP** for a consistent public endpoint (keeping free **Internal IPs** for VPC traffic); **(2) Unused reserved External Static IPs** were left unattached—**release unused static IPs** to eliminate higher idle reservation charges.
</details>

<details>
<summary><strong>Q25:</strong> Your Managed Instance Group takes 6 minutes to scale out because a startup script installs and configures a web server on every boot. You want faster, consistent boot times across multiple regions and GCP projects while retiring older builds safely. What should you do?</summary>

**Answer:** **Pre-bake a Custom Image** — **stop the source VM** before creating the image from its disk (ensuring filesystem consistency and data integrity), store it with a **multi-regional storage location** and **share it across GCP projects**, and **deprecate outdated images** with explicit **replacement images** instead of relying on slow boot-time startup scripts.
</details>

<details>
<summary><strong>Q26:</strong> Your team needs to change the machine type and labels on an existing Compute Engine Instance Template used by a MIG, and also wants future VMs to automatically pull the latest non-deprecated security-hardened image without editing templates every month. How should you handle both?</summary>

**Answer:** **Create a new Instance Template (or copy and modify the existing one) and reference an Image Family** — Instance Templates are **immutable** and cannot be updated in-place, and specifying an **image family** instead of a pinned image version ensures newly launched VMs automatically pull the latest suitable (non-deprecated) image version.
</details>

<details>
<summary><strong>Q27:</strong> A company runs a predictable, steady-state ERP workload on Compute Engine 24/7 and plans to keep it on Google Cloud for the next three years, while a separate team runs flexible, non-critical overnight rendering jobs that can safely restart if interrupted. Which Compute Engine cost-reduction option fits each workload?</summary>

**Answer:** **Committed Use Discounts (CUDs) for the steady-state ERP workload** (offers savings in exchange for committing to eligible resource usage for a set term, typically `1` or `3` years) and **Spot VMs for the overnight rendering jobs** (lower-cost VMs using available capacity that may be interrupted, suited to flexible, non-critical workloads).
</details>

<details>
<summary><strong>Q28:</strong> A startup runs eligible Compute Engine VMs regularly for most of each billing month, but cannot yet commit to a 1- or 3-year contract because its architecture may evolve next quarter. How can it still reduce VM costs without any upfront commitment or manual setup?</summary>

**Answer:** **Sustained Use Discounts (SUDs)** — they are **automatically applied** when eligible VMs run for a significant portion of the billing month, benefiting workloads that run regularly without requiring a multi-year commitment.
</details>

<details>
<summary><strong>Q29:</strong> A production Compute Engine VM must remain running with minimal interruption when Google Cloud performs planned maintenance on its underlying physical host, without changing any of the VM's properties, and must also recover automatically after an unexpected hardware failure. Which availability policy settings should you pair?</summary>

**Answer:** **On-Host Maintenance = `MIGRATE` (using Live Migration) + Automatic Restart enabled** — **Live Migration** moves the running VM to another host in the **same availability zone** without changing its properties during planned maintenance, and **Automatic Restart** brings the VM back automatically if it stops due to a **non-user-initiated** event like a hardware failure.
</details>

<details>
<summary><strong>Q30:</strong> An engineer stops a Compute Engine VM manually from the Console to run an offline maintenance check and is worried that Automatic Restart will immediately boot it back up, or that Live Migration will move it into a different zone. Are either of those concerns valid?</summary>

**Answer:** **No** — **Automatic Restart** only restarts VMs stopped by **non-user-initiated events** (such as host maintenance or a hardware failure), not manual user stops; and **Live Migration** only moves a running VM to another host within the **same availability zone** without changing its properties.
</details>

<details>
<summary><strong>Q31:</strong> You have two Compute Engine fleets: (1) a legacy set of 4 manually configured VMs with different machine types and disks that must sit behind a load balancer without changing their configs, and (2) a stateless web app requiring identical VMs resilient to a single-zone outage, always running at least 3 VMs, and scaling without abrupt capacity drops when traffic fluctuates. Which Instance Group configuration fits each?</summary>

**Answer:** **(1) Unmanaged Instance Group** for the heterogeneous legacy VMs (no autoscaling, autohealing, or template enforcement), and **(2) Regional Managed Instance Group (MIG)** for the stateless web app—spreading identical VMs from a shared **instance template** across multiple zones, with an **autoscaling policy** (`min = 3`, or `min = 3, max = 3` if fixed-size) and **Scale-in Controls** to cap how quickly instances are removed during fluctuating demand.
</details>

<details>
<summary><strong>Q32:</strong> After enabling Autohealing on a Managed Instance Group, newly launched VMs are repeatedly torn down and recreated before the Java application finishes booting. Which MIG setting should you adjust?</summary>

**Answer:** **Increase the Initialization Period** — the **Initialization Period** provides a grace window allowing an application to boot and initialize before health checks evaluate the VM and potentially trigger self-healing recreation.
</details>

<details>
<summary><strong>Q33:</strong> A platform team needs to perform three MIG operations over the next month: (1) roll out a new instance template with zero downtime by spinning up extra temporary VMs ahead of time, (2) refresh degraded VMs by recreating them in batches without changing the instance template, and (3) bounce existing VMs in batches without recreating them or changing the template. Which MIG change method matches each?</summary>

**Answer:** **(1) Rolling Update** (transitions to a **new instance template**; apply **proactively** or **opportunistically**, configuring **Max Surge** for extra temporary VMs and **Max Unavailable** to preserve minimum capacity—or use a **Canary deployment** on a small subset first), **(2) Rolling Replace** (recreates/replaces VMs in batches while **retaining the existing instance template**, supporting **Max Surge**), and **(3) Rolling Restart** (restarts existing VMs in batches **without changing the instance template**).
</details>

<details>
<summary><strong>Q34:</strong> Two product teams are migrating web apps to Google App Engine (PaaS): Team A has a Python web app they want to deploy directly without building custom containers, while Team B has a .NET application packaged with custom runtime dependencies in a Docker container. Which App Engine environment fits each team?</summary>

**Answer:** **App Engine Standard for Team A and App Engine Flexible for Team B** — **App Engine Standard** uses preconfigured language runtimes for direct code deployment (**Go, Java, Node.js, PHP, Python, Ruby**), whereas **App Engine Flexible** deploys **custom container images** to support a wider range of languages and runtimes (including **.NET** in current GCP docs).
</details>

<details>
<summary><strong>Q35:</strong> A startup deploys its web application on App Engine and wants to send 10% of live user traffic to v2 for a canary rollout (or run an A/B test), immediately revert to v1 if errors appear, and automatically scale instances as traffic spikes—without provisioning separate load balancers. Which built-in App Engine capabilities handle this?</summary>

**Answer:** **App Engine Versioning & Traffic Splitting, Automatic Load Balancing, Auto-Scaling, and Health Monitoring** — App Engine runs multiple application versions concurrently and splits/directs traffic between them for **canary rollouts, A/B testing, and rapid rollback**, alongside built-in **automatic load balancing**, **auto-scaling**, and continuous **health monitoring**.
</details>

<details>
<summary><strong>Q36:</strong> A legacy financial application requires specific OS-level kernel tuning and custom third-party security agents installed directly on the host OS, whereas a new customer-facing portal needs minimal infrastructure overhead so developers can focus strictly on application code and configuration. Which compute model fits each workload, and what is the core trade-off?</summary>

**Answer:** **Compute Engine (IaaS) for the legacy app and App Engine (PaaS) for the customer portal** — **Compute Engine (IaaS)** gives **full control over the OS and installed software** while shifting infrastructure management (including **security and scaling**) to your team, whereas **App Engine (PaaS)** offloads most infrastructure management to Google so you focus on **application code and configuration**, at the trade-off of **less control over the underlying environment**.
</details>

<details>
<summary><strong>Q37:</strong> An e-commerce flash-sale API written in Go experiences zero traffic overnight and sudden 50x traffic spikes during daytime drops. The team wants PaaS simplicity, rapid scaling in seconds, and zero idle instance costs when no requests arrive. Which App Engine environment should they choose, and how is it billed?</summary>

**Answer:** **App Engine Standard Environment (billed by instance hours)** — Standard runs in **language-specific sandboxes** (Go, Java, Node.js, PHP, Python, Ruby), starts and scales **rapidly (often in seconds)** for sudden traffic bursts, and **scales down to zero instances** when idle (unlike Flexible, which scales slower and requires at least `1` running instance).
</details>

<details>
<summary><strong>Q38:</strong> A backend team runs a containerized application on App Engine with steady, predictable daytime and nighttime traffic. They need custom runtime dependencies beyond Standard's sandbox constraints and want SSH access into running instances for diagnostics. Which App Engine environment fits best, what underlies it, and how is it billed?</summary>

**Answer:** **App Engine Flexible Environment** — Flexible runs **containerized applications on Google Compute Engine (GCE) VMs**, providing custom runtime support and **SSH access** into instances for **steadier, predictable traffic** (requiring at least `1` running instance), and is billed based on **virtual CPUs** *(alongside underlying **VM memory and persistent disk** resources)*.
</details>

<details>
<summary><strong>Q39:</strong> An engineer asks why they cannot SSH into their Python App Engine Standard instance to inspect a local file, and whether switching to App Engine Flexible will still let the app scale to zero overnight to save money. How should you answer?</summary>

**Answer:** **App Engine Standard isolates apps in a language-specific sandbox with no SSH access**, and **switching to App Engine Flexible will NOT scale to zero** — Flexible provides **SSH access** on GCE VMs, but **requires at least `1` running instance** and scales more slowly than Standard.
</details>

<details>
<summary><strong>Q40:</strong> A retail company is migrating 5 independent microservices into a single Google Cloud project on App Engine. A junior architect proposes creating 5 separate App Engine applications inside the same project. Why will this fail, and how should they structure the deployment?</summary>

**Answer:** **Google Cloud enforces a hard limit of `1` App Engine application per project** — instead, create **1 App Engine Application** in the project and map the **5 microservices to 5 App Engine Services** inside that application, where each service can host multiple concurrent **Versions** scaling on independent **Instance** pools (`Application → Services → Versions → Instances`).
</details>

<details>
<summary><strong>Q41:</strong> Your payments microservice on App Engine is running `V1` in production and you deploy `V2` alongside it. You want to send `75%` of live traffic to `V1` and `25%` to `V2` for a staged canary rollout, and immediately revert all traffic to `V1` if `V2` shows elevated errors. Do you need to redeploy `V1` to roll back?</summary>

**Answer:** **No** — App Engine keeps `V1` and `V2` deployed concurrently on their own independent instance pools; use native **Traffic Splitting** (`75%` V1 / `25%` V2) for the canary rollout (or A/B testing), and perform an **instant rollback** by shifting `100%` of traffic directly back to `V1` **without redeploying**.
</details>

<details>
<summary><strong>Q42:</strong> A developer writes an `app.yaml` file with `runtime`, `instance_class: F1`, `service`, and `env_variables`, omitting any `env:` field, expecting it to deploy to App Engine Flexible. Which environment will App Engine actually deploy to, and how do you switch it to Flexible?</summary>

**Answer:** **App Engine Standard (the default)** — omitting `env:` deploys to **Standard**; to deploy to **App Engine Flexible**, explicitly add **`env: flex`** in `app.yaml`.
</details>

<details>
<summary><strong>Q43:</strong> Match three App Engine workloads to the right `app.yaml` scaling configuration: (1) a public API scaling continuously on CPU (`0.65`) and concurrency (`50`) between `5` and `100` instances, (2) an intermittent tool that should spin up instances as needed (max `11`) and shut them down `10m` after the last request, and (3) a legacy service that must always run exactly `5` instances.</summary>

**Answer:** **(1) `automatic_scaling`** (`target_cpu_utilization: 0.65`, `min_instances: 5`, `max_instances: 100`, `max_concurrent_requests: 50`), **(2) `basic_scaling`** (`max_instances: 11`, `idle_timeout: 10m`), and **(3) `manual_scaling`** (`instances: 5`).
</details>

<details>
<summary><strong>Q44:</strong> Users on an App Engine service experience noticeable latency spikes whenever a request arrives and no instance is ready yet. What is this delay called, and which `app.yaml` setting mitigates it?</summary>

**Answer:** **Cold start — mitigate by enabling Warmup Requests (`inbound_services: - warmup`) in `app.yaml`** — App Engine sends a blank warmup request to launch a **resident instance** ahead of live user traffic, preparing instances before regular requests arrive.
</details>

<details>
<summary><strong>Q45:</strong> Your App Engine application hosts `default`, `customer`, and `billing` services. You want customer-related URL paths routed to `customer`, checkout requests routed to `billing`, and all other unmatched paths handled by `default`—without deploying an external load balancer. How should you configure this?</summary>

**Answer:** **Configure `dispatch.yaml`** — define application-level routing rules based on **hostnames or URL paths** mapping customer paths to `customer` and checkout paths to `billing`; any request that does **not match a rule** automatically routes to the **`default` service**.
</details>

<details>
<summary><strong>Q46:</strong> A QA engineer wants to send HTTP requests directly to a newly deployed `v2` of the `billing` service on App Engine without changing `dispatch.yaml`, while the platform team separately needs advanced routing configuration beyond what `dispatch.yaml` supports. Which routing option fits each need?</summary>

**Answer:** **URL patterns for the QA engineer** (include both the **version and service names** in the URL—or just the service name for a service, with default URL hitting `default`; custom domains follow a similar pattern) and **Cloud Load Balancing for the platform team** (provides additional routing configuration in front of App Engine).
</details>

<details>
<summary><strong>Q47:</strong> You want to deploy a new `v2` release of an App Engine service so QA can smoke-test it on its version URL while `v1` continues serving `100%` of live production traffic. Which command and flag should you run?</summary>

**Answer:** **`gcloud app deploy --no-promote`** — plain `gcloud app deploy` shifts all traffic to the new version once ready, whereas **`--no-promote`** deploys the new version while keeping all live traffic on the existing version.
</details>

<details>
<summary><strong>Q48:</strong> After deploying `v2` with `--no-promote`, your team wants to (1) send half of live requests to `v1` and half to `v2` for stability / A/B testing, and then (2) smoothly ramp all remaining traffic to `v2` without an abrupt cutover. Which `gcloud` command and flag handle both steps?</summary>

**Answer:** **`gcloud app services set-traffic`** (to split traffic `50%`/`50%` between `v1` and `v2`, or shift traffic) and **`--migrate`** (to perform a **gradual migration** moving traffic smoothly to the new version without downtime).
</details>

<details>
<summary><strong>Q49:</strong> A platform team is migrating containerized microservices to Google Cloud. They want to eliminate manual VM provisioning and much of the software setup overhead they currently face on Compute Engine, while accepting more cluster configuration and monitoring than App Engine requires. Which service fits, and what are its core building blocks?</summary>

**Answer:** **Google Kubernetes Engine (GKE)** — GKE is Google Cloud's managed **Kubernetes** container-orchestration service that sits **between IaaS (Compute Engine) and PaaS (App Engine)**; you create a **cluster** composed of **nodes (instances)** and deploy containerized **workloads** to it.
</details>

<details>
<summary><strong>Q50:</strong> An SRE debugging a recent GKE rollout wants to inspect clusters and workloads, check deployment history, review logs, errors, YAML configuration, and workload metrics, and spot right-sizing savings without building a custom dashboard. Where can they inspect all of these natively?</summary>

**Answer:** **The GKE Console / interface** — it natively lets teams inspect **clusters and workloads**, view **deployment history**, **logs**, **errors**, **YAML configuration**, and **workload metrics**, and review **cost-optimization recommendations**.
</details>

<details>
<summary><strong>Q51:</strong> When preparing an enterprise GKE architecture review for the PCA exam, which 5 core GKE / Kubernetes focus areas should you organize your design checklist around?</summary>

**Answer:** **Security, Networking, Hybrid Kubernetes, Storage, and YAML** — the five core architectural focus areas governing GKE / Kubernetes workloads.
</details>

<details>
<summary><strong>Q52:</strong> A Kubernetes cluster runs containerized microservices across worker nodes, but relies on a single master node. What happens if that master node fails, how do you fix this risk, and how does Kubernetes recover if a single microservice instance crashes on a worker node?</summary>

**Answer:** **A single master node is a Single Point of Failure (SPOF) whose failure interrupts cluster management and monitoring** — mitigate it by deploying **multiple control-plane nodes** for **Control Plane HA**. When a microservice instance fails on a worker node, the control plane's **continuous workload monitoring** triggers **self-healing (automatic replacement)**, spinning up a healthy replacement instance to preserve availability.
</details>

<details>
<summary><strong>Q53:</strong> An enterprise CTO wants to standardize on Kubernetes ("Operating System of the Cloud") across Google Cloud (GKE), AWS (EKS), and Azure (AKS) so teams can migrate workloads between clouds with zero configuration changes. What is accurate about this strategy, and what important caveat must you flag?</summary>

**Answer:** **Kubernetes provides vendor-neutral, language-agnostic cross-platform portability across GKE, Amazon EKS, and Azure AKS (reducing single-vendor lock-in)** — however, **migrating workloads between clouds still requires adapting provider-specific services and configurations** (it is not zero-effort drop-in portability).
</details>

<details>
<summary><strong>Q54:</strong> A retail and manufacturing enterprise needs to run microservices, batch jobs, ML workloads, and analytics across on-premises data centers, public cloud, and remote edge/IoT locations with limited compute and intermittent connectivity. Can Kubernetes support all of these?</summary>

**Answer:** **Yes** — Kubernetes supports **microservices, batch jobs, ML workloads, and analytics** across **on-premises, public cloud, hybrid, and edge** environments (using **specialized edge Kubernetes distributions** for limited compute resources or intermittent connectivity), and enterprise platforms like **OpenShift** can layer additional build/deploy/manage tooling on top.
</details>

<details>
<summary><strong>Q55:</strong> A lean engineering team wants to run containerized microservices on GKE while minimizing operational overhead, delegating worker node management (machine types and scaling) to Google, and avoiding paying for idle/underutilized node capacity. Which GKE mode fits best, and how is it billed?</summary>

**Answer:** **GKE Autopilot Mode** — Google Cloud manages **Worker Node configuration (type, scaling)** alongside the managed baseline, delivering **very low operational effort** so teams focus on **Workloads**, and billing **per-second for Pod resource requests** (vCPU, memory, and ephemeral storage) plus the cluster management fee rather than unused node capacity.
</details>

<details>
<summary><strong>Q56:</strong> A platform engineering team has strong Kubernetes ops capacity and needs direct control over worker node count, specific machine types, and custom node scaling rules on GKE. Which GKE mode should they choose, and what is the billing trade-off?</summary>

**Answer:** **GKE Standard Mode** — **Configuration of Worker Nodes (node count, machine type, scaling)** is the **Customer's Responsibility** alongside workloads, requiring **higher operational effort** and billing for **entire provisioned nodes** even if those nodes are underutilized.
</details>

<details>
<summary><strong>Q57:</strong> A teammate claims that choosing GKE Standard means your team must install Kubernetes and set up the Control Plane manually, while choosing GKE Autopilot means Google Cloud manages your application workloads too. What is wrong with both claims?</summary>

**Answer:** **Both claims misstate GKE's Shared Responsibility split** — in **both** Standard and Autopilot, **Google Cloud** manages **underlying infrastructure** (servers, compute, storage, networking, security), **Kubernetes installation**, and **setting up the Control Plane & Worker Nodes**, while the **Customer** always owns **Workloads**. The **only** responsibility that shifts between modes is **Configuration of Worker Nodes (Type, Scaling)** (Customer in Standard vs. Google Cloud in Autopilot).
</details>

<details>
<summary><strong>Q58:</strong> During GKE cluster creation, Team A wants to pick a Region only, accept Google's hardened defaults without configuring node counts or machine types, and never manage worker nodes; Team B needs to create a Zonal cluster with custom machine types, node counts, and manual node management. Which GKE mode fits each team, and how do their billing models differ?</summary>

**Answer:** **Team A → GKE Autopilot Mode** (enforces **regional availability** + **hardened defaults**; **1. Create Cluster** [Choose Region + Take Defaults, no node config] → **2. Deploy Apps** → **3. Manage Apps** [no node management]; Worker Nodes provisioned & managed by Google; billed **per-second for running Pod vCPU, memory & ephemeral storage requests + applicable cluster management fee**). **Team B → GKE Standard Mode** (supports **Region and/or Zone** + manual node count, machine type & size configuration and manual node management; billed for **entire provisioned nodes regardless of pod utilization + applicable GKE cluster management fee**).
</details>

<details>
<summary><strong>Q59:</strong> Workload X requires direct node access, custom security software installed on the underlying nodes, and direct Spot VM node-pool control (plus hybrid cluster support), whereas Workload Y is a fault-tolerant batch microservice whose team wants Google Cloud to handle node creation, sizing, security, and repairs while still capturing Spot cost savings. Which GKE mode should each workload use?</summary>

**Answer:** **Workload X → GKE Standard Mode** (supports **direct node access**, **custom software on nodes**, **hybrid clusters**, and **direct Spot VM node-pool control**, trading off higher node-management responsibility and entire-node billing). **Workload Y → GKE Autopilot Mode** (Google Cloud manages **node creation, sizing, security, and repairs** and automatically matches capacity to pod CPU/memory requests, while **Spot Pods** provide Spot cost savings for fault-tolerant workloads without manual node-pool management).
</details>

<details>
<summary><strong>Q60:</strong> You run <code>kubectl create deployment hello-world-rest-api --replicas=2</code> on a Kubernetes cluster. How many Pods does Kubernetes create, what object maintains that desired count, and can external users immediately send HTTP requests directly to those Pods?</summary>

**Answer:** **Kubernetes creates `2` Pods (1:1 replica-to-Pod mapping), maintained by the Deployment, and external users CANNOT reach those Pods directly** — a **Pod** is the smallest deployable compute unit and is **cluster-internal only**; you must expose the Deployment via a **Service** (such as a **`LoadBalancer` Service**) for external access.
</details>

<details>
<summary><strong>Q61:</strong> After creating a Kubernetes Deployment named <code>hello-world-rest-api</code> with 2 replicas, you need to expose it externally so incoming requests are distributed across both available backing Pods via a stable network endpoint. Which Kubernetes object and <code>kubectl</code> command should you use?</summary>

**Answer:** **A `LoadBalancer` Service via `kubectl expose deployment hello-world-rest-api --type=LoadBalancer`** — a **Service** provides stable network access to a set of internal Pods, and `--type=LoadBalancer` exposes the Deployment externally while distributing incoming traffic across its available backing Pods.
</details>

<details>
<summary><strong>Q62:</strong> Your team configures a Horizontal Pod Autoscaler (HPA) on a GKE Standard deployment named <code>hello-world-rest-api</code> targeting <code>70%</code> CPU utilization. During a traffic spike, HPA increases the desired pod count, but the new pods stall as unschedulable. Why did this happen, and what are your two GKE Standard fixes (plus the GKE Autopilot alternative)?</summary>

**Answer:** **Kubernetes scaling has two independent layers** — **HPA** only scales the **application layer** (pod replicas, which increases demand) and cannot add compute capacity on its own; when pods exceed available worker-node resources, new replicas cannot schedule. In **GKE Standard**, add **infrastructure-layer** capacity by either **(1) manually resizing the node pool** (`gcloud container clusters resize <cluster-name> --node-pool=<node-pool-name> --num-nodes=<count>`) or **(2) enabling Cluster Autoscaler** (`gcloud container clusters update` to configure min/max node counts) so worker nodes scale automatically with demand—or choose **GKE Autopilot** if you want Google to manage node provisioning automatically.
</details>

<details>
<summary><strong>Q63:</strong> Which <code>kubectl</code> commands do you run to (1) create a Horizontal Pod Autoscaler on <code>hello-world-rest-api</code> targeting <code>70%</code> CPU utilization with a maximum pod limit, and (2) inspect the HPA's current CPU utilization alongside its min/max pod counts?</summary>

**Answer:** **(1) `kubectl autoscale deployment hello-world-rest-api --max=<maximum-pods> --cpu-percent=70`** to create the HPA, and **(2) `kubectl get hpa`** to inspect current CPU utilization alongside configured min/max pod counts.
</details>




