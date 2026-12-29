---
title: Networking, VPC Architecture, Edge Delivery & Hybrid Connectivity
domain: Networking & Hybrid
order: 2
examWeight: High
tags: [vpc, auto-mode-vpc, custom-mode-vpc, subnets, routes, firewall-policies, multi-nic, nva, vpc-network-peering, custom-route-exchange, load-balancing, network-service-tiers, cloud-dns, cloud-cdn, cdn-interconnect, cloud-vpn, cloud-router, dedicated-interconnect, partner-interconnect, cross-cloud-interconnect, peering, network-topologies, ncc, hub-and-spoke, mesh-topology, network-topology-tool]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide covering VPC fundamentals (custom vs. auto mode, routes vs. firewalls, isolation, Multi-NIC VMs, VPC Network Peering & custom/dynamic route exchange), multi-tier segmentation, load balancing, Network Service Tiers, edge delivery (Cloud DNS, Cloud CDN, CDN Interconnect), hybrid/multicloud connectivity, enterprise network topologies (Hub-and-Spoke/NCC, Mesh, Mirrored, Gated), and Network Topology visualization.
---

# Networking, VPC Architecture, Edge Delivery & Hybrid Connectivity

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Always build production networks with **custom-mode VPCs** (disable the `default` auto-mode VPC via **Organization Policy**; remember **routes alone don't pass traffic**—explicit **Firewall Policies** must also allow it) and **multi-region mirrored subnets + Load Balancing**; bridge isolated VPCs via **VPC Network Peering** (decentralized admin, non-overlapping CIDRs, **non-transitive**, `roles/compute.networkAdmin` on both sides, bilateral export/import + Cloud Router custom advertisements for on-prem reachability), **Cloud VPN**, or **Multi-NIC NVAs** (max **8 vNICs**, 1 distinct VPC per NIC, internal DNS resolves to `nic0` only). Choose **Premium Tier** for global/low-latency traffic or **Standard Tier** for regional cost-sensitive egress. For **private RFC 1918 hybrid connectivity**, pick `Cloud VPN` (internet OK / backup / encryption over Interconnect), `Dedicated Interconnect` (PoP footprint, 10/100 Gbps), `Partner Interconnect` (no PoP or `<10 Gbps`), or `Cross-Cloud Interconnect` (GCP ↔ AWS/Azure/other cloud). Need **public-IP Google services only**? Use Public Internet or `Direct`/`Carrier Peering` (remember: **Peering has NO Google SLA**). At enterprise scale, orchestrate **Hub-and-Spoke** with **Network Connectivity Center (NCC)**, pick **Full/Partial Mesh** for GKE Enterprise or cross-region auto-failover, **Mirrored** for DR/dev-test, **Gated** for strict hybrid compliance, and troubleshoot live or 6-week latency spikes with **Network Topology**.

- **Production VPC setup with controlled regional IP space & no unintended subnets** → **Custom-Mode VPC** *(disable `default` auto-mode VPC via Organization Policy; explicitly create allow-internal firewall rules)*
- **Logical resource isolation, multi-tier subnet segmentation & least-privilege ingress/egress** → **VPC Network + Regional Subnets + Routes + Firewall Policies** *(both a route AND an allow firewall rule are required)*
- **Network Virtual Appliance (IDS/IPS, WAF, LB) or strict control-plane vs. data-plane separation across VPCs** → **Multi-NIC Compute Engine VM** *(different pre-existing VPC per NIC, non-overlapping CIDRs, max 8 vNICs)*
- **Private internal-IP VPC-to-VPC connectivity across projects or orgs (SaaS consumer–producer) with decentralized admin & no VPN/external-IP overhead** → **VPC Network Peering** *(non-overlapping CIDRs, non-transitive, independent firewalls, `roles/compute.networkAdmin` on both sides)*
- **Extend on-prem Cloud VPN / Cloud Interconnect reachability to a peered VPC** → **VPC Peering Custom & Dynamic Route Exchange** *(bilateral export + import custom routes + **Cloud Router custom route advertisements** for peered subnets; local routes always win)*
- **Distribute traffic across regional/global backends for HA & eliminate bottlenecks** → **Cloud Load Balancing**
- **Global low-latency routing over Google's backbone (`99.99%` SLA, Global LB + Cloud CDN) vs. cost-optimized regional ISP transit (`99.9%` SLA, source-only pricing)** → **Network Service Tiers** (`Premium Tier` vs. `Standard Tier`, configurable per workload/resource)
- **Managed global DNS zones/records via Console, CLI, or API with low latency & HA** → **Cloud DNS** *(not `8.8.8.8` Public DNS resolver)*
- **Cache HTTP(S) content at Google's edge to lower latency & offload origin** → **Cloud CDN** *(single checkbox on Application Load Balancer)*
- **Keep existing third-party CDN while serving origin traffic from GCP** → **CDN Interconnect**
- **Encrypted private tunnel over internet (or over Interconnect) + dynamic BGP route exchange & Cloud NAT control plane** → **Cloud VPN + Cloud Router**
- **Private high-bandwidth link to on-prem with own/leased PoP colocation (10G/100G, up to 99.99% SLA)** → **Dedicated Interconnect**
- **Private on-prem link without PoP access or needing `<10 Gbps` (50 Mbps–10 Gbps via ISP)** → **Partner Interconnect**
- **Dedicated 10G/100G physical multicloud link between GCP and another cloud provider** → **Cross-Cloud Interconnect**
- **Reach Google Workspace / public-IP GCP services off public internet (no VPC private IPs, no SLA)** → **Direct Peering** (own PoP router) or **Carrier Peering** (via service provider)
- **Centralized multi-VPC & hybrid hub-and-spoke orchestration with automated provisioning & policy** → **Network Connectivity Center (NCC)** *(VPC spokes + Hybrid spokes via HA VPN, Interconnect, or Router Appliance VM)*
- **Tightly interconnected GKE Enterprise microservices vs. cross-region automatic failover** → **Full Mesh** vs. **Partial Mesh Topology**
- **Identical standby DR / isolated prod-like Dev-Test vs. strict hybrid ingress/egress restriction** → **Mirrored Topology** vs. **Gated Topologies** *(gated ingress, egress, or both)*
- **Real-time graphical traffic map, 6-week hourly snapshots & HTTP latency/QPS troubleshooting** → **Network Topology** *(Visualization Tool)*

### Hard Numbers & SLA Cheat Strip

| Metric / Cutoff | Exact Exam Value | Why It Matters on PCA |
| --- | --- | --- |
| **VPC & Subnet Scope** | **Global VPC** / **Regional Subnets** (unique non-overlapping CIDRs) | Lets multi-region apps share one VPC with mirrored regional tier subnets and per-subnet firewall rules |
| **Multi-NIC vNIC Quota** | **Max 8 vNICs/VM** (`≤2 vCPUs` → up to `2 vNICs`; `>2 vCPUs` → `1 vNIC/vCPU`, capped at `8`) | Sizes NVA / appliance machine types; standard vNICs are creation-time only (delete VM to remove) |
| **Multi-NIC VPC & DNS Rules** | **1 distinct VPC per NIC**, non-overlapping CIDRs; internal DNS resolves to **`nic0` only** | Prevents overlapping-subnet errors and cross-VPC hostname resolution failures |
| **VPC Peering Setup, IAM & Scope** | **`roles/compute.networkAdmin`** on each VPC · 1-sided = **`INACTIVE`**, both sides = **`ACTIVE`** · GCE, GKE, App Engine Flex · **Non-overlapping CIDRs** | Eliminates single-sided setup, shared-firewall, and auto-mode-to-auto-mode peering traps |
| **VPC Peering Transitivity & Routes** | **Non-transitive** (`A↔B` + `A↔C` ≠ `B↔C`) · Bilateral **export + import** for custom/dynamic routes · **Local routes > peered dynamic routes** | Protects SaaS tenant isolation and dictates hybrid reachability via **Cloud Router custom route advertisements** |
| **Network Service Tiers** | **Premium (Default):** `99.99%` SLA · `100+` PoPs (`200+` edge) · Global LB + **Cloud CDN** · **Source+Dest** pricing \| **Standard:** `99.9%` SLA · Regional IPv4 (`1 VIP/region`) · Cloud NAT + Regional Ext ALB / Passthrough NLB · **Source-only** pricing | Decides global/CDN/SLA-critical vs. regional cost-optimized egress questions (configurable per workload) |
| **Dedicated Interconnect Port Speeds** | **10 Gbps or 100 Gbps** | If prompt asks for `<10 Gbps` (e.g., 500 Mbps–5 Gbps), switch to **Partner Interconnect** |
| **Partner Interconnect Bandwidth** | **50 Mbps – 10 Gbps+** (granular via ISP) | Best fit when no Google PoP colocation footprint exists or `<10 Gbps` is needed |
| **Cross-Cloud Interconnect Speeds** | **10 Gbps or 100 Gbps** | Dedicated multicloud physical circuit between GCP and AWS/Azure/OCI |
| **Interconnect 99.99% SLA Formula** | **4 links across 2 metros × 2 edge domains + 2 regional Cloud Routers + Global Dynamic Routing** | 1 link = **No SLA** · 2 links in 1 metro = **99.9% SLA** · 4 links in 2 metros = **99.99% SLA** |
| **Direct & Carrier Peering SLA** | **No Google SLA** (Public IPs only) | Immediately eliminates Peering for private VPC traffic or SLA-backed production workloads |
| **NCC IP Addressing Rules** | **Non-overlapping CIDRs** · **PUPI** supported · No IPv6 on hybrid spokes* | Prevents hub/spoke overlap errors (*verify newer dual-stack/IPv6 NCC spoke support*) |
| **Network Topology Retention** | **6 weeks** of **hourly snapshots** (top of hour; includes ephemeral resources) | Pinpoints historical `QPS` & `p50`/`p95`/`p99` HTTP latency spikes and degraded LB backends |
| **Network Topology Protocols** | **TCP, UDP, ICMP, ICMPv6, ESP, GRE** | Maps intra/inter-VPC, internet, VPN, Interconnect, Router Appliances & GKE (same-node needs **intranode visibility**) |

![Google Cloud Hybrid & Multicloud Connectivity Decision Tree](./images/networking-and-hybrid/01-hybrid-connectivity-decision-tree.png)
*Visual Bridge: Walks through the exact 3-question PCA hybrid connectivity filter (Private IP? → Internet OK? → PoP Footprint / Multicloud?) to eliminate distractors in seconds.*

## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)

> [!NOTE]
> **Study Mode Section (Auto-Hidden in Exam Mode `E`):** Start here to review foundational networking concepts and detailed per-service behavior from basics upward. Press **`E`** anytime to hide this section for a pure exam quick refresher.

### 2A. Core Building Blocks (What Is What)

| Concept / Service | 1-Line Definition & Role | Progressive Layer |
| --- | --- | --- |
| **VPC Network & Subnets** | Global virtualized, isolated private network providing connectivity for Compute Engine VMs, GKE clusters, App Engine Flexible, and Compute Engine-based services across regional subnets with unique IP ranges. | Foundation |
| **Auto-Mode vs. Custom-Mode VPC** | **Auto-mode** (default for new projects unless disabled via Org Policy) auto-creates 1 subnet per region + allow-internal rules for learning; **Custom-mode** (production best practice) creates subnets only in chosen regions with no default allow-internal rules. | Foundation |
| **VPC Routes (System & Custom)** | System-generated routes enable direct inter-subnet VM-to-VM traffic and external egress (overridable by custom routes); a route alone never passes traffic unless Firewall Rules also allow it. | Foundation |
| **VPC Isolation** | VMs in the same VPC talk over internal IPs (subject to firewall rules), while cross-VPC internal IP traffic is blocked by default unless linked via VPC Network Peering, Cloud VPN, or a Multi-NIC appliance. | Foundation |
| **Firewall Rules & Firewall Policies** | Granular ingress/egress access controls for VPCs and individual VMs; Firewall Policies group rules centrally to simplify management across tiers/projects. | Foundation |
| **Cloud Load Balancing** | Managed traffic distribution layer (built-in internal pass-through NLBs, proxy-based internal ALBs, and external LBs) spreading incoming requests across backends to prevent bottlenecks, boost scalability, and maintain HA. | Foundation |
| **Network Service Tiers** | Per-workload/resource network delivery model choosing between **Premium Tier** (`99.99%` SLA, Google's global private fiber backbone) and **Standard Tier** (`99.9%` SLA, lower-cost public ISP transit). | Foundation |
| **Google Public DNS (`8.8.8.8`)** | Free recursive internet DNS resolver for end users translating hostnames to IP addresses—not an authoritative GCP hosting service. | Foundation |
| **Cloud DNS** | Google Cloud's globally redundant, programmable authoritative DNS service for publishing and managing millions of DNS zones and records. | Foundation |
| **Multiple Network Interfaces (Multi-NIC)** | Attaches a single Compute Engine VM (`nic0` + additional NICs, max 8 vNICs) directly to multiple distinct VPCs for Network Virtual Appliances (NVAs) or strict control-plane vs. data-plane separation. | Intermediate |
| **VPC Network Peering** | Connects two VPC networks (same project, cross-project, or cross-org) privately via internal IPs on Google's backbone under a decentralized administration model—non-transitive with non-overlapping CIDRs and independent firewalls. | Intermediate |
| **VPC Peering Custom & Dynamic Route Exchange** | Bilateral opt-in (**export** on one side, **import** on the other) propagating custom static and dynamic routes (e.g., Cloud VPN / Interconnect to on-premises) across peered VPCs, paired with Cloud Router custom route advertisements. | Intermediate |
| **Edge Caching / Cloud CDN** | Caching servers at Google's network edge storing HTTP(S) content closer to end users (enabled with 1 checkbox on an External ALB). | Intermediate |
| **CDN Interconnect** | Partner program allowing organizations to keep using existing third-party CDNs with optimized egress from Google Cloud origins. | Intermediate |
| **Cloud VPN** | Encrypted IPsec tunnel connecting on-premises or other cloud networks to a GCP VPC over the public internet—or layered over Cloud Interconnect when encryption is required. | Intermediate |
| **Cloud Router** | Distributed, managed BGP control plane dynamically exchanging routes for VPN, Interconnect, and Router appliance, acting as the control plane for Cloud NAT, and supporting policy-based routing. | Intermediate |
| **Google PoP (Point of Presence)** | Physical colocation/edge facility where external networks interconnect directly with Google's global network backbone. | Intermediate |
| **Network Topology (Visualization Tool)** | Real-time graphical infrastructure view mapping VPCs, hybrid links, and managed services across projects using live telemetry with 6-week hourly snapshots. | Intermediate |
| **Multi-Tier & Multi-Region Segmentation** | Production VPC pattern splitting flat single-subnet apps into mirrored regional tier subnets (web, business logic, DB) with strict firewall/IAM isolation and load balancing. | Advanced |
| **Direct / Carrier Peering** | Public-IP traffic exchange with Google (via your own router at a PoP or via a carrier partner) for public-IP services like Google Workspace (**no Google SLA**). | Advanced |
| **Dedicated Interconnect** | Direct physical 10G/100G private circuit in a Google PoP linking on-premises networks privately to a GCP VPC (up to **99.99% SLA**). | Advanced |
| **Partner Interconnect** | Private on-prem-to-VPC link via a supported provider; ideal when a Google PoP is unreachable or `<10 Gbps` is needed. | Advanced |
| **Cross-Cloud Interconnect** | Dedicated 10G/100G physical multicloud connection between Google Cloud and another cloud provider for private multicloud VPC connectivity. | Advanced |
| **Hub-and-Spoke & Network Connectivity Center (NCC)** | Star-shaped transit architecture (via VPC Peering, Cloud VPN, or managed NCC) uniting VPC spokes and hybrid spokes (HA VPN, Interconnect, Router Appliance VM) under centralized control. | Advanced |
| **Mesh, Mirrored & Gated Topologies** | Enterprise multi-region/hybrid patterns: **Mesh** (full/partial HA & failover), **Mirrored** (DR/dev-test/regional perf), and **Gated** (fine-grained ingress/egress compliance). | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **VPC Foundation, Modes, Routing, Isolation & Peering (Foundation → Intermediate):** Start by designing a **custom-mode VPC Network** (disabling the `default` auto-mode VPC via **Organization Policy**) tailored to quantified metrics and current/future requirements. Create **regional subnets** only where needed, pair **system/custom routes** with explicit **Firewall Rules / Firewall Policies** (manually created VPCs have no default allow-internal rules) and least-privilege IAM, and bridge isolated VPCs when needed via **VPC Network Peering** (decentralized private internal-IP connectivity with bilateral setup, non-overlapping CIDRs, non-transitive isolation, and optional bilateral custom/dynamic route exchange), **Cloud VPN**, or **Multi-NIC VMs** (for NVAs or control-plane vs. data-plane separation).
2. **Traffic Distribution, Service Tiers & Edge Acceleration (Foundation → Intermediate):** Place **Cloud Load Balancing** in front of mirrored regional tiers to eliminate bottlenecks and maintain HA; select **Premium Tier** (global backbone) or **Standard Tier** (lower-cost regional transit); resolve hostnames via **Cloud DNS** and enable **Cloud CDN** (1 checkbox on External ALB) or **CDN Interconnect** for third-party CDNs.
3. **Encrypted Hybrid Baseline & Dynamic Routing (Intermediate):** When on-premises servers need private RFC 1918 connectivity to a VPC and existing internet bandwidth suffices, **Cloud VPN** + **Cloud Router (BGP)** creates an encrypted IPsec tunnel with dynamic route exchange (with Cloud Router also serving as the control plane for **Cloud NAT**, policy-based routing, and Router appliance).
4. **Enterprise High-Availability Hybrid & Multicloud (Advanced):** When internet performance isn't enough, enterprises move to **Dedicated Interconnect** (own PoP footprint, 10G/100G), **Partner Interconnect** (via ISP, 50M–10G), or **Cross-Cloud Interconnect** (GCP ↔ AWS/Azure), spanning **2 metros × 2 edge domains + Global Dynamic Routing** for a **99.99% SLA**—layering **Cloud VPN over Interconnect** if IPsec encryption is mandated.
5. **Enterprise Network Topologies & Visual Operations (Advanced):** Scale multi-VPC and hybrid estates with **Hub-and-Spoke** (VPC Peering, Cloud VPN, or managed **NCC** with VPC and hybrid spokes), **Mesh** (Full for GKE Enterprise; Partial for cross-region failover), **Mirrored** (DR, dev/test, regional perf), or **Gated** (strict ingress/egress) topologies—paired with **two authoritative DNS systems**, **Apigee/API Gateway**, and **Network Topology** (6-week hourly snapshots, entity roll-ups, QPS and p50/p95/p99 latency charts) for rapid troubleshooting.
6. **Architecture Governance & Delivery Lifecycle (Advanced):** Production VPC rollouts follow a disciplined delivery workflow—from stakeholder alignment and requirements gathering through **HLD → LLD → BoM & CapEx/OpEx**—backed by inventory, compliance logging, cost optimization (right-sizing, CUDs, managed services), automation, and incident response.

### 2C. Detailed Service Breakdowns (Study Reference)

- **Google Cloud Networking Core Scope & VPC Mechanics (Foundation):** Software-defined networking stack spanning VPC networks, subnets, Cloud Routers, Firewalls, Cloud Load Balancing, Cloud DNS, Cloud CDN (latency/cost reduction), Cloud NAT, Network Service Tiers (spend optimization), private access options, cross-project/hybrid/multi-cloud interconnectivity, and network monitoring/logging. Architecture choices directly impact **scalability, security, compliance (industry/government rules), performance, and cost efficiency**, and must be tailored to quantified metrics and both current and future requirements.
  - *VPC Domain & Built-in Connectivity:* A **VPC Network** is a virtualized, isolated private networking domain providing connectivity for **Compute Engine VMs, GKE clusters, App Engine Flexible instances, and other Compute Engine-based services**, with subnet segmentation by functionality, security zone, or project boundary. Every VPC supports built-in **internal pass-through Network Load Balancers**, proxy systems for **internal Application Load Balancers**, traffic distribution from **external load balancers** to backends, and on-premises connectivity via **Cloud VPN tunnels** and **Cloud Interconnect attachments**.
  - *Default & Custom Routing vs. Firewall Rules:* Every VPC includes **system-generated routes** for direct VM-to-VM communication across subnets and a default route directing external-bound packets outside the network; **custom routes** can override defaults. However, **creating a route alone does not guarantee traffic reaches the next hop**—firewall rules must also explicitly allow the packets.
  - *Multi-VPC Projects, Default Network & Auto vs. Custom Mode:* A single project can host **multiple VPC networks**. New projects start with a `default` **auto-mode VPC** (one subnet per region + preconfigured firewall rules allowing internal VM-to-VM traffic) unless disabled via an **Organization Policy**. Auto-mode VPCs are recommended only for initial learning; production best practice is **custom-mode VPCs** with subnets created only in required regions. Manually created VPCs have **no preconfigured allow-internal firewall rules** and require explicit rule creation.
- **VPC Isolation (Foundation):** VMs within the same VPC communicate over internal IPs (subject to firewall rules), whereas internal IP communication across separate VPCs is **blocked by default** unless explicitly connected via **VPC Network Peering**, **Cloud VPN**, or a **multi-NIC appliance**.
- **Multiple Network Interfaces — Multi-NIC (Intermediate):** Allows a single Compute Engine VM to attach directly to multiple VPC networks, starting from its built-in primary interface (`nic0`).
  - *IP Addressing & Per-Interface Security:* Every NIC **must** have an internal IP address and can optionally have an external IP address. Separate firewall rules and access controls can be enforced per interface (e.g., separating untrusted/internet, on-premises VPN, and internal private domains).
  - *Best-Fit Use Cases:* **Network Virtual Appliances (NVAs)** for load balancing, IDS/IPS, Web Application Firewalls (WAF), or cross-VPC/hybrid/internet packet inspection; and **strict traffic separation** (isolating management/control plane traffic from data plane traffic for compliance).
  - *Creation & Lifecycle Caveats:* Standard vNICs can **only be configured at VM creation** and cannot be added or removed afterward (removing a NIC requires deleting the VM). *(Note: GCP also offers **Dynamic NICs** for adding/removing sub-interfaces on supported setups.)*
  - *VPC & Subnet Constraints:* All target VPC networks **must exist before VM creation**; each NIC on a VM must attach to a **different** VPC network, and subnet IP ranges across interfaces **must not overlap**.
  - *Internal DNS Caveat:* Internal DNS queries for a VM's hostname always resolve to the primary interface (**`nic0`**). If a VM in a different VPC queries that hostname and `nic0` is not in the querying VM's VPC, the DNS query **fails**.
  - *vNIC Quotas by Machine Type:* Maximum **8 vNICs** per VM instance: **`≤ 2 vCPUs`** (e.g., `f1-micro`, `g1-small`, `n1-standard-1`, or custom 1–2 vCPU VMs) → up to **2 vNICs**; **`> 2 vCPUs`** → **1 vNIC per vCPU**, capped at **8 vNICs**.
- **VPC Network Peering (Intermediate):** Enables private, internal-IP connectivity between two VPC networks within the **same project, across projects, or across separate organizations**—making it the best fit for **consumer–producer / SaaS connectivity**.
  - *Trade-offs vs. External IPs / Cloud VPN:* Eliminates public internet latency, security exposure, and the cost/operational overhead of Cloud VPN tunnels or external IP addresses while scaling privately on Google's backbone.
  - *Decentralized Administration Model & Independent Firewalls:* Unlike **Shared VPC** (centralized administration), peered VPCs remain administratively separate—each VPC keeps its own admin group, global firewall rules, routing tables, VPNs, and traffic management tools. **Firewall rules are NOT shared across peers**; each VPC must independently define firewall rules allowing or denying traffic to/from the peered network.
  - *Supported Workloads & Required IAM Role:* Works with **Compute Engine**, **Google Kubernetes Engine (GKE)**, and **App Engine flexible environment**. Creating or modifying peering configurations requires the **Network Admin** role (`roles/compute.networkAdmin`) on **each** VPC.
  - *Setup & Lifecycle (`INACTIVE` → `ACTIVE`):* Both sides must configure peering independently, and **either side can delete** the peering association at any time. Prerequisites are the target **VPC network name** (plus the target **Project ID** if the peer VPC is in another project). A single-sided peering configuration stays **`INACTIVE`** (no connectivity); once both networks have matching configurations for each other, the state transitions to **`ACTIVE`** and subnet routes are automatically exchanged.
  - *Non-Overlapping CIDR Rule:* Subnet CIDR prefixes **cannot overlap** between peered VPCs; Google Cloud rejects any operation causing an overlap (for example, **two auto-mode VPCs** with default subnets cannot be peered).
  - *No Transitive Peering (SaaS Isolation):* Only directly peered VPCs can communicate—if VPC A is peered with VPC B and VPC C, **VPC B cannot communicate with VPC C through VPC A** (critical tenant-isolation behavior for SaaS providers).
  - *Custom & Dynamic Route Exchange (Hybrid Reachability):* Allows peered VPCs to learn custom static and dynamic routes directly and automatically propagate route updates without additional peer-side reconfiguration:
    - *Explicit bilateral consent:* One side must enable **export custom routes** and the other must enable **import custom routes** (or both on each side) before custom routes are exchanged.
    - *Hybrid reachability:* Exporting/importing dynamic routes lets a peered VPC reach on-premises networks connected via **Cloud Interconnect** (direct private link) or **Cloud VPN** (encrypted tunnel over public internet).
    - *Cloud Router custom route advertisements:* Must be configured on the VPC connected to on-premises so **Cloud Router** announces the peered VPC's subnet ranges back to the on-premises network.
    - *Route precedence:* **Local routes are always preferred** over dynamic routes learned through VPC Network Peering.
- **Firewall Rules & Firewall Policies (Foundation):** Provide granular ingress and egress access control at the VPC and individual VM level. Grouping rules into **Firewall Policies** simplifies centralized governance and reduces rule sprawl across multi-tier environments.
- **Load Balancing & Network Service Tiers (Foundation → Intermediate):** **Cloud Load Balancing** distributes incoming traffic across backend servers/instances to prevent bottlenecks, improve performance/scalability, and maintain HA. **Network Service Tiers** let you optimize network delivery **per workload/resource** for either **performance** or **cost**, solving high latency and inconsistent peak-hour performance caused by unmanaged public Internet traversal (use `gcping.com` to view region-by-region latency):
  - *Premium Tier (Default):* Routes traffic over Google's private global fiber backbone (**100+ PoPs** globally; *expanded to 200+ edge locations*). Inbound traffic enters Google's network at the PoP closest to the end user; outbound traffic stays on Google's backbone and exits at the PoP closest to the end user (typically a **single hop** to the user's ISP) for minimum congestion and lowest latency. Provides a **99.99% SLA**, supports both **regional and global external IPv4** addresses, and is **required for Global Load Balancing and Cloud CDN**. Priced by both **source and destination geolocations** (cost scales with distance traveled on Google's backbone).
  - *Standard Tier:* Cost-optimized tier offering network performance comparable to other major public clouds (lower than Premium Tier), where traffic between Google Cloud and end users traverses regular **public ISP networks** instead of Google's private backbone. Provides a **99.9% SLA** and supports **regional external IPv4 addresses only** (regional load balancing requires **one VIP per region**). Supports foundational regional networking only — **Cloud NAT**, **External Application Load Balancer (regional)**, and **External Passthrough Network Load Balancer** (**no Global Load Balancing or Cloud CDN**). Lower **source-based pricing only** (traffic does not travel significantly over Google's backbone).
  - *4-Step Selection Decision Flow:* (1) **Performance vs. Cost Priority:** If lowest latency / top performance is primary → **Premium Tier**; (2) **Multi-Region / Intercontinental Routing Check:** If cost-focused across multiple regions and public Internet routing for intercontinental/cross-region traffic is unacceptable → **Premium Tier**; (3) **Global Services Check:** If **Global Load Balancing** or **Cloud CDN** is required → **Premium Tier**; (4) **Regional & Cost-Optimized Fit:** Otherwise, when global services aren't needed and public Internet transit is acceptable → **Standard Tier**.
- **Multi-Tier & Multi-Region Segmentation Pattern — Cymbal Bank Blueprint (Intermediate → Advanced):** Refactors a fragile single-subnet 3-VM application (web + app + DB sharing one subnet) into **separate regional mirrored tiers/subnets** with unique IP ranges, per-subnet firewall rules and IAM (for example, the database tier accepts traffic **only** from the business-logic tier), and load balancing across regions to eliminate regional bottlenecks and single points of failure.
- **Cloud DNS (Foundation):** Built on Google's global infrastructure for low latency, high availability, and cost-effective redundant serving. Fully programmable—publish and manage millions of DNS zones and records through Cloud Console, CLI, or API.
- **Cloud CDN & CDN Interconnect (Intermediate):** Uses Google's global edge caches to accelerate web applications, lower end-user latency, reduce origin load, and cut egress costs. Enabled with a single checkbox after configuring an Application Load Balancer. If you already rely on a third-party CDN, **CDN Interconnect** lets you retain it seamlessly.
- **Cloud VPN + Cloud Router (Intermediate):** **Cloud VPN** creates encrypted IPsec tunnels connecting on-premises or external cloud networks to Google Cloud; it can also be deployed **over Cloud Interconnect** when encryption is required across dedicated physical links. **Cloud Router** dynamically exchanges routes between VPCs and on-premises via BGP, acts as the **control plane for Cloud NAT**, and supports **policy-based routing** as well as BGP peering for **Cloud Interconnect**, **Cloud VPN**, and **Router appliance**.
- **Direct & Carrier Peering (Intermediate/Advanced):** Used strictly for **public-IP** Google services (e.g., Google Workspace, public-IP GCP APIs) when standard internet performance is poor. *Direct Peering* requires your own router/colocation in a Google PoP; *Carrier Peering* routes through a service provider partner. Neither provides RFC 1918 private VPC access and **neither includes a Google SLA**.
- **Dedicated, Partner & Cross-Cloud Interconnect (Advanced):**
  - *Dedicated Interconnect:* Direct high-bandwidth, low-latency physical private circuit (10G/100G) in a Google PoP; supports up to **99.99% SLA** with a compliant multi-metro topology. Best when you already have or are willing to lease PoP colocation space.
  - *Partner Interconnect:* Private on-prem-to-VPC link via a supported provider; ideal when a Google PoP is unreachable or `<10 Gbps` is needed. Supports up to **99.99% SLA**, though Google is not responsible for third-party/external provider outages.
  - *Cross-Cloud Interconnect:* Dedicated high-bandwidth physical circuit (10 Gbps or 100 Gbps) between Google Cloud and another cloud provider for multicloud VPC connectivity, encryption options, and reduced operational complexity.
- **VPC Design & Delivery Workflow (Advanced):** Enterprise network design progresses through five structured stages:
  1. *Identify stakeholders & approvers:* Application, security, and solution architects, operations, engineering managers, and accounting.
  2. *Gather requirements:* Functional, non-functional (latency, SLA, compliance), and OpEx constraints.
  3. *High-Level Design (HLD):* Core architectural components and their relationships.
  4. *Low-Level Design (LLD):* Device configurations, IP addressing/CIDR schemes, security protocols, regions, and hybrid connectivity details.
  5. *BoM & Cost Analysis:* Bill of Materials plus CapEx/OpEx financial modeling.
- **Environment & Operational Best Practices (Advanced):** Define clear objectives and timelines; inventory all existing VPCs, subnets, security policies, and hybrid links; align architecture with privacy/regulatory logging and network segregation mandates; optimize ongoing cost via **right-sizing, Committed Use Discounts (CUDs), and managed services**; and establish repeatable management, monitoring, automation, and incident response processes.
- **Hub-and-Spoke Topology & Network Connectivity Center — NCC (Advanced):** Star-shaped network where a central hub VPC acts as a transit point for spoke VPCs, remote offices, cloud instances, and on-premises data centers—delivering **centralized control** (configure/monitor/troubleshoot from the hub without logging into individual devices), **simplified administration** (predefined hub routing instead of complex point-to-point configs), **rapid scalability**, and **consistent hub security policies**.
  - *Implementation trade-offs:* **VPC Network Peering** (direct, low latency, efficient, but non-transitive on its own), **Cloud VPN** (encrypted internet tunnels across regions/on-prem; flexible, higher latency and config overhead), and **Network Connectivity Center (NCC)** (managed orchestration with centralized config, automated provisioning, and integrated security; additional cost).
  - *NCC spokes & addressing:* Supports **VPC spokes** (Google Cloud VPCs) and **Hybrid spokes** (HA VPN tunnels, Cloud Interconnect VLAN attachments, or **Router Appliance VMs** running supported partner or custom user-created images for custom routing/connectivity logic). Hub and spoke VPC CIDRs must **not overlap**; **privately-used public IP (PUPI)** addresses are supported; **IPv6** is not supported for hybrid spokes *(note: Google Cloud has since added dual-stack/IPv6 support for certain NCC spoke configurations—verify current limits for modern hybrid designs)*.
- **Mesh, Mirrored & Gated Topologies (Advanced):**
  - *Mesh Topology:* Interconnected nodes with multiple paths and no central hub—provides HA/resilience (automatic rerouting on link failure), multi-region scalability, improved performance (load balancing, reduced congestion), and no single point of failure. **Full mesh** connects every node to every other node (best for **GKE Enterprise** tightly interconnected microservices); **Partial mesh** connects strategic nodes (best for cross-region/cross-zone **automatic failover**).
  - *Mirrored Topology:* Replicates network infrastructure in another environment or region for **Disaster Recovery (DR)** standby, isolated production-identical **Testing & Development**, and **Performance** (running workloads in a nearby identical environment).
  - *Gated Topologies:* Fine-grained traffic restrictions for security and compliance in hybrid/multicloud environments—**Gated egress** (outbound leaving Google Cloud), **Gated ingress** (inbound entering Google Cloud), and **Gated ingress and egress** (both directions).
- **Network Topology — Visualization Tool (Intermediate → Advanced):** Real-time graphical "infrastructure view" mapping VPCs, hybrid connectivity, and Google-managed services across single or multiple projects using live telemetry (traffic paths, throughput, connection state, configs, metrics, logs).
  - *History & hierarchy:* Retains **6 weeks** of **hourly snapshots** (top of each hour), including ephemeral resources created and deleted within that hour. Aggregates **base entities** (VMs, GKE pods) into expandable/collapsible circular nodes by resource hierarchy (VMs → instance groups → zones; GKE pods → workloads → namespaces → clusters; separate hierarchy for load balancers).
  - *Protocols, GKE & troubleshooting:* Renders edges whenever at least one side sends traffic across **TCP, UDP, ICMP, ICMPv6, ESP, and GRE** (intra-VPC, inter-VPC, GCP ↔ internet, VPN gateways, Cloud Interconnect, Router Appliances). GKE visibility covers inter-node pod-to-pod, cluster ↔ external IP, and same-node pod-to-pod (requires **intranode visibility** enabled). Troubleshoot by inspecting details-pane edge metrics (ingress/egress volume, **QPS**, **50th/95th/99th percentile HTTP request latency**), expanding charts up to **6 weeks** to isolate latency spikes, and drilling into Cloud Load Balancing backend services to remove degraded backend instances.
- **Hybrid & Multicloud Connectivity Best Practices (Advanced):** Align connectivity choices with performance and uptime SLAs; terminate hybrid links in a dedicated hub VPC peered to spoke project VPCs using **custom advertised routes** to centrally share static and dynamically learned routes; expose backend apps via a load balancer, API gateway, or **Apigee** (centralized security, rate limiting, quotas, analytics); enable Cloud Load Balancing **application capacity optimization** to mitigate capacity bottlenecks in globally distributed apps; and maintain **two authoritative DNS systems** (one for private Google Cloud environments + existing on-premises DNS servers for on-premises resources).

## 3. Decision Matrices & Trade-Offs (Basics → Advanced)

### 3A. VPC Architecture, Security, Load Balancing & Network Service Tiers

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **VPC Subnets + Firewall Policies** | Multi-tier web/app/DB stacks, multi-team/project isolation, regulated workloads | Global VPC with regional subnets; non-overlapping CIDRs planned for future growth | Per-subnet firewall policies + IAM enforce least privilege (e.g., DB accepts only app tier) | Never leave web, app, and DB VMs in one flat subnet—segment by tier & mirror across regions |
| **Cloud Load Balancing** | Stateless web/API tiers, multi-region microservices, high-availability backends | Horizontally scales to absorb spikes and eliminate single-instance/regional bottlenecks | Health checks + automatic failover across zones/regions; integrates with Cloud CDN | Pair with mirrored regional subnets (Cymbal Bank pattern) to eliminate regional bottlenecks |
| **Network Service Tiers — Premium (Default)** | Global user bases, real-time/interactive apps, multi-region HA, **Cloud CDN**, or intercontinental traffic | Google's private global fiber backbone (`100+` PoPs / `200+` edge); enters/exits closest PoP (~1 hop to ISP); **source + destination** geolocation pricing | **99.99% SLA**; regional + global external IPv4; required for **Global Load Balancing** & **Cloud CDN** | Default GCP tier; pick if lowest latency, intercontinental routing quality, Global LB, or **Cloud CDN** is needed |
| **Network Service Tiers — Standard** | Regional general workloads where public Internet routing & lower SLA are acceptable | Public ISP transit (comparable to other public clouds); lower **source-based pricing only** | **99.9% SLA**; **regional external IPv4 only** (`1 VIP/region`); supports **Cloud NAT**, Regional Ext ALB & Ext Passthrough NLB only | Exam cost-optimization signal: *"regional users only, no Global LB or Cloud CDN, public Internet routing OK"* |

### 3B. VPC Creation Modes, Isolation, Multi-NIC & VPC Network Peering

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Auto-Mode VPC (`default`)** | Initial learning, quick sandbox demos only | Auto-creates 1 subnet in every region (fixed predefined IP ranges) | Preconfigured firewall rules allow internal VM-to-VM traffic | **Never use in production**; disable default VPC creation org-wide via **Organization Policy**; two auto-mode VPCs **cannot** be peered (overlapping CIDRs) |
| **Custom-Mode VPC** | All production workloads, multi-region/hybrid/peered architectures | Create subnets only in required regions with full CIDR control | **No** preconfigured allow-internal firewall rules; explicit least-privilege rules required | Production default; remember **creating a route alone** never passes traffic without matching firewall rules |
| **Multi-NIC VM (`nic0`–`nic7`)** | Network Virtual Appliances (IDS/IPS, WAF, LB) & strict management vs. data-plane separation | Max **8 vNICs/VM** (`≤2 vCPUs` → up to `2`; `>2 vCPUs` → `1/vCPU` cap `8`); each NIC requires internal IP (optional external IP) | Per-interface firewall rules & access controls; isolates untrusted, VPN, and private domains | Standard vNICs are **creation-time only** (delete VM to remove); 1 distinct pre-existing VPC per NIC, non-overlapping CIDRs; internal DNS resolves to **`nic0` only** |
| **VPC Network Peering** | Private internal-IP VPC-to-VPC connectivity (same project, cross-project, or cross-org / **SaaS consumer–producer**) | Private Google backbone (avoids public internet latency, external IP & Cloud VPN tunnel overhead); GCE, GKE, App Engine Flex | **Decentralized admin** (vs. centralized Shared VPC); **firewall rules NOT shared**; **non-transitive** (SaaS isolation); non-overlapping CIDRs | Requires **`roles/compute.networkAdmin`** on each VPC; 1-sided = **`INACTIVE`** → both sides = **`ACTIVE`** (auto subnet routes); either side can delete anytime |
| **VPC Peering Custom & Dynamic Route Exchange** | Reaching on-premises networks (via **Cloud VPN** or **Cloud Interconnect**) from a peered spoke VPC | Automatically propagates custom static and dynamic route updates without peer-side reconfiguration | Explicit **bilateral consent** (**export** custom routes on one side + **import** on the other); **local routes always beat** peered dynamic routes | Must also configure **Cloud Router custom route advertisements** on the hybrid VPC so on-prem learns the peered VPC's subnet ranges |
| **Cross-VPC Bridge (`Peering` / `VPN` / `Multi-NIC`)** | Connecting isolated VPCs that block cross-VPC internal IPs by default | **Peering:** native internal line-rate; **VPN:** encrypted tunnel; **Multi-NIC:** inline appliance inspection | Preserves VPC isolation until explicitly connected and permitted by firewall rules | Use **Peering** for direct private VPC-to-VPC traffic, **Cloud VPN** for encrypted tunnels, and **Multi-NIC** when traffic must traverse an inline NVA |

### 3C. Edge Delivery & Name Resolution (DNS & CDN)

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud DNS** | Authoritative public/private DNS hosting for millions of zones & records | Global redundant serving, low latency; programmable via Console/CLI/API | Managed HA on Google infrastructure | Don't confuse with **Google Public DNS (`8.8.8.8`)**, which is a free recursive resolver for end users |
| **Cloud CDN** | Static/cacheable web & media assets (`Cloud Storage` / ALB origins) | Edge caching lowers latency, origin load, and egress costs | Enabled with **1 checkbox** on Application Load Balancer | Pair with `Cloud Storage` in [Storage & Databases](./storage-and-databases.md) for global media delivery |
| **CDN Interconnect** | Organizations contractually committed to an existing 3rd-party CDN | Optimizes egress from GCP origins into supported partner CDN networks | Preserves existing 3rd-party CDN security/WAF workflows | Pick whenever a prompt says *"must continue using existing third-party CDN"* |

### 3D. Hybrid & Multicloud Connectivity

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Cloud VPN (+ Cloud Router)** | Quick private VPC-to-on-prem or cloud-to-cloud connectivity; encrypted backup or **IPsec over Interconnect** | Runs over public internet (or over Interconnect); bandwidth bounded by internet & tunnel limits | IPsec encrypted tunnel; **Cloud Router (BGP)** exchanges dynamic subnet routes, controls **Cloud NAT**, and supports policy-based routing & Router appliance | Best for rapid setup, low-to-moderate bandwidth, **encrypted failover**, or **encrypting Dedicated/Partner Interconnect traffic** |
| **Dedicated Interconnect** | High-throughput, low-latency private enterprise hybrid links with own/leased PoP colocation | Direct physical **10 Gbps or 100 Gbps** circuits in a Google PoP | **Up to 99.99% SLA** (4 links across 2 metros × 2 edge domains + Global routing) | Not encrypted by default at L2/L3—layer **Cloud VPN (HA VPN) over Interconnect** or MACsec if encryption is required |
| **Partner Interconnect** | Private on-prem-to-VPC links when a Google PoP is unreachable or `<10 Gbps` is needed | Granular bandwidth (**50 Mbps to 10 Gbps+**) via supported service provider | **Up to 99.99% SLA** with redundant topology *(Google is NOT responsible for 3rd-party provider issues)* | Exam signal: *"cannot install router in Google PoP"* or *"needs 500 Mbps / 2 Gbps private link"* |
| **Cross-Cloud Interconnect** | High-bandwidth private multicloud VPC connectivity (e.g., GCP ↔ AWS/Azure/OCI) | Dedicated **10 Gbps or 100 Gbps** physical multicloud links | Supports multicloud VPC connectivity, encryption options, and lower ops complexity | Prefer over DIY VPN meshes or third-party colocation routers for heavy multicloud traffic |
| **Direct / Carrier Peering** | Reaching Google Workspace & **public-IP** GCP services when standard internet underperforms | Direct router in PoP (`Direct`) or via ISP partner (`Carrier`) | **NO Google SLA**; does **NOT** provide RFC 1918 private VPC access | Classic PCA trap: immediately eliminate Peering if the prompt mentions **private IPs** or **SLA guarantees** |

### 3E. Enterprise Network Topologies & Hub-and-Spoke Options

| Option / Family | Ideal Workloads | Scale, Perf & Pricing | HA / DR & Security | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Hub-and-Spoke (NCC / Peering / VPN)** | Multi-VPC enterprises, remote offices, on-prem data centers needing centralized transit | **Peering:** low latency (non-transitive); **VPN:** internet flexibility, higher latency/ops; **NCC:** managed automation, extra cost | Centralized security policy at hub; NCC supports **VPC spokes** + **Hybrid spokes** (HA VPN, Interconnect, Router Appliance VM); non-overlapping CIDRs, PUPI OK | Pick **NCC** for managed multi-spoke orchestration; use dedicated hybrid hub VPC + **custom advertised routes** when peering to spoke VPCs |
| **Full Mesh Topology** | **GKE Enterprise** workloads with tightly interconnected microservices | Direct node-to-node links reduce congestion and improve load balancing | No single point of failure; automatic rerouting on link failure | Exam signal: *"tightly interconnected GKE Enterprise microservices with direct multi-path resilience"* |
| **Partial Mesh Topology** | Multi-region / multi-zone apps needing selective redundant paths | Lower link complexity than full mesh while preserving strategic cross-region paths | **Automatic failover** to a nearby region/zone over mesh links during outages | Prefer over full mesh when only strategic cross-region/zone failover paths are needed |
| **Mirrored Topology** | **DR** standby environments, isolated prod-identical **Dev/Test**, regional performance | Replicates identical network infrastructure in another region/environment | Zero production impact for testing; rapid regional failover for DR | Distinct from Mesh: focuses on **environment replication** rather than all-to-all node interconnects |
| **Gated Topologies (Ingress / Egress / Both)** | Regulated hybrid & multicloud environments requiring strict perimeter inspection | Fine-grained directional traffic control (egress, ingress, or bidirectional) | Enforces strict compliance and security boundaries between GCP and external clouds/on-prem | Pair with **Apigee / API Gateway** for centralized API security, rate limiting, quotas, and analytics |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **Routes vs. Firewall Rules & Manual VPCs:** Creating a VPC route alone never guarantees traffic reaches the next hop—firewall rules must also allow the packets. Manually created **custom-mode VPCs** have **no** preconfigured allow-internal firewall rules (unlike the `default` auto-mode VPC, which should be disabled via **Organization Policy**).
> - **Multi-NIC Sizing, Lifecycle & DNS Traps:** Standard vNICs are **creation-time only** (removing one requires deleting the VM; Dynamic NICs exist for sub-interfaces on supported setups). Size NVA VMs by the vNIC cap (`≤2 vCPUs` → up to `2 vNICs`; `>2 vCPUs` → `1/vCPU`, max `8`), attach each NIC to a **different pre-existing VPC** with non-overlapping CIDRs, and remember internal DNS always resolves to **`nic0`**.
> - **VPC Network Peering Setup, Isolation & Hybrid Routes:** Requires **`roles/compute.networkAdmin`** on both VPCs; 1-sided setup stays **`INACTIVE`** until both sides match (`ACTIVE`), **firewall rules are never shared**, overlapping CIDRs (including two auto-mode VPCs) are rejected, and peering is **non-transitive** (SaaS isolation). To let a peered VPC reach on-premises via Cloud VPN/Interconnect, enable bilateral **export + import custom routes** *and* configure **Cloud Router custom route advertisements** for the peered VPC's subnets—remembering that **local routes always beat peered dynamic routes**.
> - **Multi-Tier Zero-Trust Segmentation:** Always separate web, business-logic, and database tiers into dedicated subnets with non-overlapping CIDRs and per-subnet **Firewall Policies** (e.g., DB accepts traffic only from the business-logic tier) rather than flat single-subnet layouts.
> - **Network Service Tiers Trade-off (4-Step Filter):** Configurable **per workload/resource**. Pick **Premium Tier** (`99.99%` SLA, source+destination geolocation pricing) if: (1) lowest latency/performance is top priority, (2) multi-region/intercontinental traffic cannot tolerate public Internet routing, or (3) **Global Load Balancing** or **Cloud CDN** is required. Otherwise pick **Standard Tier** (`99.9%` SLA, source-only pricing, regional IPv4 with `1 VIP/region`, Cloud NAT + Regional Ext ALB / Ext Passthrough NLB). Use `gcping.com` to compare region latency.
> - **Capacity Sizing for Failover:** Provision enough **protected bandwidth** so that if an entire metro or edge availability domain fails, the remaining active links carry peak production traffic without packet drops.
> - **Troubleshooting Hybrid Routing:** If new on-prem or VPC subnets aren't reachable over VPN/Interconnect, verify **Cloud Router BGP sessions** (also the control plane for **Cloud NAT** and **Router appliance**) and confirm VPC **Dynamic Routing Mode** (`Regional` vs. `Global`) matches your multi-region topology.
> - **Build vs. Ops Trade-off:** `Direct Peering` and `Dedicated Interconnect` require procuring/managing physical colocation gear in a Google PoP; `Carrier Peering` and `Partner Interconnect` offload PoP hardware to a service provider.
> - **Cost Optimization & Delivery Governance:** Pair **Cloud CDN** (cuts origin load & egress) with **right-sizing, CUDs, and managed services**; always complete stakeholder alignment → Requirements → **HLD → LLD → BoM (CapEx/OpEx)** before provisioning production networks.
> - **Network Topology Troubleshooting:** Use **Network Topology** to inspect live or **6-week hourly snapshots** (including ephemeral resources) across `TCP/UDP/ICMP/ICMPv6/ESP/GRE`, check edge **QPS** and **p50/p95/p99 HTTP latency**, drill into Cloud Load Balancing backends to remove degraded instances, and enable **intranode visibility** for same-node GKE pod traffic.
> - **Hybrid Best Practices Quartet:** Terminate hybrid links in a dedicated hub VPC with **custom advertised routes**, maintain **two authoritative DNS systems** (private Cloud DNS + on-prem DNS), enable Cloud Load Balancing **application capacity optimization**, and expose APIs via **Apigee / API Gateway**.

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

![VPC Modes, Routing vs. Firewalls & Multi-NIC VM Architecture](./images/networking-and-hybrid/05-vpc-modes-and-multi-nic.png)
*Visual Bridge: Establishes core VPC fundamentals—comparing Auto vs. Custom mode, default isolation, and the Routes + Firewall gate alongside Multi-NIC VM architecture, vNIC quotas, and the `nic0` DNS rule.*

![VPC Network Peering & Custom Route Exchange](./images/networking-and-hybrid/06-vpc-network-peering.png)
*Visual Bridge: Bridges isolated VPCs privately over Google's backbone—detailing decentralized peering lifecycle (`INACTIVE` → `ACTIVE`), non-transitive & non-overlapping CIDR guardrails, and bilateral custom/dynamic route exchange with Cloud Router custom advertisements for on-premises reachability.*

![VPC Multi-Tier Segmentation & Network Service Tiers](./images/networking-and-hybrid/03-vpc-segmentation-and-service-tiers.png)
*Visual Bridge: Anchors foundational VPC design—showing how a single-subnet 3-VM monolith refactors into multi-region mirrored subnets with per-tier Firewall Policies, Load Balancing, and the Premium vs. Standard Network Service Tier routing split.*

```mermaid
flowchart LR
    S1{"1. Top priority =<br/>lowest latency / perf?"} -->|Yes| P["Premium Tier (Default)<br/>99.99% SLA · Global LB + Cloud CDN<br/>Source + Dest Geolocation Pricing"]
    S1 -->|No, cost-focused| S2{"2. Multi-region / intercontinental<br/>public Internet unacceptable?"}
    S2 -->|Yes| P
    S2 -->|No| S3{"3. Need Global LB<br/>or Cloud CDN?"}
    S3 -->|Yes| P
    S3 -->|No| ST["Standard Tier<br/>99.9% SLA · Regional IPv4 (1 VIP/region)<br/>Cloud NAT · Regional Ext ALB / Passthrough NLB<br/>Source-Based Pricing Only"]
```
*Visual Bridge: 4-Step Network Service Tiers Decision Flow pairing exact SLAs (`99.99%` vs. `99.9%`), global service gates (`Global LB` / `Cloud CDN`), and pricing models (`Source+Dest` vs. `Source-only`).*

![Edge Acceleration (DNS + CDN) & 99.99% SLA Interconnect Topology](./images/networking-and-hybrid/02-edge-dns-cdn-and-9999-sla.png)
*Visual Bridge: Connects the VPC and connectivity choices from Visuals 01 and 03 into two exam-critical production blueprints—end-user edge acceleration (`Cloud DNS` → ALB → `Cloud CDN`) and the exact 4-link, 2-metro `99.99% SLA` Interconnect topology.*

![Google Cloud Network Topologies, NCC & Network Topology Tool](./images/networking-and-hybrid/04-network-topologies-and-ncc.png)
*Visual Bridge: Compares enterprise Hub-and-Spoke (NCC), Mesh, Mirrored, and Gated topologies alongside the Network Topology visualization tool for live and 6-week historical troubleshooting.*

```mermaid
flowchart LR
    A["1. Stakeholders & Approvers<br/>(App, Sec, Architects, Ops, Eng Mgr, Accounting)"] --> B["2. Requirements & Inventory<br/>(Functional, Non-Functional, OpEx, Existing VPCs)"]
    B --> C["3. High-Level Design (HLD)<br/>(Core Components & Relationships)"]
    C --> D["4. Low-Level Design (LLD)<br/>(CIDRs, Devices, Security, Regions, Hybrid)"]
    D --> E["5. BoM & Cost Analysis<br/>(CapEx / OpEx, Right-Sizing, CUDs)"]
    E --> F["6. Ops & Governance<br/>(Compliance Logs, Monitoring, Automation, IR)"]
```
*Visual Bridge: Complementary end-to-end VPC Design & Delivery Workflow linking architecture decisions to governance, compliance, and CapEx/OpEx sign-off.*

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT use the `default` auto-mode VPC in production.** Auto-mode VPCs create subnets in every region with predefined IP ranges and permissive internal rules meant only for learning—disable default network creation via an **Organization Policy**, create **custom-mode VPCs** with subnets only in required regions, and explicitly define allow-internal firewall rules.
- **Do NOT assume a VPC route alone permits traffic to reach the next hop.** Routes define the path, while **Firewall Rules** control whether packets are allowed—both must permit the traffic.
- **Do NOT attempt to add or remove standard vNICs on an already-running VM, attach two NICs on the same VM to the same VPC, or use overlapping subnet CIDRs across interfaces.** Standard vNICs are **creation-time only** (deleting the VM is required to remove one; Dynamic NICs apply to sub-interfaces on supported setups), all target VPCs must pre-exist, each NIC must connect to a **different VPC**, and IP ranges must not overlap.
- **Do NOT rely on internal DNS hostnames to reach a Multi-NIC VM from another VPC if `nic0` is not in that VPC.** Internal DNS always resolves to **`nic0`**—if a VM in another VPC queries the hostname and `nic0` isn't in the querying VM's VPC, the DNS lookup fails.
- **Do NOT assume configuring VPC Network Peering on one side activates connectivity or shares firewall rules.** Single-sided peering remains **`INACTIVE`** until both VPCs configure matching peering (requiring `roles/compute.networkAdmin` on each side), and **firewall rules are never shared**—each VPC must independently allow/deny peered traffic.
- **Do NOT attempt to peer two auto-mode VPCs or any VPCs with overlapping subnet CIDR ranges.** Google Cloud rejects any operation causing a subnet prefix overlap; use **custom-mode VPCs** with unique non-overlapping CIDRs.
- **Do NOT use VPC Network Peering expecting centralized administration or transitive routing.** Peering is **decentralized** (use **Shared VPC** for centralized admin) and strictly **non-transitive** (`A↔B` and `A↔C` does not allow `B↔C`—great for SaaS tenant isolation, not for transitive hub-and-spoke transit without **NCC**).
- **Do NOT forget bilateral custom route export/import AND Cloud Router custom route advertisements when extending on-premises VPN/Interconnect reachability to a peered VPC.** One side must **export** custom routes, the other must **import** custom routes, **Cloud Router** on the hybrid VPC must advertise the peered VPC's subnets back to on-premises, and **local routes always take precedence** over dynamic routes learned via peering.
- **Do NOT place web, business-logic, and database VMs in a single flat subnet in one region.** This creates both a regional bottleneck/SPOF and weak lateral security—split into mirrored multi-region subnets with unique IP ranges, Load Balancing, and per-subnet Firewall Policies (DB accepting only app-tier traffic).
- **Do NOT pick Standard Network Service Tier when the workload requires Global Load Balancing, Cloud CDN, a `99.99%` network SLA, or private-backbone intercontinental routing** (Standard Tier is `99.9%` SLA, regional external IPv4 only with `1 VIP/region`, and supports only Cloud NAT, regional External ALB, and External Passthrough NLB)—and conversely, **do NOT default to Premium Tier** when the prompt explicitly asks to cut egress cost (`source-based pricing`) on a regional workload where public ISP transit is acceptable.
- **Do NOT use Direct Peering or Carrier Peering for private VPC traffic or mission-critical SLAs.** Peering only reaches public-IP Google services (like Google Workspace) and carries **no Google SLA**—use Dedicated or Partner Interconnect instead.
- **Do NOT pick Dedicated Interconnect when the prompt specifies `<10 Gbps` bandwidth or no colocation/PoP presence.** Dedicated Interconnect starts at 10 Gbps and requires PoP router access—choose **Partner Interconnect** instead.
- **Do NOT assume Dedicated/Partner Interconnect is IPsec-encrypted by default.** If compliance demands encrypted traffic over dedicated links, layer **Cloud VPN (HA VPN) over Cloud Interconnect** (or MACsec).
- **Do NOT rely on a single Interconnect link (or 2 links in 1 metro) when the prompt demands a 99.99% SLA.** You must span **2 metros × 2 edge availability domains (4 links)** with **Global Dynamic Routing**.
- **Do NOT confuse Google Public DNS (`8.8.8.8`) with Cloud DNS:** `8.8.8.8` is a free public recursive resolver; **Cloud DNS** is Google Cloud's programmable, authoritative managed DNS service for hosting your domains and private zones.
- **Do NOT rip out a contracted third-party CDN unnecessarily:** If a business requirement mandates keeping an existing 3rd-party CDN, use **CDN Interconnect** rather than forcing a migration to Cloud CDN.
- **Do NOT jump straight to Low-Level Design (IP schemes/device configs) without stakeholder alignment, HLD, and BoM/CapEx-OpEx analysis.** Missing security, accounting, or existing-network inventory causes costly rework and compliance failures.
- **Do NOT assume VPC Network Peering alone provides transitive hub-and-spoke routing.** Peering is non-transitive on its own—use **Network Connectivity Center (NCC)** for managed hub-and-spoke transit or configure a dedicated hybrid hub VPC with **custom advertised routes** appropriately.
- **Do NOT assign overlapping IP CIDR ranges across NCC hub and spoke VPCs.** Non-overlapping CIDRs are mandatory (PUPI is supported; avoid assuming legacy hybrid-spoke IPv6 support without verifying current NCC dual-stack limits).
- **Do NOT expect Network Topology to display same-node GKE pod-to-pod traffic by default.** You must enable **intranode visibility** on the GKE cluster to capture intra-node pod traffic.
- **Do NOT collapse on-premises and private GCP DNS into one single authoritative system.** Best practice for hybrid environments is maintaining **two authoritative DNS systems**—private Cloud DNS for Google Cloud and existing on-premises DNS servers for on-premises resources.

## 6. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** *Low-latency global media streaming + legacy on-prem archive ingestion* → `Premium Tier` + `Cloud CDN` (or `CDN Interconnect` for existing broadcast CDN contracts) + `Dedicated`/`Partner Interconnect`.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Absorb seasonal product-catalog traffic spikes + isolate multi-tier e-commerce & bridge legacy on-prem DBs* → Multi-region mirrored subnets with per-tier `Firewall Policies`, `Cloud Load Balancing`, `Cloud DNS` + `Cloud CDN` at the edge, paired with `Partner`/`Dedicated Interconnect` (and `Cloud VPN` backup).
- **[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf):** *HIPAA-compliant, ultra-high-availability private hybrid connectivity + strict regulatory segregation* → Segmented VPC subnets with strict `Firewall Policies` & compliance logging + `Dedicated`/`Partner Interconnect` at **99.99% SLA** layered with encryption (`Cloud VPN` / HA VPN over Interconnect).
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *Connect globally distributed plants, dealer networks, and multicloud engineering* → `Partner`/`Dedicated Interconnect` + `Cross-Cloud Interconnect` with `Cloud Router` BGP and `Premium Tier` global routing.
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

<details>
<summary><strong>Q5:</strong> A financial app currently runs web, business-logic, and database VMs in a single subnet in one region, causing bottlenecks and audit findings for weak lateral isolation. How should you redesign the VPC?</summary>

**Answer:** **Multi-Tier & Multi-Region VPC Segmentation** — Split into separate mirrored regional subnets (web, business logic, DB) with unique non-overlapping IP ranges, front with **Cloud Load Balancing**, and enforce per-subnet **Firewall Policies + IAM** so the DB subnet accepts traffic exclusively from the business-logic tier.
</details>

<details>
<summary><strong>Q6:</strong> A regional analytics portal serves users in a single country, does not require global load balancing, Cloud CDN, or ultra-low latency, and finance wants to reduce internet egress costs. Which Network Service Tier should you configure?</summary>

**Answer:** **Standard Tier** (`99.9%` SLA, regional external IPv4 with `1 VIP/region`) — Routes traffic over public ISP transit near the workload region with lower **source-based pricing**; reserve **Premium Tier** (`99.99%` SLA, source+destination geolocation pricing) for Global Load Balancing, **Cloud CDN**, intercontinental backbone routing, or lowest latency.
</details>

<details>
<summary><strong>Q7:</strong> An enterprise is connecting dozens of spoke VPCs and on-premises branches (via HA VPN, Cloud Interconnect, and a third-party SD-WAN Router Appliance VM) and needs centralized routing/policy without manually managing non-transitive peering meshes. What should they use, and what IP constraint must they verify?</summary>

**Answer:** **Network Connectivity Center (NCC)** with **VPC spokes** and **Hybrid spokes** (including **Router Appliance VMs**) — Provides managed hub-and-spoke orchestration and automated provisioning; all hub and spoke VPC IP ranges must **not overlap** (PUPI is supported).
</details>

<details>
<summary><strong>Q8:</strong> Users report intermittent HTTP latency spikes over the past 3 weeks on a GKE-backed global application, and engineers also need to see same-node pod-to-pod traffic. Which tool and setting should you use?</summary>

**Answer:** **Network Topology** (with **GKE intranode visibility** enabled) — Retains **6 weeks** of **hourly snapshots** (including ephemeral pods/VMs), surfaces edge **QPS** and **p50/p95/p99 HTTP request latency** to isolate degraded Cloud Load Balancing backend instances, and requires **intranode visibility** for same-node pod-to-pod traffic.
</details>

<details>
<summary><strong>Q9:</strong> You need to deploy a third-party IDS/IPS Network Virtual Appliance (NVA) VM that inspects traffic across 4 separate VPCs (untrusted internet, on-prem VPN, internal app, and management plane). What minimum vCPU count is required, and what happens if a VM in the internal app VPC queries the NVA's internal DNS hostname while `nic0` is in the management VPC?</summary>

**Answer:** **Minimum 4 vCPUs** (`>2 vCPUs` gives `1 vNIC per vCPU`, capped at `8`; all 4 VPCs must pre-exist with non-overlapping CIDRs, configured at VM creation). The internal DNS query **fails** because internal DNS always resolves a VM's hostname to **`nic0`**, which is not in the querying VM's VPC.
</details>

<details>
<summary><strong>Q10:</strong> Your team creates a new production custom-mode VPC with two regional subnets and verifies the system-generated inter-subnet routes exist, yet VMs in Subnet A cannot ping or reach VMs in Subnet B over internal IPs. Why, and how do you enforce custom-mode VPCs across all new projects?</summary>

**Answer:** **Manually created custom-mode VPCs have no preconfigured allow-internal firewall rules**—a route alone does not pass traffic without an explicit allow firewall rule. To prevent teams from using the `default` auto-mode VPC in new projects, disable default network creation via an **Organization Policy**.
</details>

<details>
<summary><strong>Q11:</strong> A cost-conscious team deploys a static media website in a single region and wants to switch to Standard Network Service Tier to save on egress, while keeping **Cloud CDN** enabled on its External Application Load Balancer. Will this work?</summary>

**Answer:** **No — they must use Premium Tier.** Standard Tier supports only foundational regional services (`Cloud NAT`, regional External ALB, External Passthrough NLB) with a `99.9%` SLA and does **not** support **Cloud CDN** or **Global Load Balancing**; keep this workload on **Premium Tier** (`99.99%` SLA) and apply Standard Tier only to other regional resources that don't require Cloud CDN or Global LB.
</details>

<details>
<summary><strong>Q12:</strong> A SaaS provider peers its producer VPC A with Customer B's VPC and Customer C's VPC across separate organizations so each customer retains full administrative control over its own firewall rules. Can Customer B's VMs reach Customer C's VMs via VPC A, and why might a newly configured peering show `INACTIVE`?</summary>

**Answer:** **No — VPC Network Peering is strictly non-transitive**, so Customer B cannot reach Customer C through VPC A (providing built-in SaaS isolation), and firewall rules are never shared across peers. A peering stays **`INACTIVE`** until **both** sides independently configure matching peering (using `roles/compute.networkAdmin` on each VPC, target VPC name, and target Project ID) with **non-overlapping subnet CIDRs**; once both sides match, it becomes **`ACTIVE`** and automatically exchanges subnet routes.
</details>

<details>
<summary><strong>Q13:</strong> VPC A connects to an on-premises data center via Cloud Interconnect and Cloud Router. You peer VPC B to VPC A so GKE workloads in VPC B can reach on-premises servers privately, and you enable **export custom routes** on VPC A. Traffic still fails in both directions. What two steps are missing, and what happens if VPC B already has a local route matching an on-premises destination?</summary>

**Answer:** You must (1) enable **import custom routes** on **VPC B** (custom/dynamic route exchange requires explicit bilateral consent) and (2) configure **Cloud Router custom route advertisements** on **VPC A** so Cloud Router announces VPC B's subnet ranges back to on-premises. If VPC B has a **local route** for the same destination, **the local route always takes precedence** over dynamic routes learned through VPC Network Peering.
</details>
