---
title: Architect Reference Links
order: 1
tags: [references, locations, zones, regions, networking, architecture, topologies, well-architected-framework, cloud-architecture-center, organization, resource-hierarchy, iam, service-accounts, ai-ml, genai, ai-agents, adk, cloud-tpu, bigquery-ml]
summary: Curated Google Cloud documentation, global infrastructure maps, and official training PDFs for Cloud Architects.
---

# Architect Reference Links

Curated official Google Cloud references, global infrastructure locations, and architecture/topology training decks for quick lookup during PCA study and real-world design.

## Zones and Regions

- [Google Cloud Global Locations — Regions & Zones (`cloud.google.com/about/locations`)](https://cloud.google.com/about/locations) — Interactive map and reference table of all Google Cloud regions, zones, multi-regions, and service availability.

## Network Architecture & Topology

### Fundamentals Course Resources

- [01 — VPC Networking Fundamentals (Google Cloud Training PDF)](https://storage.googleapis.com/cloud-training/gcpnet/v3.0/student/01_%20VPC%20Networking%20Fundamentals_ILT.pdf) — Official Google Cloud Networking ILT deck covering VPC networks, subnets, IP addressing, routes, and firewall fundamentals.
- [02 — Sharing VPC Networks (Google Cloud Training PDF)](https://storage.googleapis.com/cloud-training/gcpnet/v3.0/student/02_Sharing%20VPC%20Networks_ILT.pdf) — Official Google Cloud Networking ILT deck covering Shared VPC, VPC Network Peering, and cross-project network sharing patterns.
- [03 — Network Monitoring and Logging (Google Cloud Training PDF)](https://storage.googleapis.com/cloud-training/gcpnet/v3.0/student/03_Network%20Monitoring%20and%20Logging_ILT.pdf) — Official Google Cloud Networking ILT deck covering VPC Flow Logs, Firewall Rules Logging, Packet Mirroring, and Network Intelligence Center.

### Architecture & Topology

- [06 — Introduction to Network Architecture (Google Cloud Training PDF)](https://storage.googleapis.com/cloud-training/gcpnet/v3.0/student/06_Introduction%20to%20Network%20Architecture_ILT.pdf) — Official Google Cloud Networking ILT deck covering VPC design fundamentals and core network architecture patterns.
- [07 — Network Topologies (Google Cloud Training PDF)](https://storage.googleapis.com/cloud-training/gcpnet/v3.0/student/07%20Network%20Topologies_ILT.pdf) — Official Google Cloud Networking ILT deck covering hub-and-spoke, multi-VPC, hybrid connectivity, and enterprise network topologies.

## Google Cloud Well-Architected Framework

- [Cloud Architecture Center (`docs.cloud.google.com/architecture`)](https://docs.cloud.google.com/architecture?hl=en) — Official Google Cloud hub for reference architectures, design guides, blueprints, and best practices across cloud workloads.
- [Google Cloud Well-Architected Framework (`docs.cloud.google.com/architecture/framework`)](https://docs.cloud.google.com/architecture/framework) — Official Google Cloud architectural blueprint covering the 6 pillars (Operational Excellence, Security/Privacy/Compliance, Reliability, Cost Optimization, Performance Optimization, Sustainability) and design principles.

## Setting Up Google Cloud for an Organization

- [Overview Videos for GCP Services (YouTube Playlist)](https://www.youtube.com/playlist?list=PLIivdWyY5sqK5zce0-fd1Vam7oPY-s_8X) — Official playlist of concise overview videos introducing core Google Cloud services.
- [How to Start with GCP as an Organization](https://www.youtube.com/watch?v=04xtKFwvYMc) — Walkthrough of initial enterprise onboarding and foundational setup steps for organizations adopting Google Cloud.
- [Organizations and Resource Hierarchy (Design Resource Hierarchy)](https://www.youtube.com/watch?v=jJOZUQTwdLk) — Guidance on structuring Google Cloud organizations, folders, and projects to match company governance and billing boundaries.
- [IAM — Creating IAM Policies](https://www.youtube.com/watch?v=jdJ0nS44gYY) — Overview of Identity and Access Management (IAM) roles, principals, and policy design across the resource hierarchy.
- [What Are Service Accounts?](https://www.youtube.com/watch?v=xXk1YlkKW_k&list=PLIivdWyY5sqIlPnZ7cvkg2Ck-8ZZ8TA5t&index=3) — Introduction to Google Cloud service accounts for non-human workload authentication and authorization.
- [Creating, Managing, and Retiring Service Accounts](https://www.youtube.com/watch?v=2TdLmI3G5Rc&list=PLIivdWyY5sqIlPnZ7cvkg2Ck-8ZZ8TA5t&index=3) — Best practices for the full lifecycle of service accounts, including creation, key management, and safe retirement.
- [Deep Dive: GCP Resource Organization and Access Management](https://www.youtube.com/watch?v=tNG4RUpBUso) — In-depth session on enterprise resource hierarchy design, IAM inheritance, and access governance.
- [Cloud Networking 101](https://www.youtube.com/watch?v=0hN-dyOV10c) — Foundational overview of Google Cloud networking concepts, VPCs, and connectivity.
- [Networking Between GCP Data Centers](https://www.youtube.com/watch?v=2R-UVdw6thI) — Explanation of how Google's global private fiber network routes traffic between Google Cloud data centers.

## AI Foundations in Google Cloud

- [Google Cloud Products: Overall, AI and Machine Learning](https://cloud.google.com/products/ai?hl=en) — Official overview of Google Cloud's AI, ML, and Generative AI product portfolio.
- [Google's AI Principles](https://ai.google/principles/) — Responsible AI principles guiding bold innovation, responsible development/deployment, and collaborative progress.
- [Cloud TPUs](https://cloud.google.com/tpu?hl=en) — Google's domain-specific Tensor Processing Units built for high-speed, energy-efficient ML matrix multiplication.
- [AI and ML in BigQuery: Introduction](https://docs.cloud.google.com/bigquery/docs/bqml-introduction?hl=en) — Official BigQuery ML guide covering in-warehouse SQL model creation, evaluation, and prediction.
- [BigQuery GoogleSQL Query Syntax](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax?hl=en) — Official BigQuery SQL reference for data preparation, `JOIN`s, and ML queries.
- [Google Models](https://docs.cloud.google.com/gemini/platform/models/google-models) — Official catalog and reference for Google's foundation models (Gemini, Imagen, Veo, and specialized models) on Google Cloud.

### Agents & Generative AI on Google Cloud

- [Agents Whitepaper (Kaggle)](https://www.kaggle.com/whitepaper-agents) — Google's companion guide on AI agent architectures, tools, and orchestration loops.
- **Generative AI on Agent Platform** *(URL pending)* — Overview of Generative AI capabilities on Gemini Enterprise Agent Platform.
- [Google AI Models](https://docs.cloud.google.com/gemini/platform/models#overview-of-generative-ai-on-vertex-ai) — Overview of Generative AI models on Google Cloud / Vertex AI.
- [Gemini Enterprise](https://docs.cloud.google.com/gemini/platform/models#overview-of-generative-ai-on-vertex-ai) — Enterprise Gen AI workspace and agent platform documentation.
- [Introduction to Prompting](https://docs.cloud.google.com/gemini/platform/models/prompts/introduction-prompt-design) — Official Google Cloud guide to prompt design, structure, and iteration best practices.
- [AI and Machine Learning Solutions](https://cloud.google.com/solutions/ai?hl=en) — Reference architectures and industry solutions for AI and ML on Google Cloud.
- [Agent Development Kit (ADK): Quickstart and Tutorials](https://adk.dev/) — Pro-code framework documentation, quickstarts, and multi-agent tutorials.

### Google Research Papers

- [Attention Is All You Need: The Transformer Paper](https://www.skills.google/paths/12/course_templates/593/video/647926) — Foundational 2017 Google research paper introducing the Transformer architecture.
- [Agents: Google Whitepaper (PDF)](https://drive.google.com/file/d/1W8EnoPXRLTQesfjvb-b3Zj-dnBf1f--n/view) — Official Google whitepaper on AI agents, core components, and agentic systems.

### Future Learning Prospects

- [Create Embeddings, Vector Search, and RAG with BigQuery](https://www.skills.google/course_templates/1210) — Google Skills course on building end-to-end RAG pipelines using embeddings, vector search, and Gemini directly in BigQuery.
- [Vector Search and Embeddings](https://www.skills.google/course_templates/939) — Google Skills course covering text embeddings, Vertex AI / Gemini Enterprise Agent Platform Vector Search, grounded agents, and hybrid search.
