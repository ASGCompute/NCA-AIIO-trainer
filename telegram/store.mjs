// Telegram bot store: one JSON file, written atomically. Users are keyed by tg_<telegram id>.
import { readFileSync, writeFileSync, mkdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { createHash, randomBytes } from 'node:crypto';
import { mergeAppState } from '../mcp/tutor.mjs';
import { COURSE_IDS as SHAPE_IDS, completedCourseIds } from './courses.mjs';

const sha = s => createHash('sha256').update(String(s)).digest('base64url');
const rnd = (n = 32) => randomBytes(n).toString('base64url');
const DAY = 864e5;
const MAX_EVENTS = 200000;
export const EVENT_NAMES = ['bot_start', 'webapp_open', 'lesson_complete', 'quiz_answer', 'mock_exam_complete', 'share_click'];
export const CLIENT_EVENTS = new Set(['webapp_open', 'lesson_complete', 'quiz_answer', 'mock_exam_complete', 'share_click']);
export const COURSE_IDS = ['asgf', 'agentic', 'aiio', 'amad', 'rocm', 'rocmp', 'dcb', 'dcai'];
export const COURSE_LS = {
  asgf: 'aiio-path-v2-asgf', agentic: 'aiio-path-v2-agentic', aiio: 'aiio-path-v2', amad: 'aiio-path-v2-amad',
  rocm: 'aiio-path-v2-rocm', rocmp: 'aiio-path-v2-rocmp', dcb: 'aiio-path-v2-dcb', dcai: 'aiio-path-v2-dcai',
};

const freshUser = id => ({
  id: 'tg_' + id,
  telegramId: id,
  chatId: id,
  username: '',
  firstName: '',
  lastName: '',
  language: 'en',
  languageManual: false,
  source: '',
  created: Date.now(),
  seen: Date.now(),
  activeDays: {},
  funnel: { lessons: 0, quizzes: 0, exams: 0, shares: 0 },
  reminders: { on: false, at: '20:00', tz: 'UTC', lastSentDay: '' },
  progress: { courses: {}, career: null, campus: null, role: '', prefs: {}, done: [] },
  awards: {},
  startApp: '',
});

export function utcDay(ts = Date.now()) {
  return new Date(ts).toISOString().slice(0, 10);
}

export function sanitizeSource(raw) {
  const s = String(raw || '').trim().slice(0, 64);
  if (!s || !/^[A-Za-z0-9_-]+$/.test(s)) return '';
  return s;
}

function markActive(u, ts = Date.now()) {
  if (!u) return;
  u.activeDays = u.activeDays && typeof u.activeDays === 'object' ? u.activeDays : {};
  u.activeDays[utcDay(ts)] = 1;
  const keys = Object.keys(u.activeDays).sort();
  if (keys.length > 40) keys.slice(0, keys.length - 40).forEach(k => { delete u.activeDays[k]; });
}

export function createStore({ dir = null, log = () => {} } = {}) {
  const file = dir ? join(dir, 'telegram.json') : null;
  let db = { v: 2, users: {}, tokens: {}, events: [] };
  if (file) try { db = { ...db, ...JSON.parse(readFileSync(file, 'utf8')) }; } catch (e) {}
  if (!db.users || typeof db.users !== 'object') db.users = {};
  if (!db.tokens || typeof db.tokens !== 'object') db.tokens = {};
  if (!Array.isArray(db.events)) db.events = [];
  let timer = null;
  const flush = () => {
    timer = null;
    if (!file) return;
    try { mkdirSync(dir, { recursive: true }); writeFileSync(file + '.tmp', JSON.stringify(db)); renameSync(file + '.tmp', file); }
    catch (e) { log('save failed: ' + e.message); }
  };
  const dirty = () => { if (!timer) timer = setTimeout(flush, 200); };

  function upsertFromTelegram(from, chat) {
    const id = Number(from && from.id);
    if (!id) return null;
    const key = 'tg_' + id;
    const u = db.users[key] || (db.users[key] = freshUser(id));
    u.chatId = Number((chat && chat.id) || u.chatId || id);
    if (from.username) u.username = String(from.username).slice(0, 64);
    if (from.first_name) u.firstName = String(from.first_name).slice(0, 64);
    if (from.last_name) u.lastName = String(from.last_name).slice(0, 64);
    if (from.language_code && !u.languageManual) u.language = mapLang(from.language_code);
    if (typeof u.source !== 'string') u.source = '';
    if (!u.funnel || typeof u.funnel !== 'object') u.funnel = { lessons: 0, quizzes: 0, exams: 0, shares: 0 };
    if (!u.awards || typeof u.awards !== 'object') u.awards = {};
    if (!u.progress || typeof u.progress !== 'object') u.progress = { courses: {}, career: null, campus: null, role: '', prefs: {}, done: [] };
    if (!Array.isArray(u.progress.done)) u.progress.done = [];
    if (typeof u.startApp !== 'string') u.startApp = '';
    u.seen = Date.now();
    markActive(u, u.seen);
    dirty();
    return u;
  }

  function setSource(u, raw) {
    if (!u) return '';
    const source = sanitizeSource(raw);
    if (!source || u.source) return u.source || '';
    u.source = source;
    dirty();
    return u.source;
  }

  function logEvent(uid, name, extra = {}) {
    if (!EVENT_NAMES.includes(name) || !uid) return null;
    const t = Date.now();
    const ev = { t, uid, name };
    const source = sanitizeSource(extra.source);
    if (source) ev.source = source;
    db.events.push(ev);
    if (db.events.length > MAX_EVENTS) db.events.splice(0, db.events.length - MAX_EVENTS);
    const u = db.users[uid];
    if (u) {
      if (!u.funnel || typeof u.funnel !== 'object') u.funnel = { lessons: 0, quizzes: 0, exams: 0, shares: 0 };
      if (name === 'lesson_complete') u.funnel.lessons = (u.funnel.lessons || 0) + 1;
      if (name === 'quiz_answer') u.funnel.quizzes = (u.funnel.quizzes || 0) + 1;
      if (name === 'mock_exam_complete') u.funnel.exams = (u.funnel.exams || 0) + 1;
      if (name === 'share_click') u.funnel.shares = (u.funnel.shares || 0) + 1;
      markActive(u, t);
      u.seen = t;
    }
    dirty();
    return ev;
  }

  const userById = id => db.users[id] || null;
  const userByTelegram = tid => db.users['tg_' + Number(tid)] || null;

  function issueToken(uid) {
    const t = rnd();
    db.tokens[sha(t)] = { uid, exp: Date.now() + 180 * DAY };
    dirty();
    return t;
  }
  function userByToken(token) {
    const r = token && db.tokens[sha(token)];
    if (!r || r.exp < Date.now()) return null;
    return db.users[r.uid] || null;
  }

  function mergeCareer(a, b) {
    if (!a) return b || null;
    if (!b) return a;
    const out = { ...a, ...b };
    out.b = Math.max(+a.b || 0, +b.b || 0);
    return out;
  }

  function syncProgress(u, body = {}) {
    const states = body.states && typeof body.states === 'object' ? body.states : {};
    for (const c of COURSE_IDS) {
      const s = states[c];
      if (!s || typeof s !== 'object') continue;
      u.progress.courses[c] = mergeAppState(u.progress.courses[c], s);
    }
    if (body.career && typeof body.career === 'object') u.progress.career = mergeCareer(u.progress.career, body.career);
    if (body.campus && typeof body.campus === 'object') u.progress.campus = mergeCareer(u.progress.campus, body.campus);
    if (typeof body.role === 'string' && /^(partner|infra|dev|dc)$/.test(body.role)) u.progress.role = body.role;
    if (body.prefs && typeof body.prefs === 'object') {
      u.progress.prefs = { ...u.progress.prefs, ...body.prefs };
      if (typeof body.prefs.remindAt === 'string' && /^\d\d:\d\d$/.test(body.prefs.remindAt)) u.reminders.at = clampTime(body.prefs.remindAt);
      if (typeof body.prefs.tz === 'string' && body.prefs.tz.length < 64) u.reminders.tz = body.prefs.tz;
      if (body.prefs.langManual && ['en', 'ru', 'es', 'vi', 'pt', 'ar', 'id'].includes(body.prefs.lang)) {
        u.language = body.prefs.lang;
        u.languageManual = true;
      }
    }
    if (body.snapshot && typeof body.snapshot === 'object') u.progress.snapshot = sanitizeSnapshot(body.snapshot);
    if (Array.isArray(body.done)) {
      const next = [...new Set([...(u.progress.done || []), ...body.done.filter(id => SHAPE_IDS.includes(id))])];
      u.progress.done = next;
    }
    u.seen = Date.now();
    markActive(u, u.seen);
    dirty();
    const out = {};
    for (const c of COURSE_IDS) if (u.progress.courses[c]) out[c] = u.progress.courses[c];
    return { ok: true, states: out, career: u.progress.career, campus: u.progress.campus, role: u.progress.role || '', reminders: publicReminders(u) };
  }

  function setReminders(u, patch = {}) {
    if (typeof patch.on === 'boolean') u.reminders.on = patch.on;
    if (typeof patch.at === 'string' && /^\d\d:\d\d$/.test(patch.at)) u.reminders.at = clampTime(patch.at);
    if (typeof patch.tz === 'string' && patch.tz.length < 64) u.reminders.tz = patch.tz;
    dirty();
    return publicReminders(u);
  }

  const publicUser = u => ({
    id: u.id, telegramId: u.telegramId, username: u.username, firstName: u.firstName,
    language: u.language, languageManual: !!u.languageManual, source: u.source || '',
    reminders: publicReminders(u),
  });
  const publicReminders = u => ({ on: !!u.reminders.on, at: u.reminders.at, tz: u.reminders.tz });

  function completedCourses(u) {
    return completedCourseIds(u && u.progress || {});
  }

  function markAward(u, courseId) {
    if (!u || !courseId) return false;
    if (!u.awards || typeof u.awards !== 'object') u.awards = {};
    if (u.awards[courseId]) return false;
    u.awards[courseId] = Date.now();
    dirty();
    return true;
  }

  function setStartApp(u, raw) {
    if (!u) return '';
    const s = String(raw || '').trim().slice(0, 64);
    u.startApp = /^[A-Za-z0-9_-]+$/.test(s) ? s : (u.startApp || '');
    dirty();
    return u.startApp;
  }

  return {
    db, flush, dirty, upsertFromTelegram, userById, userByTelegram, issueToken, userByToken,
    syncProgress, setReminders, publicUser, publicReminders, setSource, logEvent,
    completedCourses, markAward, setStartApp,
    users: () => Object.values(db.users),
    events: () => db.events,
  };
}

export function mapLang(code) {
  const c = String(code || '').toLowerCase();
  if (c.startsWith('ru')) return 'ru';
  if (c.startsWith('es')) return 'es';
  if (c.startsWith('vi')) return 'vi';
  if (c.startsWith('pt')) return 'pt';
  if (c.startsWith('ar')) return 'ar';
  if (c.startsWith('id') || c.startsWith('in')) return 'id';
  return 'en';
}

export function clampTime(at) {
  let [h, m] = String(at || '20:00').split(':').map(Number);
  if (!(h >= 0 && h < 24)) { h = 20; m = 0; }
  m = m || 0;
  if (h < 8) { h = 8; m = 0; }
  if (h > 21 || (h === 21 && m > 30)) { h = 21; m = 30; }
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
}

function sanitizeSnapshot(s) {
  return {
    day: typeof s.day === 'string' ? s.day.slice(0, 10) : '',
    done: !!s.done,
    lastDay: typeof s.lastDay === 'string' ? s.lastDay.slice(0, 10) : '',
    streak: Math.max(0, Math.min(1e5, Number(s.streak) || 0)),
    due: Math.max(0, Math.min(1e5, Number(s.due) || 0)),
    topic: typeof s.topic === 'string' ? s.topic.slice(0, 120) : '',
    code: typeof s.code === 'string' ? s.code.slice(0, 24) : '',
  };
}
