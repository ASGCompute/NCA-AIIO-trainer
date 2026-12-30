// Loads the trainer's course files the way the browser does and turns them into a machine-readable course pack.
// Used by the MCP server (mcp/server.mjs) and by the static exporter (tools/agent-pack.mjs).
// No dependencies: the course files are plain browser scripts, evaluated here in a sandbox with a stub document.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { packFromRaw, packMarkdown, hash, LETTERS, APP_URL, SCHEMA_VERSION } from './pack-core.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export { packMarkdown, hash, LETTERS, APP_URL, SCHEMA_VERSION };
export const LANGS = ['en', 'ru', 'es', 'vi', 'pt', 'ar', 'id'];

const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);

// Map art, figures and the map itself only draw pictures: the pack does not need them.
const SKIP = f => !isFigIndex(f) && (/(^|\/)(figs|mapart|map)[^/]*\.js$/.test(f) || f.startsWith('figs/'));
// Figure index and its translations (titles, captions, part names) are text, so they are loaded; the drawings are not.
const isFigIndex = f => /(^|\/)figs-(index|lang-[a-z]+)\.js$/.test(f) || f === 'figs/index.js';

function sandbox(course, lang) {
  const queue = [];
  const store = { 'aiio-lang': lang, 'aiio-course': course };
  const el = () => ({ dataset: {}, style: {}, classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, appendChild() {}, addEventListener() {} });
  const ctx = {
    console: { log() {}, warn() {}, error() {} },
    navigator: { language: lang, languages: [lang], userAgent: 'node' },
    localStorage: { getItem: k => (has(store, k) ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    location: { reload() {}, href: APP_URL, search: '' },
    document: {
      documentElement: el(), head: el(), body: el(),
      write: html => { const re = /<script[^>]*src="([^"]+)"/g; let m; while ((m = re.exec(html))) queue.push(m[1]); },
      getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: el, addEventListener() {},
    },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    addEventListener() {}, setTimeout() {}, clearTimeout() {},
  };
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
  return { ctx: vm.createContext(ctx), queue };
}

function run(context, file, root, warn) {
  const p = join(root, file);
  if (!existsSync(p)) { warn(`missing ${file}`); return; }
  try { vm.runInContext(readFileSync(p, 'utf8'), context, { filename: file }); }
  catch (e) { warn(`${file}: ${e.message}`); }
}

// Evaluates i18n.js, course.js and the files they write in, in order, for one course and language.
export function loadCourse(course, lang, { root = ROOT, warn = () => {} } = {}) {
  const { ctx, queue } = sandbox(course, lang);
  run(ctx, 'i18n.js', root, warn);
  const drain = () => { while (queue.length) { const f = queue.shift(); if (!SKIP(f)) run(ctx, f, root, warn); } };
  drain();
  run(ctx, 'course.js', root, warn);
  drain();
  // Same Vietnamese fallback the app applies: corrupted questions are shown in English, together.
  if (lang === 'vi') {
    vm.runInContext(`if (typeof VI_EN !== 'undefined' && typeof Q !== 'undefined' && typeof COURSE !== 'undefined' && VI_EN[COURSE]) {
      const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return 'q' + (h >>> 0).toString(36); };
      Q.forEach(x => { const en = VI_EN[COURSE][hash(x.key)]; if (!en) return; x.text = en.q; x.opts = en.o.slice(); x.ex = en.ex; });
    }`, ctx);
  }
  // The app passes glossary and basics terms through tr() at render time; do the same here.
  vm.runInContext(`if (typeof tr === 'function') { if (typeof G !== 'undefined') G.forEach(g => { g[1] = tr(g[1]); }); if (typeof BASICS !== 'undefined') BASICS.forEach(b => { b[0] = tr(b[0]); }); }`, ctx);
  const pick = vm.runInContext(`({
    COURSES: typeof COURSES !== 'undefined' ? COURSES : null, COURSE: typeof COURSE !== 'undefined' ? COURSE : null,
    Q: typeof Q !== 'undefined' ? Q : [], G: typeof G !== 'undefined' ? G : [], DOMAINS: typeof DOMAINS !== 'undefined' ? DOMAINS : {},
    TOPICS: typeof TOPICS !== 'undefined' ? TOPICS : {}, NOTES: typeof NOTES !== 'undefined' ? NOTES : {}, BASICS: typeof BASICS !== 'undefined' ? BASICS : [],
    COURSE_UI: typeof COURSE_UI !== 'undefined' ? COURSE_UI : null, VIDEOS: typeof VIDEOS !== 'undefined' ? VIDEOS : null,
    FIGS: typeof FIGS !== 'undefined' ? FIGS : null, LESSONS: typeof LESSONS !== 'undefined' ? LESSONS : null,
  })`, ctx);
  return JSON.parse(JSON.stringify(pick));
}

export function listCourses({ root = ROOT, warn } = {}) {
  const { ctx } = sandbox('aiio', 'ru');
  run(ctx, 'i18n.js', root, warn || (() => {}));
  run(ctx, 'course.js', root, warn || (() => {}));
  const c = vm.runInContext('typeof COURSES !== "undefined" ? COURSES : {}', ctx);
  return JSON.parse(JSON.stringify(c));
}

// Builds the machine-readable pack for one course in one language.
export function buildPack(course, lang, opts = {}) {
  const meta = (opts.courses || listCourses(opts))[course];
  if (!meta) throw new Error('unknown course ' + course);
  return packFromRaw(loadCourse(course, lang, opts), meta, course, lang, opts);
}

// Figures for one course in one language: id → { topic, title, caption, parts }.
export function loadFigures(course, lang, opts = {}) {
  const raw = loadCourse(course, lang, opts);
  const out = {};
  for (const [id, f] of Object.entries(raw.FIGS || {})) if (f && f.t) out[id] = { id, topic: f.t, title: f.title, caption: f.cap, parts: (f.nodes || []).map(n => ({ id: n[0], name: n[1], desc: n[2] })) };
  return out;
}
// The drawing itself: figs/<id>.js sets window.FIGD[id] = { w, h, svg }.
export function loadFigureSvg(id, { root = ROOT } = {}) {
  if (!/^[\w-]+$/.test(id)) return null;
  const p = join(root, 'figs', id + '.js');
  if (!existsSync(p)) return null;
  const ctx = vm.createContext({ window: {} });
  try { vm.runInContext(readFileSync(p, 'utf8'), ctx); } catch (e) { return null; }
  const d = ctx.window.FIGD && ctx.window.FIGD[id];
  return d && d.svg ? { w: d.w, h: d.h, svg: d.svg } : null;
}
