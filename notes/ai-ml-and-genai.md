---
title: AI, ML & Generative AI on Google Cloud
domain: AI, ML & Generative AI
order: 6
examWeight: High
tags: [ai-ml, genai, bigquery-ml, gemini, veo, imagen, ai-agents, automl, pretrained-apis, vertex-ai, looker, ai-architecture, multimodal]
groundedIn: [NotebookLM, Official GCP Docs]
summary: Progressive PCA guide to Google Cloud's 3-layer AI architecture, predictive/generative/agentic AI, the no-code to code-based spectrum, cross-service AI application pipelines, and the end-to-end AI workflow.
---

# AI, ML & Generative AI on Google Cloud

## 1. TL;DR, Exam Signals & Hard Numbers

> [!TIP]
> **PCA Shortcut:** Start with the **least operational overhead** that solves the problem: ready-made ML tasks → **Pretrained APIs** (low-code); structured data already in BigQuery → **BigQuery ML** (SQL); custom datasets with minimal coding → **AutoML (Vertex AI)** or **Gemini Enterprise / Agent Builder** (no-code); bespoke model architectures → **Custom Training (Vertex AI)**; multimodal ingestion & reasoning → **Gemini** (plus **Imagen** for images, **Veo** for video); autonomous action-taking → **AI Agents**; real-time operational KPI dashboards → **Looker**.

- **Forecasting, classification, or predicting outcomes from historical data (sales, traffic, churn, segmentation)** → **Predictive AI (Traditional / Discriminative AI)**
- **SQL analysts building predictive ML models directly where structured data lives (zero data movement)** → **BigQuery ML**
- **Common ML capabilities via API calls without training a custom model** → **Pretrained APIs** *(Low-Code)*
- **Custom ML or enterprise AI agent apps with minimal/no code** → **AutoML (Vertex AI)** / **Gemini Enterprise & Vertex AI Agent Builder** *(No-Code)*
- **Managed ML development platform, notebook-based code customization & custom training** → **Vertex AI / Gemini Enterprise Agent Platform** *(Code-Based)*
- **Multimodal data acquisition (text, image, video), summarization & general-purpose content generation** → **Gemini Multimodal**
- **Specialized image generation** → **Imagen** · **Specialized video generation** → **Veo**
- **Structured prediction + interactive exploration or personalized content** → **Hybrid AI Pattern** *(chain Predictive AI output directly as prompt input to Generative AI)*
- **Autonomous assistants integrating with downstream apps to execute decisions (rerouting, campaigns, BI queries)** → **AI Agents (Agentic AI)**
- **Real-time operational KPI dashboards & BI visualization on top of AI/analytics outputs** → **Looker**

### Key Decision Cutoffs & Cheat Strip

| Architectural Axis | Exact PCA Selection Rule | Why It Matters on PCA |
| --- | --- | --- |
| **3-Layer AI Architecture** | **Layer 1 Infrastructure** (Compute/Networking/Storage/Data) → **Layer 2 AI Development** (Vertex AI / Agent Platform, Gemini, BQML for devs/engineers/data scientists) → **Layer 3 Applications & Solutions** (turnkey apps for business users/analysts) | Maps services and target personas across full-stack enterprise AI designs |
| **AI Paradigm & Hybrid Split** | **Predictive (Discriminative)** (analyze & predict) · **Generative** (summarize, create multimodal content) · **Hybrid** (Predictive output → GenAI prompt) · **Agentic** (take actions) | Prevents using an LLM alone for tabular forecasting or missing Predictive → GenAI chaining |
| **Development Effort Ladder** | **No-Code** (AutoML / Gemini Enterprise) → **Low-Code** (Pretrained APIs) → **Code-Based** (BigQuery ML SQL / Custom Training) | PCA favors the simplest managed option unless custom code or SQL-in-warehouse is required |
| **Foundation Model Routing** | **Gemini** (multimodal general-purpose) · **Imagen** (images) · **Veo** (video) | Eliminates wrong-modality distractors in GenAI design questions |
| **End-to-End AI Lifecycle & App Pipeline** | **Dev Workflow:** `Data Prep` → `Model Dev` → `Model Serving` · **App Pipeline:** `Multimodal Input` → `Prediction & Generation` → `Visual Output` | Anchors MLOps, cross-service data-to-AI pipelines, and real-time BI reporting questions |

