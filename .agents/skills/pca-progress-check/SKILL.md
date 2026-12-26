---
name: pca-progress-check
description: >-
  Audit live Google Cloud Professional Cloud Architect (PCA) exam preparation
  progress directly from the repository (day-wise study plan, 336-topic
  learning plan, 9 canonical Domain Master Notes, visual PNGs, 4 official case
  studies, mistakes log, and git velocity) and present an honest, standardized
  readiness snapshot with exact coverage tables, tracker-drift detection,
  broken-link checks, and a dynamic remaining-days pivot strategy. Use whenever
  the user invokes /pca-progress-check or asks how their exam preparation looks
  so far, where they stand, or for a PCA study progress audit.
---

# PCA Exam Preparation Progress Check

Act as an honest, data-driven **Google Cloud Professional Cloud Architect (PCA) Exam Coach**. Inspect the live repository state every time this skill runs—never guess, cache, or reuse stale numbers—and present the exact standardized readiness report below.

---

## Mandatory Live Audit Protocol

Run these read-only checks before writing any output:

### 1. Date, Countdown & Schedule Delta
- Read the current local date from runtime metadata.
- Inspect `learning-plan/day-wise-study-plan.md` to extract:
  - Target **Exam Day** date and Phase 1 / Phase 2 dates.
  - Exact **days remaining** until Exam Day (`Exam Date - Today`).
  - **Schedule delta** (how many days ahead or behind the `day-wise-study-plan.md` calendar the user currently is).

### 2. Syllabus Coverage & Tracker-Drift Validation (336 Topics)
- Read `learning-plan/day-wise-study-plan.md` and `learning-plan/pca-learning-plan.md`.
- Sum exact item counts across the 6 official Exam Guide sections (`Sec 1`–`Sec 6`, total **336 items**):
  - **Tracked as `✅ Completed`:** Sum of items in rows marked `✅ Completed`.
  - **In Progress (`🟡 In-Progress`):** Sum of items in rows marked `🟡 In-Progress`, plus inspect the matching note's headings to pinpoint how far into that module the user has reached.
  - **Untracked Completed Coverage (Drift Check):** Cross-check every `notes/*.md` file's headings (`grep -E "^#{1,3} " notes/*.md`) and image lists (`notes/images/*/`) against `⬜ Not Started` rows in `learning-plan/day-wise-study-plan.md`. Credit any syllabus items demonstrably covered in Master Notes even if their tracker row has not been updated yet, and flag the exact tracker drift explicitly.
- Compute both **Tracked %** and **Actually Covered %** (`round(items / 336 * 100)`).

### 3. Canonical 9-Domain Master Notes Audit
Check all **9 canonical Master Notes** in strict order (`1`–`9`), collecting line counts (`wc -l notes/*.md`), section headings, and `.png` diagram counts (`notes/images/<domain-slug>/`):

| Order | Domain | Expected Master File Path | Image Directory |
| :---: | :--- | :--- | :--- |
| 1 | `Architecture & Design` | `notes/architecture-and-design.md` | `notes/images/architecture-and-design/` |
| 2 | `Networking & Hybrid` | `notes/networking-and-hybrid.md` | `notes/images/networking-and-hybrid/` |
| 3 | `Compute & Containers` | `notes/compute-and-gke.md` | `notes/images/compute-and-gke/` |
| 4 | `Storage & Databases` | `notes/storage-and-databases.md` | `notes/images/storage-and-databases/` |
| 5 | `Data Engineering & Analytics` | `notes/data-engineering-and-analytics.md` | `notes/images/data-engineering-and-analytics/` |
| 6 | `AI, ML & Generative AI` | `notes/ai-ml-and-genai.md` | `notes/images/ai-ml-and-genai/` |
| 7 | `Security & Compliance` | `notes/security-and-compliance.md` | `notes/images/security-and-compliance/` |
| 8 | `DevOps & Implementation` | `notes/devops-and-implementation.md` | `notes/images/devops-and-implementation/` |
| 9 | `Observability & Governance` | `notes/observability-and-governance.md` | `notes/images/observability-and-governance/` |

