// Learning engine for the MCP server: spaced repetition with the app's Leitner boxes, quiz selection,
// mock exams, mastery and study plans, and two-way sync with the app's progress code.
import { randomUUID } from 'node:crypto';
import { hash, LETTERS } from './content.mjs';

const MIN = 60e3, DAY = 864e5;
// Same scheduler as the app: FSRS-5 with the app's weights. A card keeps stability s (days until recall falls to 90%),
// difficulty d, last review l, and the box b (0..5) the app derives for its UI. A miss comes back in 10 minutes.
export const INTERVAL = [0, 10 * MIN, DAY, 3 * DAY, 7 * DAY, 16 * DAY];
const FW = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
const F_DECAY = -0.5, F_FACTOR = 19 / 81, RETAIN = 0.9;
const clampD = d => Math.min(10, Math.max(1, d));
const d0 = g => clampD(FW[4] - Math.exp(FW[5] * (g - 1)) + 1);
export const recall = (c, t = Date.now()) => (c && c.s ? Math.pow(1 + F_FACTOR * Math.max(0, t - c.l) / DAY / c.s, F_DECAY) : 0);
const intervalDays = st => Math.max(1, Math.min(365, Math.round(st / F_FACTOR * (Math.pow(RETAIN, 1 / F_DECAY) - 1))));
const boxOf = st => (!st ? 0 : st < 1 ? 1 : st < 3 ? 2 : st < 7 ? 3 : st < 16 ? 4 : 5);
// Cards saved by the old Leitner scheduler become an equivalent FSRS memory (same rule as the app).
export function migrateCard(c, now = Date.now()) {
  c = { b: c.b | 0, due: +c.due || 0, c: c.c | 0, w: c.w | 0, s: +c.s || 0, d: +c.d || 0, l: +c.l || 0, h: c.h | 0 };
  if (c.s || !c.b) { c.b = boxOf(c.s); return c; }
  c.s = [0, 0.4, 1, 3, 7, 16][c.b]; c.d = clampD(5 + Math.min(3, c.w) - Math.min(2, c.c / 4));
  c.l = c.due ? Math.max(0, c.due - INTERVAL[c.b]) : now;
  return c;
}
// FSRS rating, same rule as the app: wrong = 1, right but slower than 30 s = 2 (hard), right = 3.
export const ratingOf = (ok, seconds) => (!ok ? 1 : seconds > 30 ? 2 : 3);

export const freshState = () => ({ v: 2, lang: null, courses: {}, exams: {} });
export function courseState(st, id) {
  if (!st.courses[id]) st.courses[id] = { cards: {}, history: [], exams: [], answered: 0, correct: 0, xp: 0, app: null };
  const cs = st.courses[id];
  if (!cs.fsrs) { Object.keys(cs.cards).forEach(k => { cs.cards[k] = migrateCard(cs.cards[k]); }); cs.fsrs = 1; }
  return cs;
}

export function grade(cs, id, ok, now = Date.now(), rating) {
  const g = rating || (ok ? 3 : 1);
  const c = cs.cards[id] || { b: 0, due: 0, c: 0, w: 0, s: 0, d: 0, l: 0, h: 0 };
  if (!c.s) { c.s = FW[g - 1]; c.d = d0(g); }
  else {
    const elapsed = Math.max(0, now - c.l) / DAY, R = recall(c, now);
    c.d = clampD(FW[7] * d0(4) + (1 - FW[7]) * (c.d - FW[6] * (g - 3) * (10 - c.d) / 9));
    if (elapsed < 1) c.s = c.s * Math.exp(FW[17] * (g - 3 + FW[18]));
    else if (g === 1) c.s = Math.min(c.s, FW[11] * Math.pow(c.d, -FW[12]) * (Math.pow(c.s + 1, FW[13]) - 1) * Math.exp(FW[14] * (1 - R)));
    else c.s = c.s * (1 + Math.exp(FW[8]) * (11 - c.d) * Math.pow(c.s, -FW[9]) * (Math.exp(FW[10] * (1 - R)) - 1) * (g === 2 ? FW[15] : 1) * (g === 4 ? FW[16] : 1));
  }
  c.s = Math.min(36500, Math.max(0.05, c.s));
  c.l = now;
  c.due = g === 1 ? now + INTERVAL[1] : now + intervalDays(c.s) * DAY;
  if (ok) c.c++; else c.w++;
  if (g === 2) c.h++;
  c.b = boxOf(c.s);
  cs.cards[id] = c;
  return c;
}