![AI, ML & Generative AI Development Spectrum on Google Cloud](./images/ai-ml-and-genai/01-ai-ml-genai-spectrum.png)
*Visual Bridge: Anchors Google Cloud's AI/ML paradigms (Predictive, Generative, Agentic), foundation models (Gemini, Imagen, Veo), no-code to code-based options, and the 3-stage AI workflow on one page.*

## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)

> [!NOTE]
> **Study Mode Section (Auto-Hidden in Exam Mode `E`):** Start here when learning or revisiting this domain. Covers "what is what" from AI fundamentals upward, plus detailed service notes synthesized from your study material. Press **`E`** anytime to hide this section and view the pure pre-exam quick refresher.

### 2A. Core Building Blocks (What Is What)

| Concept / Service | 1-Line Definition & Role | Progressive Layer |
| --- | --- | --- |
| **Google Cloud AI Heritage & Responsible AI** | Production-proven AI stack (Search, Maps, Workspace + Gemini/Vertex AI/Gemini Notebook) guided by **Responsible AI** (bold innovation, responsible development/deployment, collaborative progress). | Foundation |
| **Google Cloud 3-Layer AI Architecture** | End-to-end stack from **Layer 1: AI Infrastructure** (compute/networking/storage/data) → **Layer 2: AI Development** (devs/engineers/data scientists) → **Layer 3: Applications & Solutions** (business users/analysts). | Foundation |
| **Predictive (Discriminative) vs. Generative AI** | Predictive AI learns from historical data to classify/forecast; Generative AI summarizes, uncovers correlations, and creates new multimodal content mirroring training patterns. | Foundation |
| **AI Infrastructure & Fundamentals** | Underlying Google Cloud compute, networking, storage, data, and AI product foundation establishing how AI works ("why before the how"). | Foundation |
| **BigQuery & BigQuery ML** | Cloud data warehouse and SQL-based ML engine bridging data and AI directly where structured data resides. | Foundation |
| **Pretrained APIs** | Low-code, ready-made Google Cloud ML capabilities integrated via API calls without training custom models. | Foundation |
| **Foundation Models (Gemini, Imagen, Veo)** | Core Google Cloud generative models: **Gemini** (multimodal acquisition/reasoning/generation), **Imagen** (image generation), and **Veo** (video generation). | Intermediate |
| **Prompt Engineering & Multimodality** | Core GenAI techniques: crafting inputs to steer model outputs (**Prompt Engineering**) and ingesting/generating across text, images, and video (**Multimodality**). | Intermediate |
| **No-Code AI Solutions** | **AutoML** (hosted under Vertex AI) and **Gemini Enterprise / Vertex AI Agent Builder** for building AI apps and models without writing code. | Intermediate |
| **Vertex AI / Gemini Enterprise Agent Platform** | Unified end-to-end ML/AI development platform with foundational models, notebooks, deployment pipelines, BigQuery integration, custom training, and **AI code assistants** (explain, generate, debug code). | Intermediate |
| **Looker** | Business Intelligence (BI) and visualization layer displaying real-time operational KPIs and executive dashboards on top of AI/analytics outputs. | Intermediate |
| **Hybrid AI Pattern (Predictive + Generative)** | Architecture pattern that chains **Predictive AI** outputs (e.g., churn scores, customer segments) directly into **Generative AI** prompts (e.g., sales chatbot, personalized campaigns). | Advanced |
| **AI Agents (Agentic AI)** | Autonomous assistants integrating with external/downstream applications to execute automated decisions (e.g., updating routes, triggering campaigns, querying BI tools). | Advanced |
| **End-to-End AI Workflows & App Pipelines** | Standard dev lifecycle (**Data Preparation** → **Model Development** → **Model Serving**) and app pipeline (**Multimodal Input** → **Prediction & Generation** → **Visual Output**). | Advanced |

