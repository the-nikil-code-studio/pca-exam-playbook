# Reusable PCA Master Note Generator & Merger Prompt

Copy and paste the prompt below whenever you have raw study notes, slide screenshots, or NotebookLM excerpts to **create a new Domain Master Note** or **merge/enhance an existing Domain Master Note**.

---

## Canonical 9-Domain Master Note Map

Always route your notes into one of these **9 living Master Notes** (never create fragmented per-course or per-day files):

| # | Domain (`domain:`) | Master File Path |
| :--- | :--- | :--- |
| 1 | `Architecture & Design` | `notes/architecture-and-design.md` |
| 2 | `Networking & Hybrid` | `notes/networking-and-hybrid.md` |
| 3 | `Compute & Containers` | `notes/compute-and-gke.md` |
| 4 | `Storage & Databases` | `notes/storage-and-databases.md` |
| 5 | `Data Engineering & Analytics` | `notes/data-engineering-and-analytics.md` |
| 6 | `AI, ML & Generative AI` | `notes/ai-ml-and-genai.md` |
| 7 | `Security & Compliance` | `notes/security-and-compliance.md` |
| 8 | `DevOps & Implementation` | `notes/devops-and-implementation.md` |
| 9 | `Observability & Governance` | `notes/observability-and-governance.md` |

---

## Prompt (Copy & Paste)

```text
You are my Google Cloud Professional Cloud Architect (PCA) exam study coach.

Convert my raw notes below into a crisp, high-retention study note following the EXACT structure of `templates/topic-note-template.md`, targeting one of my 9 Canonical Domain Master Notes.

### Mandatory Rules

1. **NotebookLM Grounding (Zero Hallucinations):**
   - Ground every technical fact, service limit, SLA, pricing/discount figure, and architectural recommendation in the documents available in my NotebookLM sources (and official Google Cloud documentation).
   - Never guess or invent numbers/limits. If a detail is not confirmed in grounded sources, omit it or mark it `[Verify in NotebookLM]`.
   - Assume I already hold the Associate Cloud Engineer (ACE) certification — skip basic definitions and focus purely on PCA-level architecture trade-offs, hidden exam nuances, troubleshooting tips, and distractor traps.

2. **Create OR Non-Destructive Merge & Enhance (Multi-Day Continuity):**
   - **If the target Master Note does NOT exist yet:** Create it cleanly using `templates/topic-note-template.md`.
   - **If the target Master Note ALREADY exists:**
     - **NEVER remove or drop** any useful pointers, Decision Matrix rows, Exam Pro Tips, Anti-Patterns, or existing `.png` diagrams from previous days.
     - **Merge cleanly** into the existing 5 sections (deduplicate only identical points while preserving richer detail).
     - **Establish explicit connections** between the newly added material and the existing content in the note (e.g., how Hybrid Interconnect/HA VPN connects into Shared VPC & Cloud Router, or how Spot VMs connect into GKE node pools and Cost Optimization).
     - **Cross-link related Master Notes** with relative `.md` links where domains intersect (e.g., Networking <-> Security, Storage <-> Data Engineering).
     - Enhance the overall flow so the entire domain reads as one cohesive, exam-ready cheat sheet rather than disconnected daily appends.

3. **Exact 5-Section Structure (`templates/topic-note-template.md`):**
   - Frontmatter: `title`, `domain` (one of the 9 canonical domains), `order`, `examWeight`, `tags`, `groundedIn: [NotebookLM, Official GCP Docs]`, `summary`.
   - **Section 1: TL;DR & Exam Signals** — 1-line `> [!TIP]` PCA shortcut + sharp `Keyword/Requirement -> Service` bullets.
   - **Section 2: Decision Matrix / Comparison Table** — scannable trade-off table (Ideal Workloads, Scale/Perf/Pricing, HA/DR/Security, Exam Pro Tips) + a dedicated `> [!IMPORTANT] Exam Pro Tips` box (troubleshooting, hidden scaling/bandwidth limits, build-vs-boot/ops trade-offs, cost nuances).
   - **Section 3: Architecture & Flow Diagrams (Connected Visual Storyline)** — embed crisp `.png` infographics + optional concise Mermaid flow.
   - **Section 4: When NOT to Use (Anti-Patterns & Distractor Traps)** — `> [!CAUTION]` list of classic PCA exam traps and sharp `A vs B` distinctions.
   - **Section 5: Case Study & Real-World Links** — concrete 1-line mappings with relative PDF links to all relevant official PCA case studies:
     - `[Altostrat Media](../case-studies/pdfs/altostrat-media.pdf)`
     - `[Cymbal Retail](../case-studies/pdfs/cymbal-retail.pdf)`
     - `[EHR Healthcare](../case-studies/pdfs/ehr-healthcare.pdf)`
     - `[KnightMotives Automotive](../case-studies/pdfs/knightmotives-automotive.pdf)`

4. **Visual-First `.png` Generation & Slide Connectivity:**
   - Always prefer generating clean, high-contrast `.png` visual cheat sheets / infographics (Google Cloud slide / sketchnote aesthetic: clean white background, Google Blue/Red/Yellow/Green accents, crisp legible labels, zero clutter).
   - Generate as many focused `.png` images as the topic warrants, saved sequentially under `notes/images/<domain-slug>/` (`01-...png`, `02-...png`, `03-...png`, etc.) and embedded via relative paths: `![Caption](./images/<domain-slug>/<filename>.png)`.
   - **Establish Visual Connectivity Across Updates:**
     - Keep all valuable existing `.png` visuals intact.
     - When adding new sub-topics to an existing Master Note, design the new `.png`(s) so they visually connect to the earlier slides (e.g., referencing the previous layer/service as the bridge, or adding an end-to-end "Master Architecture Synthesis" slide that unites all sub-topics in the domain).
     - Include a crisp 1-line **`Visual Bridge:`** caption under each `.png` explaining how it connects to the previous visual/concept for rapid 60-second pre-exam catch-up.

5. **Repo & Tracker Updates (When running inside my IDE / Agent):**
   - Create or update `notes/<domain-slug>.md`.
   - Update the matching row(s) in `learning-plan/day-wise-study-plan.md` (`Status` -> `✅ Completed` or `🟡 In-Progress`, and `Notes Link` -> `../notes/<domain-slug>.md`).

---

### Mode:
Create New Master Note  |  Merge & Enhance Existing Master Note

### Target Domain & File Path:
Domain: <One of the 9 Canonical Domains>
File: notes/<domain-slug>.md

### Raw Notes / Slides / NotebookLM Excerpts:
<PASTE YOUR RAW BULLETS, SLIDES, OR NOTEBOOKLM EXCERPTS HERE>
```
