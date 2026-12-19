/**
 * GCP PCA Exam Review — Lightweight Static Markdown Reader
 * - Renders .md files directly from repo folders using content-manifest.json
 * - Mermaid diagram rendering with live light/dark theme sync
 * - Native Sanitizer API (setHTML) with lazy-loaded DOMPurify fallback
 * - Quick Scan / Exam Mode, client-side full-text search, TOC scrollspy,
 *   relative .md link routing, and accessible scroll-snap <dialog> drawer.
 */

import { marked } from 'https://cdn.jsdelivr.net/npm/marked@15.0.7/lib/marked.esm.js';

const MERMAID_CDN = 'https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs';
const DOMPURIFY_CDN = 'https://cdn.jsdelivr.net/npm/dompurify@3.2.4/dist/purify.es.mjs';

const state = {
  config: {
    title: 'GCP PCA Exam Review',
    subtitle: '15-Day Sprint Handbook',
    githubRepo: '',
    githubBranch: 'main',
    defaultNote: ''
  },
  manifest: null,
  currentPath: null,
  currentEntry: null,
  currentRawMd: '',
  currentViewMode: 'notes',
  mermaidModule: null,
  domPurifyModule: null,
  tocObserver: null
};

const els = {
  siteTitle: document.getElementById('site-title'),
  siteSubtitle: document.getElementById('site-subtitle'),
  desktopNav: document.getElementById('desktop-nav'),
  mobileNav: document.getElementById('mobile-nav'),
  mainContent: document.getElementById('main-content'),
  noteHeader: document.getElementById('note-header'),
  noteBreadcrumb: document.getElementById('note-breadcrumb'),
  noteBadges: document.getElementById('note-badges'),
  caseStudyTabs: document.getElementById('case-study-tabs'),
  quickJumpPills: document.getElementById('quick-jump-pills'),
  pdfViewerSection: document.getElementById('pdf-viewer-section'),
  pdfFilename: document.getElementById('pdf-filename'),
  pdfOpenTab: document.getElementById('pdf-open-tab'),
  pdfDownload: document.getElementById('pdf-download'),
  pdfMobileLink: document.getElementById('pdf-mobile-link'),
  pdfFrame: document.getElementById('pdf-frame'),
  noteContent: document.getElementById('note-content'),
  noteFooter: document.getElementById('note-footer'),
  prevNoteLink: document.getElementById('prev-note-link'),
  nextNoteLink: document.getElementById('next-note-link'),
  tocNav: document.getElementById('toc-nav'),
  copyRawBtn: document.getElementById('copy-raw-btn'),
  githubLink: document.getElementById('github-link'),
  searchInput: document.getElementById('global-search'),
  searchResults: document.getElementById('search-results'),
  examModeToggle: document.getElementById('exam-mode-toggle'),
  examModeBanner: document.getElementById('exam-mode-banner'),
  examModeExit: document.getElementById('exam-mode-exit'),
  themeToggle: document.getElementById('theme-toggle'),
  drawer: document.getElementById('mobile-drawer'),
  drawerOpen: document.getElementById('drawer-open'),
  drawerClose: document.getElementById('drawer-close')
};

/* ==========================================================================
   1. Color Scheme Toggle (Modern Web Guidance: <meta name="color-scheme">)
   ========================================================================== */
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const darkMql = window.matchMedia('(prefers-color-scheme: dark)');

function getEffectiveScheme() {
  const metaVal = colorSchemeMeta?.content;
  if (metaVal === 'dark' || metaVal === 'light') return metaVal;
  return darkMql.matches ? 'dark' : 'light';
}

function applyStoredColorScheme(val) {
  if (colorSchemeMeta) {
    colorSchemeMeta.content = val === 'dark' || val === 'light' ? val : 'light dark';
  }
  rerenderMermaidDiagrams();
}

function toggleColorScheme() {
  const current = getEffectiveScheme();
  const target = current === 'dark' ? 'light' : 'dark';
  const systemPref = darkMql.matches ? 'dark' : 'light';

  try {
    if (target === systemPref) {
      localStorage.removeItem('color-scheme');
      applyStoredColorScheme(null);
    } else {
      localStorage.setItem('color-scheme', target);
      applyStoredColorScheme(target);
    }
  } catch {
    applyStoredColorScheme(target === systemPref ? null : target);
  }
}

window.addEventListener('storage', (e) => {
  if (e.key === 'color-scheme') {
    applyStoredColorScheme(e.newValue);
  }
});

darkMql.addEventListener('change', () => {
  if (colorSchemeMeta?.content === 'light dark') {
    rerenderMermaidDiagrams();
  }
});

