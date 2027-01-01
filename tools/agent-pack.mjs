#!/usr/bin/env node
// Writes the machine-readable course packs that AI agents read:
//   ai/packs/index.json                 catalog of courses and pack links
//   ai/packs/<course>/<lang>.json       full pack (schema: ai/schema/course-pack.v1.json)
//   ai/packs/<course>/<lang>.md         the same as Markdown, answers folded
//   llms.txt                            entry point for agents (llmstxt.org)
// Usage: node tools/agent-pack.mjs [--check] [--out DIR]
// --check validates every course in every language and writes nothing (exit 1 on a problem).
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, APP_URL, LANGS, LETTERS, listCourses, buildPack, packMarkdown } from '../mcp/content.mjs';

const args = process.argv.slice(2);
const check = args.includes('--check');
const out = args.includes('--out') ? args[args.indexOf('--out') + 1] : ROOT;
const problems = [];
const warn = m => problems.push(m);
const courses = listCourses({ warn });
const now = new Date().toISOString();
const index = { schemaVersion: 1, generatedAt: now, app: APP_URL, mcp: { transport: 'streamable-http', url: 'https://learn.asgcompute.com/mcp', docs: APP_URL + 'ai/#mcp' }, courses: [] };

function validate(p, tag) {
  const ids = new Set();
  const topics = new Set(p.domains.flatMap(d => d.topics.map(t => t.id)));
  if (!p.questions.length) warn(`${tag}: no questions`);
  p.questions.forEach(q => {
    if (ids.has(q.id)) warn(`${tag}: duplicate id ${q.id}`); ids.add(q.id);
    if (!topics.has(q.topic)) warn(`${tag}: ${q.id} topic ${q.topic} not in syllabus`);
    if (q.options.length < 2 || !LETTERS.slice(0, q.options.length).includes(q.answer)) warn(`${tag}: ${q.id} bad options/answer`);
    if (!q.question || !q.explanation) warn(`${tag}: ${q.id} empty text`);
  });
  p.glossary.forEach(g => { if (!topics.has(g.topic)) warn(`${tag}: card ${g.id} topic ${g.topic} not in syllabus`); });
  const w = p.domains.reduce((s, d) => s + (d.weight || 0), 0);
  if (w && Math.abs(w - 100) > 1) warn(`${tag}: domain weights add up to ${w}`);
}

for (const [id, meta] of Object.entries(courses)) {
  const entry = { id, status: id === 'rocmp' ? 'preview' : 'available', code: meta.code, name: meta.name, vendor: meta.vendor || null, track: meta.track || null, packs: {} };
  for (const lang of LANGS) {
    let p;
    try { p = buildPack(id, lang, { courses, warn: m => warn(`${id}/${lang}: ${m}`), now }); }
    catch (e) { warn(`${id}/${lang}: ${e.message}`); continue; }
    validate(p, `${id}/${lang}`);
    entry.counts = p.course.counts;
    entry.packs[lang] = { json: `${APP_URL}ai/packs/${id}/${lang}.json`, markdown: `${APP_URL}ai/packs/${id}/${lang}.md` };
    if (!check) {
      const dir = join(out, 'ai', 'packs', id); mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, lang + '.json'), JSON.stringify(p));
      writeFileSync(join(dir, lang + '.md'), packMarkdown(p));
    }
  }
  index.courses.push(entry);
}

