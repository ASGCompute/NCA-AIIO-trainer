#!/usr/bin/env node
import {photo} from './editorial.mjs';
// Build static /articles pages from Wave 1, Wave 2, and Wave 3 markdown editions.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'articles', 'src');
const SRC_WAVE2 = join(SRC, 'wave-2');
const SRC_WAVE3 = join(SRC, 'wave-3');
const ORIGIN = 'https://learn.asgcompute.com';
const UPDATED = '2026-12-27';
const UPDATED_WAVE3 = '2026-12-30';
const NY = 'new-year-2027';
const UPDATED_NY = '2027-01-01';
const ASG_ORG = { '@type': 'Organization', name: 'ASG Compute', url: 'https://asgcompute.com' };

const LANGS = [
  { slug: 'en', htmlLang: 'en', hreflang: 'en', dir: 'ltr', siteLang: 'en', name: 'English', native: 'English' },
  { slug: 'ru', htmlLang: 'ru', hreflang: 'ru', dir: 'ltr', siteLang: 'ru', name: 'Russian', native: 'Русский' },
  { slug: 'es', htmlLang: 'es', hreflang: 'es', dir: 'ltr', siteLang: 'es', name: 'Spanish', native: 'Español' },
  { slug: 'vi', htmlLang: 'vi', hreflang: 'vi', dir: 'ltr', siteLang: 'vi', name: 'Vietnamese', native: 'Tiếng Việt' },
  { slug: 'pt-br', htmlLang: 'pt-BR', hreflang: 'pt-BR', dir: 'ltr', siteLang: 'pt', name: 'Portuguese', native: 'Português' },
  { slug: 'ar', htmlLang: 'ar', hreflang: 'ar', dir: 'rtl', siteLang: 'ar', name: 'Arabic', native: 'العربية' },
  { slug: 'id', htmlLang: 'id', hreflang: 'id', dir: 'ltr', siteLang: 'id', name: 'Indonesian', native: 'Bahasa Indonesia' },
];