/* ==========================================================================
   2. Quick Scan / Exam Mode
   ========================================================================== */
function setExamMode(enabled) {
  document.documentElement.dataset.examMode = enabled ? 'true' : 'false';
  els.examModeToggle.setAttribute('aria-pressed', String(enabled));
  els.examModeBanner.hidden = !enabled;
  try {
    localStorage.setItem('pca-exam-mode', enabled ? '1' : '0');
  } catch {}
}

function initExamMode() {
  let initial = false;
  try {
    initial = localStorage.getItem('pca-exam-mode') === '1';
  } catch {}
  setExamMode(initial);
}

/* ==========================================================================
   3. Mobile Navigation Drawer (<dialog> + scroll-snap + fallbacks)
   ========================================================================== */
function initMobileDrawer() {
  const drawer = els.drawer;
  const openBtn = els.drawerOpen;
  const closeBtn = els.drawerClose;
  if (!drawer || !openBtn || !closeBtn) return;

  const scroller = drawer.querySelector('.Drawer-scroller');
  const sheet = drawer.querySelector('.Drawer-sheet');

  async function openDrawer() {
    drawer.showModal();
    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }

  function closeDrawer() {
    if (!drawer.open) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }

  if (!CSS.supports('animation-timeline: scroll()')) {
    scroller.addEventListener('scroll', () => {
      const width = sheet.offsetWidth || 1;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    });
  }

  const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      if (entry.intersectionRatio < visibleThreshold && drawer.open) {
        drawer.close();
        openBtn.setAttribute('aria-expanded', 'false');
      } else if (entry.intersectionRatio >= 0.99 && drawer.open) {
        openBtn.setAttribute('aria-expanded', 'true');
      }
    },
    { root: drawer, threshold: [visibleThreshold, 1] }
  );
  observer.observe(sheet);

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (event) => {
    if (!sheet.contains(event.target)) closeDrawer();
  });
  drawer.addEventListener('cancel', (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  });

  // Close drawer when selecting a link inside it
  els.mobileNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeDrawer();
  });
}

/* ==========================================================================
   4. HTML Sanitization (Native Sanitizer API + Lazy DOMPurify Fallback)
   ========================================================================== */
const ALLOWED_ELEMENTS = [
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'br', 'hr',
  'ul', 'ol', 'li', 'dl', 'dt', 'dd',
  'blockquote', 'pre', 'code', 'kbd', 'strong', 'b', 'em', 'i', 'del', 's', 'mark', 'sup', 'sub',
  'a', 'img', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption',
  'div', 'span', 'section', 'details', 'summary', 'input'
];

const ALLOWED_ATTRIBUTES = [
  'href', 'title', 'alt', 'src', 'class', 'id', 'type', 'checked', 'disabled',
  'scope', 'colspan', 'rowspan', 'open', 'align', 'target', 'rel'
];

async function safeSetHTML(el, html) {
  if ('setHTML' in Element.prototype) {
    el.setHTML(html, {
      sanitizer: {
        elements: ALLOWED_ELEMENTS,
        attributes: ALLOWED_ATTRIBUTES
      }
    });
    return;
  }

  if (!state.domPurifyModule) {
    const mod = await import(DOMPURIFY_CDN);
    state.domPurifyModule = mod.default ?? mod;
  }
  el.innerHTML = state.domPurifyModule.sanitize(html, {
    ALLOWED_TAGS: [...ALLOWED_ELEMENTS, '#text'],
    ALLOWED_ATTR: ALLOWED_ATTRIBUTES,
    ALLOW_ARIA_ATTR: false,
    ALLOW_DATA_ATTR: false,
    KEEP_CONTENT: false
  });
}

/* ==========================================================================
   5. Markdown Parsing, Mermaid Rendering & Post-Processing
   ========================================================================== */
function stripFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  return match ? raw.slice(match[0].length) : raw;
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[`*_~()[\]{}?!.,:;'"/\\&+@#$%^=<>|]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function classifySection(headingText) {
  const lower = headingText.toLowerCase();
  if (/tl;dr|exam signal|quick summary|overview/.test(lower)) return 'tldr';
  if (/foundation|core concept|basic|glossary|what is what/.test(lower)) return 'foundations';
  if (/decision matrix|decision matrices|comparison|trade-?off|service mapping|architecture mapping/.test(lower)) return 'matrix';
  if (/diagram|architecture|flow/.test(lower)) return 'diagrams';
  if (/when not to use|anti-?pattern|distractor|pitfall|trap/.test(lower)) return 'antipatterns';
  if (/case stud|real-?world/.test(lower)) return 'casestudies';
  return 'general';
}

function getSectionPillLabel(type, fallbackText) {
  switch (type) {
    case 'tldr': return 'TL;DR & Signals';
    case 'foundations': return 'Foundations';
    case 'matrix': return 'Decision Matrix';
    case 'diagrams': return 'Diagrams';
    case 'antipatterns': return 'When NOT to Use';
    case 'casestudies': return 'Case Studies';
    default: return fallbackText;
  }
}

async function getMermaid() {
  if (!state.mermaidModule) {
    const mod = await import(MERMAID_CDN);
    state.mermaidModule = mod.default ?? mod;
  }
  return state.mermaidModule;
}

async function renderMermaidBlocks(container) {
  const blocks = container.querySelectorAll('.mermaid-container[data-mermaid-source]');
  if (!blocks.length) return;

  const mermaid = await getMermaid();
  const isDark = getEffectiveScheme() === 'dark';
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: isDark ? 'dark' : 'default',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  });

  let idx = 0;
  for (const el of blocks) {
    const source = el.getAttribute('data-mermaid-source') || '';
    const id = `mermaid-svg-${Date.now()}-${idx++}`;
    try {
      const { svg } = await mermaid.render(id, source);
      el.innerHTML = svg;
    } catch (err) {
      el.innerHTML = `<pre class="mermaid-error">Mermaid render error:\n${escapeHtml(String(err?.message || err))}</pre>`;
    }
  }
}

function rerenderMermaidDiagrams() {
  if (els.noteContent) {
    renderMermaidBlocks(els.noteContent);
  }
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function resolveRelativePath(baseNotePath, relativeHref) {
  const [rawTarget, anchor] = relativeHref.split('#');
  const baseParts = baseNotePath.split('/');
  baseParts.pop(); // remove filename
  for (const seg of rawTarget.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') baseParts.pop();
    else baseParts.push(seg);
  }
  return { path: baseParts.join('/'), anchor: anchor || '' };
}

function postProcessNoteDOM(container, notePath) {
  // 1. Add stable slug IDs to headings
  const usedIds = new Map();
  const headings = [];
  for (const h of container.querySelectorAll('h2, h3')) {
    const baseId = slugify(h.textContent || 'section');
    const count = usedIds.get(baseId) || 0;
    usedIds.set(baseId, count + 1);
    const finalId = count === 0 ? baseId : `${baseId}-${count}`;
    h.id = finalId;
    headings.push({ el: h, level: Number(h.tagName[1]), text: h.textContent.trim(), id: finalId });
  }

  // 2. Transform Mermaid code fences into .mermaid-container placeholders
  for (const pre of container.querySelectorAll('pre')) {
    const code = pre.querySelector('code');
    if (!code) continue;
    if (code.classList.contains('language-mermaid')) {
      const div = document.createElement('div');
      div.className = 'mermaid-container';
      div.setAttribute('data-mermaid-source', code.textContent || '');
      div.textContent = 'Rendering diagram…';
      pre.replaceWith(div);
    } else {
      // Wrap standard code blocks with a copy button
      const wrapper = document.createElement('div');
      wrapper.className = 'code-block-wrapper';
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'code-copy-btn';
      copyBtn.textContent = 'Copy';
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(code.textContent || '');
          copyBtn.textContent = 'Copied';
          setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1400);
        } catch {}
      });
      wrapper.appendChild(copyBtn);
    }
  }

  // 3. Enhance GitHub-style Callouts (> [!NOTE], [!TIP], [!WARNING], [!IMPORTANT], [!CAUTION])
  for (const bq of container.querySelectorAll('blockquote')) {
    const firstP = bq.querySelector('p');
    if (!firstP) continue;
    const match = firstP.innerHTML.match(/^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(?:<br\s*\/?>|\n)?([\s\S]*)$/i);
    if (match) {
      const kind = match[1].toLowerCase();
      bq.classList.add('callout', `callout-${kind}`);
      const titleSpan = document.createElement('span');
      titleSpan.className = 'callout-title';
      titleSpan.textContent = match[1].toUpperCase();
      firstP.innerHTML = match[2].trim();
      bq.prepend(titleSpan);
    }
  }

  // 4. Enhance tables into accessible, sticky, container-query responsive tables
  for (const table of container.querySelectorAll('table')) {
    const headers = Array.from(table.querySelectorAll('thead th')).map((th) => th.textContent.trim());
    for (const row of table.querySelectorAll('tbody tr')) {
      const cells = Array.from(row.children);
      cells.forEach((cell, idx) => {
        if (idx === 0 && cell.tagName === 'TD') {
          const th = document.createElement('th');
          th.scope = 'row';
          th.innerHTML = cell.innerHTML;
          cell.replaceWith(th);
        } else if (headers[idx]) {
          cell.setAttribute('data-label', headers[idx]);
        }
      });
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'table-wrapper';
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', headers[0] ? `${headers[0]} comparison table` : 'Comparison table');
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  }

  // 5. Rewrite relative .md links to SPA hash routes
  for (const a of container.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href') || '';
    if (/^(https?:|mailto:|tel:)/i.test(href)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      continue;
    }
    if (href.startsWith('#')) continue;
    if (/\.(md|pdf)(#.*)?$/i.test(href)) {
      const resolved = resolveRelativePath(notePath, href);
      const hash = resolved.anchor
        ? `#note=${encodeURIComponent(resolved.path)}&section=${encodeURIComponent(resolved.anchor)}`
        : `#note=${encodeURIComponent(resolved.path)}`;
      a.setAttribute('href', hash);
    }
  }

  // 5b. Rewrite relative image src paths relative to the current Markdown file
  for (const img of container.querySelectorAll('img[src]')) {
    const src = img.getAttribute('src') || '';
    if (/^(https?:|data:|\/)/i.test(src)) continue;
    const resolved = resolveRelativePath(notePath, src);
    img.setAttribute('src', `./${resolved.path.split('/').map(encodeURIComponent).join('/')}`);
    img.loading = 'lazy';
  }

  // 6. Group H2 sections into <section class="note-section" data-section-type="...">
  const children = Array.from(container.childNodes);
  const grouped = document.createDocumentFragment();
  let currentSection = null;
  const canonicalPills = [];

  for (const node of children) {
    if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'H2') {
      currentSection = document.createElement('section');
      currentSection.className = 'note-section';
      const sectionType = classifySection(node.textContent || '');
      currentSection.setAttribute('data-section-type', sectionType);
      currentSection.appendChild(node);
      grouped.appendChild(currentSection);

      if (sectionType !== 'general') {
        canonicalPills.push({
          id: node.id,
          type: sectionType,
          label: getSectionPillLabel(sectionType, node.textContent.trim())
        });
      }
    } else if (currentSection) {
      currentSection.appendChild(node);
    } else {
      grouped.appendChild(node);
    }
  }
  container.replaceChildren(grouped);

  return { headings, canonicalPills };
}

