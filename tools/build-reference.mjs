#!/usr/bin/env node
// Build static /reference pages, sitemap.xml, and robots.txt from structured catalog data.
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, pages, comparisons, glossary, hub, compareIndex, glossaryIndex, calculator } from './reference/catalog.mjs';
import { renderArticle, renderHub, renderIndex, renderCalculator } from './reference/render.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'reference');

function write(rel, html) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

function pathToFile(urlPath) {
  const clean = urlPath.replace(/^\//, '').replace(/\/$/, '');
  return clean + '/index.html';
}

if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

write('reference/index.html', renderHub(hub, {
  featured: [calculator, comparisons[0], comparisons[7], glossary.find((p) => p.slug === 'dcgm')].filter(Boolean),
  comparisons,
  glossary,
}));
write('reference/compare/index.html', renderIndex(compareIndex, comparisons));
write('reference/glossary/index.html', renderIndex(glossaryIndex, glossary));
write(pathToFile(calculator.path), renderCalculator(calculator));

for (const page of comparisons) {
  write(pathToFile(page.path), renderArticle(page, [
    { name: 'Home', href: '/' },
    { name: 'Reference', href: '/reference/' },
    { name: 'Comparisons', href: '/reference/compare/' },
    { name: page.navTitle || page.title },
  ]));
}
for (const page of glossary) {
  write(pathToFile(page.path), renderArticle(page, [
    { name: 'Home', href: '/' },
    { name: 'Reference', href: '/reference/' },
    { name: 'Glossary', href: '/reference/glossary/' },
    { name: page.navTitle || page.title },
  ]));
}

const urls = [
  '/',
  '/app/',
  '/about/',
  '/teams/',
  '/guides/',
  '/articles/',
  '/articles/en/',
  '/articles/ru/',
  '/articles/es/',
  '/articles/vi/',
  '/articles/pt-br/',
  '/articles/ar/',
  '/articles/id/',
  '/articles/wave-2/en/',
  '/articles/wave-2/ru/',
  '/articles/wave-2/es/',
  '/articles/wave-2/vi/',
  '/articles/wave-2/pt-br/',
  '/articles/wave-2/ar/',
  '/articles/wave-2/id/',
  '/articles/wave-3/en/',
  '/articles/wave-3/ru/',
  '/articles/wave-3/es/',
  '/articles/wave-3/vi/',
  '/articles/wave-3/pt-br/',
  '/articles/wave-3/ar/',
  '/articles/wave-3/id/',
  '/articles/new-year-2027/en/',
  '/articles/new-year-2027/ru/',
  '/articles/new-year-2027/es/',
  '/articles/new-year-2027/vi/',
  '/articles/new-year-2027/pt-br/',
  '/articles/new-year-2027/ar/',
  '/articles/new-year-2027/id/',
  '/ai/',
  '/legal/privacy.html',
  '/legal/terms.html',
  '/legal/refunds.html',
  ...pages.map((p) => p.path),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE.origin}${u}</loc><lastmod>${u.startsWith('/articles/new-year-2027/') ? '2027-01-01' : u.startsWith('/articles/wave-3/') ? '2026-12-30' : SITE.updated}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(ROOT, 'sitemap.xml'), sitemap);
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *
Allow: /
Sitemap: ${SITE.origin}/sitemap.xml
`);

console.log('Wrote', pages.length, 'reference URLs plus sitemap.xml and robots.txt');