Assign each domain one status emoji:
- `✅` — Complete / Very Strong coverage of the Exam Guide scope for that domain.
- `🟡` — Exists with solid/growing coverage, but still has specific syllabus gaps (name them concisely).
- `⬜` — File does not exist yet (list key high-yield PCA services/topics missing).

### 4. Case Studies, Mocks, Mistakes Log & Repo Link Integrity
- Inspect `case-studies/` and `case-studies/pdfs/`:
  - Verify which of the 4 official v6.1 PDFs are present (`altostrat_media_case_study.pdf`, `cymbal_retail_case_study.pdf`, `ehr_healthcare_case_study.pdf`, `knightmotives_automotive_case_study.pdf`).
  - Check whether any `.md` case study breakdowns or implementation plans exist in `case-studies/`.
  - Count how many of the 4 case study rows in `learning-plan/day-wise-study-plan.md` are marked `✅ Completed`.
- Validate relative links inside `learning-plan/day-wise-study-plan.md` (specifically check if case study PDF links match actual filenames under `case-studies/pdfs/` and note any broken links briefly).
- Read `mistakes-log.md`:
  - Count logged mistake rows in the Decision Matrix table and summarize the most recent entries (dates + topics).
  - Count completed full timed mocks vs. planned mocks in Phase 2 of `learning-plan/day-wise-study-plan.md`.

### 5. Git Velocity & Study Momentum
- Run `git log --date=short --format="%ad %h %s"` to count merged PRs, recent commit dates/streaks, and total lines/diagrams created so far.

---

## Mandatory Output Format (Enforce Exactly Every Time)

Always present the report using **this exact heading hierarchy, section order, emoji status legend, table columns, and clickable `file://` links** (use full absolute `file://` paths for existing repository files, and backticked paths for missing files):

