// Funnel stats for marketing: users, sources, activation, and D1/D7 retention.
import { utcDay } from './store.mjs';

const DAY = 864e5;

function rate(n, d) {
  if (!d) return 0;
  return Math.round((n / d) * 10000) / 10000;
}

function addDays(day, n) {
  const t = Date.parse(day + 'T00:00:00Z') + n * DAY;
  return utcDay(t);
}

function courseTotals(u) {
  const courses = u.progress && u.progress.courses || {};
  let lessons = 0, answered = 0, exams = 0;
  for (const s of Object.values(courses)) {
    if (!s || typeof s !== 'object') continue;
    lessons += Number(s.stats && s.stats.lessons) || 0;
    answered += Number(s.stats && s.stats.answered) || 0;
    exams += Array.isArray(s.exams) ? s.exams.length : 0;
  }
  return { lessons, answered, exams };
}

function activated(u) {
  const f = u.funnel || {};
  if ((f.lessons || 0) >= 1 || (f.quizzes || 0) >= 5) return true;
  const c = courseTotals(u);
  return c.lessons >= 1 || c.answered >= 5;
}

function uniqueUsers(events, name) {
  const set = new Set();
  let count = 0;
  for (const e of events) {
    if (e && e.name === name) { count++; if (e.uid) set.add(e.uid); }
  }
  return { users: set.size, events: count, ids: set };
}

function activeOn(u, day) {
  if (u.activeDays && u.activeDays[day]) return true;
  return false;
}

function retention(users, now, offset) {
  const today = utcDay(now);
  let eligible = 0, retained = 0;
  for (const u of users) {
    const start = utcDay(u.created || now);
    const target = addDays(start, offset);
    if (target > today) continue;
    eligible++;
    if (activeOn(u, target)) retained++;
  }
  return { eligible, retained, rate: rate(retained, eligible) };
}

export function computeStats(store, now = Date.now()) {
  const users = store.users();
  const events = store.events();
  const today = utcDay(now);
  const weekAgo = now - 7 * DAY;
  const dayStart = Date.parse(today + 'T00:00:00Z');

  const sources = {};
  let newToday = 0, new7d = 0, activatedUsers = 0;
  for (const u of users) {
    const src = u.source || 'direct';
    sources[src] = (sources[src] || 0) + 1;
    if ((u.created || 0) >= dayStart) newToday++;
    if ((u.created || 0) >= weekAgo) new7d++;
    if (activated(u)) activatedUsers++;
  }

  const bot = uniqueUsers(events, 'bot_start');
  const web = uniqueUsers(events, 'webapp_open');
  const exam = uniqueUsers(events, 'mock_exam_complete');
  const share = uniqueUsers(events, 'share_click');
  const lesson = uniqueUsers(events, 'lesson_complete');
  const quiz = uniqueUsers(events, 'quiz_answer');

  // Users who finished a mock exam in synced progress still count if the client event was missed.
  for (const u of users) {
    if (exam.ids.has(u.id)) continue;
    const c = courseTotals(u);
    if ((u.funnel && u.funnel.exams) || c.exams) { exam.ids.add(u.id); exam.users = exam.ids.size; }
  }

  const total = users.length;
  return {
    ok: true,
    generatedAt: now,
    users: { total, newToday, new7d },
    sources,
    funnel: {
      bot_start: { users: bot.users, events: bot.events, rate: rate(bot.users, total) },
      webapp_open: { users: web.users, events: web.events, rate: rate(web.users, total) },
      lesson_complete: { users: lesson.users, events: lesson.events, rate: rate(lesson.users, total) },
      quiz_answer: { users: quiz.users, events: quiz.events, rate: rate(quiz.users, total) },
      activated: { users: activatedUsers, rate: rate(activatedUsers, total) },
      mock_exam_complete: { users: exam.users, events: exam.events, rate: rate(exam.users, total) },
      share_click: { users: share.users, events: share.events, rate: rate(share.users, total) },
    },
    retention: {
      d1: retention(users, now, 1),
      d7: retention(users, now, 7),
    },
  };
}

export function statsToCsv(stats) {
  const rows = [['section', 'key', 'value']];
  rows.push(['users', 'total', stats.users.total]);
  rows.push(['users', 'new_today', stats.users.newToday]);
  rows.push(['users', 'new_7d', stats.users.new7d]);
  for (const [k, v] of Object.entries(stats.sources).sort(([a], [b]) => a.localeCompare(b))) {
    rows.push(['source', k, v]);
  }
  for (const [k, v] of Object.entries(stats.funnel)) {
    rows.push(['funnel', k + '_users', v.users]);
    if (v.events != null) rows.push(['funnel', k + '_events', v.events]);
    rows.push(['funnel', k + '_rate', v.rate]);
  }
  rows.push(['retention', 'd1_eligible', stats.retention.d1.eligible]);
  rows.push(['retention', 'd1_retained', stats.retention.d1.retained]);
  rows.push(['retention', 'd1_rate', stats.retention.d1.rate]);
  rows.push(['retention', 'd7_eligible', stats.retention.d7.eligible]);
  rows.push(['retention', 'd7_retained', stats.retention.d7.retained]);
  rows.push(['retention', 'd7_rate', stats.retention.d7.rate]);
  return rows.map(r => r.map(csvCell).join(',')).join('\n') + '\n';
}

function csvCell(v) {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
