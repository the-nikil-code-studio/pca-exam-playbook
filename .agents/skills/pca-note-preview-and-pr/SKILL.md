---
name: pca-note-preview-and-pr
description: >-
  After PCA study notes are created or merged via /pca-note-merger, start the
  local PCA review site (http://localhost:4173), ask the user to visually verify
  the changes in their browser, and—only after explicit user confirmation—commit
  the note changes to a new branch, push, and open a Pull Request to main via
  the GitHub MCP server. Use this skill automatically after /pca-note-merger
  completes, or when invoked via /pca-note-preview-and-pr.
---

# PCA Note Local Preview & PR Workflow

Automates local browser verification and Pull Request creation to `main` after `/pca-note-merger` creates or updates study notes.

## Repository Target
- **GitHub Owner:** `the-nikil-code-studio`
- **GitHub Repo:** `pca-exam-playbook`
- **Base Branch:** `main`
- **Local Preview URL:** `http://localhost:4173` (`npm run dev`)

## Workflow Steps

### 1. Start the Local Dev Server
1. Check if a dev server background task is already running (`manage_task` with `Action: "list"`).
2. If not running, start the local preview server as a background daemon:
   - Command: `npm run dev` (runs `node scripts/build-manifest.mjs && node scripts/dev-server.mjs`).
   - Use `IsDaemon: true` so it stays up while the user inspects the site. (If port binding is blocked inside the sandbox, retry with `BypassSandbox: true`.)

### 2. Request Browser Verification & PR Confirmation (Gate)
1. Run `git status --short` to list the exact changed/added files (notes, `.png` visuals, `learning-plan/day-wise-study-plan.md`, `content-manifest.json`).
2. Present a concise summary to the user with:
   - The local preview URL: `http://localhost:4173`
   - A quick checklist to verify in the browser (rendering, Exam Mode `E` toggle, new `.png` visuals, Mermaid diagrams, and updated Day-Wise Study Plan link).
   - A clear prompt asking: **"Please verify the changes at `http://localhost:4173`. Should I proceed with creating a new branch and raising a PR to `main` for these changes?"**
3. **STOP and wait for the user's explicit confirmation.** Never commit, push, or open a PR before the user approves. If the user requests edits, apply them, re-run `npm run build`, and ask them to re-verify.

### 3. Branch, Commit, Push & Raise PR via GitHub MCP
Once the user confirms:
1. Ensure you are creating a clean new branch off `main` (e.g., `notes/<domain-slug>-<short-topic>`):
   ```bash
   git checkout -b notes/<domain-slug>-<short-topic>
   ```
2. Stage ONLY the intended note/visual/tracker/manifest changes (never stage `.DS_Store` or unrelated files):
   ```bash
   git add notes/ learning-plan/day-wise-study-plan.md content-manifest.json
   ```
   *(Adjust paths if other files were intentionally part of the change.)*
3. Commit with a clear, descriptive message and push the branch to `origin`:
   ```bash
   git commit -m "Update <Domain> PCA Master Note (<short summary>)"
   git push -u origin notes/<domain-slug>-<short-topic>
   ```
4. Read the schema for `github` MCP tool `create_pull_request` (if not already loaded) and invoke `call_mcp_tool`:
   - `ServerName`: `"github"`
   - `ToolName`: `"create_pull_request"`
   - `owner`: `"the-nikil-code-studio"`
   - `repo`: `"pca-exam-playbook"`
   - `base`: `"main"`
   - `head`: `"notes/<domain-slug>-<short-topic>"`
   - `title`: Concise PR title (e.g., `notes: merge <topic> into <Domain> Master Note`)
   - `body`: Structured bullet summary of updated Master Note(s), new `.png` visuals, and Day-Wise Study Plan tracker updates.
5. Share the clickable PR URL with the user and let them know the local dev server is still running (or stop it if they ask).