const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = x => Math.round(x * 100);

export function mastery(pack, cs) {
  const now = Date.now(), s = id => recall(cs.cards[id], now);
  const topics = {}, domains = {};
  pack.domains.forEach(d => {
    d.topics.forEach(t => {
      const qs = pack.questions.filter(q => q.topic === t.id);
      const seen = qs.filter(q => cs.cards[q.id]).length;
      const m = qs.length ? qs.reduce((a, q) => a + s(q.id), 0) / qs.length : 0;
      const wrong = qs.reduce((a, q) => a + ((cs.cards[q.id] || {}).w || 0), 0);
      topics[t.id] = { id: t.id, domain: d.id, title: t.title, mastery: m, seen, total: qs.length, wrong };
    });
    const ts = d.topics.map(t => topics[t.id]);
    domains[d.id] = { id: d.id, name: d.name, weight: d.weight, mastery: ts.length ? ts.reduce((a, t) => a + t.mastery, 0) / ts.length : 0 };
  });
  const wsum = pack.domains.reduce((a, d) => a + (d.weight || 1), 0);
  const readiness = pack.domains.reduce((a, d) => a + (d.weight || 1) * domains[d.id].mastery, 0) / wsum;
  return { topics, domains, readiness };
}

const publicQ = (q, pack) => {
  const o = { id: q.id, topic: q.topic, domain: q.domain, topicTitle: (pack.domains.flatMap(d => d.topics).find(t => t.id === q.topic) || {}).title, question: q.question, options: q.options.map((t, i) => ({ letter: LETTERS[i], text: t })) };
  // Everything in the learner's language; the exam-language original rides along for an optional peek.
  if (q.questionEn) o.original = { question: q.questionEn, options: q.optionsEn || q.options };
  return o;
};

// Picks questions: due reviews first, then the learner's weak spots, then new questions from the first unfinished topic,
// with one question from an earlier topic mixed into every five (interleaving).
export function pickQuiz(pack, cs, { topic, domain, count = 5, mode = 'auto' } = {}, now = Date.now()) {
  count = Math.max(1, Math.min(20, count | 0 || 5));
  let pool = pack.questions;
  if (topic) pool = pool.filter(q => q.topic === topic);
  else if (domain) pool = pool.filter(q => q.domain === domain);
  const card = q => cs.cards[q.id];
  const due = shuffle(pool.filter(q => card(q) && card(q).due <= now)).sort((a, b) => card(a).b - card(b).b);
  const weak = shuffle(pool.filter(q => card(q) && card(q).w > card(q).c && card(q).due > now));
  const order = pack.domains.flatMap(d => d.topics.map(t => t.id));
  const fresh = pool.filter(q => !card(q)).sort((a, b) => order.indexOf(a.topic) - order.indexOf(b.topic));
  let pick = [];
  if (mode === 'review') pick = due;
  else if (mode === 'weak') pick = weak.concat(due);
  else if (mode === 'new') pick = fresh;
  else if (mode === 'random') pick = shuffle(pool);
  else {
    const firstTopic = fresh.length ? fresh[0].topic : null;
    const newOnes = topic ? shuffle(fresh) : shuffle(fresh.filter(q => q.topic === firstTopic)).concat(fresh.filter(q => q.topic !== firstTopic));
    const reviewN = Math.min(due.length, Math.ceil(count * 0.6));
    pick = due.slice(0, reviewN).concat(weak.slice(0, Math.max(0, Math.floor(count / 5))), newOnes, due.slice(reviewN), weak);
    if (!topic && firstTopic) {
      const earlier = shuffle(pack.questions.filter(q => card(q) && q.topic !== firstTopic && order.indexOf(q.topic) < order.indexOf(firstTopic)));
      if (earlier.length && count >= 3) pick.splice(Math.min(2, pick.length), 0, earlier[0]);
    }
  }
  const seen = new Set(), out = [];
  for (const q of pick) { if (out.length >= count) break; if (!seen.has(q.id)) { seen.add(q.id); out.push(q); } }
  if (out.length < count && mode !== 'review') for (const q of shuffle(pool)) { if (out.length >= count) break; if (!seen.has(q.id)) { seen.add(q.id); out.push(q); } }
  return out.map(q => publicQ(q, pack));
}

