---
name: pca-note-merger
description: >-
  Convert raw Google Cloud Professional Cloud Architect (PCA) study notes, slide
  excerpts, or NotebookLM summaries into high-retention, Exam Mode (E)-aware
  Master Notes following templates/topic-note-template.md. Use this skill
  whenever the user pastes raw PCA study notes, asks to create or merge a
  Canonical Domain Master Note, or invokes /pca-note-merger.
---

# PCA Note Merger

Transforms raw PCA study notes, slides, or NotebookLM excerpts into structured, progressive (`Basics → Intermediate → Advanced`) Domain Master Notes, generates high-contrast visual cheat sheets, updates the Day-Wise Study Plan tracker, and rebuilds `content-manifest.json`.

## Canonical 9-Domain Master Note Map

Always route notes into one (or more) of these **9 living Master Notes**—never create fragmented per-course or per-day note files. If a topic's target domain is ambiguous, ask the user before assuming.

| Order | Domain (`domain:`) | Master File Path | Image Directory |
| :--- | :--- | :--- | :--- |
| 1 | `Architecture & Design` | `notes/architecture-and-design.md` | `notes/images/architecture-and-design/` |
| 2 | `Networking & Hybrid` | `notes/networking-and-hybrid.md` | `notes/images/networking-and-hybrid/` |
| 3 | `Compute & Containers` | `notes/compute-and-gke.md` | `notes/images/compute-and-gke/` |
| 4 | `Storage & Databases` | `notes/storage-and-databases.md` | `notes/images/storage-and-databases/` |
| 5 | `Data Engineering & Analytics` | `notes/data-engineering-and-analytics.md` | `notes/images/data-engineering-and-analytics/` |
| 6 | `AI, ML & Generative AI` | `notes/ai-ml-and-genai.md` | `notes/images/ai-ml-and-genai/` |
| 7 | `Security & Compliance` | `notes/security-and-compliance.md` | `notes/images/security-and-compliance/` |
| 8 | `DevOps & Implementation` | `notes/devops-and-implementation.md` | `notes/images/devops-and-implementation/` |
| 9 | `Observability & Governance` | `notes/observability-and-governance.md` | `notes/images/observability-and-governance/` |

## Workflow Steps

### 1. Inspect Context & Route Topics
1. Read `templates/topic-note-template.md` and `learning-plan/day-wise-study-plan.md`.
2. Identify the target Canonical Domain Master Note(s) from the map above.
3. If the target Master Note already exists, read it in full, list its existing images in `notes/images/<domain-slug>/`, and inspect any existing `.png` whose topic overlaps with the incoming notes (via `view_file`) to assess whether it already fits or has room for clean in-place enhancement.

### 2. Grounding & Non-Destructive Merge Rules
- **Zero Hallucinations:** Ground every technical fact, limit, SLA, pricing/discount figure, and recommendation in the user's fed notes, NotebookLM sources, and official Google Cloud documentation. Never invent numbers—omit unconfirmed figures or mark them `[Verify in NotebookLM]`.
- **Progressive Ordering:** Always order content **Foundation → Intermediate → Advanced** within every section while preserving the canonical Exam Guide order.
- **Non-Destructive Merge (Existing Notes):**
  - **NEVER remove, drop, or over-fill** existing Foundations entries, Decision Matrix rows, Hard Numbers, Exam Pro Tips, Anti-Patterns, Case Study mappings, Scenario Drills, or `.png` visual concepts. For visuals, balance density against image sprawl: **enhance/update a matching existing `.png` in place** when incoming notes extend the same topic and fit cleanly without crowding, or **add new sequential `.png` visual(s)** when updating would overload the slide or when the notes cover a distinct sub-topic (see Step 4).
  - Deduplicate only identical points while preserving richer detail.
  - Keep Decision Matrices modular: insert sub-topic mini-matrices (`### 3A.`, `### 3B.`, `### 3C.`) with **3–6 rows max** each in progressive order instead of bloating one mega-table.
  - Cross-link intersecting domains with relative `.md` links (e.g., `[Storage & Databases](./storage-and-databases.md)`).

