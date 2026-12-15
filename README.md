# GCP PCA Exam Review Handbook

A fast, zero-bloat static review site for Google Cloud **Professional Cloud Architect (PCA)** exam preparation, designed for a 15-day sprint and hosted directly on **GitHub Pages**.

## Features

- **Direct `.md` Rendering & Embedded PDF Viewer:** Reads and renders Markdown files directly from `notes/`, `case-studies/`, and `mistakes-log.md`, and opens official PCA Case Study PDFs in an embedded in-site PDF Viewer (with Study Notes and Split View tabs when a matching `.md` note also exists).
- **Mermaid Diagrams & Callouts:** Renders ` ```mermaid ` blocks as live SVG diagrams (synced to light/dark theme) alongside GFM tables and `[!TIP]` / `[!WARNING]` / `[!CAUTION]` callouts.
- **Standard 5-Section Structure:** Visual cues and quick-jump pills for *TL;DR & Exam Signals*, *Decision Matrix*, *Architecture Diagrams*, *When NOT to Use*, and *Case Study Links*.
- **Quick Scan / Exam Mode (`E`):** High-density review mode that spotlights TL;DR signals, decision matrices, diagrams, and anti-patterns right before the exam.
- **Fast Client-Side Search (`/` or `Cmd/Ctrl + K`):** Instant search across titles, tags, headings, and full Markdown text.
- **Responsive & Accessible:** Desktop 3-column reading layout with scrollspy TOC, mobile swipeable navigation drawer, sticky/stacked responsive tables, and light/dark theme toggle.

## Repository Structure

```text
.
├── .github/workflows/deploy.yml   # Builds manifest & deploys to GitHub Pages
├── assets/
│   ├── css/styles.css             # Lightweight themeable styles & Exam Mode
│   └── js/app.js                  # Direct .md renderer, Mermaid, search, TOC
├── case-studies/                  # Official PCA case study PDFs (auto-discovered)
│   └── pdfs/                      # Drop official PCA case study PDFs here
├── exam-guide/                    # Official PCA Certification Exam Guide PDF (auto-discovered)
├── learning-plan/                 # Exam-guide-mapped Google Skills learning plan (.md)
├── notes/                         # Topic notes (.md) — flat or grouped in subfolders
│   ├── compute-and-gke.md
│   └── storage-and-databases.md
├── scripts/
│   ├── build-manifest.mjs         # Scans .md folders -> content-manifest.json
│   └── dev-server.mjs             # Zero-dependency local preview server
├── templates/
│   ├── topic-note-template.md     # Standard 5-section visual note template
│   └── note-generation-prompt.md  # Reusable prompt for NotebookLM-grounded notes + .png visuals
├── index.html                     # Static entry point
├── mistakes-log.md                # Practice exam mistakes log
├── site-config.json               # Site title, default note, optional GitHub repo
└── content-manifest.json          # Auto-generated navigation & search index
```

## How to Add or Edit a Note

1. **Create a `.md` file** in `notes/` (for a topic) or `case-studies/` (for a case study). You can copy [`templates/topic-note-template.md`](./templates/topic-note-template.md) to keep the 5-section structure consistent.
   - Optional frontmatter at the top of any `.md` file:
     ```yaml
     ---
     title: VPC & Hybrid Networking
     domain: Networking
     order: 3
     examWeight: High
     tags: [vpc, interconnect, cloud-vpn, load-balancing]
     summary: Shared VPC vs VPC Peering, Interconnect vs HA VPN, and LB selection.
     ---
     ```
   - Relative links between notes work automatically (e.g., `[Altostrat Media](../case-studies/altostrat-media.md)`).
2. **Preview locally** (regenerates `content-manifest.json` and starts a local server at `http://localhost:4173`):
   ```bash
   npm run dev
   ```
   *(Or run `npm run build` if you just want to update `content-manifest.json`.)*
3. **Commit and push to `main`:**
   ```bash
   git add .
   git commit -m "Add VPC & Hybrid Networking note"
   git push origin main
   ```
   The GitHub Actions workflow automatically regenerates `content-manifest.json` and deploys the updated site to GitHub Pages.

## One-Time GitHub Pages Setup

1. Push this repository to GitHub (default branch `main`).
2. Go to **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. *(Optional)* Set `"githubRepo": "your-username/your-repo"` in `site-config.json` if you use a custom domain so the **GitHub** button on each note links directly to the source `.md` file. On `*.github.io/<repo>`, this is auto-detected.
