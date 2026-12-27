import { SITE, bySlug } from './catalog.mjs';

const ORIGIN = SITE.origin;

export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function logo() {
  return `<svg viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="96" fill="#111317"/><g transform="translate(56 222.5) scale(0.3817)"><path fill="#F97316" d="M 205.38 0.00 L 0.00 265.00 L 70.85 265.00 L 205.38 91.42 L 339.90 265.00 L 410.75 265.00 Z M 725.50 5.00 L 725.50 61.00 L 506.90 61.00 C 487.90 61.00 479.90 69.00 479.90 83.00 C 479.90 97.00 488.90 105.00 507.90 105.00 L 635.50 105.00 C 694.50 105.00 725.50 133.00 725.50 184.00 C 725.50 235.00 692.50 265.00 633.50 265.00 L 423.90 265.00 L 380.50 209.00 L 633.50 209.00 C 657.50 209.00 669.50 201.00 669.50 185.00 C 669.50 168.00 658.50 161.00 635.50 161.00 L 507.90 161.00 C 452.90 161.00 423.90 133.00 423.90 83.00 C 423.90 34.00 454.90 5.00 506.90 5.00 L 725.50 5.00 Z M 1047.84 5.00 L 1047.84 61.00 L 872.84 61.00 C 821.84 61.00 794.84 89.00 794.84 135.00 C 794.84 181.00 822.84 209.00 872.84 209.00 L 991.84 209.00 L 991.84 160.00 L 893.84 160.00 L 893.84 107.00 L 1047.84 107.00 L 1047.84 265.00 L 872.84 265.00 C 789.84 265.00 738.84 214.00 738.84 135.00 C 738.84 56.00 789.84 5.00 872.84 5.00 L 1047.84 5.00 Z"/></g></svg>`;
}

function nav() {
  return `<a class="skip" href="#main">Skip to content</a>
<header class="nav" data-nav>
  <div class="wrap nav-in">
    <a class="lockup" href="/" aria-label="ASG Academy home">${logo()}<span>ASG Academy</span></a>
    <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-label="Open menu">Menu</button>
    <nav class="nav-links" aria-label="Primary">
      <a href="/reference/">Reference</a>
      <a href="/reference/compare/">Comparisons</a>
      <a href="/reference/glossary/">Glossary</a>
      <a href="/reference/rack-power-calculator/">Calculator</a>
    </nav>
    <div class="nav-cta">
      <a class="btn btn-primary btn-sm" href="/app/">Start Learning</a>
    </div>
  </div>
</header>`;
}

function footer() {
  return `<footer class="footer">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <p class="kicker">Practice the same systems</p>
        <h2 style="margin:0;font-size:28px;letter-spacing:-.03em">Open the interactive trainer.</h2>
        <div class="platforms">
          <a class="btn btn-primary" href="/app/">Web App</a>
          <a class="btn btn-ghost" href="https://t.me/asg_academy_bot/app">Telegram Mini App</a>
        </div>
      </div>
      <div class="foot-links">
        <a href="/">ASG Academy</a>
        <a href="/reference/">Reference hub</a>
        <a href="/guides/">Guides</a>
        <a href="/ai/">MCP and agents</a>
        <a href="/legal/privacy.html">Privacy</a>
      </div>
    </div>
    <p class="legal">Unofficial study notes. NVIDIA, AMD, NCA-AIIO, and related marks belong to their owners. Specs follow public vendor datasheets and can change. ASG Academy is not affiliated with NVIDIA or AMD.</p>
  </div>
</footer>`;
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
      dateModified: SITE.updated,
      author: { '@type': 'Organization', name: 'ASG Academy', url: ORIGIN + '/' },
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
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.seoTitle)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="theme-color" content="#08090C">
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
<script type="application/ld+json">${jsonLd(page, trail)}</script>
</head>`;
}

function related(page) {
  const items = (page.related || []).map(bySlug).filter(Boolean);
  if (!items.length) return '';
  return `<aside class="side">
    <div class="cta-box">
      <p>These notes sit next to the interactive lessons. Open the trainer when you want diagrams, flashcards, and a mock exam.</p>
      <a class="btn btn-primary" href="/app/">Open the trainer</a>
    </div>
    <div class="side-card">
      <h2>Related pages</h2>
      ${items.map((p) => `<a href="${esc(p.path)}">${esc(p.navTitle || p.title)}</a>`).join('\n      ')}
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
    <p class="lead">${esc(page.lede)}</p>
  </div>
  <div class="ref-layout">
    <article class="ref-body">
      ${table(page.table)}
      ${sections(page)}
      ${faqs(page)}
      ${sources(page)}
      <p class="ref-note">Figures are planning references taken from public vendor pages. Confirm the SKU, firmware, and facility design before you buy hardware or size a hall.</p>
    </article>
    ${related(page)}
  </div>
</main>
${footer()}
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
  </div>
  <div class="card-grid" style="padding-bottom:36px">
    ${list.map((p) => `<a class="hub-card" href="${esc(p.path)}"><p class="kicker">${esc(p.kicker)}</p><h3>${esc(p.navTitle || p.title)}</h3><p>${esc(p.description)}</p><span>Open page</span></a>`).join('\n')}
  </div>
  <article class="ref-body" style="padding-bottom:72px">${faqs(page)}</article>
</main>
${footer()}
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
    </form>
    <div class="calc-out" data-rack-out>
      <dl>
        <div><dt>IT load</dt><dd data-it></dd></div>
        <div><dt>Facility load at PUE</dt><dd data-fac></dd></div>
        <div><dt>Heat to reject</dt><dd data-heat></dd></div>
        <div><dt>Liquid heat</dt><dd data-liq></dd></div>
        <div><dt>Residual air heat</dt><dd data-air></dd></div>
        <div><dt>Liquid flow</dt><dd data-flow></dd></div>
        <div><dt>CDUs at nameplate</dt><dd data-cdu></dd></div>
        <div><dt>Airflow for residual heat</dt><dd data-airflow></dd></div>
        <div><dt>Power density</dt><dd data-density></dd></div>
      </dl>
      <p class="calc-warn" data-notes></p>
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
<script src="/reference.js"></script>
<script src="/rack-calculator.js"></script>
</body>
</html>
`;
}