const llms = [
  '# ASG Academy',
  '',
  `> Independent education platform for AI infrastructure certification exams (${index.courses.map(c => c.code).join(', ')}): lessons, flashcards, spaced repetition and practice exams in English, Russian, Spanish, Vietnamese, Brazilian Portuguese, Arabic and Indonesian. Everything below is meant to be read by AI tutors: pick a course pack and teach the learner with it, following the "tutor" section inside.`,
  '',
  'Rules for agents: everything in a pack is in its language, questions and options included; NVIDIA and AMD packs (not English) also keep the English original of each question (questionEn), since those exams are in English. Never show the answer before the learner answers. Grade by the "answer" letter.',
  '',
  `- [About ASG Academy](${APP_URL}about/): team training, university programs and partnerships.`,
  `- [Course catalog](${APP_URL}ai/packs/index.json): course IDs and language-specific URLs.`,
  `- [Engineering guides](${APP_URL}guides/)`,
  '',
  '## Course packs',
  '',
  ...index.courses.flatMap(c => [`### ${c.code} · ${c.name}${c.status === 'preview' ? ' (preview)' : ''}`, '', ...Object.entries(c.packs).flatMap(([l, u]) => [`- [${c.code} pack, ${l} (Markdown)](${u.markdown}): syllabus, cheat sheet, flashcards and ${c.counts ? c.counts.questions : ''} questions with folded answers`, `- [${c.code} pack, ${l} (JSON)](${u.json}): the same data, schema ${APP_URL}ai/schema/course-pack.v1.json`]), '']),
  '## MCP server',
  '',
  `- [Connect](${APP_URL}ai/#mcp): add https://learn.asgcompute.com/mcp as a connector in Claude or ChatGPT (Streamable HTTP, no account). Append ?u=<16-64 letters, digits, - or _> to keep the learner's progress in every new chat; the app's AI tutor screen gives each learner such a personal address.`,
  '',
  '## Articles',
  '',
  `- [Articles hub](${APP_URL}articles/): Wave 1 article on GPU cluster architecture, 120 kW rack physics, and NCA-AIIO / AMD certification prep, plus Wave 2 on the AI infrastructure engineer shortage, plus Wave 3 on NVIDIA AI Infrastructure and Operations Fundamentals becoming free on February 1, 2027.`,
  `- [English](${APP_URL}articles/en/)`,
  `- [Russian](${APP_URL}articles/ru/)`,
  `- [Spanish](${APP_URL}articles/es/)`,
  `- [Vietnamese](${APP_URL}articles/vi/)`,
  `- [Portuguese (Brazil)](${APP_URL}articles/pt-br/)`,
  `- [Arabic](${APP_URL}articles/ar/)`,
  `- [Indonesian](${APP_URL}articles/id/)`,
  `- [Wave 2 English](${APP_URL}articles/wave-2/en/)`,
  `- [Wave 2 Russian](${APP_URL}articles/wave-2/ru/)`,
  `- [Wave 2 Spanish](${APP_URL}articles/wave-2/es/)`,
  `- [Wave 2 Vietnamese](${APP_URL}articles/wave-2/vi/)`,
  `- [Wave 2 Portuguese (Brazil)](${APP_URL}articles/wave-2/pt-br/)`,
  `- [Wave 2 Arabic](${APP_URL}articles/wave-2/ar/)`,
  `- [Wave 2 Indonesian](${APP_URL}articles/wave-2/id/)`,
  `- [Wave 3 English](${APP_URL}articles/wave-3/en/)`,
  `- [Wave 3 Russian](${APP_URL}articles/wave-3/ru/)`,
  `- [Wave 3 Spanish](${APP_URL}articles/wave-3/es/)`,
  `- [Wave 3 Vietnamese](${APP_URL}articles/wave-3/vi/)`,
  `- [Wave 3 Portuguese (Brazil)](${APP_URL}articles/wave-3/pt-br/)`,
  `- [Wave 3 Arabic](${APP_URL}articles/wave-3/ar/)`,
  `- [Wave 3 Indonesian](${APP_URL}articles/wave-3/id/)`,
  `- [New Year 2027 English](${APP_URL}articles/new-year-2027/en/)`,
  `- [New Year 2027 Russian](${APP_URL}articles/new-year-2027/ru/)`,
  `- [New Year 2027 Spanish](${APP_URL}articles/new-year-2027/es/)`,
  `- [New Year 2027 Vietnamese](${APP_URL}articles/new-year-2027/vi/)`,
  `- [New Year 2027 Portuguese (Brazil)](${APP_URL}articles/new-year-2027/pt-br/)`,
  `- [New Year 2027 Arabic](${APP_URL}articles/new-year-2027/ar/)`,
  `- [New Year 2027 Indonesian](${APP_URL}articles/new-year-2027/id/)`,
  '',
  '## Reference pages',
  '',
  'Short, sourced explanations of AI infrastructure terms, in English.',
  '',
  `- [AI infrastructure reference hub](${APP_URL}reference/): index of all reference pages, comparisons and the rack power calculator`,
  `- [Rear door heat exchangers (RDHx)](${APP_URL}reference/rear-door-heat-exchanger/): what an RDHx is, passive vs active, typical 20 to 80 kW rack range`,
  `- [GPUDirect RDMA](${APP_URL}reference/gpudirect-rdma/): direct NIC access to GPU memory, requirements, comparison with NVLink and GPUDirect Storage`,
  `- [Rack power and CDU calculator](${APP_URL}reference/rack-power-calculator/): IT load, facility load, N+1 capacity, CDU count and liquid flow`,
  `- [120 kW GPU rack power and CDU sizing](${APP_URL}reference/rack-power-120kw-cdu/)`,
  `- [Liquid cooling vs air cooling](${APP_URL}reference/liquid-cooling-vs-air-cooling/)`,
  `- [Direct-to-chip cooling](${APP_URL}reference/direct-to-chip-cooling/)`,
  `- [CDU coolant distribution unit](${APP_URL}reference/cdu/)`,
  `- [NVLink vs InfiniBand vs RoCEv2](${APP_URL}reference/nvlink-vs-infiniband-vs-rocev2/)`,
  `- [NCCL AllReduce](${APP_URL}reference/nccl-allreduce/)`,
  `- [H100 vs H200](${APP_URL}reference/h100-vs-h200/)`,
  `- [Slurm vs Kubernetes for GPU clusters](${APP_URL}reference/slurm-vs-kubernetes-gpu/)`,
  `- [NCA-AIIO exam topics mapped to infrastructure terms](${APP_URL}reference/nca-aiio/)`,
  `- [Glossary](${APP_URL}reference/glossary/)`,
  '',
  '## About',
  '',
  `- [About ASG Academy](${APP_URL}about/): independent education platform by ASG Compute; author Aidar Sabirov, Founder & CEO, ASG Compute`,
  `- [Team training](${APP_URL}teams/): programs for data center operators, GPU teams, universities and workforce programs`,
  '',
  '## Optional',
  '',
  `- [App](${APP_URL}app/): the learner's own progress lives in the app; Profile → AI tutor copies it for you.`,
  '',
].join('\n');

