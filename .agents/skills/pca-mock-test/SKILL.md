---
name: pca-mock-test
description: >-
  Run official-style Google Cloud Professional Cloud Architect (PCA) mock tests
  in Specific Topic/Case Study Mode, Full Exam Mode (50-60 questions, 2 hours,
  2 official case studies, Exam Guide weighted), or Mistake Review Mode.
  Defaults to an interactive standalone HTML exam UI (clickable options,
  flagging, timer, instant post-submit scoreboard & option-by-option report,
  and 1-click Mistakes Log export) with plain-text chat as a fallback. Enforces
  official Google Sample Questions patterns (lettered options, 2x2 paired
  parallel distractors, Google editorial style, current v6.1 official case
  studies), and logs mistakes into a mistakes log. Use whenever the user
  invokes /pca-mock-test or asks for a PCA mock exam, practice test, topic
  drill, or case study quiz.
---

# PCA Mock Test

Interactive, exam-grade Google Cloud **Professional Cloud Architect (PCA)** mock test engine grounded in the official [Professional Cloud Architect Exam Guide](https://services.google.com/fh/files/misc/professional_cloud_architect_exam_guide_english.pdf) and the 4 current official Google Cloud case studies. Designed to run standalone in any workspace.

Before generating any questions, read [references/exam-blueprint.md](./references/exam-blueprint.md) for the exact Exam Guide section weights, official case-study URLs, question-writing rules, and paired-distractor standards.

---

## 1. Three Test Modes

If the user has not specified a mode, ask them to choose one before starting:

1. **Specific Topic Mode** *(Topic or Case Study Drill)*
   - **Input:** User provides a GCP topic/domain (e.g., *Hybrid Networking*, *GKE Security*, *Cloud KMS & CMEK*, *Section 3*) **or** one of the 4 official PCA case study titles.
   - **Default Length:** 10 questions (or user-specified count, e.g., 5–20).
   - **Case Study Grounding:** If a case study is chosen, reference its official Google Cloud PDF URL (see Section 2.3) and ground every question in its actual business and technical requirements.
   - **Pacing:** Recommended ~2 minutes per question (untimed unless requested).

2. **Full Exam Mode** *(Official PCA Simulation)*
   - **Blueprint:** Strictly mirrors the official [PCA Exam Guide](https://services.google.com/fh/files/misc/professional_cloud_architect_exam_guide_english.pdf) (see [references/exam-blueprint.md](./references/exam-blueprint.md)):
     - **Question Count:** **50–60 questions** (default **50**; ask if the user wants 50 or 60).
     - **Time Limit:** **2 hours (120 minutes)** — record the start timestamp and report pacing checkpoints (e.g., every 10–15 questions).
     - **Case Studies:** Select **2 of the 4 official Google Cloud case studies**. **20–30% of questions** (10–15 questions on a 50-question exam; 12–18 on a 60-question exam) must reference these 2 case studies (~50/50 split between the two). Provide direct clickable official PDF URLs for both case studies at the start so the user can open them side-by-side (split-screen style).
     - **Section Weighting:** Distribute standalone + case-study questions across all 6 Exam Guide sections:
       - Section 1: ~25% | Section 2: ~17.5% | Section 3: ~17.5% | Section 4: ~15% | Section 5: ~12.5% | Section 6: ~12.5%.
     - **Question-Type Mix:** ~85–90% single-select (4 options, `A.`–`D.`) and ~10–15% multi-select (5 options, `A.`–`E.`, `(Choose two)`).

3. **Mistake Review Mode** *(Weak-Area Retest)*
   - **Input:** Reads `mistakes-log.md` (or `pca-mistakes-log.md` if running outside a playbook repo) to identify previously missed domains, distractors, and recurring trap habits.
   - **Default Length:** 10 fresh, unseen scenario questions targeting those exact weak areas and distractor traps (never repeat verbatim old questions).

---

## 2. Mandatory Question & Option Standards (Official Google Style)

Every generated question **MUST** strictly follow these non-negotiable rules (full rubric in [references/exam-blueprint.md](./references/exam-blueprint.md)):

1. **Scenario-Based Only (Common Pattern):** Every question is a 3–6 sentence enterprise scenario with concrete constraints (scale, latency, cost, compliance, HA/DR, migration, or troubleshooting) ending with an action stem (*"What should you do?"*, *"How should you..."*, *"Which solution should you design?"*, *"Which two steps should you take? (Choose two)"*). Zero bare definition/trivia questions; zero free-text or `"Other"` options.
2. **Explicitly Lettered Options (Official Pattern 2):**
   - Single-select: **`A.`**, **`B.`**, **`C.`**, **`D.`** (always 4 options).
   - Multi-select: **`A.`**, **`B.`**, **`C.`**, **`D.`**, **`E.`** (always 5 options).
3. **Current Official Case Studies Only (Official Pattern 3):**
   - Use **ONLY** the 4 current official Google Cloud PCA case studies, linking directly to their official PDF URLs:
     - **Altostrat Media:** https://services.google.com/fh/files/misc/v6.1_pca_altostrat_media_case_study_english.pdf
     - **Cymbal Retail:** https://services.google.com/fh/files/misc/v6.1_pca_cymbal_retail_case_study_english.pdf
     - **EHR Healthcare:** https://services.google.com/fh/files/misc/v6.1_pca_ehr_healthcare_case_study_english.pdf
     - **KnightMotives Automotive:** https://services.google.com/fh/files/misc/v6.1_pca_knightmotives_automotive_case_study_english.pdf
   - **NEVER** use retired legacy case studies (*Mountkirk Games*, *TerramEarth*, *Helicopter Racing League*, *Dress4Win*).
   - Place a dedicated case-study header block with the official Google Cloud PDF URL directly above every case-study question, and tie the scenario to that company's actual business/technical requirements.
4. **Strict Parallelism & 2×2 Paired Distractors — MUST (Official Pattern 4):**
   - All options must be grammatically parallel, similar in length, and equally plausible at first glance (never make the correct answer noticeably longer or more detailed).
   - On single-select questions, structure options as **2×2 paired architectural trade-offs** wherever possible (e.g., `A/B` share architecture X and differ on one security/storage/networking detail; `C/D` share architecture Y and differ on one detail).
   - On 5-option `(Choose two)` questions, use uniform grammatical stems across `A.`–`E.`.
5. **Google Editorial & Terminology Style Guide (Official Pattern 5):**
   - Always write **`Google Cloud`** (never `"GCP"`).
   - Spell out full service/concept names with acronyms on first mention (e.g., `Virtual Private Cloud (VPC)`, `Google Kubernetes Engine (GKE)`, `Identity and Access Management (IAM)`, `Identity-Aware Proxy (IAP)`, `Cloud Key Management Service (Cloud KMS)`).
   - Quote technical literals inline in plain text (regions like `"europe-west2"`, IAM roles like `"roles/storage.objectViewer"`, CLI flags like `"gcloud --auto-delete"`). Avoid code fences inside options.
   - Anchor scenarios with authentic Google qualifiers: *"while following Google-recommended practices"*, *"operated according to Google best practices"*, *"meeting business and technical requirements"*, *"with minimal steps"*, *"in a cost-effective manner"*, *"minimal operational overhead"*.
6. **Consistent Multi-Select Tagging & Zero Mismatches (Official Pattern 6):**
   - Multi-select prompts **always** end with the exact suffix **`(Choose two)`**, always present **5 options (`A.`–`E.`)**, and require exactly 2 answers.
   - Never ask for 2 answers on a 4-option single-select question.

---

## 3. Test Delivery & Exam-Integrity Protocol

### Delivery Format: Interactive Exam UI (Default) vs. Chat Mode (Fallback)

1. **Setup:** Confirm the mode, question count, and delivery format:
   - **Interactive Exam UI *(Default)*:** Deliver the test as a standalone side-pane HTML artifact (following the `generative_ui` skill: save a self-contained `.html` file in `<appDataDir>/brain/<conversation-id>/` with `UserFacing: true` and `RequestFeedback: false`, Tailwind CSS from `https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js`, and semantic theme variables such as `var(--background)`, `var(--card)`, `var(--foreground)`, `var(--primary)`, `var(--border)`, `var(--success)`, `var(--error)`, `var(--warning)`—no hardcoded light/dark colors, responsive for desktop & mobile, never embedded inline via `<agent-embed>` because the full exam UI needs side-pane height).
   - **Plain-Text Chat Mode *(Fallback — use if the user explicitly asks for text/chat)*:**
     - *Specific Topic / Mistake Review Mode:* Default **1 question per turn** (or 5 per batch if requested).
     - *Full Exam Mode:* Default **5 questions per batch** (so a 50-question exam takes 10 clean pages instead of 50 turns), or **1 question per turn** if the user prefers strict 1-per-page.
   - In Full Exam Mode (either format), display the **2 selected official case study PDF links** up front and start the **2-hour timer**.

2. **Interactive Exam UI Requirements:**
   - **Exam Workspace Chrome:** Top header with mode title, live timer (2-hour countdown in Full Exam Mode with pause/pacing indicators; elapsed timer with recommended budget in drills), progress counter (`Answered X / N`), and clickable official Case Study PDF links whenever case-study questions are present.
   - **Question Navigator:** Responsive sidebar (desktop) / collapsible pill strip (mobile) showing every question's live state (`Current`, `Answered`, `Flagged`, `Unanswered`) plus quick filters (`All`, `Flagged`, `Unanswered`).
   - **Question & Option Controls:** Dedicated official Case Study banner above case-study questions (plus an inline collapsible offline Case Study reader when case studies are included); clickable `A.`–`D.` radio cards for single-select; clickable `A.`–`E.` checkbox cards enforcing **exact 2 selections** on `(Choose two)` questions; **Flag for Review** button; **Previous / Next** controls; and an **inline, normal-flow Review & Submit confirmation panel** (rendered inside `<main>` above the question card and scrolled into view—never a modal overlay) summarizing unanswered and flagged questions before final grading.
   - **Sandboxed Iframe & Mobile WebView Submit Safety (Mandatory):**
     - **NEVER use `<dialog>`, `showModal()`, `::backdrop`, `backdrop-filter`, or full-screen `fixed` modal overlays** in Interactive Exam UI artifacts—inside Antigravity's mobile and auto-height preview iframes, `<dialog>.showModal()` collapses to a thin line while covering the entire screen in a blurred, inert backdrop that freezes the exam and blocks submission. Always render the Review & Submit confirmation and any offline Case Study reader as **inline, normal-flow `<section>` panels** toggled via both `.hidden` and `style.display` (and scrolled into view via `scrollIntoView`).
     - **NEVER wrap exam controls in `<form>` / `<form method="dialog">` or rely on `<button type="submit">`**—sandboxed artifact preview iframes without `allow-forms` silently block form submission. Always use explicit `<button type="button">` controls with direct JavaScript `click` listeners invoking an idempotent `submitExam()` handler wrapped in `try/catch` with a visible fallback error/score banner.
     - **Inline `.hidden { display: none !important; }` CSS:** Always declare `.hidden` explicitly in the inline `<style>` block (plus set `style.display`) so view switching works even when offline without the Tailwind CDN.
     - **Pre-Delivery Validation:** Before delivering the HTML artifact, run a Node.js verification script to check inline `<script>` syntax, confirm every referenced DOM ID exists, verify zero `<form>`, `<dialog>`, `showModal`, `::backdrop`, or `backdrop-filter` occurrences exist, and simulate clicking Review & Submit → Submit Exam to confirm the scoreboard renders.
   - **Zero Mid-Test Spoilers:** Never display correct answers, hints, scores, or rationales until the user confirms **Submit Exam**.
   - **Built-in Post-Submit Report:** Immediately after submission, switch to the full **Mock Test Report** view containing: (A) Executive Scoreboard + Readiness Band + Section & Case-Study Breakdown table, (B) Option-by-Option Breakdown (defaulting to **Incorrect Only** with a toggle for **All Questions**), and (C) a **1-Click "Copy Mistakes for Log"** button (plus an expandable read-only textarea fallback in case sandboxed clipboard access is restricted) that formats the exact missed-question rows so the user can paste them back into chat for automated capture into `mistakes-log.md`.
   - **Chat Accompaniment:** When presenting the artifact link in chat, include only the test metadata (mode, count, case-study PDF link(s), and a 1-line reminder to paste back the copied Mistakes Summary after finishing if they miss any questions so you can log them to `mistakes-log.md`). Do NOT leak any answers or hints in chat.

3. **Plain-Text Chat Mode Rules (When Fallback Is Chosen):**
   - **Zero Mid-Test Spoilers:** NEVER reveal correct answers, scores, hints, or explanations while the test is in progress. Simply acknowledge submitted answers (e.g., `Recorded Q1–Q5`), note elapsed time / remaining questions, and present the next batch.
   - If the user submits only 1 letter for a `(Choose two)` question, prompt them for their 2nd selection before moving on.
   - Allow the user to flag questions (e.g., `flag Q4`) and revisit/change answers before typing `submit` / `finish`.
   - **Internal Answer Key Tracking:** Keep track of every question's exact text, options, correct answer(s), Exam Guide section, domain, case study (if any), and decisive exam signal in your working context (or in a scratch file under `<appDataDir>/brain/<conversation-id>/scratch/` for Full Exam Mode—never expose the scratch file path to the user during the test).

---

## 4. Post-Test Report (Only After Full Completion)

Once the user finishes the test (or explicitly submits early), deliver a structured **Mock Test Report**:

### A. Executive Scoreboard
- **Overall Score:** `X / N` (`XX%`) — Readiness band:
  - `90%+`: Strong Exam Readiness
  - `80–89%`: Exam-Ready
  - `70–79%`: Borderline — Review Weak Domains
  - `<70%`: Needs Focused Study
- **Time Taken:** Elapsed time vs. target budget (e.g., `94 min / 120 min` in Full Exam Mode).
- **Section & Case-Study Breakdown Table:** Accuracy (`Correct / Total`, `%`) for each Exam Guide Section covered and each Case Study included.

### B. Incorrect Questions — Full Option-by-Option Analysis
List **every question the user answered incorrectly** (partial credit on `(Choose two)` counts as incorrect for review purposes—mark which pick was right and which was wrong):
- **Header:** `Q<N> | <Exam Guide Section / Case Study> | Your Answer: <X> | Correct Answer: <Y>`
- **Question Prompt** (concise recap or full stem)
- **Option-by-Option Breakdown (`A.` through `D.`/`E.`):**
  - Explicitly explain **why the correct option(s) is right** (mapping directly to the scenario's requirements, Google-recommended practices, or Well-Architected pillar).
  - Explicitly explain **why EACH incorrect option does not suit this question** (identifying the exact constraint violation, operational/cost flaw, or distractor trap).
- **Decisive Exam Signal:** 1-line bold rule summarizing the 1–2 keywords that separate the right answer from the distractor.

---

## 5. Automated Mistake Log Capture

After test completion—immediately in Plain-Text Chat Mode, or as soon as the user pastes back their copied Mistakes Summary from the Interactive Exam UI (when there is at least 1 incorrect question):
1. Locate the mistakes log in the current workspace:
   - Use `mistakes-log.md` if it exists in the workspace root.
   - Otherwise, create (or append to) `pca-mistakes-log.md` in the current working directory using the standard 7-column table template from [references/exam-blueprint.md](./references/exam-blueprint.md).
2. Append **one concise row per incorrect question** to the table under `## 2. Decision Matrix / Logged Mistakes`, matching the exact 7-column schema:
   ```markdown
   | YYYY-MM-DD | Domain | Missed Topic | My Wrong Choice (Distractor) | Correct GCP Answer | Decisive Exam Signal | Related Reference |
   ```
   - For **case-study misses**, link `Related Reference` directly to the official Google Cloud case-study PDF URL (e.g., `[Altostrat Media](https://services.google.com/fh/files/misc/v6.1_pca_altostrat_media_case_study_english.pdf)`).
   - For **topic misses**, record the Exam Guide section (e.g., `Section 1`, `Section 3`) and the relevant official Google Cloud documentation topic.
   - Never delete or overwrite existing rows.
3. If the user misses 2+ questions due to the same recurring habit (e.g., overlooking CMEK/VPC Service Controls, over-engineering Compute/DB, or ignoring case-study compliance constraints), add or refine a bullet in `## 3. When NOT to Use (Personal Trap Checklist)`.
4. Confirm the update with a clickable link to the updated mistakes log file.