export function answer(pack, cs, qid, letter, seconds, now = Date.now()) {
  const q = pack.questions.find(x => x.id === qid);
  if (!q) return null;
  const L = String(letter || '').trim().toUpperCase().slice(0, 1);
  const ok = L === q.answer;
  const before = (cs.cards[qid] || {}).b || 0;
  const c = grade(cs, qid, ok, now, ratingOf(ok, seconds));
  cs.answered++; if (ok) { cs.correct++; cs.xp += 2; }
  cs.history.push({ at: now, id: qid, ok, sec: seconds > 0 ? Math.round(seconds) : null }); if (cs.history.length > 500) cs.history.splice(0, cs.history.length - 500);
  const idx = LETTERS.indexOf(q.answer), chosen = LETTERS.indexOf(L);
  const opts = q.options;
  const m = mastery(pack, cs).topics[q.topic];
  return {
    kind: 'answer', id: qid, correct: ok, chosen: L || null, answer: q.answer, answerText: opts[idx], chosenText: chosen >= 0 ? opts[chosen] : null,
    explanation: q.explanation, slow: ok && seconds > 30,
    box: c.b, boxBefore: before, nextReview: new Date(c.due).toISOString(),
    topic: { id: q.topic, title: m.title, mastery: pct(m.mastery) },
  };
}

export function cardsFor(pack, cs, { topic, count = 8 } = {}, now = Date.now()) {
  let pool = pack.glossary; if (topic) pool = pool.filter(g => g.topic === topic);
  const due = pool.filter(g => cs.cards[g.id] && cs.cards[g.id].due <= now);
  const order = pack.domains.flatMap(d => d.topics.map(t => t.id));
  const fresh = pool.filter(g => !cs.cards[g.id]).sort((a, b) => order.indexOf(a.topic) - order.indexOf(b.topic));
  const list = shuffle(due).concat(fresh, shuffle(pool));
  const seen = new Set(), out = [];
  for (const g of list) { if (out.length >= Math.min(30, count)) break; if (!seen.has(g.id)) { seen.add(g.id); out.push({ id: g.id, topic: g.topic, front: g.term, back: g.definition, box: (cs.cards[g.id] || {}).b || 0 }); } }
  return out;
}

export function startExam(pack, st) {
  const picks = [];
  pack.domains.forEach(d => { const n = d.examQuestions || Math.round((d.weight || 0) / 100 * (pack.course.exam.questions || 50)); picks.push(...shuffle(pack.questions.filter(q => q.domain === d.id)).slice(0, n)); });
  const id = 'x' + randomUUID().slice(0, 8);
  const now = Date.now(), minutes = pack.course.exam.minutes || 60;
  st.exams[id] = { course: pack.course.id, at: now, ends: now + minutes * MIN, ids: picks.map(q => q.id) };
  // Old unfinished exams are dropped after a day.
  Object.keys(st.exams).forEach(k => { if (st.exams[k].at < now - DAY) delete st.exams[k]; });
  return { kind: 'exam', examId: id, course: pack.course.id, code: pack.course.code, minutes, endsAt: new Date(now + minutes * MIN).toISOString(), questions: shuffle(picks).map(q => publicQ(q, pack)) };
}

