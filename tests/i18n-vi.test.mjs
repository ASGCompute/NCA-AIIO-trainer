// Vietnamese language support: detection, dictionaries and bot copy.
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

test('Mini App detects Vietnamese from Telegram and the browser', () => {
  const src = readFileSync(join(ROOT, 'i18n.js'), 'utf8');
  const run = (saved, language_code, nav) => {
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
  };
  assert.equal(run('', 'vi', 'en').LANG, 'vi');
  assert.equal(run('', 'vi-VN', 'en').LANG, 'vi');
  assert.equal(run('', '', 'vi-VN').LANG, 'vi');
  assert.equal(run('vi', 'en', 'en').LANG, 'vi');
  assert.equal(run('', 'vi', 'en').LANGS.vi, 'Tiếng Việt');
});

test('Vietnamese dictionaries cover the Spanish key sets', () => {
  const pairs = [
    ['lang/es.js', 'lang/vi.js'],
    ['asgf/lang-es.js', 'asgf/lang-vi.js'],
    ['asgf/figs-lang-es.js', 'asgf/figs-lang-vi.js'],
    ['agentic/lang-es.js', 'agentic/lang-vi.js'],
    ['agentic/figs-lang-es.js', 'agentic/figs-lang-vi.js'],
    ['amad/lang-es.js', 'amad/lang-vi.js'],
    ['amad/figs-lang-es.js', 'amad/figs-lang-vi.js'],
    ['rocm/lang-es.js', 'rocm/lang-vi.js'],
    ['rocm/figs-lang-es.js', 'rocm/figs-lang-vi.js'],
    ['rocmp/lang-es.js', 'rocmp/lang-vi.js'],
    ['rocmp/figs-lang-es.js', 'rocmp/figs-lang-vi.js'],
    ['dcb/lang-es.js', 'dcb/lang-vi.js'],
    ['dcb/figs-lang-es.js', 'dcb/figs-lang-vi.js'],
    ['dcai/lang-es.js', 'dcai/lang-vi.js'],
    ['dcai/figs-lang-es.js', 'dcai/figs-lang-vi.js'],
  ];
  const junk = /^(Name|GenericName|Comment|PlanName)$|^@ info|TERM\d|XTERM|Doraemon|Protập tin|Tất nhiên|Ngày sinh|Nguyên vật liệu/;
  for (const [es, vi] of pairs) {
    assert.equal(existsSync(join(ROOT, vi)), true, vi);
    const a = loadDict(es), b = loadDict(vi);
    const missing = Object.keys(a).filter(k => !Object.prototype.hasOwnProperty.call(b, k));
    assert.equal(missing.length, 0, vi + ' missing ' + missing.slice(0, 3).join(' | '));
    const bad = Object.entries(b).filter(([, v]) => junk.test(String(v)));
    assert.equal(bad.length, 0, vi + ' junk ' + bad.slice(0, 3).map(([k, v]) => k + '=' + v).join(' | '));
  }
  const ui = loadDict('lang/vi.js');
  assert.equal(ui['Профиль'], 'Hồ sơ');
  assert.equal(ui['Курс'], 'Khóa học');
  assert.equal(ui['Дата экзамена'], 'Ngày thi');
  assert.equal(ui['Материалы'], 'Tài liệu');
});

test('Telegram bot speaks Vietnamese and maps vi language codes', () => {
  assert.equal(langOf('vi'), 'vi');
  assert.equal(langOf('vi-VN'), 'vi');
  assert.equal(mapLang('vi-VN'), 'vi');
  assert.match(copy('vi').welcome('Linh'), /Xin chào Linh/);
  assert.match(copy('vi').help, /\/reminders/);
  assert.match(copy('vi').award({ code: 'NCA-AIIO', name: 'AI Infrastructure and Operations' }, 'Hoàn thành lộ trình AIIO', { xp: 10, streak: 2 }), /Hoàn thành khóa học/);
  assert.match(reminderText({ missed: 0, streak: 4, due: 0, topic: '' }, 'vi'), /Chuỗi: 4 ngày/);
});

test('Vietnamese course packs build and keep English exam originals', () => {
  assert.ok(LANGS.includes('vi'));
  const courses = listCourses();
  const p = buildPack('aiio', 'vi', { courses });
  assert.equal(p.course.language, 'vi');
  assert.equal(p.course.examLanguage, 'en');
  assert.ok(p.questions.some(q => q.questionEn));
  assert.match(p.tutor.instructions, /tiếng Anh|học viên/);
});