### 3. Enforce Exact 6-Section Structure (Exam Mode `E` Aware)
Follow `templates/topic-note-template.md` strictly:
- **Frontmatter:** `title`, `domain` (exact canonical string), `order` (`1`–`9`), `examWeight` (`High` | `Medium`), `tags`, `groundedIn: [NotebookLM, Official GCP Docs]`, `summary`.
- **`## 1. TL;DR, Exam Signals & Hard Numbers`** *(Shown in Exam Mode)*: 1-line `> [!TIP]` PCA shortcut, `Keyword/Requirement → Service` bullets, compact **Hard Numbers & SLA Cheat Strip** table, and overview visual (if applicable).
- **`## 2. Foundations & Detailed Service Guide (Basics → Building Blocks)`** *(Auto-hidden in Exam Mode `E`)*:
  - `### 2A. Core Building Blocks (What Is What)` — 3-column table (`Concept / Service | 1-Line Definition & Role | Progressive Layer`) ordered Foundation → Intermediate → Advanced.
  - `### 2B. How the Pieces Fit Together (Basics → Advanced)` — numbered progression.
  - `### 2C. Detailed Service Breakdowns (Study Reference)` — thorough per-service breakdowns synthesized from the raw notes, ordered Foundation → Advanced.
- **`## 3. Decision Matrices & Trade-Offs (Basics → Advanced)`** *(Shown in Exam Mode)*: Modular `3A`/`3B`/`3C` tables (3–6 rows max) + `> [!IMPORTANT] Exam Pro Tips` box.
- **`## 4. Architecture & Flow Diagrams (Connected Visual Storyline)`** *(Shown in Exam Mode)*: Embed sequential `.png` infographics with 1-line `*Visual Bridge:*` captions; add Mermaid **only when complementary** (never duplicate a PNG decision tree).
- **`## 5. When NOT to Use (Anti-Patterns & Distractor Traps)`** *(Shown in Exam Mode)*: `> [!CAUTION]` list of classic PCA distractors and sharp `A vs. B` distinctions.
- **`## 6. Case Study Links & 60-Second Scenario Drill`** *(Shown in Exam Mode)*:
  - Map only strongly relevant official PCA case studies using these exact relative PDF paths:
    - `[Altostrat Media](../case-studies/pdfs/altostrat_media_case_study.pdf)`
    - `[Cymbal Retail](../case-studies/pdfs/cymbal_retail_case_study.pdf)`
    - `[EHR Healthcare](../case-studies/pdfs/ehr_healthcare_case_study.pdf)`
    - `[KnightMotives Automotive](../case-studies/pdfs/knightmotives_automotive_case_study.pdf)`
  - Include **3–6 active-recall flashcards** using `<details><summary><strong>Q1:</strong> ...</summary>...</details>` blocks (preserve existing Qs when merging).

### 4. Generate, Enhance & Verify Visual-First `.png` Infographics
1. **Audit Existing Visuals & Choose Strategy (Balance Density vs. Image Sprawl):**
   - **Check existing visuals before creating new ones:** Review existing `.png` files in `notes/images/<domain-slug>/` (filenames, captions, and layout via `view_file`) so overlapping notes from multiple study sessions don't produce near-duplicate images for the same topic.
   - **Apply the 4-way visual decision rule:**
     1. **Keep As-Is (`0` edits / `0` new):** An existing `.png` already covers the incoming concepts accurately (e.g., text-only clarifications, extra SLA numbers, or minor phrasing refinements).
     2. **Enhance / Update Existing `.png` In-Place (Preferred for overlapping topics):** An existing `.png` already represents the same mental model/topic from an earlier session, AND the newly merged notes are natural extensions (e.g., 1–2 related services, a new tier/arrow, or refined exam signals) that still fit comfortably inside the visual density budget without shrinking text or crowding whitespace. Pass the existing `.png` as a reference image (`ImagePaths`) so all existing accurate concepts are preserved while cleanly integrating the new content, overwrite the same `.png` filename, and update its alt text / `*Visual Bridge:*` caption if needed.
     3. **Add `1` New Sequential `.png`:** The incoming notes introduce a genuinely distinct sub-topic or mental model, OR enhancing an existing `.png` would overload it (exceeding the panel/whitespace budget or mixing competing mental models).
     4. **Split into `2+` New Sequential `.png`s:** The incoming notes cover multiple distinct, visually rich sub-topics (e.g., a model/service portfolio taxonomy *plus* a separate end-to-end architecture, lifecycle, or decision flow) that cannot fit cleanly on one slide.
   - **Visual Density Guardrail (Non-Negotiable):** Every 16:9 infographic—whether newly generated or enhanced in-place—must remain clean, scannable, and generously spaced (**1 core mental model or 2–4 crisp panels max**, concise labels, generous whitespace, zero dense walls of text). Never overload a single image just to avoid adding a new one; conversely, never spin up a second overlapping image when a light, clean enhancement of the existing visual fits naturally.