### 2B. How the Pieces Fit Together (Basics → Advanced)

1. **Understand the 3-Layer AI Stack & Responsible AI ("Why Before the How"):** Google Cloud's AI architecture builds upward from **Layer 1: AI Infrastructure** (compute, networking, storage, data tools) → **Layer 2: AI Development** (Vertex AI / Agent Platform, Gemini, BigQuery ML, notebooks & AI code assistants for developers/engineers/data scientists) → **Layer 3: Applications & Solutions** (out-of-the-box apps letting non-technical business users and analysts prototype rapidly), all anchored in Google's **Responsible AI principles**.
2. **Match Paradigm to Business Outcome (Intermediate):** Use **Predictive (Discriminative) AI** for historical classification/forecasting (sales, traffic, churn, segmentation) and **Generative AI** (**Gemini Multimodal**, **Imagen**, **Veo**) for summarization, multimodal content creation, chatbots, and campaign automation—guided by **Prompt Engineering**.
3. **Chain Hybrid AI & Operationalize End-to-End (Advanced):** Choose the lowest-effort build option (**No-Code → Low-Code → Code-Based**), chain **Predictive AI outputs as prompt inputs to Generative AI** (e.g., churn scores → sales chatbot; segments → personalized content), add **AI Agents** for downstream actions and **Looker** for real-time KPIs, and ship via **Data Preparation → Model Development → Model Serving**.

### 2C. Detailed Service Breakdowns (Study Reference)

- **Why Google Cloud for AI & 3-Layer AI Architecture (Foundation):**
  - *Heritage & Responsible AI:* Combines production-proven AI heritage (**Google Search, Google Maps, Workspace**), GenAI/ML innovation (**Gemini, Vertex AI / Agent Platform, Gemini Notebook**), and **Responsible AI principles** (*bold innovation, responsible development/deployment, collaborative progress*).
  - *Layer 1 — AI Infrastructure (Foundation):* Advanced compute, networking, and storage technologies paired with data tools forming the scalable base for all predictive and generative AI workloads.
  - *Layer 2 — AI Development Layer:* Unified end-to-end AI development environment (**Vertex AI / Vertex AI Agent Builder** / Agent Platform) built for **developers, engineers, and data scientists**—powered by foundational models (e.g., Gemini), streamlined deployment pipelines, **AI code assistants** (explain, generate, debug code), and seamless integration with **BigQuery / BigQuery ML** for a unified data-to-AI workflow.
  - *Layer 3 — Applications & Solutions (Top Layer):* Out-of-the-box AI applications and tools enabling **non-technical business users and analysts** to rapidly prototype ideas and run automated workflows without building custom models.
- **Predictive (Traditional / Discriminative) AI vs. Generative AI & Hybrid Chaining (Foundation → Advanced):**
  - *Predictive AI (Traditional / Discriminative AI):* Learns from existing/historical data to classify information or predict future outcomes based on historical patterns (*analyzes and predicts*). Best fit: **sales forecasting, traffic prediction for route optimization, customer churn forecasting, and customer segmentation**.
  - *Generative AI:* Goes beyond analysis to summarize, uncover complex correlations, take action, and generate new multimodal content (text, images, video) mirroring training data patterns. Best fit: **customer response generation, marketing campaign automation, chatbots, and personalized content creation**.
  - *Hybrid AI Pattern (Predictive + Generative Chaining):* Feed structured Predictive AI outputs directly into a Generative AI prompt when business outcomes require both forecasting and interactive/personalized content:
    - Predict **customer churn** (Predictive AI) → power a **sales-team chatbot** to explore those churn predictions (Generative AI).
    - Identify **customer segments** (Predictive AI) → generate **personalized marketing content** per segment (Generative AI).
