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

Convert my raw notes below into crisp, high-retention study note(s) following the EXACT v2 structure of `templates/topic-note-template.md`, targeting the appropriate Canonical Domain Master Note(s) below.

### Mandatory Rules

1. **NotebookLM & Official Docs Grounding (Zero Hallucinations):**
   - Ground every technical fact, service limit, SLA, pricing/discount figure, and architectural recommendation in my NotebookLM sources and official Google Cloud documentation.
   - Never guess or invent numbers/limits. If a detail is not confirmed in grounded sources, omit it or mark it `[Verify in NotebookLM]`.
   - Assume I already hold the Associate Cloud Engineer (ACE) certification — skip basic definitions and focus purely on PCA-level architecture trade-offs, hidden exam nuances, troubleshooting tips, and distractor traps.

2. **Create OR Non-Destructive Merge & Enhance (Multi-Day Continuity):**
   - **Multi-domain raw notes:** If my raw notes span multiple canonical domains, route each topic to its matching Master Note(s). If any topic is ambiguous, ask me before assuming.
   - **If the target Master Note does NOT exist yet:** Create it cleanly using `templates/topic-note-template.md`.
   - **If the target Master Note ALREADY exists:**
     - **NEVER remove or drop** any useful pointers, Decision Matrix rows, Hard Numbers, Exam Pro Tips, Anti-Patterns, Scenario Drills, or existing `.png` diagrams from previous days.
     - **Merge cleanly** into the existing 5 sections (deduplicate only identical points while preserving richer detail).
     - **Keep tables modular:** Add a new sub-topic mini-matrix (`### 2B.`, `### 2C.`) with 3–6 rows instead of bloating one mega-table.
     - **Establish explicit connections** between the newly added material and existing content in the note, and **cross-link related Master Notes** with relative `.md` links where domains intersect.

3. **Exact v2 5-Section Structure (`templates/topic-note-template.md`):**
   - Frontmatter: `title`, `domain` (one of the 9 canonical domains), `order` (matching the 1–9 canonical order), `examWeight`, `tags`, `groundedIn: [NotebookLM, Official GCP Docs]`, `summary`.
   - **Section 1: `## 1. TL;DR, Exam Signals & Hard Numbers`**
     - 1-line `> [!TIP]` PCA shortcut + sharp `Keyword/Requirement -> Service` bullets.
     - Compact **Hard Numbers & SLA Cheat Strip** table (`Metric / Cutoff | Exact Exam Value | Why It Matters on PCA`) surfacing all critical limits, SLAs, and billing cutoffs.
   - **Section 2: `## 2. Decision Matrices & Trade-Offs`**
     - Modular sub-topic mini-matrices (`### 2A.`, `### 2B.`, 3–6 rows max each) covering Ideal Workloads, Scale/Perf/Pricing, HA/DR/Security, and Exam Pro Tips.
     - Dedicated `> [!IMPORTANT] Exam Pro Tips` box (troubleshooting, hidden scaling/bandwidth limits, build-vs-ops trade-offs, cost nuances).
   - **Section 3: `## 3. Architecture & Flow Diagrams (Connected Visual Storyline)`**
     - Embed crisp `.png` infographics with 1-line `*Visual Bridge:*` captions.
     - Add Mermaid **only when complementary** (e.g., a sequence or decision flow not already drawn identically in a `.png`).
   - **Section 4: `## 4. When NOT to Use (Anti-Patterns & Distractor Traps)`**
     - `> [!CAUTION]` list of classic PCA exam distractors and sharp `A vs. B` distinctions.
   - **Section 5: `## 5. Case Study Links & 60-Second Scenario Drill`**
     - Map **only the strongly relevant** official PCA case studies as `Constraint/Goal -> Exact GCP Pattern` using the exact PDF paths:
       - `[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf)`
       - `[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf)`
       - `[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf)`
       - `[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf)`
     - Include **3–5 active-recall flashcards** using collapsible `<details><summary><strong>Q1:</strong> ...</summary>...</details>` blocks testing realistic PCA exam scenarios and top distractors.

4. **Visual-First `.png` Generation & Slide Connectivity:**
   - Generate clean, high-contrast `.png` visual cheat sheets / infographics (Google Cloud slide / sketchnote aesthetic: crisp white background, Google Blue/Red/Yellow/Green accents, legible labels, zero clutter).
   - Save sequentially under `notes/images/<domain-slug>/` (`01-...png`, `02-...png`, `03-...png`, etc.) and embed via relative paths: `![Caption](./images/<domain-slug>/<filename>.png)`.
   - Keep all valuable existing `.png` visuals intact and connect new slides to earlier visuals with a crisp 1-line `*Visual Bridge:*` caption.

5. **Repo & Tracker Updates (When running inside my IDE / Agent):**
   - Create or update `notes/<domain-slug>.md`.
   - Update the matching row(s) in `learning-plan/day-wise-study-plan.md` (`Status` -> `✅ Completed` or `🟡 In-Progress`, and `Notes Link` -> `../notes/<domain-slug>.md`).
   - Run `npm run build` (when terminal is available) to refresh `content-manifest.json`.

---

### Mode:
Create New Master Note(s)  |  Merge & Enhance Existing Master Note(s)  |  Auto-Route Across Domains (ask if ambiguous)

### Target Domain & File Path:
Domain: <One of the 9 Canonical Domains, or "Auto-Route">
File: notes/<domain-slug>.md

### Raw Notes / Slides / NotebookLM Excerpts:
<PASTE YOUR RAW BULLETS, SLIDES, OR NOTEBOOKLM EXCERPTS HERE>
```