2. **Generate or Enhance Each Visual:** Invoke the `image-generator` subagent (or `generate_image` tool) for each planned 16:9 infographic (Google Cloud slide / sketchnote aesthetic: white `#FFFFFF` background, Google Blue/Red/Yellow/Green accents, legible labels, zero clutter). When enhancing an existing `.png`, pass its path in `ImagePaths` and explicitly instruct the generator to retain all existing accurate elements while cleanly integrating the new concepts.
3. **Save as `.png` (Overwrite Enhanced or Save Sequentially):** Save under `notes/images/<domain-slug>/`—overwriting the existing `.png` filename for in-place enhancements, or using the next sequential filename (`01-...png`, `02-...png`, `03-...png`, etc.) for new visuals. If generation outputs a `.jpg` in the artifact directory, convert and copy it to the target `.png` path (using `sips -s format png <source.jpg> --out <target.png>` on macOS, or Python Pillow / `ffmpeg` on Linux).
4. **Verify Every Created or Updated `.png`:** Inspect each saved `.png` with `read_file` / `view_file` to verify spelling, legibility, whitespace, layout, and (for enhanced visuals) preservation of prior concepts. Regenerate any image with text errors; if an in-place enhancement ends up cramped, revert the original `.png` (e.g., `git checkout -- <path>`) and place the new concepts in a dedicated sequential `.png` instead.
5. **Embed with Visual Bridges:** Keep existing embeds in place for enhanced `.png`s (updating alt text / `*Visual Bridge:*` caption to cover the added concepts) and embed any new `.png`s in progressive order via relative path `![Caption](./images/<domain-slug>/<filename>.png)` with a 1-line `*Visual Bridge:*` caption linking them into the domain's visual storyline.

### 5. Update Tracker, Rebuild Manifest & Verify
1. Update matching course row(s) in `learning-plan/day-wise-study-plan.md`:
   - Set `Status` to `✅ Completed` (or `🟡 In-Progress` for partial courses).
   - Link `Notes Link` to `../notes/<domain-slug>.md`.
2. Run `npm run build` to refresh `content-manifest.json`.
3. Verify the build exits with code `0` and reports the expected note count, then summarize the changes with clickable file links.
4. **Handoff to Preview & PR:** Automatically follow the `pca-note-preview-and-pr` skill (`.agents/skills/pca-note-preview-and-pr/SKILL.md`) to start `npm run dev` on `http://localhost:4173`, ask the user to verify the rendered notes in their browser, and—only after explicit confirmation—raise a new PR to `main` via the GitHub MCP server.

### Mode:
Create New Master Note(s)  |  Merge & Enhance Existing Master Note(s)  |  Auto-Route Across Domains (ask if ambiguous)

### Target Domain & File Path:
Domain: <One of the 9 Canonical Domains, or "Auto-Route">
File: notes/<domain-slug>.md

### Raw Notes / Slides / NotebookLM Excerpts:
<PASTE YOUR RAW BULLETS, SLIDES, OR NOTEBOOKLM EXCERPTS HERE>