- **AI Foundations & BigQuery ML (Foundation):**
  - *Course Scope & Mindset:* Spans both **predictive AI** and **generative AI**, progressing from core infrastructure fundamentals ("why before the how") to building and deploying intelligent systems.
  - *BigQuery & BigQuery ML:* Cloud data warehousing, analytics, and hands-on SQL-based ML letting data analysts and engineers build and run models directly inside **BigQuery** where structured data already lives—avoiding data export pipelines and external ML cluster management.
- **Generative AI & Foundation Models (Intermediate):**
  - *Core Models:* **Gemini Multimodal** handles multimodal data acquisition (text, image, video) and general-purpose generation/reasoning; **Imagen** specializes in image generation; **Veo** specializes in video generation.
  - *Core Techniques:* **Prompt Engineering** crafts structured instructions/inputs to guide and optimize model outputs; **Multimodality** enables models to process and generate across multiple data types (text, images, video, etc.) seamlessly.
- **AI Development Options — No-Code to Code-Based (Intermediate → Advanced):**
  - *No-Code Solutions:* **Gemini Enterprise app** and **Agent Platform AutoML** enable building AI solutions without writing code *(Note: on current Google Cloud, AutoML is hosted under **Vertex AI**, and enterprise agent apps are built with **Gemini Enterprise / Vertex AI Agent Builder**)*.
  - *Low-Code Solutions:* **Pretrained APIs** allow developers to integrate ready-made Google Cloud ML capabilities via simple API calls without gathering training datasets or training custom models.
  - *Code-Based Solutions:* Provide full control for custom workloads through **BigQuery ML** (SQL-based development on structured BigQuery data) and **Vertex AI / Gemini Enterprise Agent Platform** (notebook-based code customization, AI code assistants, and custom model training—note that PCA exam blueprints and docs still commonly reference the core ML platform as **Vertex AI** alongside newer Gemini Enterprise / Agent Platform branding).
- **AI Agents & Looker Integration (Advanced):**
  - *AI Agents (Agentic AI):* Go beyond content generation to integrate with external/downstream applications and execute automated decisions (e.g., dynamically updating routes, triggering marketing campaigns, querying BI tools).
  - *Looker:* BI and visualization layer displaying real-time operational KPIs (e.g., revenue, operating margin, per-unit performance) and city/fleet dashboards.
- **End-to-End AI Workflows & Reference Use Case — Coffee on Wheels / Data Beans (Advanced):**
  - *3-Stage Dev Lifecycle:* **Data Preparation** (gather, clean, format) → **Model Development** (select, train, tune) → **Model Serving** (deploy to endpoints for live inference/predictions).
  - *3-Stage AI App Pipeline:* **Multimodal Input** (text customer reviews + image product photos + real-time street-view video) → **Prediction & Generation** (predictive forecasting/route optimization + generative campaigns/recommendations/reports) → **Visual Output** (real-time **Looker** dashboards + exportable reports such as Google Slides).
  - *Coffee on Wheels (Data Beans) Reference Architecture (London, New York, San Francisco, Tokyo):* Combines data analytics, predictive AI, and generative AI to solve three operational challenges:
    1. *Location selection & route optimization:* Predicts high-demand truck placement and dynamically reroutes based on weather forecasts (e.g., covered areas during low temperatures) and city events (e.g., avoiding football game congestion).
    2. *Sales forecasting & real-time monitoring:* Tracks city/truck-level revenue, operating margin, truck count, revenue per truck, customer loyalty, street view, and underperforming menu items in real time.
    3. *Marketing campaign automation:* Generates new menu item suggestions, creates multimodal (text + image) campaigns, dispatches targeted emails, and exports operational reports (e.g., to Google Slides).

## 3. Decision Matrices & Trade-Offs (Basics → Advanced)

### 3A. AI Development Options Spectrum (No-Code → Low-Code → Code-Based)

