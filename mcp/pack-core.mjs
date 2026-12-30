// Pure pack builder shared by Node (mcp/content.mjs) and the browser (agent.js imports it). No Node APIs here.
import { TUTOR } from './tutor-text.mjs';
// Hosted MCP server: one address to add as a connector in Claude, ChatGPT and other assistants.
export const MCP_URL = 'https://learn.asgcompute.com/mcp';

export const APP_URL = 'https://learn.asgcompute.com/';
export const SCHEMA_VERSION = 1;
// Same hash the app uses for progress ids, so ids match between the app, the packs and the MCP server.
export const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
// Strip real markup only. A blanket /<[^>]+>/ also deletes technical text such as
// kernel<<<grid, block, shmem, stream>>>(args), nvidia-smi -pl <watts> and vllm serve <model>.
const HTML_TAG = /<\/?(?:a|b|i|u|em|strong|code|br|span|sub|sup|small|p|div|ul|ol|li|pre|blockquote)(?:\s[^>]*)?\/?>/gi;
export const stripHtml = s => String(s == null ? '' : s).replace(HTML_TAG, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

// Options are stored correct-first; packs shuffle them with a fixed seed per question so the answer is not always "A".
function seeded(seed) { let x = parseInt(seed, 36) || 1; return () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }; }
function order(n, id) { const r = seeded(id), a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export const LETTERS = 'ABCDEFGH';
const CORP = { NVIDIA: 'NVIDIA Corporation', AMD: 'Advanced Micro Devices, Inc.' };

function videosOf(V) {
  if (!V) return null;
  const item = v => (Array.isArray(v) ? { title: stripHtml(v[2]), url: v[1], length: v[3] ? stripHtml(v[3]) : undefined } : { title: stripHtml(v.t), url: v.u, channel: v.ch ? stripHtml(v.ch) : undefined, length: v.len ? stripHtml(v.len) : undefined });
  const out = { courses: (V.courses || []).map(item), prep: (V.prep || []).map(item), byDomain: {}, byTopic: {} };
  Object.entries(V.domain || {}).forEach(([d, list]) => { out.byDomain[d] = (list || []).map(item); });
  Object.entries(V.topic || {}).forEach(([t, o]) => {
    out.byTopic[t] = { search: o.q ? 'https://www.youtube.com/results?search_query=' + encodeURIComponent(o.q) : undefined, videos: (o.v || []).map(item) };
  });
  return out;
}

// raw = the course globals { Q, G, DOMAINS, TOPICS, NOTES, BASICS, COURSE_UI, VIDEOS }, as the browser or the Node loader sees them.
export function packFromRaw(raw, meta, course, lang, opts = {}) {
  const T = TUTOR[lang] || TUTOR.en;
  const topicIds = Object.keys(raw.TOPICS);
  const dom = t => 'd' + String(t).split('.')[0];
  const questions = raw.Q.map(x => {
    const id = 'q' + hash(x.key);
    const ord = order(x.opts.length, id);
    const options = ord.map(i => stripHtml(x.opts[i]));
    const optionsEn = ord.map(i => x.okeys[i]);
    const q = { id, topic: x.t, domain: x.d || dom(x.t), question: stripHtml(x.text), options, answer: LETTERS[ord.indexOf(0)], explanation: stripHtml(x.ex) };
    // Exam-language copy only for courses whose exam is in English; courses with qlang 'all' are taught fully in the learner's language.
    if (meta.qlang !== 'all') {
      if (x.orig && x.orig !== x.text) q.questionEn = x.orig;
      if (optionsEn.some((o, i) => o !== options[i])) q.optionsEn = optionsEn;
    }
    return q;
  });
  const glossary = raw.G.map(g => ({ id: 'g' + hash(g[3]), topic: g[0], domain: dom(g[0]), term: stripHtml(g[1]), definition: stripHtml(g[2]), ...(g[3] !== g[1] && meta.qlang !== 'all' ? { termOriginal: g[3] } : {}) }));
  const domains = Object.entries(raw.DOMAINS).map(([id, d]) => ({
    // Official domain names are English; a Russian learner gets the Russian name, with the official one kept beside it.
    id, name: lang === 'ru' && d.ru && !/[А-Яа-яЁё]/.test(d.name) ? stripHtml(d.ru) : stripHtml(d.name), ...(lang === 'ru' && d.ru && !/[А-Яа-яЁё]/.test(d.name) ? { officialName: stripHtml(d.name) } : {}), short: d.ru ? stripHtml(d.ru) : undefined, weight: d.w, examQuestions: d.exam,
    topics: topicIds.filter(t => dom(t) === id).map(t => ({ id: t, title: stripHtml(raw.TOPICS[t]), questions: questions.filter(q => q.topic === t).length, cards: glossary.filter(g => g.topic === t).length })),
  }));
  const notes = {};
  Object.entries(raw.NOTES).forEach(([d, list]) => { notes[d] = (list || []).map(n => ({ heading: stripHtml(n[0]), points: (n[1] || []).map(stripHtml) })); });
  const exam = meta.exam || {};
  const vendor = meta.vendor === undefined ? (/^NC[AP]-/.test(meta.code) ? 'NVIDIA' : null) : meta.vendor;
  return {
    $schema: APP_URL + 'ai/schema/course-pack.v1.json',
    schemaVersion: SCHEMA_VERSION,
    generatedAt: opts.now || new Date().toISOString(),
    app: { name: 'ASG Academy', url: APP_URL, mcp: MCP_URL, mcpSetup: APP_URL + 'ai/#mcp' },
    course: {
      id: course, code: meta.code, name: meta.name, vendor, track: meta.track || null,
      language: lang, examLanguage: meta.qlang === 'all' ? lang : 'en',
      exam: { questions: exam.n || null, minutes: exam.min || null, passingScore: typeof exam.pass === 'number' ? exam.pass : null, url: exam.url || null, officialCourse: exam.course || null, passingScoreNote: typeof exam.pass === 'number' ? (vendor === 'AMD' ? T.passKnownAmd : T.passKnown).replace('{0}', Math.round(exam.pass * 100)) : T.passNote },
      counts: { domains: domains.length, topics: topicIds.length, questions: questions.length, flashcards: glossary.length },
      disclaimer: T.disclaimer.replace(/\{v\}/g, vendor || 'the exam vendors').replace('{corp}', CORP[vendor] || 'their owners'),
    },
    tutor: { instructions: meta.qlang === 'all' ? T.instructions.replace(T.enClause, T.localClause) : T.instructions, method: T.method, sessionPlan: T.sessionPlan, answerFormat: T.answerFormat },
    domains, notes,
    basics: raw.BASICS.map(b => ({ term: stripHtml(b[0]), definition: stripHtml(b[1]) })),
    ...(raw.LESSONS ? { lessons: Object.fromEntries(Object.entries(raw.LESSONS).map(([t, ps]) => [t, (Array.isArray(ps) ? ps : [ps]).map(stripHtml)])) } : {}),
    glossary, questions,
    videos: videosOf(raw.VIDEOS),
    tips: raw.COURSE_UI && raw.COURSE_UI.tips ? raw.COURSE_UI.tips.map(stripHtml) : undefined,
  };
}

// Markdown version of a pack: what an agent reads when it is handed a link or a file.
export function packMarkdown(p, { withQuestions = true } = {}) {
  const T = TUTOR[p.course.language] || TUTOR.en;
  const L = [];
  L.push(`# ${p.course.code} · ${p.course.name}`, '', `> ${T.mdIntro}`, '', `- ${T.labels.app}: ${p.app.url}`, `- ${T.labels.lang}: ${p.course.language} (${T.labels.examLang}: ${p.course.examLanguage === 'en' ? 'English' : p.course.examLanguage})`, `- MCP: ${p.app.mcp} · ${T.mcpLine}`);
  if (p.course.exam.questions) L.push(`- ${T.labels.exam}: ${p.course.exam.questions} ${T.labels.q}, ${p.course.exam.minutes} ${T.labels.min}${p.course.exam.url ? ` · ${p.course.exam.url}` : ''}`);
  L.push(`- ${T.labels.counts}: ${T.labels.topics} ${p.course.counts.topics} · ${T.labels.qs} ${p.course.counts.questions} · ${T.labels.cards} ${p.course.counts.flashcards}`, '');
  L.push(`## ${T.labels.tutor}`, '', p.tutor.instructions, '', ...p.tutor.method.map(m => `- **${m.name}**: ${m.how}`), '', `### ${T.labels.session}`, '', ...p.tutor.sessionPlan.map((s, i) => `${i + 1}. ${s}`), '');
  L.push(`## ${T.labels.syllabus}`, '');
  p.domains.forEach(d => { L.push(`### ${d.id} · ${d.name} (${d.weight}%${d.examQuestions ? ` · ${T.labels.onExam}: ${d.examQuestions}` : ''})`, ''); d.topics.forEach(t => L.push(`- ${t.id} ${t.title}`)); L.push(''); });
  L.push(`## ${T.labels.notes}`, '');
  p.domains.forEach(d => { (p.notes[d.id] || []).forEach(n => { L.push(`### ${d.id} · ${n.heading}`, '', ...n.points.map(x => `- ${x}`), ''); }); });
  if (p.basics.length) { L.push(`## ${T.labels.basics}`, '', ...p.basics.map(b => `- **${b.term}**: ${b.definition}`), ''); }
  L.push(`## ${T.labels.glossary}`, '');
  p.domains.forEach(d => d.topics.forEach(t => { const g = p.glossary.filter(x => x.topic === t.id); if (g.length) L.push(`### ${t.id} ${t.title}`, '', ...g.map(x => `- **${x.term}** (${x.id}): ${x.definition}`), ''); }));
  if (withQuestions) {
    L.push(`## ${T.labels.bank}`, '', T.bankNote, '');
    p.domains.forEach(d => d.topics.forEach(t => {
      const qs = p.questions.filter(q => q.topic === t.id); if (!qs.length) return;
      L.push(`### ${t.id} ${t.title}`, '');
      qs.forEach(q => { L.push(`**${q.id}.** ${q.question}`, '', ...q.options.map((o, i) => `${LETTERS[i]}. ${o}`), '', `<details><summary>${T.labels.answer}</summary>`, '', `${T.labels.answer}: **${q.answer}**. ${q.explanation}`, '', '</details>', ''); });
    }));
  }
  return L.join('\n');
}