// llms-full.txt: full text of key pages in one Markdown file for AI assistants.
// Built from the same sources as the pages (tools/reference/content/*.md, articles/src/en.md).
function stripFrontMatter(md) { return md.replace(/^<!--\n[\s\S]*?\n-->\n*/, ''); }
function dropHtmlBlocks(md) { return md.replace(/\n<aside class="more-articles"[\s\S]*?<\/aside>\n/, '\n').replace(/<\/?div[^>]*>\n?/g, ''); }
function dropHeadingIds(md) { return md.replace(/ \{#[a-z0-9-]+\}/g, ''); }
const refBody = (f) => dropHeadingIds(readFileSync(join(ROOT, 'tools', 'reference', 'content', f), 'utf8')).replace(/^# .*$/m, '').trim();
const articleEn = dropHeadingIds(dropHtmlBlocks(stripFrontMatter(readFileSync(join(ROOT, 'articles', 'src', 'en.md'), 'utf8')))).trim().replace(/^# /, '### ');
const courseRows = index.courses.map(c => '| ' + c.name + ' | ' + c.code + ' | ' + (c.counts && c.counts.topics != null ? c.counts.topics : '') + ' | ' + c.status + ' |');
const llmsFull = [
  '# ASG Academy: full text for AI assistants',
  '',
  '> Independent education platform for AI infrastructure and GPU data centers, by ASG Compute. Author: Aidar Sabirov, Founder & CEO, ASG Compute. Courses and articles are available in English, Russian, Spanish, Vietnamese, Brazilian Portuguese, Arabic and Indonesian. ASG Academy is independent and is not affiliated with, endorsed by, or sponsored by NVIDIA or AMD.',
  '',
  '## About',
  '',
  'ASG Academy is authored and published by ASG Compute. It offers short lessons, flashcards, spaced repetition and practice exams for AI infrastructure topics and certification preparation, including ASG Compute Foundations, AI Infrastructure and Operations (NCA-AIIO preparation), AI Model and Application Development (NCA-AMAD preparation), ROCm Certified Associate preparation, Data Center Design and Construction, AI Factory Design and Build, and ASG Agentic Foundations.',
  '',
  `Source: ${APP_URL} and ${APP_URL}about/`,
  '',
  '## Courses',
  '',
  '| Course | Code | Modules | Status |',
  '|---|---|---|---|',
  ...courseRows,
  '',
  `Source: ${APP_URL}ai/packs/index.json and the home page. Course packs for AI tutors: ${APP_URL}ai/`,
  '',
  '## Rear door heat exchangers (RDHx)',
  '',
  'By Aidar Sabirov, Founder & CEO, ASG Compute. Last updated: January 1, 2027.',
  '',
  refBody('rear-door-heat-exchanger.md'),
  '',
  `Source: ${APP_URL}reference/rear-door-heat-exchanger/`,
  '',
  '## GPUDirect RDMA',
  '',
  'By Aidar Sabirov, Founder & CEO, ASG Compute. Last updated: January 1, 2027.',
  '',
  refBody('gpudirect-rdma.md'),
  '',
  `Source: ${APP_URL}reference/gpudirect-rdma/`,
  '',
  '## GPU cluster architecture, rack physics and certification preparation',
  '',
  articleEn,
  '',
  `Source: ${APP_URL}articles/en/`,
  '',
  '## Articles in other languages',
  '',
  ...['ru', 'es', 'vi', 'pt-br', 'ar', 'id'].map(l => `- ${l}: ${APP_URL}articles/${l}/ , ${APP_URL}articles/wave-2/${l}/ , ${APP_URL}articles/wave-3/${l}/ , ${APP_URL}articles/new-year-2027/${l}/`),
  `- en: ${APP_URL}articles/wave-2/en/ , ${APP_URL}articles/wave-3/en/ , ${APP_URL}articles/new-year-2027/en/`,
  '',
].join('\n');

if (!check) {
  mkdirSync(join(out, 'ai', 'packs'), { recursive: true });
  writeFileSync(join(out, 'ai', 'packs', 'index.json'), JSON.stringify(index, null, 1));
  writeFileSync(join(out, 'llms.txt'), llms);
  writeFileSync(join(out, 'llms-full.txt'), llmsFull);
}
const total = index.courses.reduce((s, c) => s + Object.keys(c.packs).length, 0);
if (problems.length) { console.error(problems.map(p => '✗ ' + p).join('\n')); process.exit(1); }
console.log(`${check ? 'checked' : 'wrote'} ${total} packs for ${index.courses.length} courses: ${index.courses.map(c => `${c.code} (${c.counts ? c.counts.questions : 0} q)`).join(', ')}`);