| Development Tier | Google Cloud Options | Ideal Workloads & Team Persona | Build vs. Control Trade-Off | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **No-Code** | **AutoML (Vertex AI)** · **Gemini Enterprise / Vertex AI Agent Builder** | Domain experts / business teams building custom-data models or enterprise AI apps without writing ML code | Fastest time-to-value; minimal code; abstracted training & hosting | Current GCP hosts AutoML inside **Vertex AI** and enterprise agents in **Gemini Enterprise / Vertex AI Agent Builder** |
| **Low-Code** | **Pretrained APIs** | App developers needing standard ML tasks (vision, speech, translation, NLP) via REST/SDK calls | Zero model training or dataset curation; limited to pretrained tasks | Default PCA answer when the prompt says *"minimal effort / no ML expertise / standard task"* |
| **Code-Based (SQL)** | **BigQuery ML** | SQL analysts & data engineers running ML directly on structured tables in **BigQuery** | No data movement out of BigQuery; constrained to SQL-supported models | Pick immediately when data is already in **BigQuery** and the team knows **SQL** (not Python/ML frameworks) |
| **Code-Based (Custom)** | **Custom Training (Vertex AI Custom Training)** | ML engineers needing bespoke model architectures, custom code, and fine-grained training control | Maximum flexibility & customization; highest engineering/MLOps effort | Only pick when Pretrained APIs, AutoML, and BigQuery ML cannot meet custom architecture requirements |

### 3B. AI Paradigms & Foundation Models Selection Matrix

| Paradigm / Model | Primary Purpose | Modalities & Capabilities | Typical Enterprise Use Cases | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Predictive AI** *(Traditional / Discriminative)* | Learn from historical data to classify or predict future outcomes (*analyzes & predicts*) | Tabular/structured data (e.g., BigQuery ML, AutoML, Custom Training) | Sales forecasting, traffic prediction/route optimization, customer churn forecasting, customer segmentation | Do not reach for an LLM alone when a lightweight tabular **BigQuery ML** model solves the problem |
| **Gemini** *(Generative AI)* | Summarize, uncover correlations & generate general-purpose multimodal content | Multimodal input/output (text, images, video, code) mirroring training patterns | Customer response generation, chatbots, summarization, multimodal analysis | Default Google Cloud foundation model for reasoning and **multimodal** tasks |
| **Imagen & Veo** *(Generative AI)* | Specialized visual media generation | **Imagen** → image generation · **Veo** → video generation | Marketing assets, creative production, visual prototyping | Pick **Imagen** specifically for images and **Veo** specifically for video |
| **Hybrid AI** *(Predictive → Generative)* | Chain structured predictions directly into GenAI prompts | Combines tabular ML outputs with LLM/multimodal generation | Churn scores → sales chatbot; customer segments → personalized marketing content | Exam signal: *"forecast/segment AND generate personalized content or chatbot exploration"* |
| **AI Agents** *(Agentic AI)* | Autonomous assistants that take actions on a user's behalf | Combines foundation models with action execution across systems | Enterprise workflow automation, dynamic rerouting, self-service transactions | Exam signal: *"go beyond content generation"* or *"actively take actions"* → **AI Agents** |

### 3C. Cross-Service Product Fit in the Google Cloud AI Stack

| GCP Product / Service | AI Stack Layer | Role in End-to-End AI App Pipeline | Example Capability (Coffee on Wheels) | Exam Pro Tips |
| --- | --- | --- | --- | --- |
| **Gemini Multimodal** | Development Platforms | Multimodal data acquisition & generative content creation | Ingests text reviews, product photos, street-view video; generates campaigns & menu ideas | Handles **mixed modalities** (text + image + video) in a single model family |
| **BigQuery & BigQuery ML** | Infrastructure / Dev Platforms | Cloud data warehousing, analytics & in-warehouse predictive ML | Bridges data directly to AI for city/truck sales forecasting & route demand prediction | Zero data movement from warehouse to ML; ideal bridge between analytics and predictive AI |
| **Vertex AI / Gemini Enterprise Agent Platform** | Development Platforms | Managed ML platform, notebook-based code customization & AI code assistants | Custom model development, tuning, and AI-assisted code explanation/generation/debugging | PCA exam blueprints & docs still commonly use **Vertex AI** alongside newer Agent Platform branding |
| **AI Agents** | Applications & Solutions | Autonomous downstream execution & external app integration | Dynamically updates truck routes, triggers targeted email campaigns, queries BI tools | Pick when the system must **trigger external actions**, not just generate text or predictions |
| **Looker** | Applications & Solutions | Real-time BI dashboards & operational KPI visualization | Displays city/truck revenue, operating margin, truck count, revenue/truck & underperforming items | Use **Looker** for governed real-time operational dashboards and executive reporting |