/* ==========================================================================
   6. Navigation, TOC & Home Dashboard
   ========================================================================== */
function buildSidebarMarkup(activePath) {
  const { collections, notes } = state.manifest;
  const frag = document.createDocumentFragment();

  // Overview link
  const homeGroup = document.createElement('div');
  homeGroup.className = 'nav-group';
  const homeList = document.createElement('ul');
  homeList.className = 'nav-list';
  const homeLi = document.createElement('li');
  const homeA = document.createElement('a');
  homeA.className = 'nav-link';
  homeA.href = '#home';
  if (!activePath) homeA.setAttribute('aria-current', 'page');
  homeA.textContent = 'Overview & Sprint Dashboard';
  homeLi.appendChild(homeA);
  homeList.appendChild(homeLi);
  homeGroup.appendChild(homeList);
  frag.appendChild(homeGroup);

  for (const col of collections) {
    const colNotes = notes.filter((n) => n.collection === col.id);
    if (!colNotes.length) continue;

    const group = document.createElement('div');
    group.className = 'nav-group';

    const title = document.createElement('h2');
    title.className = 'nav-group-title';
    title.textContent = `${col.label} (${colNotes.length})`;
    group.appendChild(title);

    // Sub-group by domain if any note has a domain
    const byDomain = new Map();
    for (const n of colNotes) {
      const key = n.domain || '';
      if (!byDomain.has(key)) byDomain.set(key, []);
      byDomain.get(key).push(n);
    }

    for (const [domain, domainNotes] of byDomain.entries()) {
      if (domain) {
        const sub = document.createElement('h3');
        sub.className = 'nav-subgroup-title';
        sub.textContent = domain;
        group.appendChild(sub);
      }

      const ul = document.createElement('ul');
      ul.className = 'nav-list';
      for (const note of domainNotes) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.className = 'nav-link';
        a.href = `#note=${encodeURIComponent(note.path)}`;
        if (note.path === activePath) a.setAttribute('aria-current', 'page');

        const labelSpan = document.createElement('span');
        labelSpan.textContent = note.title;
        a.appendChild(labelSpan);

        if (note.pdf) {
          const pdfPill = document.createElement('span');
          pdfPill.className = 'nav-pdf-pill';
          pdfPill.textContent = 'PDF';
          a.appendChild(pdfPill);
        } else {
          const metaSpan = document.createElement('span');
          metaSpan.className = 'nav-link-meta';
          metaSpan.textContent = `${note.readingMinutes}m`;
          a.appendChild(metaSpan);
        }

        li.appendChild(a);
        ul.appendChild(li);
      }
      group.appendChild(ul);
    }
    frag.appendChild(group);
  }

  return frag;
}