export function finishExam(pack, st, examId, answers, now = Date.now()) {
  const x = st.exams[examId];
  if (!x) return null;
  const cs = courseState(st, x.course);
  const by = {}; pack.domains.forEach(d => { by[d.id] = [0, 0]; });
  const mistakes = [];
  let correct = 0;
  x.ids.forEach(id => {
    const q = pack.questions.find(z => z.id === id); if (!q) return;
    const a = String((answers || {})[id] || '').toUpperCase().slice(0, 1), ok = a === q.answer;
    by[q.domain][1]++; if (ok) { by[q.domain][0]++; correct++; }
    grade(cs, id, ok, now);
    if (!ok) mistakes.push({ id, topic: q.topic, question: q.question, yours: a || null, answer: q.answer, answerText: q.options[LETTERS.indexOf(q.answer)], explanation: q.explanation });
  });
  const score = x.ids.length ? correct / x.ids.length : 0;
  cs.exams.push({ at: now, score, by }); cs.answered += x.ids.length; cs.correct += correct; cs.xp += 50 + 2 * correct;
  delete st.exams[examId];
  const overtime = now > x.ends + 30e3;
  return {
    kind: 'exam_result', examId, course: pack.course.id, code: pack.course.code, score: pct(score), correct, total: x.ids.length, overtime,
    minutesUsed: Math.round((now - x.at) / MIN), passBar: pack.course.exam.passingScore ? Math.round(pack.course.exam.passingScore * 100) : 70, note: pack.course.exam.passingScoreNote,
    byDomain: pack.domains.map(d => ({ id: d.id, name: d.name, weight: d.weight, correct: by[d.id][0], total: by[d.id][1], pct: by[d.id][1] ? pct(by[d.id][0] / by[d.id][1]) : 0 })),
    mistakes,
  };
}

export function progress(pack, cs, now = Date.now()) {
  const m = mastery(pack, cs);
  const ids = new Set(pack.questions.map(q => q.id).concat(pack.glossary.map(g => g.id)));
  const cards = Object.entries(cs.cards).filter(([k]) => ids.has(k));
  const dueNow = cards.filter(([, c]) => c.due <= now).length;
  const topics = Object.values(m.topics);
  const weak = topics.filter(t => t.seen && t.mastery < 0.8).sort((a, b) => a.mastery - b.mastery || b.wrong - a.wrong).slice(0, 5);
  const last = cs.exams[cs.exams.length - 1];
  // Answers given in the app count too (after import or sync); the app's totals already include the agent's after a round trip.
  const as = (cs.app && cs.app.stats) || {}, answered = Math.max(cs.answered, as.answered | 0), correct = answered === cs.answered ? cs.correct : Math.max(cs.correct, as.correct | 0);
  const next = dueNow ? { action: 'review', why: `${dueNow} items are due for review` } : (topics.find(t => !t.seen) ? { action: 'learn', topic: topics.find(t => !t.seen).id, why: 'next topic in the syllabus' } : weak[0] && weak[0].mastery < 0.8 ? { action: 'practice', topic: weak[0].id, why: 'weakest topic' } : { action: 'mock_exam', why: 'every topic has been practised' });
  return {
    kind: 'progress', course: pack.course.id, code: pack.course.code, name: pack.course.name,
    readiness: pct(m.readiness), answered, accuracy: answered ? pct(correct / answered) : null, xp: cs.xp + ((cs.app && cs.app.xp) || 0),
    dueNow, seenQuestions: topics.reduce((a, t) => a + t.seen, 0), totalQuestions: pack.questions.length,
    lastExam: last ? { at: new Date(last.at).toISOString(), score: pct(last.score) } : null, exams: cs.exams.slice(-5).map(e => ({ at: new Date(e.at).toISOString(), score: pct(e.score) })),
    domains: pack.domains.map(d => ({ id: d.id, name: d.name, weight: d.weight, mastery: pct(m.domains[d.id].mastery), topics: d.topics.map(t => ({ id: t.id, title: t.title, mastery: pct(m.topics[t.id].mastery), seen: m.topics[t.id].seen, total: m.topics[t.id].total })) })),
    weakTopics: weak.map(t => ({ id: t.id, title: t.title, mastery: pct(t.mastery) })),
    next,
  };
}