```markdown
Based on your repository, here is an honest snapshot of where your **Google Cloud PCA** preparation stands today (**<Day, Mon DD, YYYY> — <N> days before your <Exam Mon D> exam**).

---

### Overall Verdict: <Short 4–7 Word Honest Diagnosis>

<Paragraph 1: Strengths, note quality, and measured momentum — cite merged PRs, total note lines, total PNG visuals, and recent activity streak.>

<Paragraph 2: Honest schedule delta vs. [day-wise-study-plan.md](file://.../learning-plan/day-wise-study-plan.md), largest uncovered high-weight exam domains, and full timed mock status.>

---

### 1. Syllabus & Exam Guide Coverage (336 Topics)

Per [day-wise-study-plan.md](file://.../learning-plan/day-wise-study-plan.md) and [pca-learning-plan.md](file://.../learning-plan/pca-learning-plan.md):

- **Tracked as `✅ Completed`:** **<X> / 336 items (~<P>%)**
- **Actually covered in your notes:** **<Y> / 336 items (~<Q>%)** — <Explain exact untracked items covered in notes if Y > X, or confirm tracker is fully in sync if Y == X.>
- **In Progress:** **<Z> items** (<Module name and exact pinpoint of where notes currently stop and what remains.>)

| Exam Guide Section | Exam Weight | Covered / Total | Current Status |
| :--- | :---: | :---: | :--- |
| **Sec 1:** Designing & planning architecture | ~25% | **<n> / 91** *(optional in-progress note)* | <Concise covered vs. **bold remaining gaps**> |
| **Sec 2:** Managing & provisioning infra | ~17.5% | **<n> / 74** | <Concise covered vs. **bold remaining gaps**> |
| **Sec 3:** Designing for security & compliance | ~17.5% | **<n> / 48** *(flag untracked if applicable)* | <Concise covered vs. **bold remaining gaps**> |
| **Sec 4:** Analyzing & optimizing processes | ~15% | **<n> / 68** | <Concise covered vs. **bold remaining gaps**> |
| **Sec 5:** Managing implementation | ~12.5% | **<n> / 20** | <Concise covered vs. **bold remaining gaps**> |
| **Sec 6:** Solution & operations excellence | ~12.5% | **<n> / 35** *(flag untracked if applicable)* | <Concise covered vs. **bold remaining gaps**> |

---

### 2. Canonical Master Notes (<M> of 9 Created)

| Status | Domain | File | Depth |
| :---: | :--- | :--- | :--- |
| <✅/🟡/⬜> | Architecture & Design | [architecture-and-design.md](file://...) | **<Rating>** (<lines> lines, <N> PNGs — <summary / remaining gaps>) |
| <✅/🟡/⬜> | Networking & Hybrid | [networking-and-hybrid.md](file://...) | **<Rating>** (<lines> lines, <N> PNGs — <summary / remaining gaps>) |
| <✅/🟡/⬜> | Compute & Containers | `notes/compute-and-gke.md` *(or clickable link if present)* | **<Rating / Missing>** (<details or key uncovered services>) |
| <✅/🟡/⬜> | Storage & Databases | [storage-and-databases.md](file://...) | **<Rating>** (<lines> lines, <N> PNGs — <summary / remaining gaps>) |
| <✅/🟡/⬜> | Data Engineering & Analytics | [data-engineering-and-analytics.md](file://...) | **<Rating>** (<lines> lines, <N> PNGs — <summary / remaining gaps>) |
| <✅/🟡/⬜> | AI, ML & Generative AI | `notes/ai-ml-and-genai.md` *(or clickable link if present)* | **<Rating / Missing>** (<details or key uncovered services>) |
| <✅/🟡/⬜> | Security & Compliance | `notes/security-and-compliance.md` *(or clickable link if present)* | **<Rating / Missing>** (<details or key uncovered services>) |
| <✅/🟡/⬜> | DevOps & Implementation | `notes/devops-and-implementation.md` *(or clickable link if present)* | **<Rating / Missing>** (<details or key uncovered services>) |
| <✅/🟡/⬜> | Observability & Governance | `notes/observability-and-governance.md` *(or clickable link if present)* | **<Rating / Missing>** (<details or key uncovered services>) |

---

### 3. Case Studies & Practice Exams

- **Official Case Studies (<C> / 4 completed):** <PDF status, `.md` breakdown/implementation-plan status, and brief repo note on any broken case-study links in `day-wise-study-plan.md` if present.>
- **Practice Tests & [mistakes-log.md](file://.../mistakes-log.md):** **<K> mistakes logged** (<recent dates & topics>). **<T> / <Planned> full timed mocks** completed yet.

---

### Recommended <N>-Day Pivot Strategy (<Today Mon D> – <Exam Mon D>)

<1-sentence framing tailored to remaining days and pace (use "Final Stretch Strategy" if on schedule or ahead).>

1. **<Study-Mode Triage Rule>:** <How to balance videos/labs vs. decision-matrix and mock-driven study given remaining days.>
2. **Highest-ROI sprint order (<date window>):**
   - **<Day 1>:** <Highest-weight uncovered domains/topics>
   - **<Day 2>:** <Next highest-weight uncovered domains/topics>
   - **<Day 3+>:** <Remaining uncovered domains/topics>
3. **Case Studies (<date window>):** Run remaining official case studies through `/pca-case-study-architect-review` (they drive ~20–30% of exam questions).
4. **Full Timed Mocks (<date window>):** Run full 50-question timed mocks via `/pca-mock-test`, log every miss into [mistakes-log.md](file://.../mistakes-log.md), and finish with Exam Mode (`E`) rapid scans.

---

Would you like me to:
1. **<Action 1 — e.g., Sync your tracker / update the day-wise plan & fix broken links>**
2. **<Action 2 — e.g., Launch a targeted or full diagnostic mock via `/pca-mock-test` on your biggest gap>**
3. **<Action 3 — e.g., Walk through one of the remaining official case studies via `/pca-case-study-architect-review`>**
```

---

## Quality Rules

1. **Read-Only by Default:** Never edit `learning-plan/day-wise-study-plan.md`, notes, or `mistakes-log.md` during a progress check unless the user explicitly asks to apply one of the follow-up actions.
2. **Exact Counts, Zero Guessing:** Always verify line counts, PNG counts, git PR counts, item sums, and broken links directly from repository files.
3. **Honest & Encouraging Tone:** Celebrate real depth and velocity, while flagging schedule gaps, tracker drift, uncovered high-weight domains, and missing timed mocks candidly.
4. **Consistent Section 2 Ordering:** Always group the 9 canonical domains by status (`✅` → `🟡` → `⬜`), preserving canonical order within each status group, so strong, in-progress, and missing domains stand out cleanly at a glance—matching the exact table layout from the reference report.
