#!/usr/bin/env node
// ASG Academy MCP server: lets any MCP client (Claude, ChatGPT, Cursor, VS Code, ...) tutor a learner with the trainer's courses.
//   stdio (default):   npx -y github:ASGCompute/NCA-AIIO-trainer
//   HTTP:              node mcp/server.mjs --http [--port 8787]   ->  POST /mcp (Streamable HTTP, JSON responses)
// No dependencies. Progress: stdio keeps it in ~/.nca-trainer/state.json (NCA_STATE overrides);
// HTTP keeps it per bearer token (or per session) in memory, or in NCA_STATE_DIR when set. Signed-in users (OAuth via
// account.mjs) keep it in their ASG Academy account, shared with the app. NCA_AUTH=required makes /mcp ask clients to sign in.
import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname } from 'node:path';
import { academyWeb } from './academy-web.mjs';
import { adminStats } from './stats.mjs';
import { createVisitCounter } from './visits.mjs';
import { createServer } from 'node:http';
import { randomUUID, createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { listCourses, buildPack, packMarkdown, loadFigures, loadFigureSvg, LANGS, LETTERS, APP_URL } from './content.mjs';
import * as T from './tutor.mjs';
import { checkAccess } from './access.mjs';
import { createAccounts } from './account.mjs';
import { authPage, pickLang, codePage } from './auth-pages.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG = JSON.parse(readFileSync(join(HERE, '..', 'package.json'), 'utf8'));
const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const UI_URI = 'ui://asg-academy/tutor-v2.html';
const UI_MIME = 'text/html;profile=mcp-app';
const LANGUAGE = { en: 'English', ru: 'Russian', es: 'Spanish', vi: 'Vietnamese', pt: 'Brazilian Portuguese', ar: 'Arabic', id: 'Indonesian' };
const DEFAULT_LANG = LANGS.includes(process.env.NCA_LANG) ? process.env.NCA_LANG : 'en';
const log = (...a) => process.stderr.write('[asg-academy] ' + a.join(' ') + '\n');

// ── content ──
let COURSES = listCourses({ warn: m => log('warn', m) });
const PACKS = new Map(), FIGS = new Map();
function figures(course, lang) { const k = course + ':' + lang; if (!FIGS.has(k)) FIGS.set(k, loadFigures(course, lang)); return FIGS.get(k); }
const figsFor = (course, lang, topic) => Object.values(figures(course, lang)).filter(f => f.topic === topic);
function pack(course, lang) {
  const k = course + '|' + lang;
  if (!PACKS.has(k)) PACKS.set(k, buildPack(course, lang, { courses: COURSES, warn: m => log('warn', course, lang, m) }));
  return PACKS.get(k);
}
const courseIds = () => Object.keys(COURSES);

// ── tools ──
// Every tool takes the optional learner id, so progress is kept even by clients that drop the MCP session between calls.
const LEARNER = { type: 'string', pattern: '^[\\w-]{16,64}$', description: 'Learner id from start_learning (field learner). Pass it in every call: it keeps the learner\'s progress even if the connection resets.' };
const S = (props, required = []) => ({ type: 'object', properties: { ...props, learner: LEARNER }, required, additionalProperties: false });
const P = {
  course: { type: 'string', description: 'Course id, e.g. "aiio" (NCA-AIIO, default) or "amad" (NCA-AMAD). See list_courses.' },
  lang: { type: 'string', enum: LANGS, description: 'Always pass the language the learner writes in: en, ru, es, vi, pt, ar or id (closest one for any other language). Questions, options, notes and explanations all come in this language.' },
  topic: { type: 'string', description: 'Topic id from get_syllabus, e.g. "2.3".' },
  domain: { type: 'string', description: 'Domain id from get_syllabus, e.g. "d2".' },
};
const ui = { ui: { resourceUri: UI_URI }, 'openai/outputTemplate': UI_URI, 'openai/widgetAccessible': true };
const RO = { readOnlyHint: true, openWorldHint: false };
const RW = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false };
const TOOLS = [
  { name: 'start_learning', title: 'Start learning', description: 'Call this FIRST whenever the learner wants to study: "teach me", "учи меня", "quiz me", names an exam (NCA-AIIO, ROCm, data center...) or asks what ASG Academy can do. It shows their dashboard card and returns exactly how to run the session. The learner does not need to paste any instructions. Pass lang = the language they write in.', inputSchema: S({ course: { type: 'string', description: 'Optional: course id or exam code as the learner said it, e.g. "NCA-AIIO". Omit to continue the last course or let them choose.' }, lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'list_courses', title: 'Courses', description: 'List the certification courses with their exam format, size and the learner\'s readiness. Start here.', inputSchema: S({ lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'get_syllabus', title: 'Syllabus', description: 'Exam blueprint of a course: domains with weights and topics with the learner\'s mastery per topic.', inputSchema: S({ course: P.course, lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'get_lesson', title: 'Lesson', description: 'Teaching material for one topic: cheat-sheet notes of its domain, flashcards (term + definition), beginner basics and videos. Teach from this, then quiz with get_quiz.', inputSchema: S({ course: P.course, topic: P.topic, lang: P.lang }, ['topic']), annotations: RO, _meta: ui },
  { name: 'get_diagram', title: 'Diagram', description: 'An engineering drawing for a topic (hardware, racks, networks, software stacks, data center power and cooling) with its numbered parts explained. Shows as an interactive card where supported. Use it while teaching a topic that has one (get_lesson lists them), or when the learner asks to see how something looks or connects. Without topic/id it lists all diagrams of the course.', inputSchema: S({ course: P.course, topic: P.topic, id: { type: 'string', description: 'Diagram id from get_lesson or the list, e.g. "t1-1".' }, lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'get_quiz', title: 'Quiz', description: 'Get exam-style questions WITHOUT answers, chosen by spaced repetition: due reviews first, then weak spots, then new questions, with earlier topics mixed in. Show one at a time, collect the learner\'s letter, then call check_answer. Never ask how sure they are. Never guess the answer yourself.', inputSchema: S({ course: P.course, topic: P.topic, domain: P.domain, count: { type: 'integer', minimum: 1, maximum: 20, default: 5 }, mode: { type: 'string', enum: ['auto', 'new', 'review', 'weak', 'random'], default: 'auto', description: 'auto = smart mix (recommended); review = only due items; weak = past mistakes; new = unseen questions; random.' }, lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'check_answer', title: 'Check answer', description: 'Grade the learner\'s answer to one question, record it for spaced repetition and return the correct option with the explanation. Pass seconds (time the learner took) when you know it.', inputSchema: S({ question_id: { type: 'string', description: 'id from get_quiz, e.g. "q1abc2d".' }, answer: { type: 'string', description: 'Letter A-D the learner chose.' }, seconds: { type: 'number', minimum: 0, description: 'Seconds the learner took to answer, if known. Over 30 s a right answer is scheduled sooner.' }, course: P.course, lang: P.lang }, ['question_id', 'answer']), annotations: RW, _meta: { 'openai/widgetAccessible': true } },
  { name: 'get_flashcards', title: 'Flashcards', description: 'Flashcards for active recall: show the front, let the learner answer from memory, then reveal the back and call grade_flashcard.', inputSchema: S({ course: P.course, topic: P.topic, count: { type: 'integer', minimum: 1, maximum: 30, default: 8 }, lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'grade_flashcard', title: 'Grade flashcard', description: 'Record whether the learner recalled a flashcard.', inputSchema: S({ card_id: { type: 'string' }, knew: { type: 'boolean' }, course: P.course }, ['card_id', 'knew']), annotations: RW, _meta: { 'openai/widgetAccessible': true } },
  { name: 'start_mock_exam', title: 'Practice exam', description: 'Start a full timed practice exam that follows the official blueprint (e.g. 50 questions in 60 minutes). Questions come without answers; collect all answers, then call submit_mock_exam.', inputSchema: S({ course: P.course, lang: P.lang }), annotations: RW, _meta: ui },
  { name: 'submit_mock_exam', title: 'Submit practice exam', description: 'Score a practice exam: total, per-domain results and every mistake with its explanation.', inputSchema: S({ exam_id: { type: 'string' }, answers: { type: 'object', additionalProperties: { type: 'string' }, description: 'Map of question id to letter, e.g. {"q1abc2d": "B"}.' }, lang: P.lang }, ['exam_id', 'answers']), annotations: RW, _meta: ui },
  { name: 'get_progress', title: 'Progress', description: 'The learner\'s dashboard: readiness, mastery per domain and topic, due reviews, weak topics, practice exam history and the recommended next step.', inputSchema: S({ course: P.course, lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'get_study_plan', title: 'Study plan', description: 'A day-by-day plan to the exam date, prioritised by domain weight and the learner\'s weak topics.', inputSchema: S({ course: P.course, minutes_per_day: { type: 'integer', minimum: 5, maximum: 240, default: 20 }, exam_date: { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$', description: 'YYYY-MM-DD, optional.' }, lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'search_course', title: 'Search', description: 'Search flashcards, notes and questions of all courses (or one) for a term, e.g. "NVLink" or "LoRA".', inputSchema: S({ query: { type: 'string' }, course: P.course, lang: P.lang }, ['query']), annotations: RO },
  { name: 'import_app_progress', title: 'Import app progress', description: 'Load the learner\'s progress from the ASG Academy app. In the app: Profile → "Copy code"; the learner pastes the code here. The course is detected from the code.', inputSchema: S({ code: { type: 'string' } }, ['code']), annotations: RW },
  { name: 'export_app_progress', title: 'Export to app', description: 'Make a progress code with everything practised here, for the learner to paste into the app (Profile → "Paste code").', inputSchema: S({ course: P.course }), annotations: RO, _meta: ui },
];

const FEATURE = { get_quiz: 'quiz', check_answer: 'quiz', start_mock_exam: 'mock_exam', submit_mock_exam: 'mock_exam', import_app_progress: 'progress_sync', export_app_progress: 'progress_sync', get_lesson: 'content', get_flashcards: 'content', get_diagram: 'content' };

class ToolError extends Error {}
const need = (v, msg) => { if (!v) throw new ToolError(msg); return v; };
const md = s => s;
const pct = n => (n == null ? '–' : n + '%');

// Accepts the id ("aiio"), the exam code ("NCA-AIIO", "ncaaiio") or part of the name, as people type it.
// Small JSON Schema check for tool arguments (types, enums, ranges, patterns, required keys), so a wrong
// argument gets a clear error instead of being ignored.
function checkArgs(sc, a) {
  if (!sc || typeof a !== 'object' || Array.isArray(a)) return 'arguments must be an object';
  for (const k of sc.required || []) if (a[k] == null || a[k] === '') return `missing "${k}"`;
  for (const [k, v] of Object.entries(a)) {
    const p = (sc.properties || {})[k];
    if (!p) continue; // extra keys (often lang) are ignored rather than refused
    if (v == null) continue;
    const t = p.type, isInt = Number.isInteger(v);
    if (t === 'integer' && !isInt || t === 'number' && typeof v !== 'number' || t === 'string' && typeof v !== 'string' || t === 'boolean' && typeof v !== 'boolean' || t === 'object' && (typeof v !== 'object' || Array.isArray(v))) return `"${k}" must be ${t === 'integer' ? 'a whole number' : 'a ' + t}`;
    if (p.enum && !p.enum.includes(v)) return `"${k}" must be one of ${p.enum.join(', ')}, got "${v}"`;
    if (p.minimum != null && v < p.minimum || p.maximum != null && v > p.maximum) return `"${k}" must be between ${p.minimum ?? '-'} and ${p.maximum ?? '-'}, got ${v}`;
    if (p.pattern && !new RegExp(p.pattern).test(v)) return `"${k}" has the wrong format (${p.description || p.pattern})`;
  }
  return null;
}

// Words learners use for a course besides its code (lower case, letters and digits only).
const ALIASES = { agentic: ['agentic', 'agents', 'agent', 'агенты', 'агент', 'x402', 'mpp', 'asgpay', 'asg-af', 'agentcloud'], asgf: ['asg', 'asgcompute', 'onboarding', 'онбординг', 'foundations', 'основы', 'partner', 'партнер', 'партнёр'], aiio: ['nvidia', 'aiinfrastructure'], amad: ['modeldevelopment'], rocm: ['amd', 'rocm'], dcb: ['цод', 'datacenter', 'строительство', 'стройка', 'construction'], dcai: ['aidatacenter', 'aiцод'] };
function byAlias(x) {
  const words = String(x).toLowerCase().replace(/ё/g, 'е').split(/[^a-z0-9а-я]+/).filter(Boolean), flat = words.join('');
  return Object.keys(ALIASES).find(id => COURSES[id] && ALIASES[id].some(a => { a = a.replace(/ё/g, 'е'); return flat === a || words.includes(a); })) || null;
}
function findCourse(x) {
  if (!x) return null;
  const k = String(x).toLowerCase().replace(/[^a-z0-9]/g, '');
  if (COURSES[x]) return x;
  return courseIds().find(id => id === k || String(COURSES[id].code || '').toLowerCase().replace(/[^a-z0-9]/g, '') === k)
    || courseIds().find(id => k.length > 3 && (String(COURSES[id].code || '') + ' ' + String(COURSES[id].name || '')).toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '').includes(k)) || byAlias(x);
}
function courseArg(a, st) {
  const c = findCourse(a.course) || (a.course ? a.course : st.lastCourse || 'aiio');
  if (!COURSES[c]) throw new ToolError(`Unknown course "${c}". Available: ${courseIds().join(', ')}.`);
  return c;
}
// Russian learners study NVIDIA/AMD courses in Russian; tell them once per course that the real exam is in English (Aidar: Russian only).
function examNotice(st, c, lang) {
  const v = COURSES[c] && (COURSES[c].vendor === undefined ? 'NVIDIA' : COURSES[c].vendor);
  if (!v || lang !== 'ru') return false;
  st.examNotice = st.examNotice || {}; if (st.examNotice[c]) return false;
  st.examNotice[c] = Date.now(); return true;
}
function langArg(a, st) { const l = a.lang || st.lang || DEFAULT_LANG; return LANGS.includes(l) ? l : 'en'; }
const qText = q => `**${q.id}** · ${q.topic} ${q.topicTitle || ''}\n${q.question}\n${q.options.map(o => `${o.letter}. ${o.text}`).join('\n')}`;

async function callTool(name, a, ctx) {
  const st = ctx.state;
  const tool = TOOLS.find(t => t.name === name);
  if (!tool) throw new ToolError(`Unknown tool ${name}`);
  const bad = checkArgs(tool.inputSchema, a);
  if (bad) throw new ToolError(`${name}: ${bad}`);
  if (a.course && !findCourse(a.course) && name !== 'start_learning') throw new ToolError(`Unknown course "${a.course}". Available: ${courseIds().map(id => `${id} (${COURSES[id].code})`).join(', ')}.`);
  if (a.answer != null && !/^\s*[A-Da-d]\s*$/.test(a.answer)) throw new ToolError(`Answer must be one letter A-D, got "${a.answer}". Ask the learner again.`);
  if (a.exam_date) { const d = Date.parse(a.exam_date + 'T23:59:59Z'); if (!d) throw new ToolError(`exam_date "${a.exam_date}" is not a real date. Use YYYY-MM-DD.`); if (d < Date.now()) throw new ToolError(`exam_date ${a.exam_date} is in the past. Ask the learner for the new date.`); }
  if (a.lang && LANGS.includes(a.lang)) st.lang = a.lang;
  const lang = langArg(a, st);
  if (FEATURE[name]) {
    const course = name === 'import_app_progress' ? null : courseArg(a, st);
    const acc = await checkAccess({ course, feature: FEATURE[name], token: ctx.token });
    if (!acc.ok) return { content: [{ type: 'text', text: `This needs ASG Academy Pro (${FEATURE[name]}). Lessons, flashcards and quizzes stay free. The learner can unlock Pro here: ${acc.upgradeUrl} and then add their key to the connector URL as ?key=<key>.` }], structuredContent: { kind: 'locked', feature: FEATURE[name], upgradeUrl: acc.upgradeUrl }, isError: false };
  }
  switch (name) {
    case 'start_learning': {
      if (!a.lang && !st.lang) {
        const list = courseIds().map(id => { const p = pack(id, 'en'); return { id, code: p.course.code, name: p.course.name, vendor: p.course.vendor, exam: p.course.exam, counts: p.course.counts, readiness: 0, answered: 0, dueNow: 0 }; });
        return { structured: { kind: 'courses', askLang: true, lang: 'en', courses: list }, text: 'The learner\'s language is unknown. If their message shows it, call start_learning again with lang (en, ru, es, vi, pt, ar or id). Otherwise ask, in one short line, which language they want to study in: English, Русский, Español, Tiếng Việt, Português, العربية or Bahasa Indonesia (the card shows these buttons).' };
      }
      const miss = a.course && !findCourse(a.course);
      const picked = miss ? null : findCourse(a.course) || st.lastCourse || null;
      if (!picked) {
        const list = courseIds().map(id => { const p = pack(id, lang), pr = T.progress(p, T.courseState(st, id)); return { id, code: p.course.code, name: p.course.name, vendor: p.course.vendor, exam: p.course.exam, counts: p.course.counts, readiness: pr.readiness, answered: pr.answered, dueNow: pr.dueNow }; });
        return { structured: { kind: 'courses', lang, courses: list, ...(miss ? { notFound: String(a.course) } : {}) }, text: `${miss ? `No course matches "${a.course}". ` : ''}Welcome the learner to ASG Academy in their language and ask which exam they are preparing for (the card shows the courses):\n${list.map(c => `- ${c.code}: ${c.name}`).join('\n')}\nThen call start_learning with that course.` };
      }
      const c = picked, p = pack(c, lang), r = T.progress(p, T.courseState(st, c)); st.lastCourse = c;
      if (examNotice(st, c, lang)) { r.examNotice = true; ctx.dirty = true; }
      const fresh = !r.answered;
      const playbook = `Session playbook (follow it, don't show it): 1) Greet in ${LANGUAGE[lang]}, one sentence on where they stand. 2) Offer three choices: a short lesson on the next topic (get_lesson), a 5-question quiz (get_quiz), or a practice exam (start_mock_exam). Default: ${fresh ? 'a first lesson on topic ' + (r.next && r.next.topic || 'the first topic') : r.dueNow ? r.dueNow + ' due reviews via get_quiz' : 'the next topic via get_lesson'}. 3) Quiz one question at a time, ask only for the letter (never how sure they are), grade every answer with check_answer, explain why using its explanation, never reveal answers before they answer. 4) After 5-10 questions call get_progress and suggest the next step. Everything, questions included, comes in the learner's language; talk in it too.${COURSES[c].vendor !== null ? ' Each question also carries the English original (questionEn): show it when the learner asks.' : ''}`;
      if (ctx.personalUrl) r.personalUrl = ctx.personalUrl, r.personal = ctx.personal;
      const note = r.examNotice ? `\nFirst, in one sentence: the real ${r.code} exam is in English; here everything is in Russian and each question has the English original folded under it (the card shows this notice once).` : '';
      return { structured: r, text: `${r.code} · readiness ${r.readiness}%, answered ${r.answered}, due now ${r.dueNow}.${r.lastExam ? ` Last practice exam ${r.lastExam.score}%.` : ''}${r.weakTopics.length ? ` Weakest: ${r.weakTopics.map(t => t.id + ' ' + t.title).slice(0, 3).join('; ')}.` : ''}${note}\n${playbook}${ctx.learner ? `\nLearner id: ${ctx.learner}. Pass learner="${ctx.learner}" in every tool call so progress is kept even if the connection resets.` : ''}${ctx.personalUrl && !ctx.personal ? `\nProgress is saved for this connection. To keep it in every new chat, the learner can set the connector address to their personal link (the card shows it with a Copy button): ${ctx.personalUrl} . Mention this once, briefly, at the end of the first session; never offer an account sign-in.` : ''}` };
    }
    case 'list_courses': {
      const list = courseIds().map(id => { const p = pack(id, lang), pr = T.progress(p, T.courseState(st, id)); return { id, code: p.course.code, name: p.course.name, vendor: p.course.vendor, exam: p.course.exam, counts: p.course.counts, readiness: pr.readiness, answered: pr.answered, dueNow: pr.dueNow, domains: p.domains.map(d => ({ id: d.id, name: d.name, weight: d.weight })) }; });
      return { structured: { kind: 'courses', lang, courses: list }, text: list.map(c => `- **${c.id}** · ${c.code} ${c.name}: ${c.counts.topics} topics, ${c.counts.questions} questions${c.exam.questions ? `, exam ${c.exam.questions} q / ${c.exam.minutes} min` : ''}. Readiness ${c.readiness}%, answered ${c.answered}, due ${c.dueNow}.`).join('\n') + '\n\nAsk the learner which course and what to do today, then use get_progress or get_lesson.' };
    }
    case 'get_syllabus': {
      const c = courseArg(a, st), p = pack(c, lang), pr = T.progress(p, T.courseState(st, c)); st.lastCourse = c;
      return { structured: { kind: 'syllabus', ...pr }, text: `${p.course.code} · ${p.course.name}\n` + pr.domains.map(d => `\n**${d.name}** (domain id ${d.id}; ${d.weight}%, mastery ${d.mastery}%)\n` + d.topics.map(t => `- ${t.id} ${t.title}: ${t.mastery}% (${t.seen}/${t.total} seen)`).join('\n')).join('\n') };
    }
    case 'get_lesson': {
      const c = courseArg(a, st), p = pack(c, lang); st.lastCourse = c;
      const t = need(p.domains.flatMap(d => d.topics.map(x => ({ ...x, domain: d }))).find(x => x.id === a.topic), `Unknown topic "${a.topic}". Use get_syllabus.`);
      const cards = p.glossary.filter(g => g.topic === t.id);
      const notes = p.notes[t.domain.id] || [];
      const v = p.videos && p.videos.byTopic[t.id];
      const cs = T.courseState(st, c), m = T.mastery(p, cs).topics[t.id];
      // Beginner basics once per learner and course, not in every topic.
      const first = !cs.basicsShown && !Object.keys(cs.cards).length; if (first) { cs.basicsShown = 1; ctx.dirty = true; }
      const story = (p.lessons && p.lessons[t.id]) || [];
      const figs = figsFor(c, lang, t.id).map(f => ({ id: f.id, title: f.title }));
      const lesson = { kind: 'lesson', figures: figs, course: c, code: p.course.code, topic: t.id, title: t.title, domain: { id: t.domain.id, name: t.domain.name, weight: t.domain.weight }, mastery: Math.round(m.mastery * 100), text: story, flashcards: cards.map(g => ({ id: g.id, term: g.term, definition: g.definition })), notes, basics: first ? p.basics : [], videos: v ? { search: v.search, videos: v.videos } : null, questions: m.total, teaching: p.tutor.sessionPlan };
      return { structured: lesson, text: `# ${t.id} ${t.title}\n${figs.length ? `Diagrams: ${figs.map(f => f.id + ' ' + f.title).join('; ')} (show with get_diagram).\n` : ''}Domain ${t.domain.id} ${t.domain.name} (${t.domain.weight}% of the exam). Learner mastery ${lesson.mastery}%.\n\n${story.length ? `## Lesson\n${story.join('\n\n')}\n\n` : ''}## Flashcards\n${cards.map(g => `- **${g.term}**: ${g.definition}`).join('\n') || '–'}\n\n## Domain cheat sheet\n${notes.map(n => `**${n.heading}**\n${n.points.map(x => '- ' + x).join('\n')}`).join('\n\n')}\n${first && p.basics.length ? `\n## Basics (new learner)\n${p.basics.map(b => `- **${b.term}**: ${b.definition}`).join('\n')}\n` : ''}${v && v.videos.length ? `\n## Videos\n${v.videos.map(x => `- [${x.title}](${x.url})`).join('\n')}\n` : ''}\nTeach: start with one question (get_quiz topic=${t.id} count=1) before explaining, keep it to 3-5 bullets, then quiz 5 questions.` };
    }
    case 'get_diagram': {
      const c = courseArg(a, st), all = figures(c, lang); st.lastCourse = c;
      const f = a.id ? all[a.id] : a.topic ? figsFor(c, lang, a.topic)[0] : null;
      if (!f) {
        const list = Object.values(all);
        if (a.id || a.topic) throw new ToolError(`No diagram for ${a.id || 'topic ' + a.topic}. Available: ${list.map(x => x.id + ' (' + x.topic + ')').join(', ') || 'none'}.`);
        return { text: `${list.length} diagrams in ${COURSES[c].code}:\n` + list.map(x => `- ${x.id} · topic ${x.topic}: ${x.title}`).join('\n') };
      }
      const d = loadFigureSvg(f.id);
      if (!d) throw new ToolError('This diagram could not be loaded.');
      return { structured: { kind: 'diagram', course: c, code: COURSES[c].code, lang, ...f, w: d.w, h: d.h, svg: d.svg },
        text: `Diagram ${f.id} (topic ${f.topic}): ${f.title}. ${f.caption}\nParts:\n${f.parts.map((x, i) => `${i + 1}. ${x.name}: ${x.desc}`).join('\n')}\nWalk the learner through the parts, then ask one question about how they connect.` };
    }
    case 'get_quiz': {
      const c = courseArg(a, st), p = pack(c, lang); st.lastCourse = c;
      if (a.topic && !p.questions.some(q => q.topic === a.topic)) throw new ToolError(`No questions for topic "${a.topic}". Use get_syllabus.`);
      const qs = T.pickQuiz(p, T.courseState(st, c), { topic: a.topic, domain: a.domain, count: a.count, mode: a.mode });
      if (!qs.length) return { structured: { kind: 'quiz', course: c, questions: [], empty: true }, text: a.mode === 'review' ? 'Nothing is due for review right now. Offer new questions (mode=new) or a practice exam.' : 'No questions match.' };
      return { structured: { kind: 'quiz', course: c, code: p.course.code, mode: a.mode || 'auto', questions: qs }, text: `${qs.length} question(s). Ask them one at a time, exactly as given (in the learner's language), with options on separate lines; ask for the letter only; then call check_answer. Do not reveal or guess answers.\n\n` + qs.map(qText).join('\n\n') };
    }
    case 'check_answer': {
      const ids = a.course ? [courseArg(a, st)] : [st.lastCourse, ...courseIds()].filter(Boolean);
      for (const c of ids) {
        const p = pack(c, lang), r = T.answer(p, T.courseState(st, c), a.question_id, a.answer, a.seconds);
        if (r) {
          st.lastCourse = c; ctx.dirty = true;
          const head = r.correct ? `Correct: ${r.answer}. ${r.answerText}` : `Not quite. The learner chose ${r.chosen || '–'}${r.chosenText ? ` (${r.chosenText})` : ''}; correct is ${r.answer}. ${r.answerText}`;
          const tip = r.slow ? '\nRight, but slow: ask them to explain why, it will come back sooner.' : '';
          return { structured: r, text: `${head}\n\nExplanation: ${r.explanation}${tip}\n\nTopic ${r.topic.id} mastery now ${r.topic.mastery}%. Next review: ${r.nextReview.slice(0, 16).replace('T', ' ')} UTC.` };
        }
      }
      throw new ToolError(`Unknown question id "${a.question_id}". Use the id from get_quiz.`);
    }
    case 'get_flashcards': {
      const c = courseArg(a, st), p = pack(c, lang); st.lastCourse = c;
      const cards = T.cardsFor(p, T.courseState(st, c), { topic: a.topic, count: a.count || 8 });
      return { structured: { kind: 'flashcards', course: c, code: p.course.code, cards }, text: `The card shows the deck (front first, the learner flips and grades it). Without a card: show ONLY the FRONT, wait for the learner's answer, then reveal the BACK and call grade_flashcard. Never show a back before they answer.\n\n` + cards.map(x => `- ${x.id} · FRONT: ${x.front}\n  BACK: ${x.back}`).join('\n') };
    }
    case 'grade_flashcard': {
      const ids = a.course ? [courseArg(a, st)] : [st.lastCourse, ...courseIds()].filter(Boolean);
      for (const c of ids) { const p = pack(c, lang); if (p.glossary.some(g => g.id === a.card_id)) { const r = T.grade(T.courseState(st, c), a.card_id, !!a.knew); ctx.dirty = true; return { structured: { kind: 'flashcard_graded', id: a.card_id, box: r.b, nextReview: new Date(r.due).toISOString() }, text: `Saved. Box ${r.b}, next review ${new Date(r.due).toISOString().slice(0, 10)}.` }; } }
      throw new ToolError(`Unknown card id "${a.card_id}".`);
    }
    case 'start_mock_exam': {
      const c = courseArg(a, st), p = pack(c, lang); st.lastCourse = c; ctx.dirty = true;
      const x = T.startExam(p, st);
      return { structured: x, text: `Practice exam ${x.examId}: ${x.questions.length} questions, ${x.minutes} minutes (ends ${x.endsAt.slice(11, 16)} UTC). Give no feedback until the end. Collect every answer, then call submit_mock_exam with exam_id and answers.\n\n` + x.questions.map((q, i) => `${i + 1}. ` + qText(q)).join('\n\n') };
    }
    case 'submit_mock_exam': {
      const x = st.exams[a.exam_id]; need(x, `Unknown or finished exam "${a.exam_id}".`);
      const given = Object.entries(a.answers || {}).filter(([id, v]) => x.ids.includes(id) && /^\s*[A-Da-d]\s*$/.test(String(v)));
      const wrongIds = Object.keys(a.answers || {}).filter(id => !x.ids.includes(id)), badLetters = Object.entries(a.answers || {}).filter(([id, v]) => x.ids.includes(id) && !/^\s*[A-Da-d]\s*$/.test(String(v)));
      if (wrongIds.length) throw new ToolError(`These ids are not in this exam: ${wrongIds.slice(0, 5).join(', ')}. Use the ids from start_mock_exam.`);
      if (badLetters.length) throw new ToolError(`Answers must be letters A-D: ${badLetters.slice(0, 5).map(([id, v]) => id + '=' + v).join(', ')}.`);
      if (!given.length) throw new ToolError('No answers yet, so nothing was scored. Let the learner answer the questions (they can skip some), then submit.');
      const p = pack(x.course, lang), r = T.finishExam(p, st, a.exam_id, a.answers); ctx.dirty = true;
      return { structured: r, text: `Score ${r.score}% (${r.correct}/${r.total})${r.overtime ? ', over time' : ''}. ${r.score >= r.passBar ? 'Above' : 'Below'} the ${r.passBar === 70 ? 'ASG Academy unofficial 70% guide' : 'ASG Academy practice pass mark of ' + r.passBar + '%'}. ${r.note || ''}\n\n` + r.byDomain.map(d => `- ${d.name}: ${d.correct}/${d.total} (${d.pct}%)`).join('\n') + (r.mistakes.length ? `\n\nMistakes:\n` + r.mistakes.map(m => `- ${m.id} (${m.topic}) ${m.question}\n  yours ${m.yours || '–'}, correct ${m.answer}. ${m.answerText}. ${m.explanation}`).join('\n') : '') + '\n\nGo through the mistakes with the learner, weakest domain first.' };
    }
    case 'get_progress': {
      const c = courseArg(a, st), p = pack(c, lang), r = T.progress(p, T.courseState(st, c)); st.lastCourse = c;
      if (examNotice(st, c, lang)) { r.examNotice = true; ctx.dirty = true; }
      return { structured: r, text: `${r.code}: readiness ${r.readiness}%, answered ${r.answered} (accuracy ${pct(r.accuracy)}), due now ${r.dueNow}, seen ${r.seenQuestions}/${r.totalQuestions}.${r.lastExam ? ` Last practice exam ${r.lastExam.score}%.` : ''}\n` + r.domains.map(d => `- ${d.name} (${d.weight}%): ${d.mastery}%`).join('\n') + (r.weakTopics.length ? `\nWeakest: ${r.weakTopics.map(t => `${t.id} ${t.title} ${t.mastery}%`).join('; ')}` : '') + `\nNext: ${r.next.action}${r.next.topic ? ' ' + r.next.topic : ''} (${r.next.why}).` };
    }
    case 'get_study_plan': {
      const c = courseArg(a, st), p = pack(c, lang), r = T.plan(p, T.courseState(st, c), { minutesPerDay: a.minutes_per_day || 20, examDate: a.exam_date }); st.lastCourse = c;
      return { structured: r, text: `${r.code} plan: ${r.minutesPerDay} min/day${r.daysUntilExam ? `, ${r.daysUntilExam} days to the exam` : ''}. Readiness ${r.readiness}%. ${r.advice}\n\n` + r.sessions.map(s => `Day ${s.day}: ${s.steps.join('; ')}`).join('\n') };
    }
    case 'search_course': {
      const ids = a.course ? [courseArg(a, st)] : courseIds();
      const r = T.search(ids.map(c => pack(c, lang)), a.query);
      return { structured: { kind: 'search', query: a.query, results: r }, text: r.length ? r.map(x => `- [${x.course} ${x.type}${x.topic ? ' ' + x.topic : ''}${x.id ? ' ' + x.id : ''}] ${x.title}${x.text ? ': ' + x.text : ''}`).join('\n') : 'Nothing found.' };
    }
    case 'import_app_progress': {
      const d = T.decodeAppCode(a.code, COURSES);
      if (d.error) throw new ToolError(d.error);
      const r = T.mergeApp(T.courseState(st, d.course), d.state); st.lastCourse = d.course; ctx.dirty = true;
      const p = pack(d.course, lang), pr = T.progress(p, T.courseState(st, d.course));
      return { structured: { kind: 'imported', course: d.course, ...r, progress: pr }, text: `Imported ${COURSES[d.course].code} progress: ${r.added} new and ${r.updated} updated items, ${r.exams} practice exams. Readiness ${pr.readiness}%, due now ${pr.dueNow}. Next: ${pr.next.action}${pr.next.topic ? ' ' + pr.next.topic : ''}.` };
    }
    case 'export_app_progress': {
      const c = courseArg(a, st), code = T.encodeAppCode(COURSES[c], T.courseState(st, c)); ctx.dirty = true;
      const link = ctx.shareCode ? ctx.shareCode(code, COURSES[c].code, lang) : null;
      if (link) return { structured: { kind: 'export', course: c, code: COURSES[c].code, link }, text: `Give the learner this short link: ${link}\nIt opens a page with their ${COURSES[c].code} progress code and one Copy button; then in the app: Profile → "Paste code" → "Load progress". The link works for 7 days. Do not paste the long code into the chat.` };
      return { structured: { kind: 'export', course: c, code: COURSES[c].code, appCode: code }, text: `Give the learner this code to paste in the app (Profile → "Paste code" → "Load progress"), course ${COURSES[c].code}:\n\n${code}` };
    }
  }
  throw new ToolError(`Unhandled tool ${name}`);
}

// ── prompts ──
const PROMPTS = [
  { name: 'tutor_session', title: 'Study session with a tutor', description: 'A 15-minute evidence-based session: reviews, a new topic, a quiz and a recap.', arguments: [{ name: 'course', description: 'aiio, amad, ...', required: false }, { name: 'topic', description: 'Topic id, optional', required: false }, { name: 'lang', description: 'en, ru, es, vi, pt, ar or id', required: false }] },
  { name: 'mock_exam', title: 'Practice exam with debrief', description: 'Run a full timed practice exam, then go through the mistakes.', arguments: [{ name: 'course', required: false }, { name: 'lang', required: false }] },
  { name: 'explain_simply', title: 'Explain a concept simply', description: 'Explain one term for a beginner with an analogy, then check understanding with one question.', arguments: [{ name: 'concept', required: true }, { name: 'lang', required: false }] },
];
function getPrompt(name, args = {}) {
  const lang = LANGS.includes(args.lang) ? args.lang : DEFAULT_LANG;
  const course = COURSES[args.course] ? args.course : 'aiio';
  const p = pack(course, lang);
  const say = `${({ ru: 'Говори по-русски.', es: 'Habla en español.' })[lang] || 'Speak ' + LANGUAGE[lang] + '.'} Pass lang=${lang} to tools that accept it.`;
  let text;
  if (name === 'tutor_session') text = `${p.tutor.instructions}\n\nMethod:\n${p.tutor.method.map(m => `- ${m.name}: ${m.how}`).join('\n')}\n\nSession plan:\n${p.tutor.sessionPlan.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n${p.tutor.answerFormat}\n\nTools: call get_progress for course "${course}" first${args.topic ? `, then get_lesson topic=${args.topic}` : ''}; use get_quiz and check_answer for every question; finish with get_progress. ${say}`;
  else if (name === 'mock_exam') text = `Run a practice exam for ${p.course.code}. Call start_mock_exam course="${course}". Ask every question as given, one at a time, without feedback, and keep the time. Then call submit_mock_exam with all answers, show the score by domain, and debrief the mistakes, weakest domain first, asking the learner to explain each corrected answer back. ${say}`;
  else if (name === 'explain_simply') text = `Explain "${args.concept || ''}" to a beginner in 3-5 short sentences with one everyday analogy. Use search_course to ground the explanation in the course material. Then ask one multiple-choice question about it (from get_quiz if one matches, via check_answer) and correct gently. ${say}`;
  else throw Object.assign(new Error('Unknown prompt'), { code: -32602 });
  return { description: PROMPTS.find(x => x.name === name).description, messages: [{ role: 'user', content: { type: 'text', text } }] };
}

// ── resources ──
function resources() {
  const list = [{ uri: UI_URI, name: 'tutor-view', title: 'ASG Academy interactive view', description: 'Interactive quiz, lesson, practice exam and progress cards.', mimeType: UI_MIME }];
  courseIds().forEach(c => LANGS.forEach(l => list.push({ uri: `asg-academy://packs/${c}/${l}.md`, name: `${c}-${l}`, title: `${COURSES[c].code} course pack (${l})`, description: 'Syllabus, cheat sheet, flashcards and the question bank with folded answers.', mimeType: 'text/markdown' })));
  return list;
}
let UI_HTML = null;
function readResource(uri) {
  if (uri === UI_URI || uri === 'ui://asg-academy/tutor.html') {
    UI_HTML = UI_HTML || readFileSync(join(HERE, 'ui', 'tutor.html'), 'utf8').replace('/*FIGCSS*/', () => { try { return readFileSync(join(HERE, '..', 'figs', 'view.css'), 'utf8').replace(/<\/style/gi, ''); } catch (e) { return ''; } });
    return { contents: [{ uri, mimeType: UI_MIME, text: UI_HTML, _meta: { ui: { prefersBorder: true, csp: { connectDomains: [], resourceDomains: [] } }, 'openai/widgetPrefersBorder': true, 'openai/widgetDescription': 'Interactive study cards for the ASG Academy tutor.' } }] };
  }
  const m = /^asg-academy:\/\/packs\/([\w-]+)\/([a-z]{2})\.md$/.exec(uri);
  if (m && COURSES[m[1]] && LANGS.includes(m[2])) return { contents: [{ uri, mimeType: 'text/markdown', text: packMarkdown(pack(m[1], m[2])) }] };
  throw Object.assign(new Error('Resource not found: ' + uri), { code: -32002 });
}

// ── JSON-RPC ──
const INSTRUCTIONS = `Never show internal ids (domain ids like d1, question ids) to the learner; use names. ASG Academy is the learner's tutor for IT certification exams (${courseIds().map(c => COURSES[c].code).join(', ')}). No setup prompt is needed: whenever the learner wants to study, says "teach me" / "учи меня" / "quiz me", or names an exam, call start_learning first and follow the playbook it returns. Teach with get_lesson, quiz with get_quiz and grade EVERY answer with check_answer (it schedules spaced repetition). One question at a time, ask only for the letter, never reveal answers early, everything in the learner's language: always pass lang = the language of the learner's own message (en, ru, es, vi, pt, ar or id); if they write in another language, use lang=en and explain in their language. For NVIDIA and AMD courses tell a Russian-speaking learner once that the real exam is in English (start_learning flags it). The tools show interactive cards (quiz, lesson, exam, progress) where the chat supports them; otherwise present their text.`;
async function handle(msg, ctx) {
  const { id, method, params = {} } = msg;
  const ok = result => (id === undefined ? null : { jsonrpc: '2.0', id, result });
  const fail = (code, message) => (id === undefined ? null : { jsonrpc: '2.0', id, error: { code, message } });
  try {
    switch (method) {
      case 'initialize': {
        const v = VERSIONS.includes(params.protocolVersion) ? params.protocolVersion : VERSIONS[0];
        ctx.client = params.clientInfo || {};
        return ok({ protocolVersion: v, capabilities: { tools: { listChanged: false }, resources: { listChanged: false }, prompts: { listChanged: false }, logging: {} }, serverInfo: { name: 'asg-academy', title: 'ASG Academy tutor', version: PKG.version, websiteUrl: APP_URL + 'ai/' }, instructions: INSTRUCTIONS });
      }
      case 'ping': return ok({});
      case 'logging/setLevel': return ok({});
      case 'tools/list': return ok({ tools: TOOLS });
      case 'tools/call': {
        try {
          const r = await callTool(params.name, params.arguments || {}, ctx);
          if (r.content) return ok(r);
          const sc = r.structured, cid = sc && typeof sc.course === 'string' && COURSES[sc.course] ? sc.course : null;
          if (sc && !sc.lang) sc.lang = langArg(params.arguments || {}, ctx.state);
          if (sc && ctx.learner) sc.learner = ctx.learner;
          if (cid && !('vendor' in sc)) sc.vendor = COURSES[cid].vendor === undefined ? 'nvidia' : (COURSES[cid].vendor || '').toLowerCase() || null;
          return ok({ content: [{ type: 'text', text: r.text }], structuredContent: sc });
        } catch (e) {
          if (e instanceof ToolError) return ok({ content: [{ type: 'text', text: e.message }], isError: true });
          throw e;
        }
      }
      case 'resources/list': return ok({ resources: resources() });
      case 'resources/templates/list': return ok({ resourceTemplates: [{ uriTemplate: 'asg-academy://packs/{course}/{lang}.md', name: 'course-pack', title: 'Course pack', mimeType: 'text/markdown' }] });
      case 'resources/read': return ok(readResource(params.uri));
      case 'prompts/list': return ok({ prompts: PROMPTS });
      case 'prompts/get': return ok(getPrompt(params.name, params.arguments));
      case 'completion/complete': {
        const ref = params.argument || {}, v = String(ref.value || '');
        const vals = ref.name === 'course' ? courseIds() : ref.name === 'lang' ? LANGS : [];
        return ok({ completion: { values: vals.filter(x => x.startsWith(v)), hasMore: false } });
      }
      default:
        if (method && method.startsWith('notifications/')) return null;
        return fail(-32601, 'Method not found: ' + method);
    }
  } catch (e) {
    log('error', method, e.stack || e.message);
    return fail(e.code || -32603, e.message);
  }
}
async function handleBody(body, ctx) {
  if (Array.isArray(body)) { const out = (await Promise.all(body.map(m => handle(m, ctx)))).filter(Boolean); return out.length ? out : null; }
  return handle(body, ctx);
}

// ── state storage ──
function loadFile(p) { try { const s = JSON.parse(readFileSync(p, 'utf8')); if (s && s.courses) return { ...T.freshState(), ...s }; } catch (e) {} return T.freshState(); }
function saveFile(p, st) { try { mkdirSync(dirname(p), { recursive: true }); const tmp = p + '.tmp'; writeFileSync(tmp, JSON.stringify(st)); renameSync(tmp, p); } catch (e) { log('could not save', p, e.message); } }

// ── stdio ──
function stdio() {
  const file = process.env.NCA_STATE || join(homedir(), '.nca-trainer', 'state.json');
  const ctx = { state: loadFile(file), token: process.env.NCA_TOKEN || null };
  let buf = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', async chunk => {
    buf += chunk;
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line) continue;
      let msg; try { msg = JSON.parse(line); } catch (e) { process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n'); continue; }
      const res = await handleBody(msg, ctx);
      if (ctx.dirty) { saveFile(file, ctx.state); ctx.dirty = false; }
      if (res) process.stdout.write(JSON.stringify(res) + '\n');
    }
  });
  process.stdin.on('end', () => process.exit(0));
  log(`stdio ready · ${courseIds().length} courses · state ${file}`);
}

// ── Streamable HTTP + accounts ──
async function readBody(req, max = 2e6) { let raw = ''; for await (const c of req) { raw += c; if (raw.length > max) throw Object.assign(new Error('too large'), { status: 413 }); } return raw; }
function parseForm(raw, type) {
  if (/json/.test(type || '')) { try { const o = JSON.parse(raw || '{}'); return new URLSearchParams(Object.entries(o).filter(([, v]) => v != null).map(([k, v]) => [k, String(v)])); } catch (e) { return new URLSearchParams(); } }
  return new URLSearchParams(raw);
}
function http(port) {
  const dir = process.env.NCA_STATE_DIR || null;
  const AUTH = process.env.NCA_AUTH || 'optional';
  const acc = createAccounts({ appUrl: APP_URL, freshState: T.freshState, log: m => log('[account] ' + m) });
  const visitsDir = dir || process.env.ACCOUNT_DIR || null;
  const visits = createVisitCounter({ file: visitsDir ? join(visitsDir, 'cookieless-visits.json') : null, log });
  const states = new Map(), sessions = new Map();
  // Short links for progress codes (export_app_progress): /c/<id>, kept 7 days.
  const codes = new Map(), codeDir = dir ? join(dir, 'codes') : null;
  const shareCode = (code, course, lang) => {
    const id = randomUUID().replace(/-/g, '').slice(0, 12), v = { code, course, lang, at: Date.now() };
    codes.set(id, v); if (codeDir) saveFile(join(codeDir, id + '.json'), v);
    return acc.base + '/c/' + id;
  };
  const getCode = id => { if (!/^[a-f0-9]{12}$/.test(id)) return null; let v = codes.get(id); if (!v && codeDir) { try { v = JSON.parse(readFileSync(join(codeDir, id + '.json'), 'utf8')); } catch (e) {} } return v && Date.now() - v.at < 7 * 864e5 ? v : null; };
  const keyOf = token => 't' + createHash('sha256').update(token).digest('hex').slice(0, 24);
  const stateFor = key => {
    if (!states.has(key)) states.set(key, { state: dir ? loadFile(join(dir, key + '.json')) : T.freshState(), at: Date.now() });
    const s = states.get(key); s.at = Date.now(); return s.state;
  };
  setInterval(() => { const old = Date.now() - 12 * 3600e3; for (const [k, v] of states) if (v.at < old) states.delete(k); for (const [k, v] of sessions) if (v.at < old) sessions.delete(k); }, 3600e3).unref();
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, GET, DELETE, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID', 'Access-Control-Expose-Headers': 'Mcp-Session-Id, WWW-Authenticate' };
  const send = (res, code, body, extra = {}) => { res.writeHead(code, { ...cors, 'Cache-Control': 'no-store', ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...extra }); res.end(body !== undefined ? JSON.stringify(body) : undefined); };
  const html = (res, code, page) => { res.writeHead(code, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src data:; form-action 'self'; frame-ancestors 'none'; base-uri 'none'" }); res.end(page); };
  const redirect = (res, to) => { res.writeHead(302, { Location: to, 'Cache-Control': 'no-store' }); res.end(); };
  const bearer = req => { const m = /^Bearer\s+(.+)$/i.exec(req.headers.authorization || ''); return m ? m[1].trim() : null; };
  const pageOpts = (q, req) => ({ lang: pickLang(q, req.headers), google: acc.googleOn(), mail: acc.mailOn(), appUrl: APP_URL });
  // Only send the app's sign-in ticket back to the app itself (or a local dev copy).
  const appReturn = r => { try { const u = new URL(r); return (r.startsWith(APP_URL) || /^(localhost|127\.0\.0\.1)$/.test(u.hostname)) ? u.origin + u.pathname : APP_URL; } catch (e) { return APP_URL; } };
  const userOut = u => ({ ...acc.publicUser(u), connections: acc.connections(u.id), license: u.license || null });
  function sync(u, body) {
    const states = body && typeof body.states === 'object' && body.states || {};
    for (const [c, s] of Object.entries(states)) if (COURSES[c] && s && typeof s === 'object') T.mergeApp(T.courseState(u.st, c), s);
    if (typeof body.license === 'string' && body.license.length < 4000) u.license = body.license;
    const out = {}; for (const c of Object.keys(u.st.courses)) if (COURSES[c]) out[c] = T.appStateOf(T.courseState(u.st, c));
    u.synced = Date.now(); acc.touch();
    return { ok: true, states: out, license: u.license || null };
  }

  async function route(req, res, url) {
    const cm = url.pathname.match(/^\/c\/([\w-]{1,40})$/);
    if (cm && req.method === 'GET') { const v = getCode(cm[1]); return html(res, v ? 200 : 404, codePage({ lang: v ? v.lang : pickLang(url.searchParams, req.headers), code: v ? v.code : '', course: v ? v.course : '', appUrl: APP_URL })); }
    const q = url.searchParams, p = url.pathname, M = req.method;
    // Until a sign-in method is set up, don't advertise OAuth: clients then connect anonymously instead of opening a sign-in page with no way to sign in.
    const loginOn = AUTH !== 'off' && (acc.mailOn() || acc.googleOn());
    if (!loginOn && (p.startsWith('/.well-known/oauth-') || p === '/.well-known/openid-configuration')) return send(res, 404, { error: 'not_found' });
    if (p === '/.well-known/oauth-protected-resource' || p === '/.well-known/oauth-protected-resource/mcp') return send(res, 200, acc.metaPR());
    if (p === '/.well-known/oauth-authorization-server' || p === '/.well-known/openid-configuration' || p === '/.well-known/oauth-authorization-server/mcp') return send(res, 200, acc.metaAS());
    if (p === '/oauth/register' && M === 'POST') { const r = acc.register(JSON.parse(await readBody(req, 2e4) || '{}')); return send(res, r.status, r.body); }
    if (p === '/oauth/authorize' && M === 'GET') {
      const r = acc.startAuthorize(q), o = pageOpts(q, req);
      if (r.redirect) return redirect(res, r.redirect);
      if (r.error) return html(res, 400, authPage({ ...o, state: 'error', error: r.error }));
      return html(res, 200, authPage({ ...o, client: r.client, pending: r.pending }));
    }
    if (p === '/oauth/authorize/consent' && M === 'GET') {
      const pd = acc.pending(q.get('p') || ''), o = pageOpts(q, req), u = pd && pd.uid && acc.db.users[pd.uid];
      if (!pd || pd.kind !== 'oauth' || !u) return html(res, 400, authPage({ ...o, state: 'error', error: 'gone', client: 'your assistant' }));
      return html(res, 200, authPage({ ...o, state: 'consent', pending: q.get('p'), client: (acc.db.clients[pd.client] || {}).name, email: u.email }));
    }
    if (p === '/oauth/approve' && M === 'POST') {
      const b = JSON.parse(await readBody(req, 4e3) || '{}'), pd = acc.pending(b.pending || '');
      const to = pd && pd.uid ? acc.approve(b.pending, pd.uid, !!b.allow) : null;
      return send(res, to ? 200 : 400, to ? { redirect: to } : { error: 'gone' });
    }
    if (p === '/oauth/token' && M === 'POST') { const r = acc.token(parseForm(await readBody(req, 2e4), req.headers['content-type']), req.headers); return send(res, r.status, r.body); }
    if (p === '/oauth/revoke' && M === 'POST') { acc.revoke(parseForm(await readBody(req, 2e4), req.headers['content-type']).get('token')); return send(res, 200, {}); }
    if (p === '/auth/email/start' && M === 'POST') { const b = JSON.parse(await readBody(req, 4e3) || '{}'); const r = await acc.sendCode(b.email, b.lang); return send(res, r.ok ? 200 : 400, r); }
    if (p === '/auth/email/verify' && M === 'POST') {
      const b = JSON.parse(await readBody(req, 4e3) || '{}'), r = acc.checkCode(b.email, b.code);
      if (!r.ok) return send(res, 400, r);
      if (b.pending) { const pd = acc.pending(b.pending); if (!pd || pd.kind !== 'oauth') return send(res, 400, { ok: false, error: 'gone' }); acc.setPendingUser(b.pending, r.user.id); return send(res, 200, { ok: true }); }
      return send(res, 200, { ok: true, token: acc.issueApp(r.user.id), user: userOut(r.user) });
    }
    if (p === '/auth/google/start' && M === 'GET') {
      if (!acc.googleOn()) return html(res, 400, authPage({ ...pageOpts(q, req), state: 'error', error: 'Google sign-in is not set up yet.' }));
      const id = acc.newPending({ kind: 'google', oauth: q.get('p') || '', ret: q.get('app') ? appReturn(q.get('return') || APP_URL) : '', lang: pickLang(q, req.headers) });
      return redirect(res, acc.googleStart(id));
    }
    if (p === '/auth/google/callback' && M === 'GET') {
      const pd = acc.pending(q.get('state') || ''), o = pageOpts(q, req);
      if (!pd || pd.kind !== 'google' || !q.get('code')) return html(res, 400, authPage({ ...o, state: 'error', error: 'gone', client: 'ASG Academy' }));
      let u; try { u = await acc.googleFinish(q.get('code')); } catch (e) { log('[account] ' + e.message); return html(res, 400, authPage({ ...o, state: 'error', error: 'Google sign-in failed. Try again.' })); }
      if (pd.oauth) { acc.setPendingUser(pd.oauth, u.id); return redirect(res, '/oauth/authorize/consent?p=' + encodeURIComponent(pd.oauth) + '&lang=' + pd.lang); }
      return redirect(res, (pd.ret || APP_URL) + '#acct=' + acc.appTicket(u.id));
    }
    if (p === '/api/ticket' && M === 'POST') { const b = JSON.parse(await readBody(req, 4e3) || '{}'), u = acc.redeemTicket(b.ticket); return u ? send(res, 200, { ok: true, token: acc.issueApp(u.id), user: userOut(u) }) : send(res, 400, { ok: false, error: 'expired' }); }
    if (p.startsWith('/api/')) {
      const t = bearer(req), u = acc.appUser(t);
      if (!u) return send(res, 401, { ok: false, error: 'signed_out' });
      if (p === '/api/me' && M === 'GET') return send(res, 200, { ok: true, user: userOut(u) });
      if (p === '/api/me' && M === 'DELETE') { acc.deleteUser(u.id); return send(res, 200, { ok: true }); }
      if (p === '/api/sync' && M === 'POST') return send(res, 200, sync(u, JSON.parse(await readBody(req, 8e6) || '{}')));
      if (p === '/api/connections' && M === 'DELETE') { acc.disconnect(u.id); return send(res, 200, { ok: true }); }
      if (p === '/api/logout' && M === 'POST') { acc.revoke(t); return send(res, 200, { ok: true }); }
      return send(res, 404, { error: 'not found' });
    }
    return false;
  }

  createServer(async (req, res) => {
    let url;
    try { url = new URL(req.url, 'http://x'); } catch { res.writeHead(400); res.end(); return; }
    if (adminStats(req, res, url, { users: acc.db.users, visits })) return;
    if (url.pathname === '/api/visit') {
      try { await visits.handle(req, res, url); } catch { if (!res.headersSent) { res.writeHead(500); res.end(); } }
      return;
    }
    if (academyWeb(req,res,url)) return;
    if (req.method === 'OPTIONS') return send(res, 204);
    if (url.pathname === '/' || url.pathname === '/health') return send(res, 200, { name: 'asg-academy', version: PKG.version, mcp: '/mcp', courses: courseIds(), auth: AUTH, login: { email: acc.mailOn(), google: acc.googleOn() }, docs: APP_URL + 'ai/#mcp' });
    try {
      if (url.pathname !== '/mcp') { if (await route(req, res, url) === false) send(res, 404, { error: 'not found' }); return; }
      if (req.method === 'GET') return send(res, 405, undefined, { Allow: 'POST, DELETE' });
      const sid = req.headers['mcp-session-id'];
      if (req.method === 'DELETE') { if (sid) sessions.delete(sid); return send(res, 204); }
      if (req.method !== 'POST') return send(res, 405, undefined, { Allow: 'POST, DELETE' });
      const raw = await readBody(req);
      let body; try { body = JSON.parse(raw); } catch (e) { return send(res, 400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); }
      const bt = bearer(req), user = bt ? acc.mcpUser(bt) : null;
      const challenge = { 'WWW-Authenticate': `Bearer resource_metadata="${acc.base}/.well-known/oauth-protected-resource/mcp", scope="learn"` };
      // Our OAuth tokens are 43-char base64url strings; Pro license keys contain a dot. An unknown OAuth-looking token means
      // expired or revoked: answer 401 so the client refreshes or signs in again.
      const staleOAuth = bt && !user && /^[\w-]{43}$/.test(bt);
      if (!user && (staleOAuth || AUTH === 'required' && !bt && !url.searchParams.get('key'))) return send(res, 401, { jsonrpc: '2.0', id: null, error: { code: -32001, message: 'Sign in to ASG Academy' } }, challenge);
      // Connectors that only take a URL can pass the Pro key as ?key=...
      const token = user ? (user.license || null) : bt || (url.searchParams.get('key') || '').trim() || null;
            // Anonymous progress without an account: a personal link (?u=...) keeps it across chats and devices; otherwise it is
      // tied to the session id, which survives server restarts (the session is rebuilt from disk instead of expiring).
      const pu = (url.searchParams.get('u') || '').trim(), personal = /^[\w-]{16,64}$/.test(pu) ? pu : null;
      const okSid = sid && /^[\w-]{16,64}$/.test(sid) ? sid : null;
      const msgs = Array.isArray(body) ? body : [body];
      const la = msgs.map(m => m && m.params && m.params.arguments && m.params.arguments.learner).find(v => typeof v === 'string' && /^[\w-]{16,64}$/.test(v)) || null;
      let session = okSid && sessions.get(okSid), extra = {};
      // A learner id passed by the agent wins over a fresh session (clients that open a new session for every call).
      if (session && la && !personal && !user && !token && session.u !== la) session = null;
      if (!session) {
        const id = okSid || randomUUID(), u = personal || la || id;
        session = { id, u, key: user ? 'u' + user.id : token ? keyOf(token) : keyOf('anon:' + u), at: Date.now() };
        sessions.set(id, session); if (!okSid) extra['Mcp-Session-Id'] = id;
      }
      session.at = Date.now();
      const ctx = { state: user ? user.st : stateFor(session.key), token, user, remote: true, shareCode, personalUrl: !user && !token ? APP_URL + 'mcp?u=' + session.u : null, personal: !!personal, learner: !user && !token ? session.u : null };
      const out = await handleBody(body, ctx);
      if (ctx.dirty) { if (user) acc.touch(); else if (dir) saveFile(join(dir, session.key + '.json'), ctx.state); }
      if (!out) return send(res, 202, undefined, extra);
      send(res, 200, out, extra);
    } catch (e) {
      if (e.status === 413) return send(res, 413, { error: 'too large' });
      log('error ' + (e.stack || e.message)); if (!res.headersSent) send(res, 500, { error: 'server error' });
    }
  }).listen(port, () => log(`HTTP ready on :${port}/mcp · ${courseIds().length} courses · auth ${AUTH}`));
  const bye = () => { visits.flush(); acc.flush(); process.exit(0); };
  process.on('SIGTERM', bye); process.on('SIGINT', bye);
}

const argv = process.argv.slice(2);
if (argv.includes('--http') || process.env.PORT && !argv.includes('--stdio')) http(+(argv[argv.indexOf('--port') + 1]) || +process.env.PORT || 8787);
else stdio();