// Study plan: new topics in syllabus order first (the course builds on itself), then weak topics by exam weight.
// Every topic below 80% gets a slot; the number of topics per session grows instead of dropping any.
export function plan(pack, cs, { minutesPerDay = 20, examDate } = {}, now = Date.now()) {
  const m = mastery(pack, cs);
  const days = examDate && !isNaN(Date.parse(examDate)) ? Math.max(1, Math.ceil((Date.parse(examDate) - now) / DAY)) : null;
  const weightOf = d => (pack.domains.find(x => x.id === d) || {}).weight || 1;
  const order = pack.domains.flatMap(d => d.topics.map(t => t.id));
  const all = order.map(id => m.topics[id]).filter(Boolean);
  const fresh = all.filter(t => !t.seen);
  const weak = all.filter(t => t.seen && t.mastery < 0.8).sort((a, b) => weightOf(b.domain) * (1 - b.mastery) - weightOf(a.domain) * (1 - a.mastery));
  const todo = fresh.concat(weak);
  const base = Math.max(1, Math.round(minutesPerDay / 12));
  const examCount = days ? (days >= 6 ? 2 : 1) : 1;
  const maxDays = 30;
  let total = days ? Math.min(days, maxDays) : Math.min(maxDays, Math.max(3, Math.ceil(todo.length / base) + 2));
  const learnSlots = Math.max(1, total - examCount - (days ? 0 : 1));
  const perSession = Math.max(base, Math.ceil(todo.length / learnSlots));
  const learnDays = Math.ceil(todo.length / perSession);
  if (!days) total = Math.min(maxDays, Math.max(3, learnDays + 2));
  const examDays = new Set(examCount === 2 ? [total - 3, total - 1] : [total - 1]);
  const review = weak.length ? weak : all.slice().sort((a, b) => a.mastery - b.mastery);
  const sessions = [];
  let next = 0, r = 0;
  for (let i = 0; i < total; i++) {
    const brief = t => ({ id: t.id, title: t.title, mastery: pct(t.mastery) });
    if (examDays.has(i)) { sessions.push({ day: i + 1, minutes: minutesPerDay, type: 'exam', topics: [], steps: ['Due reviews (get_quiz mode=review)', 'Full practice exam (start_mock_exam)', 'Go through every mistake'] }); continue; }
    let topics, type;
    if (next < todo.length) { topics = todo.slice(next, next + perSession).map(brief); next += perSession; type = 'learn'; }
    else { topics = (review.length ? [review[r++ % review.length]] : []).map(brief); type = 'review'; }
    sessions.push({ day: i + 1, minutes: minutesPerDay, type, topics, steps: ['Due reviews first (get_quiz mode=review, 5 min)', ...topics.map(t => type === 'learn' ? `Topic ${t.id} ${t.title}: get_lesson, then get_quiz topic=${t.id} count=5` : `Practise topic ${t.id} ${t.title}: get_quiz topic=${t.id} count=5`), 'Recap: 3 questions from earlier topics'] });
  }
  const short = next < todo.length || perSession > base * 2;
  return {
    kind: 'plan', course: pack.course.id, code: pack.course.code, readiness: pct(m.readiness), daysUntilExam: days, minutesPerDay,
    adviceCode: short ? 'short' : 'book',
    advice: short ? 'Few days for this many topics: sessions are longer than the daily time. Add minutes per day or move the exam date if you can.' : 'Book the exam once practice exams are steadily at 80% or more.',
    topicsLeft: todo.length, perSession,
    priorities: todo.slice(0, 8).map(t => ({ id: t.id, title: t.title, mastery: pct(t.mastery) })),
    sessions,
  };
}