function renderSidebars(activePath) {
  els.desktopNav.replaceChildren(buildSidebarMarkup(activePath));
  els.mobileNav.replaceChildren(buildSidebarMarkup(activePath));
}

function renderTOC(headings) {
  if (state.tocObserver) {
    state.tocObserver.disconnect();
    state.tocObserver = null;
  }

  if (!headings.length) {
    els.tocNav.innerHTML = '<span style="padding-left:0.75rem;font-size:0.8rem;color:var(--text-muted)">No sections</span>';
    return;
  }

  const frag = document.createDocumentFragment();
  const linkById = new Map();

  for (const h of headings) {
    const a = document.createElement('a');
    a.className = `toc-link ${h.level === 3 ? 'is-h3' : ''}`;
    a.href = `#note=${encodeURIComponent(state.currentPath)}&section=${encodeURIComponent(h.id)}`;
    a.textContent = h.text;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(h.id)?.scrollIntoView();
      history.replaceState(null, '', a.href);
    });
    linkById.set(h.id, a);
    frag.appendChild(a);
  }
  els.tocNav.replaceChildren(frag);

  state.tocObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          for (const link of linkById.values()) link.classList.remove('is-active');
          linkById.get(entry.target.id)?.classList.add('is-active');
          break;
        }
      }
    },
    { rootMargin: '-80px 0px -70% 0px', threshold: 0 }
  );

  for (const h of headings) {
    state.tocObserver.observe(h.el);
  }
}

function getGithubFileUrl(relPath) {
  let repo = (state.config.githubRepo || '').trim();
  if (!repo && window.location.hostname.endsWith('.github.io')) {
    const owner = window.location.hostname.replace('.github.io', '');
    const firstSeg = window.location.pathname.split('/').filter(Boolean)[0];
    if (owner && firstSeg) repo = `${owner}/${firstSeg}`;
  }
  if (!repo) return '';
  const branch = state.config.githubBranch || 'main';
  return `https://github.com/${repo}/blob/${branch}/${relPath}`;
}

function loadPdfIntoViewer(pdfRelPath, title) {
  const encodedUrl = `./${pdfRelPath.split('/').map(encodeURIComponent).join('/')}`;
  const viewerUrl = `${encodedUrl}#view=FitH&toolbar=1`;
  const fileName = pdfRelPath.split('/').pop() || pdfRelPath;

  els.pdfFilename.textContent = fileName;
  els.pdfOpenTab.href = encodedUrl;
  els.pdfDownload.href = encodedUrl;
  els.pdfDownload.setAttribute('download', fileName);
  els.pdfMobileLink.href = encodedUrl;
  els.pdfFrame.title = `${title} — Official Case Study PDF`;
  if (els.pdfFrame.getAttribute('src') !== viewerUrl) {
    els.pdfFrame.setAttribute('src', viewerUrl);
  }
}

function setCaseStudyView(mode, entry) {
  const hasPdf = Boolean(entry?.pdf) && (entry?.type === 'pdf' || entry?.collection === 'case-studies');
  const hasNotes = entry?.type !== 'pdf';
  let resolvedMode = mode;

  if (!hasPdf) resolvedMode = 'notes';
  else if (!hasNotes) resolvedMode = 'pdf';
  else if (resolvedMode === 'split' && window.innerWidth < 1120) resolvedMode = 'pdf';

  state.currentViewMode = resolvedMode;
  document.documentElement.dataset.viewMode = resolvedMode;

  if (hasPdf && hasNotes) {
    els.caseStudyTabs.hidden = false;
    for (const btn of els.caseStudyTabs.querySelectorAll('.view-tab')) {
      btn.setAttribute('aria-selected', String(btn.dataset.view === resolvedMode));
    }
  } else {
    els.caseStudyTabs.hidden = true;
  }

  const showPdf = hasPdf && (resolvedMode === 'pdf' || resolvedMode === 'split');
  const showNotes = hasNotes && (resolvedMode === 'notes' || resolvedMode === 'split');

  els.pdfViewerSection.hidden = !showPdf;
  els.noteContent.hidden = !showNotes;
  els.copyRawBtn.hidden = !showNotes;

  if (els.quickJumpPills.children.length > 0) {
    els.quickJumpPills.hidden = !showNotes;
  }
}

