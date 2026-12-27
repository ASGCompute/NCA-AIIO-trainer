// Portuguese, Arabic, and Indonesian: detection, dictionaries, RTL, and bot copy.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { langOf, copy, reminderText } from '../telegram/bot.mjs';
import { mapLang } from '../telegram/store.mjs';
import { LANGS, buildPack, listCourses } from '../mcp/content.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function loadDict(file) {
  const DICT = {};
  vm.runInNewContext(readFileSync(join(ROOT, file), 'utf8'), { DICT, Object });
  return DICT;
}

function runI18n(saved, language_code, nav) {
  const src = readFileSync(join(ROOT, 'i18n.js'), 'utf8');
  const store = saved ? { 'aiio-lang': saved } : {};
  const ctx = {
    window: { Telegram: { WebApp: { initData: language_code ? 'x' : '', platform: language_code ? 'ios' : 'unknown', initDataUnsafe: { user: { language_code } } } } },
    localStorage: { getItem: k => store[k] || null },
    navigator: { language: nav, languages: [nav] },
    document: { documentElement: {}, write() {} },
    location: { reload() {} },
  };
  vm.runInNewContext(src + '\nthis.LANG = LANG; this.LANGS = LANGS;', ctx);
  return ctx;
}

test('Mini App detects Portuguese, Arabic, and Indonesian', () => {
  assert.equal(runI18n('', 'pt-BR', 'en').LANG, 'pt');
  assert.equal(runI18n('', '', 'pt-BR').LANG, 'pt');
  assert.equal(runI18n('pt', 'en', 'en').LANG, 'pt');
  assert.equal(runI18n('', 'ar', 'en').LANG, 'ar');
  assert.equal(runI18n('', '', 'ar-SA').LANG, 'ar');
  assert.equal(runI18n('', 'id', 'en').LANG, 'id');
  assert.equal(runI18n('', '', 'id-ID').LANG, 'id');
  assert.equal(runI18n('', 'ar', 'en').document.documentElement.dir, 'rtl');
  assert.equal(runI18n('', 'pt', 'en').document.documentElement.dir, 'ltr');
  assert.equal(runI18n('', 'pt', 'en').LANGS.pt, 'Português');
  assert.equal(runI18n('', 'ar', 'en').LANGS.ar, 'العربية');
  assert.equal(runI18n('', 'id', 'en').LANGS.id, 'Bahasa Indonesia');
});

test('new dictionaries cover the Spanish key sets and keep brand names', () => {
  const pairs = [
    ['lang/es.js', 'lang/{lang}.js'],
    ['asgf/lang-es.js', 'asgf/lang-{lang}.js'],
    ['asgf/figs-lang-es.js', 'asgf/figs-lang-{lang}.js'],
    ['agentic/lang-es.js', 'agentic/lang-{lang}.js'],
    ['agentic/figs-lang-es.js', 'agentic/figs-lang-{lang}.js'],
    ['amad/lang-es.js', 'amad/lang-{lang}.js'],
    ['amad/figs-lang-es.js', 'amad/figs-lang-{lang}.js'],
    ['rocm/lang-es.js', 'rocm/lang-{lang}.js'],
    ['rocm/figs-lang-es.js', 'rocm/figs-lang-{lang}.js'],
    ['rocmp/lang-es.js', 'rocmp/lang-{lang}.js'],
    ['rocmp/figs-lang-es.js', 'rocmp/figs-lang-{lang}.js'],
    ['dcb/lang-es.js', 'dcb/lang-{lang}.js'],
    ['dcb/figs-lang-es.js', 'dcb/figs-lang-{lang}.js'],
    ['dcai/lang-es.js', 'dcai/lang-{lang}.js'],
    ['dcai/figs-lang-es.js', 'dcai/figs-lang-{lang}.js'],
  ];
  for (const lang of ['pt', 'ar', 'id']) {
    for (const [es, tmpl] of pairs) {
      const target = tmpl.replace('{lang}', lang);
      assert.equal(existsSync(join(ROOT, target)), true, target);
      const a = loadDict(es), b = loadDict(target);
      const missing = Object.keys(a).filter(k => !Object.prototype.hasOwnProperty.call(b, k));
      assert.equal(missing.length, 0, target + ' missing ' + missing.slice(0, 3).join(' | '));
    }
    const ui = loadDict(`lang/${lang}.js`);
    const blob = Object.values(ui).join('\n');
    assert.match(blob, /ASG Academy/);
    assert.match(blob, /NVIDIA/);
  }
});

