import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, bySlug } from './catalog.mjs';
import {referencePhoto} from '../editorial.mjs';

const ORIGIN = SITE.origin;

// Expanded reference pages: Markdown body from tools/reference/content/<bodyFile>.
const CONTENT = join(dirname(fileURLToPath(import.meta.url)), 'content');
const AUTHOR = { '@type': 'Person', '@id': 'https://learn.asgcompute.com/about/#aidar-sabirov', name: 'Aidar Sabirov', jobTitle: 'Founder & CEO, ASG Compute', url: 'https://learn.asgcompute.com/about/' };

function mdInline(text) {
  let s = esc(text);
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const ext = /^https?:/.test(href) && !href.startsWith(ORIGIN);
    return '<a href="' + href + '"' + (ext ? ' rel="noopener noreferrer"' : '') + '>' + label + '</a>';
  });
  s = s.replace(/(^|[\s(])(https:\/\/[^\s<]+[^\s<.,)])/g, (_, pre, url) => pre + '<a href="' + url + '" rel="noopener noreferrer">' + url + '</a>');
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return s;
}

function slugId(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function renderMarkdown(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }
    if (line.startsWith('# ')) { i += 1; continue; }
    if (line.startsWith('## ')) { const h = line.slice(3).trim(); out.push('<h2 id="' + slugId(h) + '">' + mdInline(h) + '</h2>'); i += 1; continue; }
    if (line.startsWith('### ')) { const h = line.slice(4).trim(); out.push('<h3>' + mdInline(h) + '</h3>'); i += 1; continue; }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) { rows.push(lines[i]); i += 1; }
      const cells = rows.filter((r) => !/^\|[\s:|-]+\|$/.test(r)).map((r) => r.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()));
      const [head, ...rest] = cells;
      out.push('<div class="table-wrap"><table class="spec-table"><thead><tr>' + head.map((c) => '<th>' + mdInline(c) + '</th>').join('') + '</tr></thead><tbody>'
        + rest.map((r) => '<tr>' + r.map((c, j) => (j === 0 ? '<th>' : '<td>') + mdInline(c) + (j === 0 ? '</th>' : '</td>')).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^\d+\.\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) { items.push(lines[i].replace(/^\d+\.\s/, '')); i += 1; }
      out.push('<ol>' + items.map((it) => '<li>' + mdInline(it) + '</li>').join('') + '</ol>');
      continue;
    }
    if (/^[-*]\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i])) { items.push(lines[i].replace(/^[-*]\s/, '')); i += 1; }
      out.push('<ul>' + items.map((it) => '<li>' + mdInline(it) + '</li>').join('') + '</ul>');
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3} |\||\d+\.\s|[-*]\s)/.test(lines[i])) { para.push(lines[i].trim()); i += 1; }
    const text = para.join(' ');
    out.push('<p' + (/^\*\*Short answer:\*\*/.test(text) ? ' class="short-answer"' : '') + '>' + mdInline(text) + '</p>');
  }
  return out.join('\n      ');
}

function authorLine(page) {
  const label = page.updatedLabel || 'December 27, 2026';
  const iso = page.updated || SITE.updated;
  return '<p class="ref-author">By <a href="/about/" rel="author">Aidar Sabirov</a>, Founder &amp; CEO, ASG Compute · Last updated: <time datetime="' + esc(iso) + '">' + esc(label) + '</time></p>';
}


export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const TG_ICON = `<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`;
const APPLE_ICON = `<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>`;

function themeBoot() {
  return `<script src="/scroll-top.js"></script>
<script>
  (function () {
    try {
      var stored = localStorage.getItem('asg-academy-theme');
      var theme = stored === 'light' || stored === 'dark'
        ? stored
        : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.style.colorScheme = theme;
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  })();
</script>`;
}

