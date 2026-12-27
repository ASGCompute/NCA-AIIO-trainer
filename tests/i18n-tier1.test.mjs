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
  assert.equal(runI18n('', 'ar', 'en').LANGS.ar, 'العربية');
  assert.equal(runI18n('', 'pt', 'en').document.documentElement.dir, 'ltr');
  assert.equal(runI18n('', 'ar', 'en').document.documentElement.dir, 'rtl');
  assert.equal(runI18n('', 'pt-BR', 'en').document.documentElement.lang, 'pt-BR');
});

test('new dictionaries cover the Spanish key sets', () => {
  const pairs = [
    ['lang/es.js', 'lang'],
    ['asgf/lang-es.js', 'asgf/lang'],
    ['asgf/figs-lang-es.js', 'asgf/figs-lang'],
    ['agentic/lang-es.js', 'agentic/lang'],
    ['agentic/figs-lang-es.js', 'agentic/figs-lang'],
    ['amad/lang-es.js', 'amad/lang'],
    ['amad/figs-lang-es.js', 'amad/figs-lang'],
    ['rocm/lang-es.js', 'rocm/lang'],
    ['rocm/figs-lang-es.js', 'rocm/figs-lang'],
    ['rocmp/lang-es.js', 'rocmp/lang'],
    ['rocmp/figs-lang-es.js', 'rocmp/figs-lang'],
    ['dcb/lang-es.js', 'dcb/lang'],
    ['dcb/figs-lang-es.js', 'dcb/figs-lang'],
    ['dcai/lang-es.js', 'dcai/lang'],
    ['dcai/figs-lang-es.js', 'dcai/figs-lang'],
  ];
  for (const code of ['pt', 'ar', 'id']) {
    for (const [es, prefix] of pairs) {
      const file = prefix === 'lang' ? `lang/${code}.js` : `${prefix}-${code}.js`;
      assert.equal(existsSync(join(ROOT, file)), true, file);
      const a = loadDict(es), b = loadDict(file);
      const missing = Object.keys(a).filter(k => !Object.prototype.hasOwnProperty.call(b, k));
      assert.equal(missing.length, 0, file + ' missing ' + missing.slice(0, 3).join(' | '));
    }
    const ui = loadDict(`lang/${code}.js`);
    assert.ok(ui['Профиль'] && ui['Профиль'] !== 'Профиль', code + ' profile');
    assert.match(JSON.stringify(ui), /NVIDIA/);
    assert.match(JSON.stringify(ui), /ASG Academy|Academy/);
  }
  assert.match(loadDict('lang/ar.js')['Профиль'], /[\u0600-\u06FF]/);
});

test('Telegram bot maps pt, ar, and id and keeps brand names', () => {
  assert.equal(langOf('pt-BR'), 'pt');
  assert.equal(langOf('ar-SA'), 'ar');
  assert.equal(langOf('id-ID'), 'id');
  assert.equal(mapLang('pt-BR'), 'pt');
  assert.match(copy('pt').welcome('Ana'), /ASG Academy/);
  assert.match(copy('ar').welcome('Omar'), /ASG Academy/);
  assert.match(copy('id').welcome('Sari'), /ASG Academy/);
  assert.match(copy('pt').help, /\/reminders/);
  assert.match(reminderText({ missed: 0, streak: 4, due: 0, topic: '' }, 'pt'), /Sequência: 4/);
  assert.match(reminderText({ missed: 0, streak: 4, due: 0, topic: '' }, 'id'), /Streak: 4/);
});

test('course packs build for the new languages and keep English exam originals', () => {
  for (const code of ['pt', 'ar', 'id']) {
    assert.ok(LANGS.includes(code));
    const p = buildPack('aiio', code, { courses: listCourses() });
    assert.equal(p.course.language, code);
    assert.equal(p.course.examLanguage, 'en');
    assert.ok(p.questions.some(q => q.questionEn));
  }
});

test('marketing pages ship a compact language menu and Arabic can flip direction', () => {
  for (const rel of ['index.html', 'about/index.html', 'teams/index.html']) {
    const html = readFileSync(join(ROOT, rel), 'utf8');
    assert.match(html, /site-lang\.js/);
    assert.match(html, /data-theme-toggle/);
  }
  const css = readFileSync(join(ROOT, 'landing.css'), 'utf8');
  assert.match(css, /\.lsel/);
  assert.match(css, /html\[dir="rtl"\]/);
  assert.match(css, /html\[dir="rtl"\] \.skip \{ left: auto; right: -999px; \}/);
  const appCss = readFileSync(join(ROOT, 'style.css'), 'utf8');
  assert.match(appCss, /html\[dir="rtl"\]/);
  assert.match(readFileSync(join(ROOT, 'teams/index.html'), 'utf8'), /Portuguese, Arabic, and Indonesian/);
});

test('legal, auth, and AI pages include Portuguese, Arabic, and Indonesian', () => {
  for (const rel of ['legal/terms.html', 'legal/privacy.html', 'legal/refunds.html']) {
    const html = readFileSync(join(ROOT, rel), 'utf8');
    assert.match(html, /id="pt"/);
    assert.match(html, /id="ar"/);
    assert.match(html, /id="id"/);
    assert.match(html, /site-lang\.js/);
    assert.match(html, /ASG Academy/);
    assert.match(html, /NVIDIA/);
  }
  const auth = readFileSync(join(ROOT, 'mcp/auth-pages.mjs'), 'utf8');
  assert.match(auth, /Entrar no ASG Academy/);
  assert.match(auth, /تسجيل الدخول إلى ASG Academy/);
  assert.match(auth, /Masuk ke ASG Academy/);
  const ai = readFileSync(join(ROOT, 'ai/index.html'), 'utf8');
  for (const lang of ['en','pt','ar','id','vi','es','ru']) {
    assert.match(ai, new RegExp(lang + ":'.+?\\|"));
  }
  assert.match(ai, /academy-language/);
  assert.match(ai, /<h1>Academy AI/);
  assert.match(ai, /site-lang\.js/);
});

test('new UI dictionaries keep a few core labels translated', () => {
  const pt = loadDict('lang/pt.js');
  const ar = loadDict('lang/ar.js');
  const id = loadDict('lang/id.js');
  assert.equal(pt['Язык'], 'Idioma');
  assert.equal(pt['Проверить'], 'Verificar');
  assert.equal(pt['Ещё '], 'Faltam ');
  assert.match(ar['Ещё '], /متبقي/);
  assert.equal(id['Ещё '], 'Sisa ');
});

test('marketing language switcher includes Portuguese, Arabic, and Indonesian', () => {
  const js = readFileSync(join(ROOT, 'site-lang.js'), 'utf8');
  assert.match(js, /pt: 'Português'/);
  assert.match(js, /ar: 'العربية'/);
  assert.match(js, /id: 'Bahasa Indonesia'/);
  assert.match(js, /lang === 'ar' \? 'rtl'/);
  assert.match(js, /NVIDIA/);
  assert.match(js, /ASG Academy/);
});