test('Telegram bot speaks Portuguese, Arabic, and Indonesian', () => {
  assert.equal(langOf('pt-BR'), 'pt');
  assert.equal(langOf('ar-SA'), 'ar');
  assert.equal(langOf('id-ID'), 'id');
  assert.equal(mapLang('pt-BR'), 'pt');
  assert.match(copy('pt').welcome('Ana'), /Olá Ana/);
  assert.match(copy('ar').welcome('Omar'), /مرحبًا Omar/);
  assert.match(copy('id').welcome('Sari'), /Halo Sari/);
  assert.match(copy('pt').help, /\/reminders/);
  assert.match(reminderText({ missed: 0, streak: 4, due: 0, topic: '' }, 'pt'), /Sequência: 4 dias/);
  assert.match(reminderText({ missed: 0, streak: 4, due: 0, topic: '' }, 'ar'), /السلسلة: 4/);
  assert.match(reminderText({ missed: 0, streak: 4, due: 0, topic: '' }, 'id'), /Streak: 4 hari/);
});

test('course packs build for pt, ar, and id', () => {
  for (const lang of ['pt', 'ar', 'id']) {
    assert.ok(LANGS.includes(lang));
    const courses = listCourses();
    const p = buildPack('aiio', lang, { courses });
    assert.equal(p.course.language, lang);
    assert.equal(p.course.examLanguage, 'en');
    assert.ok(p.questions.some(q => q.questionEn));
  }
});

test('marketing site lists the new languages and Arabic uses RTL', () => {
  const site = readFileSync(join(ROOT, 'site-lang.js'), 'utf8');
  const css = readFileSync(join(ROOT, 'landing.css'), 'utf8');
  const appCss = readFileSync(join(ROOT, 'style.css'), 'utf8');
  assert.match(site, /pt: 'Português'/);
  assert.match(site, /ar: 'العربية'/);
  assert.match(site, /id: 'Bahasa Indonesia'/);
  assert.match(site, /lang === 'ar' \? 'rtl'/);
  assert.match(css, /html\[dir="rtl"\]/);
  assert.match(appCss, /html\[dir="rtl"\]/);
  assert.match(readFileSync(join(ROOT, 'legal/privacy.html'), 'utf8'), /id="pt"/);
  assert.match(readFileSync(join(ROOT, 'legal/privacy.html'), 'utf8'), /id="ar"/);
  assert.match(readFileSync(join(ROOT, 'legal/privacy.html'), 'utf8'), /id="id"/);
  assert.match(readFileSync(join(ROOT, 'agent.js'), 'utf8'), /Fale comigo em português/);
  assert.match(readFileSync(join(ROOT, 'agent.js'), 'utf8'), /تحدّث معي بالعربية/);
  assert.match(readFileSync(join(ROOT, 'mcp\/ui\/tutor.html'), 'utf8'), /chooseLang: 'Escolha seu idioma'/);
  assert.match(readFileSync(join(ROOT, 'mcp\/tutor-text.mjs'), 'utf8'), /Fale o idioma do aluno/);
  assert.match(readFileSync(join(ROOT, 'ai\/index.html'), 'utf8'), /data-l="pt"/);
  assert.match(readFileSync(join(ROOT, 'sw.js'), 'utf8'), /aiio-path-v133/);
});