const WORDMARK = `<svg class="wordmark-asg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1047.84 265" aria-hidden="true" focusable="false"><path fill="#FF6A13" d="M 205.38 0.00 L 0.00 265.00 L 70.85 265.00 L 205.38 91.42 L 339.90 265.00 L 410.75 265.00 Z M 725.50 5.00 L 725.50 61.00 L 506.90 61.00 C 487.90 61.00 479.90 69.00 479.90 83.00 C 479.90 97.00 488.90 105.00 507.90 105.00 L 635.50 105.00 C 694.50 105.00 725.50 133.00 725.50 184.00 C 725.50 235.00 692.50 265.00 633.50 265.00 L 423.90 265.00 L 380.50 209.00 L 633.50 209.00 C 657.50 209.00 669.50 201.00 669.50 185.00 C 669.50 168.00 658.50 161.00 635.50 161.00 L 507.90 161.00 C 452.90 161.00 423.90 133.00 423.90 83.00 C 423.90 34.00 454.90 5.00 506.90 5.00 L 725.50 5.00 Z M 1047.84 5.00 L 1047.84 61.00 L 872.84 61.00 C 821.84 61.00 794.84 89.00 794.84 135.00 C 794.84 181.00 822.84 209.00 872.84 209.00 L 991.84 209.00 L 991.84 160.00 L 893.84 160.00 L 893.84 107.00 L 1047.84 107.00 L 1047.84 265.00 L 872.84 265.00 C 789.84 265.00 738.84 214.00 738.84 135.00 C 738.84 56.00 789.84 5.00 872.84 5.00 L 1047.84 5.00 Z"/></svg>`;
const TG_ICON = `<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`;
const APPLE_ICON = `<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>`;

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function inline(text) {
  let s = esc(text);
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => `<a href="${esc(href)}">${label}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');
  return s;
}

function parseFrontMatter(raw) {
  const m = raw.match(/^<!--\n([\s\S]*?)\n-->\n*/);
  if (!m) throw new Error('missing front matter');
  const meta = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i === -1) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: raw.slice(m[0].length) };
}

function parseMarkdown(body) {
  const lines = body.replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;
  const peek = () => lines[i];
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }
    if (/^<\/?div\b/i.test(line.trim())) { i += 1; continue; }
    if (/^<(aside|\/aside|ul|\/ul|li|h2)\b/i.test(line.trim()) || /^\s+<li\b/i.test(line)) {
      const html = [];
      while (i < lines.length && lines[i].trim() && !/^<\/?div\b/i.test(lines[i].trim())) { html.push(lines[i]); i += 1; }
      blocks.push({ type: 'html', html: html.join('\n') });
      continue;
    }
    if (line.startsWith('# ')) { blocks.push({ type: 'h1', text: line.slice(2).trim() }); i += 1; continue; }
    if (line.startsWith('## ')) { blocks.push({ type: 'h2', text: line.slice(3).trim() }); i += 1; continue; }
    if (line.startsWith('### ')) { blocks.push({ type: 'h3', text: line.slice(4).trim() }); i += 1; continue; }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        rows.push(lines[i]);
        i += 1;
      }
      const parsed = rows
        .filter((r) => !/^\|\s*:?-{3,}/.test(r.replace(/\|/g, '|')) && !/^\|[-:| ]+\|$/.test(r))
        .map((r) => r.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()));
      blocks.push({ type: 'table', rows: parsed });
      continue;
    }
    if (line.startsWith('>')) {
      const quote = [];
      while (i < lines.length && (lines[i].startsWith('>') || (lines[i].trim() === '' && lines[i + 1] && lines[i + 1].startsWith('>')))) {
        if (lines[i].startsWith('>')) quote.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      const text = quote.filter((q, idx) => q.trim() || quote[idx + 1]).join('\n').trim();
      const parts = text.split(/\n+/).map((p) => p.trim()).filter(Boolean);
      blocks.push({ type: 'quote', quote: parts[0] || '', cite: parts.slice(1).join(' ') });
      continue;
    }
    if (/^\d+\.\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ''));
        i += 1;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }
    if (/^[-*]\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s/, ''));
        i += 1;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }
    if (/^\*\*[^*]+\*\*$/.test(line.trim())) {
      blocks.push({ type: 'p', text: line.trim() });
      i += 1;
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^<\/?div\b/i.test(lines[i].trim()) && !/^#{1,3} /.test(lines[i]) && !lines[i].startsWith('|') && !lines[i].startsWith('>') && !/^\d+\.\s/.test(lines[i]) && !/^[-*]\s/.test(lines[i]) && !/^\*\*[^*]+\*\*$/.test(lines[i].trim())) {
      para.push(lines[i]);
      i += 1;
    }
    blocks.push({ type: 'p', text: para.join(' ') });
  }
  return blocks;
}

function heading(tag, text) {
  const m = text.match(/^(.*?)\s*\{#([a-z0-9-]+)\}$/);
  if (m) return '<' + tag + ' id="' + esc(m[2]) + '">' + inline(m[1]) + '</' + tag + '>';
  return '<' + tag + '>' + inline(text) + '</' + tag + '>';
}

function renderBlocks(blocks) {
  return blocks.map((b) => {
    if (b.type === 'html') return b.html;
    if (b.type === 'h1') return `<h1>${inline(b.text)}</h1>`;
    if (b.type === 'h2') return heading('h2', b.text);
    if (b.type === 'h3') return heading('h3', b.text);
    if (b.type === 'p') return `<p>${inline(b.text)}</p>`;
    if (b.type === 'ol') return `<ol>${b.items.map((it) => `<li>${inline(it)}</li>`).join('')}</ol>`;
    if (b.type === 'ul') return `<ul>${b.items.map((it) => `<li>${inline(it)}</li>`).join('')}</ul>`;
    if (b.type === 'quote') {
      return `<blockquote class="article-quote"><p>${inline(b.quote)}</p><footer>${inline(b.cite)}</footer></blockquote>`;
    }
    if (b.type === 'table') {
      const [head, ...rest] = b.rows;
      const th = head.map((c) => `<th>${inline(c)}</th>`).join('');
      const tr = rest.map((row) => `<tr>${row.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('');
      return `<div class="article-table-wrap"><table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
    }
    return '';
  }).join('\n');
}

function faqFrom(blocks) {
  const faq = [];
  let inFaq = false;
  let q = null;
  for (const b of blocks) {
    if (b.type === 'h2') {
      inFaq = /faq|вопрос|preguntas|câu hỏi|perguntas|الأسئلة|أسئلة|pertanyaan/i.test(b.text) || b.text === 'FAQ';
      q = null;
      continue;
    }
    if (!inFaq) continue;
    if (b.type === 'h3') { q = b.text; continue; }
    if (b.type === 'p' && /^\*\*[^*]+\*\*$/.test(b.text)) {
      q = b.text.replace(/^\*\*|\*\*$/g, '');
      continue;
    }
    if (q && b.type === 'p') {
      faq.push({ q, a: b.text });
      q = null;
    }
  }
  return faq;
}

function articlePath(lang, wave) {
  if (wave === NY) return `/articles/${NY}/${lang.slug}/`;
  if (wave === 3) return `/articles/wave-3/${lang.slug}/`;
  return wave === 2 ? `/articles/wave-2/${lang.slug}/` : `/articles/${lang.slug}/`;
}

function editionDate(wave) {
  if (wave === NY) return UPDATED_NY;
  return wave === 3 ? UPDATED_WAVE3 : UPDATED;
}

const NY_ALT = {
  'en': 'Illustration: data center reception with a New Year tree',
  'ru': 'Иллюстрация: ресепшен дата-центра с новогодней ёлкой',
  'es': 'Ilustración: recepción de un centro de datos con un árbol de Año Nuevo',
  'vi': 'Hình minh họa: quầy lễ tân trung tâm dữ liệu với cây thông đón năm mới',
  'pt-br': 'Ilustração: recepção de um data center com uma árvore de Ano Novo',
  'ar': 'صورة توضيحية: استقبال مركز بيانات وفيه شجرة بمناسبة العام الجديد',
  'id': 'Ilustrasi: area resepsionis pusat data dengan pohon tahun baru',
};

function editionPhoto(wave, lang) {
  if (wave === NY) {
    return `<figure class="field-photo" data-no-i18n>
    <img src="/assets/editorial/new-year-2027-hero.webp" alt="${esc(NY_ALT[lang.slug])}" width="1600" height="900" loading="lazy" decoding="async">
  </figure>`;
  }
  if (wave === 3) return photo(1);
  return photo(wave === 2 ? 2 : 0);
}

function hreflangTags(wave = 1) {
  const tags = LANGS.map((l) => `<link rel="alternate" hreflang="${l.hreflang}" href="${ORIGIN}${articlePath(l, wave)}">`);
  tags.push(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}${articlePath(LANGS[0], wave)}">`);
  return tags.join('\n');
}