export function search(packs, query, limit = 12) {
  const words = String(query || '').toLowerCase().split(/\s+/).filter(w => w.length > 1);
  if (!words.length) return [];
  const score = s => { s = String(s).toLowerCase(); return words.reduce((a, w) => a + (s.includes(w) ? 1 : 0), 0); };
  const out = [];
  packs.forEach(p => {
    p.glossary.forEach(g => { const s = score(g.term) * 3 + score(g.definition); if (s) out.push({ s, type: 'flashcard', course: p.course.id, topic: g.topic, id: g.id, title: g.term, text: g.definition }); });
    Object.entries(p.notes).forEach(([d, list]) => list.forEach(n => n.points.forEach(x => { const s = score(x) + score(n.heading); if (s) out.push({ s, type: 'note', course: p.course.id, domain: d, title: n.heading, text: x }); })));
    p.questions.forEach(q => { const s = score(q.question + ' ' + (q.questionEn || '')); if (s) out.push({ s: s - 0.5, type: 'question', course: p.course.id, topic: q.topic, id: q.id, title: q.question }); });
    p.basics.forEach(b => { const s = score(b.term) * 3 + score(b.definition); if (s) out.push({ s, type: 'basic', course: p.course.id, title: b.term, text: b.definition }); });
  });
  return out.sort((a, b) => b.s - a.s).slice(0, limit).map(({ s, ...r }) => r);
}

