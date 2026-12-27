#!/usr/bin/env node
/**
 * Zero-dependency manifest generator for the GCP PCA Review Site.
 * Scans `notes/`, `case-studies/`, and `mistakes-log.md` (plus `mistakes-log/` if present)
 * and outputs `content-manifest.json` for sidebar navigation and fast client-side search.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUTPUT_FILE = path.join(ROOT, 'content-manifest.json');

const COLLECTIONS = [
  { id: 'topics', label: 'Topics', dir: 'notes', order: 1 },
  { id: 'exam-guide', label: 'Exam Guide', dir: 'exam-guide', pdfOnly: true, order: 2 },
  { id: 'case-studies', label: 'Case Studies', dir: 'case-studies', includePdfs: true, order: 3 },
  { id: 'mistakes-log', label: 'Mistakes Log', file: 'mistakes-log.md', dir: 'mistakes-log', order: 4 },
  { id: 'learning-plan', label: 'Learning Plan', dir: 'learning-plan', order: 5 },
  { id: 'architect-references', label: 'Architect References', file: 'architect-references.md', dir: 'architect-references', order: 6 }
];

/**
 * Parse lightweight YAML-like frontmatter delimited by --- at the top of a file.
 */
function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) {
    return { data: {}, body: raw };
  }
  const fmBlock = match[1];
  const body = raw.slice(match[0].length);
  const data = {};

  for (const line of fmBlock.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;
    const key = trimmed.slice(0, colonIdx).trim();
    let val = trimmed.slice(colonIdx + 1).trim();

    // Handle inline arrays: [a, b, c]
    if (val.startsWith('[') && val.endsWith(']')) {
      data[key] = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else {
      val = val.replace(/^["']|["']$/g, '');
      if (val === 'true') data[key] = true;
      else if (val === 'false') data[key] = false;
      else if (/^\d+$/.test(val)) data[key] = Number(val);
      else data[key] = val;
    }
  }

  return { data, body };
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[`*_~()[\]{}?!.,:;'"/\\&+@#$%^=<>|]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function extractTitle(frontmatter, body, filePath) {
  if (frontmatter.title) return String(frontmatter.title);
  const h1 = body.match(/^#\s+(.+)$/m);
  if (h1) return h1[1].trim().replace(/[*_`]/g, '');
  const base = path.basename(filePath, '.md');
  return base
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function extractHeadings(body) {
  const headings = [];
  let inCodeFence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;
    const m = line.match(/^(#{2,3})\s+(.+)$/);
    if (m) {
      const level = m[1].length;
      const text = m[2].trim().replace(/[*_`]/g, '');
      headings.push({ level, text, id: slugify(text) });
    }
  }
  return headings;
}

/**
 * Strip markdown syntax and mermaid code blocks to create a compact plain-text search corpus.
 */
function extractSearchText(body) {
  return body
    .replace(/```mermaid[\s\S]*?```/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[>*_~|#-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fileExists(absPath) {
  try {
    await fs.access(absPath);
    return true;
  } catch {
    return false;
  }
}

async function collectFiles(dirPath, extension) {
  const results = [];
  let entries;
  try {
    entries = await fs.readdir(dirPath, { withFileTypes: true });
  } catch {
    return results;
  }

  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      const nested = await collectFiles(full, extension);
      results.push(...nested);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(extension)) {
      results.push(full);
    }
  }
  return results;
}

async function resolveLinkedPdf(absMdPath, fm, collection) {
  const mdDir = path.dirname(absMdPath);
  const candidates = [];

  if (fm.pdf) {
    const rawPdf = String(fm.pdf).trim();
    candidates.push(path.resolve(mdDir, rawPdf));
    candidates.push(path.resolve(ROOT, rawPdf));
  }

  if (collection.id === 'case-studies') {
    const base = path.basename(absMdPath, '.md');
    candidates.push(path.join(ROOT, 'case-studies', 'pdfs', `${base}.pdf`));
    candidates.push(path.join(mdDir, `${base}.pdf`));
  }

  for (const candidate of candidates) {
    if (candidate.startsWith(ROOT) && (await fileExists(candidate))) {
      return path.relative(ROOT, candidate).split(path.sep).join('/');
    }
  }
  return null;
}

async function buildEntry(absPath, collection) {
  const relPath = path.relative(ROOT, absPath).split(path.sep).join('/');
  const raw = await fs.readFile(absPath, 'utf8');
  const stat = await fs.stat(absPath);
  const { data: fm, body } = parseFrontmatter(raw);

  // Determine optional subgroup (domain) from frontmatter or nested folder
  let domain = fm.domain || '';
  if (!domain && collection.dir && relPath.startsWith(`${collection.dir}/`)) {
    const sub = path.dirname(relPath.slice(collection.dir.length + 1));
    if (sub && sub !== '.') {
      domain = sub
        .split('/')
        .map((seg) => seg.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))
        .join(' / ');
    }
  }

  const title = extractTitle(fm, body, relPath);
  const headings = extractHeadings(body);
  const searchText = extractSearchText(body);
  const wordCount = searchText ? searchText.split(/\s+/).length : 0;
  const readingMinutes = Math.max(1, Math.round(wordCount / 220));
  const pdf = await resolveLinkedPdf(absPath, fm, collection);

  return {
    type: 'markdown',
    path: relPath,
    pdf,
    collection: collection.id,
    collectionLabel: collection.label,
    domain,
    title,
    summary: fm.summary || '',
    tags: Array.isArray(fm.tags) ? fm.tags : [],
    order: typeof fm.order === 'number' ? fm.order : 999,
    examWeight: fm.examWeight || '',
    updatedAt: stat.mtime.toISOString().slice(0, 10),
    readingMinutes,
    headings,
    searchText
  };
}

async function buildStandalonePdfEntry(absPdfPath, collection) {
  const relPath = path.relative(ROOT, absPdfPath).split(path.sep).join('/');
  const stat = await fs.stat(absPdfPath);
  const base = path.basename(absPdfPath, path.extname(absPdfPath));
  const title = base
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bPca\b/g, 'PCA')
    .replace(/\bGcp\b/g, 'GCP')
    .replace(/\bEhr\b/g, 'EHR')
    .replace(/\bKnightmotives\b/g, 'KnightMotives');

  const isExamGuide = collection.id === 'exam-guide';

  return {
    type: 'pdf',
    path: relPath,
    pdf: relPath,
    collection: collection.id,
    collectionLabel: collection.label,
    domain: isExamGuide ? '' : 'Official PCA Case Study',
    title,
    summary: isExamGuide
      ? `Official Google Cloud PCA certification exam guide PDF (${path.basename(absPdfPath)}).`
      : `Official Google Cloud PCA case study PDF (${path.basename(absPdfPath)}).`,
    tags: isExamGuide ? ['exam-guide', 'official-pdf'] : ['case-study', 'official-pdf'],
    order: 500,
    examWeight: isExamGuide ? '' : 'High',
    updatedAt: stat.mtime.toISOString().slice(0, 10),
    readingMinutes: 5,
    headings: [],
    searchText: isExamGuide
      ? `${title} official pdf certification exam guide sections objectives`
      : `${title} official pdf case study`
  };
}

async function main() {
  const items = [];
  const seen = new Set();
  const linkedPdfs = new Set();

  for (const col of COLLECTIONS) {
    if (col.file) {
      const absFile = path.join(ROOT, col.file);
      if (await fileExists(absFile)) {
        const rel = path.relative(ROOT, absFile).split(path.sep).join('/');
        if (!seen.has(rel)) {
          seen.add(rel);
          const entry = await buildEntry(absFile, col);
          if (entry.pdf) linkedPdfs.add(entry.pdf);
          items.push(entry);
        }
      }
    }

    if (col.dir) {
      const absDir = path.join(ROOT, col.dir);

      if (col.pdfOnly) {
        // PDF-only sections (e.g., Exam Guide) are sourced directly from official PDFs
        const pdfFiles = await collectFiles(absDir, '.pdf');
        for (const pdfFile of pdfFiles) {
          const rel = path.relative(ROOT, pdfFile).split(path.sep).join('/');
          if (!seen.has(rel)) {
            seen.add(rel);
            items.push(await buildStandalonePdfEntry(pdfFile, col));
          }
        }
      } else {
        const mdFiles = await collectFiles(absDir, '.md');
        for (const file of mdFiles) {
          const rel = path.relative(ROOT, file).split(path.sep).join('/');
          if (!seen.has(rel)) {
            seen.add(rel);
            const entry = await buildEntry(file, col);
            if (entry.pdf) linkedPdfs.add(entry.pdf);
            items.push(entry);
          }
        }

        if (col.includePdfs) {
          const pdfFiles = await collectFiles(absDir, '.pdf');
          for (const pdfFile of pdfFiles) {
            const rel = path.relative(ROOT, pdfFile).split(path.sep).join('/');
            if (!seen.has(rel) && !linkedPdfs.has(rel)) {
              seen.add(rel);
              items.push(await buildStandalonePdfEntry(pdfFile, col));
            }
          }
        }
      }
    }
  }

  // Sort items within collections by explicit `order`, then domain, then title
  const colOrderMap = new Map(COLLECTIONS.map((c) => [c.id, c.order]));
  items.sort((a, b) => {
    const colDiff = (colOrderMap.get(a.collection) ?? 99) - (colOrderMap.get(b.collection) ?? 99);
    if (colDiff !== 0) return colDiff;
    if (a.order !== b.order) return a.order - b.order;
    const domDiff = a.domain.localeCompare(b.domain);
    if (domDiff !== 0) return domDiff;
    return a.title.localeCompare(b.title);
  });

  const manifest = {
    generatedAt: new Date().toISOString(),
    collections: COLLECTIONS.map(({ id, label }) => ({ id, label })),
    notes: items
  };

  await fs.writeFile(OUTPUT_FILE, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Generated content-manifest.json with ${items.length} Markdown note(s).`);
}

main().catch((err) => {
  console.error('Failed to build content manifest:', err);
  process.exit(1);
});
