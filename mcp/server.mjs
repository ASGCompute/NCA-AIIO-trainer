#!/usr/bin/env node
// ASG Academy MCP server: lets any MCP client (Claude, ChatGPT, Cursor, VS Code, ...) tutor a learner with the trainer's courses.
//   stdio (default):   npx -y github:ASGCompute/NCA-AIIO-trainer
//   HTTP:              node mcp/server.mjs --http [--port 8787]   ->  POST /mcp (Streamable HTTP, JSON responses)
// No dependencies. Progress: stdio keeps it in ~/.nca-trainer/state.json (NCA_STATE overrides);
// HTTP keeps it per bearer token (or per session) in memory, or in NCA_STATE_DIR when set.
import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname } from 'node:path';
import { createServer } from 'node:http';
import { randomUUID, createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { listCourses, buildPack, packMarkdown, LANGS, LETTERS, APP_URL } from './content.mjs';
import * as T from './tutor.mjs';
import { checkAccess } from './access.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG = JSON.parse(readFileSync(join(HERE, '..', 'package.json'), 'utf8'));
const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const UI_URI = 'ui://asg-academy/tutor.html';
const UI_MIME = 'text/html;profile=mcp-app';
const DEFAULT_LANG = LANGS.includes(process.env.NCA_LANG) ? process.env.NCA_LANG : 'en';
const log = (...a) => process.stderr.write('[asg-academy] ' + a.join(' ') + '\n');

// ── content ──
let COURSES = listCourses({ warn: m => log('warn', m) });
const PACKS = new Map();
function pack(course, lang) {
  const k = course + '|' + lang;
  if (!PACKS.has(k)) PACKS.set(k, buildPack(course, lang, { courses: COURSES, warn: m => log('warn', course, lang, m) }));
  return PACKS.get(k);
}
const courseIds = () => Object.keys(COURSES);

// ── tools ──
const S = (props, required = []) => ({ type: 'object', properties: props, required, additionalProperties: false });
const P = {
  course: { type: 'string', description: 'Course id, e.g. "aiio" (NCA-AIIO, default) or "amad" (NCA-AMAD). See list_courses.' },
  lang: { type: 'string', enum: LANGS, description: 'Language of explanations and notes: en, ru or es. Questions stay in English like the real exam.' },
  topic: { type: 'string', description: 'Topic id from get_syllabus, e.g. "2.3".' },
  domain: { type: 'string', description: 'Domain id from get_syllabus, e.g. "d2".' },
};
const ui = { ui: { resourceUri: UI_URI }, 'openai/outputTemplate': UI_URI };
const RO = { readOnlyHint: true, openWorldHint: false };
const RW = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false };
const TOOLS = [
  { name: 'list_courses', title: 'Courses', description: 'List the certification courses with their exam format, size and the learner\'s readiness. Start here.', inputSchema: S({ lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'get_syllabus', title: 'Syllabus', description: 'Exam blueprint of a course: domains with weights and topics with the learner\'s mastery per topic.', inputSchema: S({ course: P.course, lang: P.lang }), annotations: RO },
  { name: 'get_lesson', title: 'Lesson', description: 'Teaching material for one topic: cheat-sheet notes of its domain, flashcards (term + definition), beginner basics and videos. Teach from this, then quiz with get_quiz.', inputSchema: S({ course: P.course, topic: P.topic, lang: P.lang }, ['topic']), annotations: RO, _meta: ui },
  { name: 'get_quiz', title: 'Quiz', description: 'Get exam-style questions WITHOUT answers, chosen by spaced repetition: due reviews first, then weak spots, then new questions, with earlier topics mixed in. Show one at a time, collect the learner\'s letter and confidence, then call check_answer. Never guess the answer yourself.', inputSchema: S({ course: P.course, topic: P.topic, domain: P.domain, count: { type: 'integer', minimum: 1, maximum: 20, default: 5 }, mode: { type: 'string', enum: ['auto', 'new', 'review', 'weak', 'random'], default: 'auto', description: 'auto = smart mix (recommended); review = only due items; weak = past mistakes; new = unseen questions; random.' }, lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'check_answer', title: 'Check answer', description: 'Grade the learner\'s answer to one question, record it for spaced repetition and return the correct option with the explanation. Pass the learner\'s confidence (1 guess, 2 think so, 3 sure) when you have it.', inputSchema: S({ question_id: { type: 'string', description: 'id from get_quiz, e.g. "q1abc2d".' }, answer: { type: 'string', description: 'Letter A-D the learner chose.' }, confidence: { type: 'integer', minimum: 1, maximum: 3 }, course: P.course, lang: P.lang }, ['question_id', 'answer']), annotations: RW },
  { name: 'get_flashcards', title: 'Flashcards', description: 'Flashcards for active recall: show the front, let the learner answer from memory, then reveal the back and call grade_flashcard.', inputSchema: S({ course: P.course, topic: P.topic, count: { type: 'integer', minimum: 1, maximum: 30, default: 8 }, lang: P.lang }), annotations: RO },
  { name: 'grade_flashcard', title: 'Grade flashcard', description: 'Record whether the learner recalled a flashcard.', inputSchema: S({ card_id: { type: 'string' }, knew: { type: 'boolean' }, course: P.course }, ['card_id', 'knew']), annotations: RW },
  { name: 'start_mock_exam', title: 'Mock exam', description: 'Start a full timed mock exam that follows the official blueprint (e.g. 50 questions in 60 minutes). Questions come without answers; collect all answers, then call submit_mock_exam.', inputSchema: S({ course: P.course, lang: P.lang }), annotations: RW, _meta: ui },
  { name: 'submit_mock_exam', title: 'Submit mock exam', description: 'Score a mock exam: total, per-domain results and every mistake with its explanation.', inputSchema: S({ exam_id: { type: 'string' }, answers: { type: 'object', additionalProperties: { type: 'string' }, description: 'Map of question id to letter, e.g. {"q1abc2d": "B"}.' }, lang: P.lang }, ['exam_id', 'answers']), annotations: RW, _meta: ui },
  { name: 'get_progress', title: 'Progress', description: 'The learner\'s dashboard: readiness, mastery per domain and topic, due reviews, weak topics, mock exam history and the recommended next step.', inputSchema: S({ course: P.course, lang: P.lang }), annotations: RO, _meta: ui },
  { name: 'get_study_plan', title: 'Study plan', description: 'A day-by-day plan to the exam date, prioritised by domain weight and the learner\'s weak topics.', inputSchema: S({ course: P.course, minutes_per_day: { type: 'integer', minimum: 5, maximum: 240, default: 20 }, exam_date: { type: 'string', description: 'YYYY-MM-DD, optional.' }, lang: P.lang }), annotations: RO },
  { name: 'search_course', title: 'Search', description: 'Search flashcards, notes and questions of all courses (or one) for a term, e.g. "NVLink" or "LoRA".', inputSchema: S({ query: { type: 'string' }, course: P.course, lang: P.lang }, ['query']), annotations: RO },
  { name: 'import_app_progress', title: 'Import app progress', description: 'Load the learner\'s progress from the ASG Academy app. In the app: Profile → "Copy code"; the learner pastes the code here. The course is detected from the code.', inputSchema: S({ code: { type: 'string' } }, ['code']), annotations: RW },
  { name: 'export_app_progress', title: 'Export to app', description: 'Make a progress code with everything practised here, for the learner to paste into the app (Profile → "Paste code").', inputSchema: S({ course: P.course }), annotations: RO },
];

const FEATURE = { get_quiz: 'quiz', check_answer: 'quiz', start_mock_exam: 'mock_exam', submit_mock_exam: 'mock_exam', import_app_progress: 'progress_sync', export_app_progress: 'progress_sync', get_lesson: 'content', get_flashcards: 'content' };

class ToolError extends Error {}
const need = (v, msg) => { if (!v) throw new ToolError(msg); return v; };
const md = s => s;
const pct = n => (n == null ? '–' : n + '%');

function courseArg(a, st) {
  const c = a.course || st.lastCourse || 'aiio';
  if (!COURSES[c]) throw new ToolError(`Unknown course "${c}". Available: ${courseIds().join(', ')}.`);
  return c;
}
function langArg(a, st) { const l = a.lang || st.lang || DEFAULT_LANG; return LANGS.includes(l) ? l : 'en'; }
const qText = q => `**${q.id}** · ${q.topic} ${q.topicTitle || ''}\n${q.question}\n${q.options.map(o => `${o.letter}. ${o.text}`).join('\n')}`;

async function callTool(name, a, ctx) {
  const st = ctx.state;
  const tool = TOOLS.find(t => t.name === name);
  if (!tool) throw new ToolError(`Unknown tool ${name}`);
  if (a.lang && LANGS.includes(a.lang)) st.lang = a.lang;
  const lang = langArg(a, st);
  if (FEATURE[name]) {
    const course = name === 'import_app_progress' ? null : courseArg(a, st);
    const acc = await checkAccess({ course, feature: FEATURE[name], token: ctx.token });
    if (!acc.ok) return { content: [{ type: 'text', text: `This needs ASG Academy Pro (${FEATURE[name]}). Lessons, flashcards and quizzes stay free. The learner can unlock Pro here: ${acc.upgradeUrl} and then add their key to the connector URL as ?key=<key>.` }], structuredContent: { kind: 'locked', feature: FEATURE[name], upgradeUrl: acc.upgradeUrl }, isError: false };
  }
  switch (name) {
    case 'list_courses': {
      const list = courseIds().map(id => { const p = pack(id, lang), pr = T.progress(p, T.courseState(st, id)); return { id, code: p.course.code, name: p.course.name, vendor: p.course.vendor, exam: p.course.exam, counts: p.course.counts, readiness: pr.readiness, answered: pr.answered, dueNow: pr.dueNow, domains: p.domains.map(d => ({ id: d.id, name: d.name, weight: d.weight })) }; });
      return { structured: { kind: 'courses', lang, courses: list }, text: list.map(c => `- **${c.id}** · ${c.code} ${c.name}: ${c.counts.topics} topics, ${c.counts.questions} questions${c.exam.questions ? `, exam ${c.exam.questions} q / ${c.exam.minutes} min` : ''}. Readiness ${c.readiness}%, answered ${c.answered}, due ${c.dueNow}.`).join('\n') + '\n\nAsk the learner which course and what to do today, then use get_progress or get_lesson.' };
    }
    case 'get_syllabus': {
      const c = courseArg(a, st), p = pack(c, lang), pr = T.progress(p, T.courseState(st, c)); st.lastCourse = c;
      return { structured: { kind: 'syllabus', ...pr }, text: `${p.course.code} · ${p.course.name}\n` + pr.domains.map(d => `\n**${d.id} ${d.name}** (${d.weight}%, mastery ${d.mastery}%)\n` + d.topics.map(t => `- ${t.id} ${t.title}: ${t.mastery}% (${t.seen}/${t.total} seen)`).join('\n')).join('\n') };
    }
    case 'get_lesson': {
      const c = courseArg(a, st), p = pack(c, lang); st.lastCourse = c;
      const t = need(p.domains.flatMap(d => d.topics.map(x => ({ ...x, domain: d }))).find(x => x.id === a.topic), `Unknown topic "${a.topic}". Use get_syllabus.`);
      const cards = p.glossary.filter(g => g.topic === t.id);
      const notes = p.notes[t.domain.id] || [];
      const v = p.videos && p.videos.byTopic[t.id];
      const cs = T.courseState(st, c), m = T.mastery(p, cs).topics[t.id];
      const first = !Object.keys(cs.cards).length;
      const lesson = { kind: 'lesson', course: c, code: p.course.code, topic: t.id, title: t.title, domain: { id: t.domain.id, name: t.domain.name, weight: t.domain.weight }, mastery: Math.round(m.mastery * 100), flashcards: cards.map(g => ({ id: g.id, term: g.term, definition: g.definition })), notes, basics: first ? p.basics : [], videos: v ? { search: v.search, videos: v.videos } : null, questions: m.total, teaching: p.tutor.sessionPlan };
      return { structured: lesson, text: `# ${t.id} ${t.title}\nDomain ${t.domain.id} ${t.domain.name} (${t.domain.weight}% of the exam). Learner mastery ${lesson.mastery}%.\n\n## Flashcards\n${cards.map(g => `- **${g.term}**: ${g.definition}`).join('\n') || '–'}\n\n## Domain cheat sheet\n${notes.map(n => `**${n.heading}**\n${n.points.map(x => '- ' + x).join('\n')}`).join('\n\n')}\n${first && p.basics.length ? `\n## Basics (new learner)\n${p.basics.map(b => `- **${b.term}**: ${b.definition}`).join('\n')}\n` : ''}${v && v.videos.length ? `\n## Videos\n${v.videos.map(x => `- [${x.title}](${x.url})`).join('\n')}\n` : ''}\nTeach: start with one question (get_quiz topic=${t.id} count=1) before explaining, keep it to 3-5 bullets, then quiz 5 questions.` };
    }
    case 'get_quiz': {
      const c = courseArg(a, st), p = pack(c, lang); st.lastCourse = c;
      if (a.topic && !p.questions.some(q => q.topic === a.topic)) throw new ToolError(`No questions for topic "${a.topic}". Use get_syllabus.`);
      const qs = T.pickQuiz(p, T.courseState(st, c), { topic: a.topic, domain: a.domain, count: a.count, mode: a.mode });
      if (!qs.length) return { structured: { kind: 'quiz', course: c, questions: [], empty: true }, text: a.mode === 'review' ? 'Nothing is due for review right now. Offer new questions (mode=new) or a mock exam.' : 'No questions match.' };
      return { structured: { kind: 'quiz', course: c, code: p.course.code, mode: a.mode || 'auto', questions: qs }, text: `${qs.length} question(s). Ask them one at a time, in English, with options on separate lines; ask for the letter and confidence 1-3; then call check_answer. Do not reveal or guess answers.\n\n` + qs.map(qText).join('\n\n') };
    }
    case 'check_answer': {
      const ids = a.course ? [courseArg(a, st)] : [st.lastCourse, ...courseIds()].filter(Boolean);
      for (const c of ids) {
        const p = pack(c, lang), r = T.answer(p, T.courseState(st, c), a.question_id, a.answer, a.confidence);
        if (r) {
          st.lastCourse = c; ctx.dirty = true;
          const head = r.correct ? `Correct: ${r.answer}. ${r.answerText}` : `Not quite. The learner chose ${r.chosen || '–'}${r.chosenText ? ` (${r.chosenText})` : ''}; correct is ${r.answer}. ${r.answerText}`;
          const tip = r.hypercorrection ? '\nThe learner was sure and wrong: point out the trap clearly, this is when correction sticks best.' : r.luckyGuess ? '\nRight, but a guess: ask them to explain why, it will come back soon.' : '';
          return { structured: r, text: `${head}\n\nExplanation: ${r.explanation}${tip}\n\nTopic ${r.topic.id} mastery now ${r.topic.mastery}%. Next review: ${r.nextReview.slice(0, 16).replace('T', ' ')} UTC.` };
        }
      }
      throw new ToolError(`Unknown question id "${a.question_id}". Use the id from get_quiz.`);
    }
    case 'get_flashcards': {
      const c = courseArg(a, st), p = pack(c, lang); st.lastCourse = c;
      const cards = T.cardsFor(p, T.courseState(st, c), { topic: a.topic, count: a.count || 8 });
      return { structured: { kind: 'flashcards', course: c, cards }, text: `Show each front, let the learner answer aloud or in writing, then show the back and call grade_flashcard.\n\n` + cards.map(x => `- ${x.id} · FRONT: ${x.front}\n  BACK: ${x.back}`).join('\n') };
    }
    case 'grade_flashcard': {
      const ids = a.course ? [courseArg(a, st)] : [st.lastCourse, ...courseIds()].filter(Boolean);
      for (const c of ids) { const p = pack(c, lang); if (p.glossary.some(g => g.id === a.card_id)) { const r = T.grade(T.courseState(st, c), a.card_id, !!a.knew); ctx.dirty = true; return { structured: { kind: 'flashcard_graded', id: a.card_id, box: r.b, nextReview: new Date(r.due).toISOString() }, text: `Saved. Box ${r.b}, next review ${new Date(r.due).toISOString().slice(0, 10)}.` }; } }
      throw new ToolError(`Unknown card id "${a.card_id}".`);
    }
    case 'start_mock_exam': {
      const c = courseArg(a, st), p = pack(c, lang); st.lastCourse = c; ctx.dirty = true;
      const x = T.startExam(p, st);
      return { structured: x, text: `Mock exam ${x.examId}: ${x.questions.length} questions, ${x.minutes} minutes (ends ${x.endsAt.slice(11, 16)} UTC). Give no feedback until the end. Collect every answer, then call submit_mock_exam with exam_id and answers.\n\n` + x.questions.map((q, i) => `${i + 1}. ` + qText(q)).join('\n\n') };
    }
    case 'submit_mock_exam': {
      const x = st.exams[a.exam_id]; need(x, `Unknown or finished exam "${a.exam_id}".`);
      const p = pack(x.course, lang), r = T.finishExam(p, st, a.exam_id, a.answers); ctx.dirty = true;
      return { structured: r, text: `Score ${r.score}% (${r.correct}/${r.total})${r.overtime ? ', over time' : ''}. ${r.score >= r.passBar ? 'Above' : 'Below'} the ${r.passBar === 70 ? 'unofficial 70% bar' : 'passing score of ' + r.passBar + '%'}. ${r.passBar === 70 ? r.note : ''}\n\n` + r.byDomain.map(d => `- ${d.id} ${d.name}: ${d.correct}/${d.total} (${d.pct}%)`).join('\n') + (r.mistakes.length ? `\n\nMistakes:\n` + r.mistakes.map(m => `- ${m.id} (${m.topic}) ${m.question}\n  yours ${m.yours || '–'}, correct ${m.answer}. ${m.answerText}. ${m.explanation}`).join('\n') : '') + '\n\nGo through the mistakes with the learner, weakest domain first.' };
    }
    case 'get_progress': {
      const c = courseArg(a, st), p = pack(c, lang), r = T.progress(p, T.courseState(st, c)); st.lastCourse = c;
      return { structured: r, text: `${r.code}: readiness ${r.readiness}%, answered ${r.answered} (accuracy ${pct(r.accuracy)}), due now ${r.dueNow}, seen ${r.seenQuestions}/${r.totalQuestions}.${r.lastExam ? ` Last mock exam ${r.lastExam.score}%.` : ''}\n` + r.domains.map(d => `- ${d.id} ${d.name} (${d.weight}%): ${d.mastery}%`).join('\n') + (r.weakTopics.length ? `\nWeakest: ${r.weakTopics.map(t => `${t.id} ${t.title} ${t.mastery}%`).join('; ')}` : '') + `\nNext: ${r.next.action}${r.next.topic ? ' ' + r.next.topic : ''} (${r.next.why}).` };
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
      return { structured: { kind: 'imported', course: d.course, ...r, progress: pr }, text: `Imported ${COURSES[d.course].code} progress: ${r.added} new and ${r.updated} updated items, ${r.exams} mock exams. Readiness ${pr.readiness}%, due now ${pr.dueNow}. Next: ${pr.next.action}${pr.next.topic ? ' ' + pr.next.topic : ''}.` };
    }
    case 'export_app_progress': {
      const c = courseArg(a, st), code = T.encodeAppCode(COURSES[c], T.courseState(st, c)); ctx.dirty = true;
      return { structured: { kind: 'export', course: c, code }, text: `Give the learner this code to paste in the app (Profile → "Paste code" → "Load progress"), course ${COURSES[c].code}:\n\n${code}` };
    }
  }
  throw new ToolError(`Unhandled tool ${name}`);
}

// ── prompts ──
const PROMPTS = [
  { name: 'tutor_session', title: 'Study session with a tutor', description: 'A 15-minute evidence-based session: reviews, a new topic, a quiz and a recap.', arguments: [{ name: 'course', description: 'aiio, amad, ...', required: false }, { name: 'topic', description: 'Topic id, optional', required: false }, { name: 'lang', description: 'en, ru or es', required: false }] },
  { name: 'mock_exam', title: 'Mock exam with debrief', description: 'Run a full timed mock exam, then go through the mistakes.', arguments: [{ name: 'course', required: false }, { name: 'lang', required: false }] },
  { name: 'explain_simply', title: 'Explain a concept simply', description: 'Explain one term for a beginner with an analogy, then check understanding with one question.', arguments: [{ name: 'concept', required: true }, { name: 'lang', required: false }] },
];
function getPrompt(name, args = {}) {
  const lang = LANGS.includes(args.lang) ? args.lang : DEFAULT_LANG;
  const course = COURSES[args.course] ? args.course : 'aiio';
  const p = pack(course, lang);
  const say = { en: 'Speak English.', ru: 'Говори по-русски.', es: 'Habla en español.' }[lang];
  let text;
  if (name === 'tutor_session') text = `${p.tutor.instructions}\n\nMethod:\n${p.tutor.method.map(m => `- ${m.name}: ${m.how}`).join('\n')}\n\nSession plan:\n${p.tutor.sessionPlan.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n${p.tutor.answerFormat}\n\nTools: call get_progress for course "${course}" first${args.topic ? `, then get_lesson topic=${args.topic}` : ''}; use get_quiz and check_answer for every question; finish with get_progress. ${say}`;
  else if (name === 'mock_exam') text = `Run a mock exam for ${p.course.code}. Call start_mock_exam course="${course}". Ask every question in English, one at a time, without feedback, and keep the time. Then call submit_mock_exam with all answers, show the score by domain, and debrief the mistakes, weakest domain first, asking the learner to explain each corrected answer back. ${say}`;
  else if (name === 'explain_simply') text = `Explain "${args.concept || ''}" to a beginner in 3-5 short sentences with one everyday analogy. Use search_course to ground the explanation in the course material. Then ask one multiple-choice question about it (from get_quiz if one matches, via check_answer) and correct gently. ${say}`;
  else throw Object.assign(new Error('Unknown prompt'), { code: -32602 });
  return { description: PROMPTS.find(x => x.name === name).description, messages: [{ role: 'user', content: { type: 'text', text } }] };
}

// ── resources ──
function resources() {
  const list = [{ uri: UI_URI, name: 'tutor-view', title: 'ASG Academy interactive view', description: 'Interactive quiz, lesson, mock exam and progress cards.', mimeType: UI_MIME }];
  courseIds().forEach(c => LANGS.forEach(l => list.push({ uri: `asg-academy://packs/${c}/${l}.md`, name: `${c}-${l}`, title: `${COURSES[c].code} course pack (${l})`, description: 'Syllabus, cheat sheet, flashcards and the question bank with folded answers.', mimeType: 'text/markdown' })));
  return list;
}
let UI_HTML = null;
function readResource(uri) {
  if (uri === UI_URI) {
    UI_HTML = UI_HTML || readFileSync(join(HERE, 'ui', 'tutor.html'), 'utf8');
    return { contents: [{ uri, mimeType: UI_MIME, text: UI_HTML, _meta: { ui: { prefersBorder: true, csp: { connectDomains: [], resourceDomains: [] } }, 'openai/widgetPrefersBorder': true, 'openai/widgetDescription': 'Interactive study cards for the ASG Academy tutor.' } }] };
  }
  const m = /^asg-academy:\/\/packs\/([\w-]+)\/(en|ru|es)\.md$/.exec(uri);
  if (m && COURSES[m[1]]) return { contents: [{ uri, mimeType: 'text/markdown', text: packMarkdown(pack(m[1], m[2])) }] };
  throw Object.assign(new Error('Resource not found: ' + uri), { code: -32002 });
}

// ── JSON-RPC ──
const INSTRUCTIONS = `ASG Academy tutor: courses for IT certification exams (${courseIds().map(c => COURSES[c].code).join(', ')}). You are the learner's tutor. Start with get_progress (or list_courses), teach a topic with get_lesson, quiz with get_quiz and grade EVERY answer with check_answer (it schedules spaced repetition). Ask before telling, one question at a time, ask for confidence 1-3, never reveal answers early, keep questions in English, explain in the learner's language (lang en/ru/es). Learners who use the phone app can paste their progress code into import_app_progress, and take results back with export_app_progress.`;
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
          return ok({ content: [{ type: 'text', text: r.text }], structuredContent: r.structured });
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

// ── Streamable HTTP ──
function http(port) {
  const dir = process.env.NCA_STATE_DIR || null;
  const states = new Map(), sessions = new Map();
  const keyOf = token => 't' + createHash('sha256').update(token).digest('hex').slice(0, 24);
  const stateFor = key => {
    if (!states.has(key)) states.set(key, { state: dir ? loadFile(join(dir, key + '.json')) : T.freshState(), at: Date.now() });
    const s = states.get(key); s.at = Date.now(); return s.state;
  };
  setInterval(() => { const old = Date.now() - 12 * 3600e3; for (const [k, v] of states) if (v.at < old) states.delete(k); for (const [k, v] of sessions) if (v.at < old) sessions.delete(k); }, 3600e3).unref();
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, GET, DELETE, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID', 'Access-Control-Expose-Headers': 'Mcp-Session-Id' };
  const send = (res, code, body, extra = {}) => { res.writeHead(code, { ...cors, ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...extra }); res.end(body !== undefined ? JSON.stringify(body) : undefined); };
  createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    if (req.method === 'OPTIONS') return send(res, 204);
    if (url.pathname === '/' || url.pathname === '/health') return send(res, 200, { name: 'asg-academy', version: PKG.version, mcp: '/mcp', courses: courseIds(), docs: APP_URL + 'ai/#mcp' });
    if (url.pathname !== '/mcp') return send(res, 404, { error: 'not found' });
    if (req.method === 'GET') return send(res, 405, undefined, { Allow: 'POST, DELETE' });
    const sid = req.headers['mcp-session-id'];
    if (req.method === 'DELETE') { if (sid) sessions.delete(sid); return send(res, 204); }
    if (req.method !== 'POST') return send(res, 405, undefined, { Allow: 'POST, DELETE' });
    let raw = ''; for await (const c of req) { raw += c; if (raw.length > 2e6) return send(res, 413, { error: 'too large' }); }
    let body; try { body = JSON.parse(raw); } catch (e) { return send(res, 400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); }
    const auth = /^Bearer\s+(.+)$/i.exec(req.headers.authorization || '');
    // Connectors that only take a URL can pass the Pro key as ?key=...
    const token = auth ? auth[1].trim() : (url.searchParams.get('key') || '').trim() || null;
    const isInit = (Array.isArray(body) ? body : [body]).some(m => m && m.method === 'initialize');
    let session = sid && sessions.get(sid), extra = {};
    if (sid && !session && !isInit) return send(res, 404, { jsonrpc: '2.0', id: null, error: { code: -32001, message: 'Session expired, reconnect' } });
    if (!session) { const id = randomUUID(); session = { id, key: token ? keyOf(token) : 's' + id, at: Date.now() }; sessions.set(id, session); extra['Mcp-Session-Id'] = id; }
    session.at = Date.now();
    const ctx = { state: stateFor(session.key), token };
    const out = await handleBody(body, ctx);
    if (ctx.dirty && dir) saveFile(join(dir, session.key + '.json'), ctx.state);
    if (!out) return send(res, 202, undefined, extra);
    send(res, 200, out, extra);
  }).listen(port, () => log(`HTTP ready on :${port}/mcp · ${courseIds().length} courses`));
}

const argv = process.argv.slice(2);
if (argv.includes('--http') || process.env.PORT && !argv.includes('--stdio')) http(+(argv[argv.indexOf('--port') + 1]) || +process.env.PORT || 8787);
else stdio();