### Key Sub-Concepts & Exam Pro Tips

> [!IMPORTANT]
> **Exam Pro Tips (Slide-Style Rapid Recall):**
> - **AI Approach Decision Flow:** Forecasting/classification from historical data → **Predictive (Discriminative) AI**; multimodal content/summarization/automation → **Generative AI**; both structured prediction + interactive exploration or personalized content → **Hybrid Pattern** (pass Predictive output directly into GenAI prompt).
> - **Managed-First Rule:** Always evaluate in order: **Pretrained APIs** (low-code) → **BigQuery ML** (if data is in BigQuery & team knows SQL) / **AutoML** (no-code) → **Custom Training** (only when bespoke code/control is explicitly required).
> - **Course Naming vs. Current GCP Naming:** Older or transitional course slides may mention *"Agent Platform AutoML"* or *"Gemini Enterprise Agent Platform (formerly Vertex AI)"*; map these mentally to **Vertex AI**, **Vertex AI AutoML / Custom Training**, and **Gemini Enterprise / Vertex AI Agent Builder**.
> - **Hybrid Predictive + Generative + Agentic Pattern:** Real-world PCA architectures rarely use just one AI type—pair **BigQuery ML** (forecasting/routing) + **Gemini Multimodal** (multimodal ingestion & campaign generation) + **AI Agents** (automated downstream actions) + **Looker** (real-time KPI dashboards).
> - **Workflow Dependency & Responsible AI:** Model quality is bounded by **Data Preparation**—never jump straight to **Model Development** or **Model Serving** without clean data, and ground enterprise AI deployments in **Responsible AI principles** (*bold innovation, responsible development/deployment, collaborative progress*).
> - **Prompt Engineering Before Fine-Tuning/Custom Training:** For Generative AI tasks using **Gemini**, start with **Prompt Engineering** and **Multimodality** before investing in expensive custom model training.

## 4. Architecture & Flow Diagrams (Connected Visual Storyline)

![Google Cloud AI Architecture Stack & End-to-End App Pipeline](./images/ai-ml-and-genai/02-ai-architecture-and-use-case-pipeline.png)
*Visual Bridge: Maps the 3-layer Google Cloud AI architecture stack (Infrastructure → Development Platforms → Applications & Solutions) directly onto the 3-stage Coffee on Wheels / Data Beans production AI pipeline.*

```mermaid
flowchart LR
    G{"Target Business<br/>Outcome?"}
    G -->|"Forecast, Classify, or<br/>Segment Historical Data"| P["Predictive AI<br/>(Discriminative / BQML / Vertex AI)"]
    G -->|"Summarize or Create<br/>Multimodal Content"| Gen["Generative AI<br/>(Gemini / Imagen / Veo)"]
    G -->|"Structured Prediction +<br/>Chatbot or Personalized Content"| H1["Predictive AI Output<br/>(Churn / Segments)"] -->|"Feed as Prompt Input"| H2["Generative AI<br/>(Sales Chatbot / Custom Campaigns)"]
```

*Visual Bridge: Rapid PCA decision flow for routing requirements between Predictive (Discriminative) AI, Generative AI, and the Hybrid Predictive → Generative chaining pattern.*