// ── Sync with the app: its "Copy code" in Profile is base64(JSON {s: state, k: checksum}); the checksum names the course. ──
const codeSum = (ls, json) => hash('aiio-path' + ls + ':' + json + ':' + json.length);
const b64 = s => Buffer.from(s, 'utf8').toString('base64');
const unb64 = s => Buffer.from(s, 'base64').toString('utf8');
export function decodeAppCode(code, courses) {
  let obj;
  try { obj = JSON.parse(unb64(String(code).replace(/\s+/g, ''))); } catch (e) { return { error: 'This is not an app progress code. In the app open Profile, tap "Copy code" and paste all of it.' }; }
  if (!obj || typeof obj !== 'object' || !obj.s || typeof obj.s !== 'object') return { error: 'The code has no progress inside.' };
  const json = JSON.stringify(obj.s);
  const course = Object.keys(courses).find(k => codeSum(courses[k].ls || '', json) === obj.k);
  if (!course) return { error: 'The code was edited or is incomplete (checksum does not match).' };
  return { course, state: obj.s };
}
// Two copies of the app's state for one course (two devices, or a device and the account): nothing earned is lost.
// Counters and levels take the maximum, sets are joined, cards keep the copy with more reviews, and settings come from
// the copy saved last (_t, stamped by the app's account sync).
const isO = v => !!v && typeof v === 'object' && !Array.isArray(v);
const moreReviewed = (a, b) => { if (!isO(a)) return b; if (!isO(b)) return a; const na = (a.c | 0) + (a.w | 0), nb = (b.c | 0) + (b.w | 0); return nb > na || (nb === na && (+b.l || 0) > (+a.l || 0)) ? b : a; };
export function mergeAppState(a, b) {
  if (!isO(a)) return b; if (!isO(b)) return a;
  const bNewer = (+b._t || 0) >= (+a._t || 0), newer = bNewer ? b : a, older = bNewer ? a : b;
  const out = { ...older, ...newer };
  const maxMap = (x, y) => { const o = { ...(isO(x) ? x : {}) }; if (isO(y)) for (const [k, v] of Object.entries(y)) o[k] = typeof v === 'number' && typeof o[k] === 'number' ? Math.max(o[k], v) : (o[k] ?? v); return o; };
  const join = (x, y) => ({ ...(isO(x) ? x : {}), ...(isO(y) ? y : {}) });
  const union = (x, y) => [...new Set([...(Array.isArray(x) ? x : []), ...(Array.isArray(y) ? y : [])].map(v => JSON.stringify(v)))].map(v => JSON.parse(v));
  out.xp = Math.max(+a.xp || 0, +b.xp || 0);
  out.onboarded = !!(a.onboarded || b.onboarded);
  out.nodes = maxMap(older.nodes, newer.nodes);
  out.stats = maxMap(older.stats, newer.stats);
  for (const k of ['units', 'chests', 'introSeen', 'vids', 'figs', 'figq', 'activeDays']) if (isO(a[k]) || isO(b[k])) out[k] = join(older[k], newer[k]);
  for (const k of ['badges', 'milestones', 'freezeDays']) if (Array.isArray(a[k]) || Array.isArray(b[k])) out[k] = union(older[k], newer[k]);
  if (isO(a.streak) && isO(b.streak)) { const s = String(b.streak.day || '') > String(a.streak.day || '') ? b.streak : String(a.streak.day || '') > String(b.streak.day || '') ? a.streak : newer.streak; out.streak = { ...s, best: Math.max(+a.streak.best || 0, +b.streak.best || 0) }; }
  const cards = { ...(isO(older.cards) ? older.cards : {}) };
  if (isO(newer.cards)) for (const [k, v] of Object.entries(newer.cards)) cards[k] = moreReviewed(cards[k], v);
  out.cards = cards;
  const ex = [...(Array.isArray(a.exams) ? a.exams : []), ...(Array.isArray(b.exams) ? b.exams : [])].filter(e => isO(e) && typeof e.at === 'number');
  out.exams = ex.filter((e, i) => ex.findIndex(x => Math.abs(x.at - e.at) < 1000) === i).sort((x, y) => x.at - y.at).slice(-100);
  out._t = Math.max(+a._t || 0, +b._t || 0);
  return out;
}
export function mergeApp(cs, appState) {
  let added = 0, updated = 0;
  Object.entries(appState.cards || {}).forEach(([id, c]) => {
    if (!c || typeof c !== 'object') return;
    const mine = cs.cards[id];
    if (!mine) { cs.cards[id] = migrateCard(c); added++; }
    else if ((c.c | 0) + (c.w | 0) > mine.c + mine.w || ((c.c | 0) + (c.w | 0) === mine.c + mine.w && (+c.l || 0) > mine.l)) { cs.cards[id] = migrateCard(c); updated++; }
  });
  (appState.exams || []).forEach(e => { if (e && typeof e.score === 'number' && !cs.exams.some(x => Math.abs(x.at - e.at) < 1000)) cs.exams.push({ at: e.at, score: e.score, by: e.by || {} }); });
  cs.exams.sort((a, b) => a.at - b.at);
  cs.app = mergeAppState(cs.app, appState); cs.agentXpAtImport = cs.xp;
  return { added, updated, exams: cs.exams.length };
}
// The app's own state for this course with the agent's reviews, exams and XP folded in (used by account sync and the code).
export function appStateOf(cs) {
  const base = cs.app ? JSON.parse(JSON.stringify(cs.app)) : { v: 2, onboarded: true, xp: 0, gems: 50, stats: { answered: 0, correct: 0, lessons: 0, bestCombo: 0, flash: 0, perfect: 0, quests: 0 } };
  base.onboarded = true;
  base.cards = { ...(base.cards || {}), ...cs.cards };
  const gained = cs.xp - (cs.agentXpAtImport || 0);
  base.xp = (base.xp || 0) + Math.max(0, gained);
  base.exams = cs.exams.slice(-100).map(e => ({ at: e.at, score: e.score, by: e.by }));
  const st = base.stats || (base.stats = {});
  st.answered = Math.max(st.answered || 0, cs.answered); st.correct = Math.max(st.correct || 0, cs.correct);
  cs.app = base; cs.agentXpAtImport = cs.xp;
  return base;
}
export function encodeAppCode(courseMeta, cs) {
  const base = appStateOf(cs), json = JSON.stringify(base);
  return b64(JSON.stringify({ s: base, k: codeSum(courseMeta.ls || '', json) }));
}