function nav() {
  return `<a class="skip" href="#main">Skip to content</a>
<header class="nav" data-nav>
  <div class="wrap nav-in">
    <a class="wordmark" href="/" aria-label="ASG Academy home">
      <svg class="wordmark-asg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1047.84 265" aria-hidden="true" focusable="false"><path fill="#FF6A13" d="M 205.38 0.00 L 0.00 265.00 L 70.85 265.00 L 205.38 91.42 L 339.90 265.00 L 410.75 265.00 Z M 725.50 5.00 L 725.50 61.00 L 506.90 61.00 C 487.90 61.00 479.90 69.00 479.90 83.00 C 479.90 97.00 488.90 105.00 507.90 105.00 L 635.50 105.00 C 694.50 105.00 725.50 133.00 725.50 184.00 C 725.50 235.00 692.50 265.00 633.50 265.00 L 423.90 265.00 L 380.50 209.00 L 633.50 209.00 C 657.50 209.00 669.50 201.00 669.50 185.00 C 669.50 168.00 658.50 161.00 635.50 161.00 L 507.90 161.00 C 452.90 161.00 423.90 133.00 423.90 83.00 C 423.90 34.00 454.90 5.00 506.90 5.00 L 725.50 5.00 Z M 1047.84 5.00 L 1047.84 61.00 L 872.84 61.00 C 821.84 61.00 794.84 89.00 794.84 135.00 C 794.84 181.00 822.84 209.00 872.84 209.00 L 991.84 209.00 L 991.84 160.00 L 893.84 160.00 L 893.84 107.00 L 1047.84 107.00 L 1047.84 265.00 L 872.84 265.00 C 789.84 265.00 738.84 214.00 738.84 135.00 C 738.84 56.00 789.84 5.00 872.84 5.00 L 1047.84 5.00 Z"/></svg>
      <span class="wordmark-academy">Academy</span>
    </a>
    <nav class="nav-links" id="primary-nav" aria-label="Primary">
      <a href="/#tracks">Tracks</a>
      <a href="/reference/">Reference</a>
      <a href="/guides/">Guides</a>
      <a href="/articles/">Articles</a>
      <a href="/about/">About</a>
      <a href="/teams/">Teams</a>
    </nav>
    <div class="nav-cta">
      <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to light theme">
        <span class="theme-toggle-thumb" aria-hidden="true"></span>
        <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v1.6M12 19.4V21M4.9 4.9l1.1 1.1M18 18l1.1 1.1M3 12h1.6M19.4 12H21M4.9 19.1 6 18M18 6l1.1-1.1"/></svg>
        <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 13.2A6.4 6.4 0 0 1 10.8 4.8 7.2 7.2 0 1 0 19.2 14a6.3 6.3 0 0 1-2.7-.8z"/></svg>
      </button>
      <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu">
        <svg class="nav-toggle-icon icon-open" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <svg class="nav-toggle-icon icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
  </div>
</header>`;
}

function iosModal() {
  return `<div class="modal-backdrop" data-ios-modal hidden>
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="ios-title">
    <p class="kicker">iOS App</p>
    <h2 id="ios-title">iPhone and iPad study app</h2>
    <p>ASG Academy has a native iOS app with the same courses and progress as the web trainer. A public App Store listing is not linked from this site yet.</p>
    <p>Use the Web App or Telegram Mini App now. For TestFlight access or a device rollout, write to <a href="mailto:academy@asgcompute.com">academy@asgcompute.com</a>.</p>
    <div class="modal-actions">
      <a class="btn btn-primary" href="/app/">Open Web App</a>
      <button class="btn btn-ghost" type="button" data-ios-close>Close</button>
    </div>
  </div>
</div>`;
}

function footer() {
  return `<footer class="footer">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="wordmark" href="/" aria-label="ASG Academy home">
          <svg class="wordmark-asg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1047.84 265" aria-hidden="true" focusable="false"><path fill="#FF6A13" d="M 205.38 0.00 L 0.00 265.00 L 70.85 265.00 L 205.38 91.42 L 339.90 265.00 L 410.75 265.00 Z M 725.50 5.00 L 725.50 61.00 L 506.90 61.00 C 487.90 61.00 479.90 69.00 479.90 83.00 C 479.90 97.00 488.90 105.00 507.90 105.00 L 635.50 105.00 C 694.50 105.00 725.50 133.00 725.50 184.00 C 725.50 235.00 692.50 265.00 633.50 265.00 L 423.90 265.00 L 380.50 209.00 L 633.50 209.00 C 657.50 209.00 669.50 201.00 669.50 185.00 C 669.50 168.00 658.50 161.00 635.50 161.00 L 507.90 161.00 C 452.90 161.00 423.90 133.00 423.90 83.00 C 423.90 34.00 454.90 5.00 506.90 5.00 L 725.50 5.00 Z M 1047.84 5.00 L 1047.84 61.00 L 872.84 61.00 C 821.84 61.00 794.84 89.00 794.84 135.00 C 794.84 181.00 822.84 209.00 872.84 209.00 L 991.84 209.00 L 991.84 160.00 L 893.84 160.00 L 893.84 107.00 L 1047.84 107.00 L 1047.84 265.00 L 872.84 265.00 C 789.84 265.00 738.84 214.00 738.84 135.00 C 738.84 56.00 789.84 5.00 872.84 5.00 L 1047.84 5.00 Z"/></svg>
          <span class="wordmark-academy">Academy</span>
        </a>
        <p class="kicker foot-kicker">Start learning anywhere</p>
        <h2 class="foot-title">Web App, Telegram, iOS.</h2>
        <div class="platforms">
          <a class="btn btn-primary" href="/app/">Web App</a>
          <a class="btn btn-ghost" href="https://t.me/asg_academy_bot/app">${TG_ICON} Telegram Mini App</a>
          <button class="btn btn-ghost" type="button" data-ios-open>${APPLE_ICON} iOS App</button>
        </div>
      </div>
      <div class="foot-side">
        <div class="foot-links">
          <a href="/">ASG Academy</a>
          <a href="/about/">About</a>
          <a href="/teams/">Teams</a>
          <a href="/reference/">Reference hub</a>
          <a href="/guides/">Guides</a>
          <a href="/articles/">Articles</a>
          <a href="/reference/rack-power-calculator/">Rack calculator</a>
          <a href="/ai/">MCP and agents</a>
          <a href="https://asgcompute.com/">ASG Compute Inc.</a>
          <a href="/legal/privacy.html">Privacy</a>
          <a href="/legal/terms.html">Terms</a>
          <a href="/legal/refunds.html">Refunds</a>
        </div>
      </div>
    </div>
    <p class="legal">NVIDIA, AMD, and related trademarks are the property of their respective owners. Independent educational platform.</p>
    <p class="inst-contact">Team training, university pilots, and vendor partnerships: <a href="mailto:academy@asgcompute.com">academy@asgcompute.com</a></p>
  </div>
</footer>
${iosModal()}`;
}

