import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL('../' + rel, import.meta.url), 'utf8');
const langs = { en: 'en', ru: 'ru', es: 'es', vi: 'vi', 'pt-br': 'pt-BR', ar: 'ar', id: 'id' };
const origin = 'https://learn.asgcompute.com';
const org = { '@type': 'Organization', name: 'ASG Compute', url: 'https://asgcompute.com' };
const jsonLd = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);

test('New Year 2027 article is published in seven languages with ASG Compute metadata', () => {
  const hub = read('articles/index.html');
  const sitemap = read('sitemap.xml');
  const sw = read('sw.js');
  for (const [slug, lang] of Object.entries(langs)) {
    const path = '/articles/new-year-2027/' + slug + '/';
    const html = read(path.slice(1) + 'index.html');
    const md = read('articles/src/new-year-2027/' + slug + '.md');
    const dir = slug === 'ar' ? 'rtl' : 'ltr';
    assert.ok(html.includes('<html lang="' + lang + '" dir="' + dir + '"'), slug);
    assert.ok(html.includes('<link rel="canonical" href="' + origin + path + '">'), slug);
    for (const [other, otherLang] of [...Object.entries(langs), ['en', 'x-default']]) {
      assert.ok(html.includes('hreflang="' + otherLang + '" href="' + origin + '/articles/new-year-2027/' + other + '/"'), slug + ' ' + otherLang);
    }
    const article = jsonLd(html)['@graph'].find((n) => n['@type'] === 'Article');
    assert.deepEqual(article.author, org);
    assert.deepEqual(article.publisher, org);
    assert.equal(article.datePublished, '2027-01-01');
    assert.equal(article.inLanguage, lang);
    assert.ok(!JSON.stringify(jsonLd(html)).includes('"Person"'), slug);
    const part = jsonLd(hub).hasPart.find((n) => n.url === origin + path);
    assert.deepEqual(part.author, org);
    assert.deepEqual(part.publisher, org);
    assert.ok(hub.includes('href="' + path + '"'), slug);
    assert.ok(sitemap.includes('<loc>' + origin + path + '</loc><lastmod>2027-01-01</lastmod>'), slug);
    assert.ok(sw.includes("'." + path + "'"), slug);
    assert.doesNotMatch(md, /[\u2013\u2014]/);
    assert.ok(html.includes('src="/assets/editorial/new-year-2027-hero.webp"'), slug);
    assert.doesNotMatch(html, /Frontier|OLCF|CC BY|assets\/editorial\/0\.jpg/, slug);
    assert.doesNotMatch(html, /&lt;\/?div/);
  }
});
