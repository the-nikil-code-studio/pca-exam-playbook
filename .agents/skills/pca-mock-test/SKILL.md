---
name: pca-mock-test
description: >-
  Run official-style Google Cloud Professional Cloud Architect (PCA) mock tests
  in Specific Topic/Case Study Mode, Full Exam Mode (50-60 questions, 2 hours,
  2 official case studies, Exam Guide weighted), or Mistake Review Mode.
  Enforces official Google Sample Questions patterns (lettered options, 2x2
  paired parallel distractors, Google editorial style, current v6.1 official
  case studies), delivers a full option-by-option incorrect-answer report after
  test completion, and logs mistakes into a mistakes log. Use whenever the user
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

1. **Setup:** Confirm the mode, question count, and delivery cadence:
   - *Specific Topic / Mistake Review Mode:* Default **1 question per turn** (or 5 per batch if requested).
   - *Full Exam Mode:* Default **5 questions per batch** (so a 50-question exam takes 10 clean pages instead of 50 turns), or **1 question per turn** if the user prefers strict 1-per-page.
   - In Full Exam Mode, display the **2 selected case study PDF links** up front and note the **2-hour timer start time**.
2. **Zero Mid-Test Spoilers:**
   - **NEVER** reveal correct answers, scores, hints, or explanations while the test is in progress.
   - Simply acknowledge the user's submitted answers (e.g., `Recorded Q1–Q5`), note elapsed time / remaining questions (in Full Exam Mode), and present the next question(s).
   - If the user submits only 1 letter for a `(Choose two)` question, prompt them for their 2nd selection before moving on.
   - Allow the user to flag questions (e.g., `flag Q4`) and revisit/change answers before typing `submit` / `finish`.
3. **Internal Answer Key Tracking:** Keep track of every question's exact text, options, correct answer(s), Exam Guide section, domain, case study (if any), and decisive exam signal in your working context (or in a scratch file under `<appDataDir>/brain/<conversation-id>/scratch/` for Full Exam Mode so nothing is lost across turns—never expose the scratch file path to the user during the test).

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

After presenting the report (when there is at least 1 incorrect question):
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