function crumbs(items) {
  return `<nav class="crumbs" aria-label="Breadcrumb">${items.map((c, i) => {
    const sep = i ? '<span>/</span>' : '';
    return c.href ? `${sep}<a href="${esc(c.href)}">${esc(c.name)}</a>` : `${sep}<span>${esc(c.name)}</span>`;
  }).join('')}</nav>`;
}

function jsonLd(page, trail) {
  const url = ORIGIN + page.path;
  const graph = [
    {
      '@type': 'TechArticle',
      headline: page.title,
      description: page.description,
      url,
      dateModified: page.updated || SITE.updated,
      inLanguage: 'en',
      author: AUTHOR,
      publisher: { '@type': 'Organization', name: 'ASG Academy', url: ORIGIN + '/' },
      mainEntityOfPage: url,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: ORIGIN + (c.href || page.path),
      })),
    },
  ];
  if (page.faqs && page.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function head(page, trail) {
  const url = ORIGIN + page.path;
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.seoTitle)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="theme-color" content="#0A0B0E">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="ASG Academy">
<meta property="og:title" content="${esc(page.seoTitle)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${ORIGIN}/icons/og-v3.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.seoTitle)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ORIGIN}/icons/og-v3.png">
<link rel="icon" href="/icons/icon.svg?v=4" type="image/svg+xml">
<link rel="stylesheet" href="/fonts.css">
<link rel="stylesheet" href="/landing.css">
<link rel="stylesheet" href="/reference.css">
${themeBoot()}
<script type="application/ld+json">${jsonLd(page, trail)}</script>
</head>`;
}

function related(page) {
  const items = (page.related || []).map(bySlug).filter(Boolean);
  if (!items.length) return '';
  return `<aside class="side">
    <div class="cta-box">
      <p>These notes sit next to the interactive lessons. Open the trainer when you want diagrams, flashcards, and a practice exam.</p>
      <a class="btn btn-primary" href="/app/">Open the trainer</a>
    </div>
    <div class="side-card">
      <h2>Related pages</h2>
      ${items.map((p) => `<a href="${esc(p.path)}">${esc(p.navTitle || p.title)}</a>`).join('\n      ')}
      ${(page.relatedLinks || []).map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join('\n      ')}
    </div>
  </aside>`;
}

function table(rows) {
  if (!rows || !rows.length) return '';
  const head = rows[0].cols
    ? `<thead><tr>${rows[0].cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>`
    : '';
  const bodyRows = rows[0].cols ? rows.slice(1) : rows;
  const body = bodyRows.map((r) => {
    if (r.cols) return `<tr>${r.cols.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`;
    return `<tr><th>${esc(r.k)}</th><td>${esc(r.a)}</td>${r.b != null ? `<td>${esc(r.b)}</td>` : ''}${r.c != null ? `<td>${esc(r.c)}</td>` : ''}</tr>`;
  }).join('');
  return `<div class="table-wrap"><table class="spec-table">${head}<tbody>${body}</tbody></table></div>`;
}

function sections(page) {
  return (page.sections || []).map((s) => {
    const paras = (s.p || []).map((t) => `<p>${esc(t)}</p>`).join('');
    const list = s.ul ? `<ul>${s.ul.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
    return `<h2>${esc(s.h)}</h2>${paras}${list}${table(s.table)}`;
  }).join('\n');
}

function faqs(page) {
  if (!page.faqs || !page.faqs.length) return '';
  return `<h2>Questions engineers ask</h2>
  <div class="faq">${page.faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>`;
}

function sources(page) {
  if (!page.sources || !page.sources.length) return '';
  return `<h2>Sources</h2><ul>${page.sources.map((s) => `<li><a href="${esc(s.href)}" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join('')}</ul>`;
}

export function renderArticle(page, trail) {
  return `${head(page, trail)}
<body>
${nav()}
<main id="main" class="wrap">
  <div class="ref-hero">
    ${crumbs(trail)}
    <p class="kicker">${esc(page.kicker)}</p>
    <h1>${esc(page.title)}</h1>
    ${page.bodyFile ? '' : `<p class="lead">${esc(page.lede)}</p>`}
    ${authorLine(page)}
  </div>
  <div class="ref-layout">
    <article class="ref-body">${referencePhoto(page.path)}
      ${page.bodyFile ? renderMarkdown(readFileSync(join(CONTENT, page.bodyFile), 'utf8')) : `${table(page.table)}
      ${sections(page)}
      ${faqs(page)}
      ${sources(page)}`}
      <p class="ref-note">Figures are planning references taken from public vendor pages. Confirm the SKU, firmware, and facility design before you buy hardware or size a hall.</p>
    </article>
    ${related(page)}
  </div>
</main>
${footer()}
<script src="/site-lang.js"></script>
<script src="/reference.js"></script>
</body>
</html>
`;
}

export function renderHub(page, groups) {
  const trail = [{ name: 'Home', href: '/' }, { name: 'Reference' }];
  const cards = (list) => list.map((p) => `<a class="hub-card" href="${esc(p.path)}"><p class="kicker">${esc(p.kicker)}</p><h3>${esc(p.navTitle || p.title)}</h3><p>${esc(p.description)}</p><span>Open page</span></a>`).join('\n');
  return `${head(page, trail)}
<body>
${nav()}
<main id="main" class="wrap">
  <div class="ref-hero">
    ${crumbs(trail)}
    <p class="kicker">Reference</p>
    <h1>${esc(page.title)}</h1>
    <p class="lead">${esc(page.lede)}</p>
    ${authorLine(page)}
  </div>
  <section class="section" style="padding-top:12px">
    <div class="section-head"><p class="kicker">Tools</p><h2>Start with a comparison or the rack calculator.</h2></div>
    <div class="hub-grid">${cards(groups.featured)}</div>
  </section>
  <section class="section" id="compare">
    <div class="section-head"><p class="kicker">Comparisons</p><h2>GPU, fabric, and cooling choices.</h2></div>
    <div class="card-grid">${cards(groups.comparisons)}</div>
  </section>
  <section class="section" id="glossary">
    <div class="section-head"><p class="kicker">Glossary</p><h2>Terms that show up on the hall floor and on the exam.</h2></div>
    <div class="card-grid">${cards(groups.glossary)}</div>
  </section>
  <article class="ref-body" style="padding-bottom:72px">${faqs(page)}</article>
</main>
${footer()}
<script src="/site-lang.js"></script>
<script src="/reference.js"></script>
</body>
</html>
`;
}

export function renderIndex(page, list) {
  const trail = [{ name: 'Home', href: '/' }, { name: 'Reference', href: '/reference/' }, { name: page.navTitle || page.title }];
  return `${head(page, trail)}
<body>
${nav()}
<main id="main" class="wrap">
  <div class="ref-hero">
    ${crumbs(trail)}
    <p class="kicker">${esc(page.kicker)}</p>
    <h1>${esc(page.title)}</h1>
    <p class="lead">${esc(page.lede)}</p>
    ${authorLine(page)}
  </div>
  <div class="card-grid" style="padding-bottom:36px">
    ${list.map((p) => `<a class="hub-card" href="${esc(p.path)}"><p class="kicker">${esc(p.kicker)}</p><h3>${esc(p.navTitle || p.title)}</h3><p>${esc(p.description)}</p><span>Open page</span></a>`).join('\n')}
  </div>
  <article class="ref-body" style="padding-bottom:72px">${faqs(page)}</article>
</main>
${footer()}
<script src="/site-lang.js"></script>
<script src="/reference.js"></script>
</body>
</html>
`;
}

export function renderCalculator(page) {
  const trail = [{ name: 'Home', href: '/' }, { name: 'Reference', href: '/reference/' }, { name: 'Rack power calculator' }];
  return `${head(page, trail)}
<body>
${nav()}
<main id="main" class="wrap">
  <div class="ref-hero">
    ${crumbs(trail)}
    <p class="kicker">Calculator</p>
    <h1>${esc(page.title)}</h1>
    <p class="lead">${esc(page.lede)}</p>
    ${authorLine(page)}
  </div>
  <div class="calc">
    <form data-rack-calc>
      <label>Racks <input name="racks" type="number" min="1" max="500" value="8"></label>
      <label>kW per rack <input name="kwPerRack" type="number" min="5" max="250" step="1" value="120"></label>
      <div class="cta-row" style="margin-bottom:14px">
        <button class="btn btn-ghost btn-sm" type="button" data-preset="40">40 kW air</button>
        <button class="btn btn-ghost btn-sm" type="button" data-preset="80">80 kW mixed</button>
        <button class="btn btn-ghost btn-sm" type="button" data-preset="120">120 kW liquid</button>
        <button class="btn btn-ghost btn-sm" type="button" data-preset="132">132 kW NVL72 class</button>
      </div>
      <label>Cooling
        <select name="cooling">
          <option value="liquid" selected>Direct-to-chip liquid</option>
          <option value="air">Air cooling</option>
        </select>
      </label>
      <label>Share of heat captured by liquid <input name="liquidShare" type="number" min="0.4" max="0.98" step="0.01" value="0.80"></label>
      <label>Facility water delta T, C <input name="deltaT" type="number" min="4" max="20" step="0.5" value="10"></label>
      <label>CDU nameplate, kW <input name="cduKw" type="number" min="50" max="2500" step="10" value="300"></label>
      <label>Air delta T, C <input name="airDeltaC" type="number" min="6" max="20" step="0.5" value="12"></label>
      <label>Target PUE <input name="pue" type="number" min="1.02" max="2.5" step="0.01" value="1.25"></label>
      <label class="check"><input name="nPlusOne" type="checkbox" checked> Size power and cooling for N+1</label>
      <label>3-phase feed
        <select name="voltage">
          <option value="415" selected>415 V</option>
          <option value="480">480 V</option>
        </select>
      </label>
    </form>
    <div class="calc-out" data-rack-out>
      <dl>
        <div><dt>IT load</dt><dd data-it></dd></div>
        <div><dt>Facility load at PUE</dt><dd data-fac></dd></div>
        <div><dt>Design facility capacity</dt><dd data-design-fac></dd></div>
        <div><dt>Heat to reject</dt><dd data-heat></dd></div>
        <div><dt>Design cooling capacity</dt><dd data-cool-design></dd></div>
        <div><dt>Liquid heat</dt><dd data-liq></dd></div>
        <div><dt>Residual air heat</dt><dd data-air></dd></div>
        <div><dt>Liquid flow</dt><dd data-flow></dd></div>
        <div><dt>CDUs at nameplate</dt><dd data-cdu></dd></div>
        <div><dt>CDUs installed</dt><dd data-cdu-n1></dd></div>
        <div><dt>Airflow for residual heat</dt><dd data-airflow></dd></div>
        <div><dt>Power density</dt><dd data-density></dd></div>
        <div><dt>3-phase feed current</dt><dd data-feed></dd></div>
        <div><dt>Recommended breaker</dt><dd data-breaker></dd></div>
      </dl>
      <p class="calc-warn" data-notes></p>
      <div class="calc-actions">
        <button class="btn btn-ghost btn-sm" type="button" data-copy-summary>Copy summary</button>
        <button class="btn btn-ghost btn-sm" type="button" data-export-csv>Download CSV</button>
        <button class="btn btn-ghost btn-sm" type="button" data-export-json>Download JSON</button>
      </div>
      <p class="copy-status" data-copy-status></p>
    </div>
  </div>
  <article class="ref-body" style="padding-bottom:72px">
    ${sections(page)}
    ${faqs(page)}
    <p class="ref-note">This planner uses water at 4.186 kJ/kg-K and air at 1.2 kg/m3. It is a first-pass check, not a substitute for a mechanical design.</p>
    <p><a class="btn btn-primary" href="/app/">Practice power and cooling in the trainer</a></p>
  </article>
</main>
${footer()}
<script src="/site-lang.js"></script>
<script src="/reference.js"></script>
<script src="/rack-calculator.js"></script>
</body>
</html>
`;
}