function langPills(current, wave = 1) {
  return `<nav class="lang-pills" aria-label="Article languages">${LANGS.map((l) => {
    const on = l.slug === current ? ' aria-current="page"' : '';
    return `<a href="${articlePath(l, wave)}" hreflang="${l.hreflang}" lang="${l.htmlLang}"${on}>${esc(l.native)}</a>`;
  }).join('')}</nav>`;
}

function chromeHead({ title, description, canonical, lang, dir, ogType, extra = '', wave = 1 }) {
  return `<!doctype html>
<html lang="${lang}" dir="${dir}" data-theme="dark" data-page-lang="${lang}" data-page-dir="${dir}">
<head>
<script src="/scroll-top.js"></script>

<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0A0B0E">
<link rel="canonical" href="${canonical}">
${hreflangTags(wave)}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="ASG Academy">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ORIGIN}/icons/og-v3.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${lang.replace('-', '_')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${ORIGIN}/icons/og-v3.png">
<link rel="icon" href="/icons/icon.svg?v=4" type="image/svg+xml">
<link rel="stylesheet" href="/fonts.css">
<link rel="stylesheet" href="/landing.css">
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
</script>
${extra}
</head>`;
}

function header() {
  return `<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav" data-nav>
  <div class="wrap nav-in">
    <a class="wordmark" href="/" aria-label="ASG Academy home">
      ${WORDMARK}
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

function footer() {
  return `<footer class="footer">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="wordmark" href="/" aria-label="ASG Academy home">
          ${WORDMARK}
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
          <a href="/ai/">MCP &amp; agents</a>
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
<div class="modal-backdrop" data-ios-modal hidden>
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
</div>
<script src="/site-lang.js"></script>
<script src="/landing.js"></script>
</body>
</html>
`;
}

function renderEditionBlocks(ed, wave) {
  const blocks = ed.blocks.filter((b) => b.type !== 'h1');
  if (wave !== NY || ed.lang.dir !== 'rtl') return renderBlocks(blocks);
  return blocks.map((b) => {
    if (b.type === 'quote') {
      return `<blockquote class="article-quote" dir="rtl"><p dir="rtl">${inline(b.quote)}</p><footer><bdi dir="ltr">${inline(b.cite)}</bdi></footer></blockquote>`;
    }
    return renderBlocks([b]);
  }).join('\n');
}

function articleJsonLd(lang, title, description, canonical, faq, updated, wave) {
  const graph = [
    {
      '@type': 'Article',
      headline: title,
      description,
      inLanguage: lang.htmlLang,
      url: canonical,
      datePublished: updated,
      dateModified: updated,
      author: wave === NY ? ASG_ORG : { '@type': 'Person', name: 'Aidar Sabirov', jobTitle: 'Founder & CEO of ASG Compute' },
      publisher: wave === NY ? ASG_ORG : { '@type': 'Organization', name: 'ASG Compute', url: 'https://asgcompute.com/' },
      mainEntityOfPage: canonical,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Articles', item: `${ORIGIN}/articles/` },
        { '@type': 'ListItem', position: 3, name: title, item: canonical },
      ],
    },
  ];
  if (faq.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
}

function write(rel, html) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

function loadEditions(srcDir, label) {
  return LANGS.map((lang) => {
    const raw = readFileSync(join(srcDir, `${lang.slug}.md`), 'utf8');
    if (raw.includes('\u2014')) throw new Error(`${label}/${lang.slug}.md contains an em dash`);
    if (/nvidia partner/i.test(raw)) throw new Error(`${label}/${lang.slug}.md contains an NVIDIA partner claim`);
    const { meta, body } = parseFrontMatter(raw);
    const blocks = parseMarkdown(body);
    const h1 = blocks.find((b) => b.type === 'h1');
    if (!h1) throw new Error(`${label}/${lang.slug}: missing h1`);
    return { lang, meta, blocks, h1: h1.text, faq: faqFrom(blocks) };
  });
}

function writeEdition(ed, wave) {
  const canonical = `${ORIGIN}${articlePath(ed.lang, wave)}`;
  const title = ed.meta['SEO title'] || ed.h1;
  const description = ed.meta['Meta description'] || '';
  const html = `${chromeHead({
    title: `${title} | ASG Academy`,
    description,
    canonical,
    lang: ed.lang.htmlLang,
    dir: ed.lang.dir,
    ogType: 'article',
    extra: articleJsonLd(ed.lang, title, description, canonical, ed.faq, editionDate(wave), wave),
    wave,
  })}
${header()}
<main id="main">
  <article class="article-page" data-no-i18n${wave === 3 ? ' data-wave="3"' : ''}>
    <section class="page-hero">
      <div class="wrap">
        <p class="kicker">Articles · ${esc(ed.lang.native)}</p>
        ${langPills(ed.lang.slug, wave)}
        <h1>${inline(ed.h1)}</h1>
        <p class="lead">ASG Academy</p>
      </div>
    </section>
    <section class="section" style="padding-top:12px">
      <div class="wrap">
        <div class="prose article-body">
      ${editionPhoto(wave, ed.lang)}
${renderEditionBlocks(ed, wave)}
        </div>
      </div>
    </section>
  </article>
</main>
${footer()}`;
  const rel = wave === NY
    ? `articles/${NY}/${ed.lang.slug}/index.html`
    : wave === 3
    ? `articles/wave-3/${ed.lang.slug}/index.html`
    : wave === 2
      ? `articles/wave-2/${ed.lang.slug}/index.html`
      : `articles/${ed.lang.slug}/index.html`;
  write(rel, html);
}

function hubCards(editions, wave) {
  return editions.map((ed) => {
    const attrs = wave === NY && ed.lang.dir === 'rtl' ? ' dir="rtl" lang="ar" style="text-align:right"' : '';
    return `        <article class="guide">
          <p class="kicker">${esc(ed.lang.native)}</p>
          <h3${attrs}>${inline(ed.h1)}</h3>
          <p${attrs}>${esc(ed.meta['Meta description'] || '')}</p>
          <a href="${articlePath(ed.lang, wave)}">Read the ${esc(ed.lang.name)} edition</a>
        </article>`;
  }).join('\n');
}

const editions = loadEditions(SRC, 'wave-1');
const wave2 = loadEditions(SRC_WAVE2, 'wave-2');
const wave3 = loadEditions(SRC_WAVE3, 'wave-3');

for (const ed of editions) writeEdition(ed, 1);
for (const ed of wave2) writeEdition(ed, 2);
for (const ed of wave3) writeEdition(ed, 3);
const newYear = loadEditions(join(SRC, NY), NY);
for (const ed of newYear) writeEdition(ed, NY);

const hubTitle = 'ASG Academy Articles: GPU Clusters and Certification Prep';
const hubDesc = 'Articles on GPU cluster architecture, 120 kW rack physics, the AI infrastructure engineer shortage and certification prep, in seven languages.';
const hubParts = [...editions.map((ed) => ({ ed, wave: 1 })), ...wave2.map((ed) => ({ ed, wave: 2 })), ...wave3.map((ed) => ({ ed, wave: 3 })), ...newYear.map((ed) => ({ ed, wave: NY }))];
const hubJson = `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: hubTitle,
  description: hubDesc,
  url: `${ORIGIN}/articles/`,
  publisher: { '@type': 'Organization', name: 'ASG Compute', url: 'https://asgcompute.com/' },
  hasPart: hubParts.map(({ ed, wave }) => ({
    '@type': 'Article',
    headline: ed.meta['SEO title'] || ed.h1,
    url: `${ORIGIN}${articlePath(ed.lang, wave)}`,
    inLanguage: ed.lang.htmlLang,
    author: wave === NY ? ASG_ORG : { '@type': 'Person', name: 'Aidar Sabirov' },
    ...(wave === NY ? { publisher: ASG_ORG, datePublished: UPDATED_NY } : {}),
  })),
})}</script>`;

const hubHtml = `${chromeHead({
  title: hubTitle,
  description: hubDesc,
  canonical: `${ORIGIN}/articles/`,
  lang: 'en',
  dir: 'ltr',
  ogType: 'website',
  extra: hubJson,
})}
${header()}
<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <p class="kicker">Articles</p>
      <h1>GPU clusters, rack physics, and certification prep.</h1>
      <p class="lead">Select a language to read the articles.</p>
      ${langPills('')}
    </div>
  </section>
  <section class="section" style="padding-top:12px">
    <div class="wrap">
      <p class="kicker">GPU systems and operations</p>
      <div class="article-grid">
${hubCards(editions, 1)}
      </div>
    </div>
  </section>
  <section class="section" style="padding-top:12px">
    <div class="wrap">
      <p class="kicker">Team training</p>
      <h2>The AI infrastructure engineer shortage in 2027.</h2>
      ${langPills('', 2)}
      <div class="article-grid">
${hubCards(wave2, 2)}
      </div>
    </div>
  </section>
  <section class="section" style="padding-top:12px">
    <div class="wrap">
      <p class="kicker">NVIDIA Academy</p>
      <h2>AI Infrastructure and Operations Fundamentals becomes free on February 1, 2027.</h2>
      ${langPills('', 3)}
      <div class="article-grid">
${hubCards(wave3, 3)}
      </div>
    </div>
  </section>
  <section class="section" style="padding-top:12px">
    <div class="wrap">
      <p class="kicker">2027</p>
      <h2>${inline(newYear[0].h1)}</h2>
      ${langPills('', NY)}
      <div class="article-grid">
${hubCards(newYear, NY)}
      </div>
    </div>
  </section>
</main>
${footer()}`;
write('articles/index.html', hubHtml);

console.log('Wrote articles hub and', editions.length + wave2.length + wave3.length + newYear.length, 'language editions');