```mermaid
flowchart LR
    subgraph S1["1. Data Preparation"]
        D["Gather, Clean & Format Data<br/>(Cloud Storage / BigQuery)"]
    end

    subgraph S2["2. Model Development (Choose Lowest-Effort Path)"]
        Q{"Need Custom<br/>Model / Code?"}
        Q -->|"Standard ML Task<br/>(Low-Code)"| P["Pretrained APIs"]
        Q -->|"No-Code / Enterprise App"| N["AutoML (Vertex AI) /<br/>Gemini Enterprise"]
        Q -->|"Structured Data in BQ<br/>(SQL)"| B["BigQuery ML"]
        Q -->|"GenAI / Multimodal /<br/>Autonomous Actions"| G["Gemini · Imagen · Veo<br/>& AI Agents"]
        Q -->|"Full Control<br/>(Code-Based)"| C["Vertex AI<br/>Custom Training"]
    end

    subgraph S3["3. Model Serving"]
        E["Deploy to Endpoints<br/>for Live Inference / Predictions"]
    end

    D --> Q
    P --> E
    N --> E
    B --> E
    G --> E
    C --> E
```

*Visual Bridge: Connects the AI development options from Visual 01 into the 3-stage End-to-End AI Development Workflow (`Data Preparation` → `Model Development` → `Model Serving`).*

## 5. When NOT to Use (Anti-Patterns & Distractor Traps)

> [!CAUTION]
> Classic PCA exam distractors to eliminate immediately:

- **Do NOT use Generative AI alone for structured tabular forecasting or churn scoring:** Use **Predictive (Traditional / Discriminative) AI** (e.g., BigQuery ML) to analyze historical data and predict outcomes—then chain its output into a **Generative AI** prompt if you also need a chatbot or personalized campaign copy.
- **Do NOT build a Custom Training pipeline when Pretrained APIs or AutoML suffice:** Writing custom ML training code for standard vision, speech, or tabular tasks violates Google Cloud's managed-first principle and inflates time-to-market and ops overhead.
- **Do NOT export BigQuery tables to external compute clusters just to train standard SQL-supported ML models:** Use **BigQuery ML** directly where the data resides to avoid unnecessary ETL pipelines, data duplication, and egress/compute overhead.
- **Do NOT confuse Generative AI with Agentic AI (AI Agents):** Standard **Generative AI** creates new content (text, images, video); **AI Agents** go further by integrating with downstream apps to autonomously execute decisions (e.g., updating routes, triggering campaigns, querying BI tools).
- **Do NOT confuse Foundation Model roles (`Gemini` vs. `Imagen` vs. `Veo`):** Use **Gemini** for general-purpose multimodal acquisition/reasoning/generation, **Imagen** for specialized image generation, and **Veo** for specialized video generation.
- **Do NOT rely solely on a generative model for real-time operational KPI monitoring:** Pair AI outputs with **Looker** for governed, real-time BI dashboards (revenue, margin, fleet metrics) rather than asking an LLM to replace a BI visualization layer.
- **Do NOT skip Data Preparation in the AI lifecycle:** Deploying uncleaned or poorly formatted data directly into **Model Development** degrades accuracy and breaks downstream **Model Serving** endpoints.

## 6. Case Study Links & 60-Second Scenario Drill

### Official PCA Case Study Mapping

- **[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf):** *Rich media catalog, content workflows, and multimodal asset processing* → Leverage **Pretrained APIs** for ready-made media intelligence and **Gemini / Imagen / Veo** for multimodal generative workflows.
- **[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf):** *Structured retail/analytics data and customer experience modernization* → Run SQL-based predictive models directly in **BigQuery ML** for demand/customer analytics, monitor store KPIs in **Looker**, and evaluate **AI Agents (Gemini Enterprise / Vertex AI Agent Builder)** for autonomous customer or employee assistance.
- **[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf):** *High-scale connected vehicle data & specialized ML workloads* → Follow the full **Data Preparation → Model Development → Model Serving** workflow, using **Vertex AI Custom Training** when bespoke models are needed beyond no-code/low-code tools.
- **Cross-Domain Links:** Connect data pipelines and warehousing in [Data Engineering & Analytics](./data-engineering-and-analytics.md), dataset storage in [Storage & Databases](./storage-and-databases.md), and Well-Architected principles in [Architecture & Design](./architecture-and-design.md).