function renderHomeDashboard() {
  state.currentPath = null;
  state.currentEntry = null;
  state.currentRawMd = '';
  setCaseStudyView('notes', null);
  els.pdfFrame.removeAttribute('src');
  renderSidebars(null);
  els.noteHeader.hidden = true;
  els.noteFooter.hidden = true;
  els.noteContent.hidden = false;
  renderTOC([]);
  document.title = state.config.title;

  const { collections, notes } = state.manifest;
  let html = `
    <h1>${escapeHtml(state.config.title)}</h1>
    <p>Fast, zero-bloat review hub built directly from Markdown files in this repository. Use <strong>Exam Mode</strong> (<kbd>E</kbd>) for rapid pre-exam scanning of TL;DR signals, decision matrices, Mermaid diagrams, and anti-patterns, or press <kbd>/</kbd> to search across all notes.</p>
  `;

  for (const col of collections) {
    const colNotes = notes.filter((n) => n.collection === col.id);
    if (!colNotes.length) continue;
    html += `<h2>${escapeHtml(col.label)}</h2><div class="home-grid">`;
    for (const n of colNotes) {
      html += `
        <a class="home-card" href="#note=${encodeURIComponent(n.path)}">
          <div class="home-card-title">${escapeHtml(n.title)}</div>
          <div class="home-card-summary">${escapeHtml(n.summary || n.searchText.slice(0, 120) + '…')}</div>
          <div class="home-card-meta">
            <span>${escapeHtml(n.domain || col.label)}</span>
            <span>${n.readingMinutes} min read</span>
          </div>
        </a>
      `;
    }
    html += `</div>`;
  }

  els.noteContent.innerHTML = html;
}

async function renderNote(notePath, sectionId = '') {
  const entry = state.manifest.notes.find((n) => n.path === notePath);
  if (!entry) {
    setCaseStudyView('notes', null);
    els.noteHeader.hidden = true;
    els.noteFooter.hidden = true;
    els.noteContent.hidden = false;
    els.noteContent.innerHTML = `<div class="error-state">Note not found: <code>${escapeHtml(notePath)}</code></div>`;
    return;
  }

  state.currentPath = notePath;
  state.currentEntry = entry;
  renderSidebars(notePath);

  // Update header metadata common to both PDF and Markdown entries
  els.noteHeader.hidden = false;
  els.noteBreadcrumb.textContent = entry.domain
    ? `${entry.collectionLabel} / ${entry.domain}`
    : entry.collectionLabel;

  const isPdfEntry = Boolean(entry.pdf) && (entry.type === 'pdf' || entry.collection === 'case-studies');

  const badges = [];
  if (isPdfEntry) badges.push('<span class="badge badge-accent">Official PDF</span>');
  if (entry.examWeight) badges.push(`<span class="badge">Exam Weight: ${escapeHtml(entry.examWeight)}</span>`);
  if (entry.type !== 'pdf') badges.push(`<span class="badge">${entry.readingMinutes} min read</span>`);
  for (const tag of entry.tags || []) {
    badges.push(`<span class="badge">#${escapeHtml(tag)}</span>`);
  }
  els.noteBadges.innerHTML = badges.join('');

  const ghUrl = getGithubFileUrl(isPdfEntry && entry.type === 'pdf' ? entry.pdf : notePath);
  if (ghUrl) {
    els.githubLink.href = ghUrl;
    els.githubLink.hidden = false;
  } else {
    els.githubLink.hidden = true;
  }

  if (isPdfEntry) {
    loadPdfIntoViewer(entry.pdf, entry.title);
  } else {
    els.pdfFrame.removeAttribute('src');
  }

  // Standalone PDF Case Study (no .md file yet)
  if (entry.type === 'pdf') {
    state.currentRawMd = '';
    els.quickJumpPills.innerHTML = '';
    els.quickJumpPills.hidden = true;
    els.noteContent.innerHTML = '';
    renderTOC([]);
    renderPager(notePath);
    setCaseStudyView('pdf', entry);
    document.title = `${entry.title} — ${state.config.title}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  els.noteContent.innerHTML = '<div class="loading-state">Loading note…</div>';

  try {
    const res = await fetch(`./${notePath}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rawMd = await res.text();
    state.currentRawMd = rawMd;

    const bodyMd = stripFrontmatter(rawMd);
    const rawHtml = marked.parse(bodyMd, { gfm: true, breaks: false });
    await safeSetHTML(els.noteContent, rawHtml);

    const { headings, canonicalPills } = postProcessNoteDOM(els.noteContent, notePath);

    if (canonicalPills.length) {
      els.quickJumpPills.innerHTML = canonicalPills
        .map(
          (p) =>
            `<a class="jump-pill" data-section-type="${p.type}" href="#note=${encodeURIComponent(notePath)}&section=${encodeURIComponent(p.id)}">${escapeHtml(p.label)}</a>`
        )
        .join('');
    } else {
      els.quickJumpPills.innerHTML = '';
      els.quickJumpPills.hidden = true;
    }

    // Render Mermaid diagrams
    await renderMermaidBlocks(els.noteContent);

    // Render TOC & Pager
    renderTOC(headings);
    renderPager(notePath);
    document.title = `${entry.title} — ${state.config.title}`;

    // If a case study has an official PDF, open the PDF viewer immediately by default
    // (unless navigating directly to a specific Markdown section anchor).
    const initialMode = isPdfEntry && !sectionId ? 'pdf' : 'notes';
    setCaseStudyView(initialMode, entry);

    if (sectionId) {
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView();
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  } catch (err) {
    setCaseStudyView('notes', entry);
    els.noteContent.innerHTML = `<div class="error-state">Could not load <code>${escapeHtml(notePath)}</code>: ${escapeHtml(String(err.message || err))}</div>`;
  }
}

function renderPager(notePath) {
  const notes = state.manifest.notes;
  const idx = notes.findIndex((n) => n.path === notePath);
  if (idx === -1 || notes.length < 2) {
    els.noteFooter.hidden = true;
    return;
  }

  els.noteFooter.hidden = false;
  const prev = notes[idx - 1];
  const next = notes[idx + 1];

  if (prev) {
    els.prevNoteLink.hidden = false;
    els.prevNoteLink.href = `#note=${encodeURIComponent(prev.path)}`;
    els.prevNoteLink.innerHTML = `<span class="pager-dir">← Previous</span><span>${escapeHtml(prev.title)}</span>`;
  } else {
    els.prevNoteLink.hidden = true;
  }

  if (next) {
    els.nextNoteLink.hidden = false;
    els.nextNoteLink.href = `#note=${encodeURIComponent(next.path)}`;
    els.nextNoteLink.innerHTML = `<span class="pager-dir">Next →</span><span>${escapeHtml(next.title)}</span>`;
  } else {
    els.nextNoteLink.hidden = true;
  }
}

/* ==========================================================================
   7. Client-Side Search across Titles, Headings, Tags & Body
   ========================================================================== */
function buildSearchSnippet(text, query) {
  const lower = text.toLowerCase();
  const q = query.toLowerCase();
  const idx = lower.indexOf(q);
  if (idx === -1) return escapeHtml(text.slice(0, 130));
  const start = Math.max(0, idx - 45);
  const end = Math.min(text.length, idx + q.length + 75);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < text.length ? '…' : '';
  const raw = text.slice(start, end);
  const safe = escapeHtml(raw);
  const escapedQ = escapeHtml(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return prefix + safe.replace(new RegExp(`(${escapedQ})`, 'gi'), '<mark>$1</mark>') + suffix;
}

function runSearch(query) {
  const q = query.trim();
  if (!q || !state.manifest) {
    els.searchResults.hidden = true;
    return;
  }

  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const scored = [];

  for (const note of state.manifest.notes) {
    const titleLower = note.title.toLowerCase();
    const tagsLower = (note.tags || []).join(' ').toLowerCase();
    const headingsText = (note.headings || []).map((h) => h.text).join(' ').toLowerCase();
    const bodyLower = (note.searchText || '').toLowerCase();

    let score = 0;
    let matchedAll = true;
    for (const t of terms) {
      let termScore = 0;
      if (titleLower.includes(t)) termScore += 10;
      if (tagsLower.includes(t)) termScore += 6;
      if (headingsText.includes(t)) termScore += 5;
      if (bodyLower.includes(t)) termScore += 2;
      if (termScore === 0) {
        matchedAll = false;
        break;
      }
      score += termScore;
    }

    if (matchedAll && score > 0) {
      const matchedHeading = (note.headings || []).find((h) =>
        terms.some((t) => h.text.toLowerCase().includes(t))
      );
      scored.push({ note, score, matchedHeading });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, 8);

  if (!top.length) {
    els.searchResults.innerHTML = `<div class="search-empty">No matches for "${escapeHtml(q)}"</div>`;
    els.searchResults.hidden = false;
    return;
  }

  els.searchResults.innerHTML = top
    .map(({ note, matchedHeading }) => {
      const href = matchedHeading
        ? `#note=${encodeURIComponent(note.path)}&section=${encodeURIComponent(matchedHeading.id)}`
        : `#note=${encodeURIComponent(note.path)}`;
      const snippet = buildSearchSnippet(note.searchText || note.summary || '', terms[0]);
      return `
        <a class="search-result-item" role="option" href="${href}">
          <div class="search-result-header">
            <span class="search-result-title">${escapeHtml(note.title)}</span>
            <span class="search-result-cat">${escapeHtml(note.collectionLabel)}</span>
          </div>
          <div class="search-result-snippet">${snippet}</div>
        </a>
      `;
    })
    .join('');

  els.searchResults.hidden = false;
}

/* ==========================================================================
   8. Routing & Bootstrap
   ========================================================================== */
function parseHash() {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'home') return { mode: 'home' };
  const params = new URLSearchParams(hash);
  const note = params.get('note');
  const section = params.get('section') || '';
  if (note) return { mode: 'note', note, section };
  return { mode: 'home' };
}

function handleRoute() {
  if (!state.manifest) return;
  const route = parseHash();
  if (route.mode === 'note') {
    renderNote(route.note, route.section);
  } else {
    renderHomeDashboard();
  }
}

async function init() {
  initExamMode();
  initMobileDrawer();

  els.themeToggle.addEventListener('click', toggleColorScheme);
  els.examModeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.examMode !== 'true';
    setExamMode(next);
  });
  els.examModeExit.addEventListener('click', () => setExamMode(false));

  els.caseStudyTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.view-tab');
    if (!btn || !state.currentEntry) return;
    setCaseStudyView(btn.dataset.view, state.currentEntry);
  });

  els.copyRawBtn.addEventListener('click', async () => {
    if (!state.currentRawMd) return;
    try {
      await navigator.clipboard.writeText(state.currentRawMd);
      const span = els.copyRawBtn.querySelector('span');
      if (span) {
        span.textContent = 'Copied!';
        setTimeout(() => { span.textContent = 'Copy MD'; }, 1400);
      }
    } catch {}
  });

  // Search events
  els.searchInput.addEventListener('input', (e) => runSearch(e.target.value));
  els.searchInput.addEventListener('focus', (e) => {
    if (e.target.value.trim()) runSearch(e.target.value);
  });
  els.searchResults.addEventListener('click', () => {
    els.searchResults.hidden = true;
    els.searchInput.value = '';
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-shell')) {
      els.searchResults.hidden = true;
    }
  });

  // Keyboard shortcuts: `/` or Cmd/Ctrl+K for search, `E` for Exam Mode, `Esc` to close search
  document.addEventListener('keydown', (e) => {
    const inInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !inInput)) {
      e.preventDefault();
      els.searchInput.focus();
      els.searchInput.select();
    } else if (e.key === 'Escape' && !els.searchResults.hidden) {
      els.searchResults.hidden = true;
      els.searchInput.blur();
    } else if (e.key.toLowerCase() === 'e' && !inInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const next = document.documentElement.dataset.examMode !== 'true';
      setExamMode(next);
    }
  });

  // Load config & manifest
  try {
    const [cfgRes, manRes] = await Promise.all([
      fetch('./site-config.json').catch(() => null),
      fetch('./content-manifest.json')
    ]);

    if (cfgRes && cfgRes.ok) {
      state.config = { ...state.config, ...(await cfgRes.json()) };
    }
    if (!manRes.ok) {
      throw new Error(`Failed to load content-manifest.json (HTTP ${manRes.status}). Run "npm run build" first.`);
    }
    state.manifest = await manRes.json();

    els.siteTitle.textContent = state.config.title;
    els.siteSubtitle.textContent = state.config.subtitle;

    window.addEventListener('hashchange', handleRoute);

    // If landing with no hash and defaultNote is configured, open defaultNote or home
    if (!window.location.hash && state.config.defaultNote) {
      const exists = state.manifest.notes.some((n) => n.path === state.config.defaultNote);
      if (exists) {
        history.replaceState(null, '', `#note=${encodeURIComponent(state.config.defaultNote)}`);
      }
    }
    handleRoute();
  } catch (err) {
    els.noteContent.innerHTML = `<div class="error-state">${escapeHtml(String(err.message || err))}</div>`;
  }
}

init();