### 60-Second Scenario Drill (Active Recall)

<details>
<summary><strong>Q1:</strong> A retail analytics team already stores all historical sales and customer data in BigQuery. They know SQL well but have no Python or deep learning experience, and they need to build a churn prediction model quickly without moving data out of the warehouse. What should you recommend?</summary>

**Answer:** **BigQuery ML** — Allows building, training, and running predictive ML models directly inside BigQuery using SQL with zero data movement; custom training on external clusters adds unnecessary complexity and ETL overhead.
</details>

<details>
<summary><strong>Q2:</strong> A development team needs to add standard image labeling and text translation to a web application within two weeks. They have no labeled training dataset and no ML engineers. Which AI development option fits best?</summary>

**Answer:** **Pretrained APIs (Low-Code)** — Integrates ready-made Google Cloud ML capabilities via API calls with zero dataset curation or model training; AutoML and Custom Training both require training data and extra lifecycle management.
</details>

<details>
<summary><strong>Q3:</strong> An enterprise wants an AI assistant that not only answers employee policy questions but also autonomously submits IT tickets and schedules follow-ups on the employee's behalf. Which AI capability is required?</summary>

**Answer:** **AI Agents (Agentic AI)** *(built via Gemini Enterprise / Vertex AI Agent Builder)* — Unlike pure Generative AI that only generates content, AI Agents actively take actions on a user's behalf.
</details>

<details>
<summary><strong>Q4:</strong> A marketing team needs a Google Cloud foundation model specifically optimized for generating promotional videos, alongside another for creating high-resolution campaign images, and a general multimodal model for campaign copy and video analysis. How should you map the models?</summary>

**Answer:** **Veo** (video generation) + **Imagen** (image generation) + **Gemini** (general-purpose multimodal generation and reasoning) — Matching each workload to its specialized Google Cloud foundation model avoids modality mismatches.
</details>

<details>
<summary><strong>Q5:</strong> A multi-city food-truck operator wants to ingest customer text reviews, product photos, and live street-view video, forecast city-level sales, dynamically reroute trucks around weather/events, launch targeted email campaigns, and monitor real-time revenue and operating margins per truck. Which cross-service Google Cloud stack fits best?</summary>

**Answer:** **Gemini Multimodal** (multimodal ingestion & campaign generation) + **BigQuery / BigQuery ML** (sales forecasting & demand analytics) + **Vertex AI / Gemini Enterprise Agent Platform & AI Agents** (custom logic + automated rerouting/campaign execution) + **Looker** (real-time operational KPI dashboards).
</details>

<details>
<summary><strong>Q6:</strong> In Google Cloud's 3-layer AI architecture, where do BigQuery ML, Vertex AI / Agent Platform, and AI code assistants (explain, generate, debug code) sit?</summary>

**Answer:** **Development Platforms (Middle Layer)** — Sitting above the **Infrastructure** layer (Compute, Networking, Storage, Data) and below **Applications & Solutions** (out-of-the-box apps for business users and analysts).
</details>

<details>
<summary><strong>Q7:</strong> A retail company wants to predict which customers are most likely to churn next quarter and immediately give its sales reps a conversational chatbot to explore those at-risk accounts and draft personalized retention emails. Which AI architecture pattern should you choose?</summary>

**Answer:** **Hybrid AI Pattern (Predictive → Generative Chaining)** — Use **Predictive (Discriminative) AI** (e.g., BigQuery ML) to forecast churn and segment customers, then feed those structured predictions directly as prompt input into **Generative AI (Gemini)** to power the sales chatbot and personalized retention outreach.
</details>
