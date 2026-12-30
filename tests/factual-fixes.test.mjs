// Regression checks for the factual fixes: pack markup, exam claims, and translation identifiers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listCourses, buildPack, loadCourse, LANGS } from '../mcp/content.mjs';
import { stripHtml } from '../mcp/pack-core.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const courses = listCourses();

test('stripHtml removes markup and keeps technical angle brackets', () => {
  assert.equal(stripHtml('kernel<<<grid, block, shmem, stream>>>(args)'), 'kernel<<<grid, block, shmem, stream>>>(args)');
  assert.equal(stripHtml('nvidia-smi -pl <watts>'), 'nvidia-smi -pl <watts>');
  assert.equal(stripHtml('vllm serve <model> --tensor-parallel-size 8'), 'vllm serve <model> --tensor-parallel-size 8');
  assert.equal(stripHtml('Tier III: <b>no downtime</b>'), 'Tier III: no downtime');
  assert.equal(stripHtml('a &lt; b'), 'a < b');
});

test('packs keep HIP launch syntax, power-limit placeholder and model placeholder', () => {
  for (const lang of LANGS) {
    const rocm = buildPack('rocm', lang, { courses });
    const hip = rocm.questions.find(q => q.id === 'q1h4j0rs');
    assert.ok(hip, lang + ' has q1h4j0rs');
    const hipBlob = hip.question + ' ' + hip.options.join(' ') + ' ' + hip.explanation + ' ' + (hip.optionsEn || []).join(' ');
    assert.match(hipBlob, /kernel<<<grid, block, shmem, stream>>>\(args\)/, lang + ' HIP pack');
    const aiio = buildPack('aiio', lang, { courses });
    const pl = aiio.questions.find(q => q.id === 'q17zsrie');
    assert.match(pl.options.join(' ') + ' ' + pl.explanation + ' ' + (pl.optionsEn || []).join(' '), /nvidia-smi -pl </, lang + ' power limit');
    const rocmp = buildPack('rocmp', lang, { courses });
    const model = rocmp.questions.find(q => q.id === 'q1fiip6');
    assert.match(model.options.join(' ') + ' ' + (model.optionsEn || []).join(' '), /<model>/, lang + ' model placeholder');
  }
});

test('pack text matches its source after markup removal', () => {
  for (const course of Object.keys(courses)) {
    for (const lang of LANGS) {
      const raw = loadCourse(course, lang, { courses });
      const pack = buildPack(course, lang, { courses });
      const byId = new Map(pack.questions.map(q => [q.id, q]));
      for (const x of raw.Q) {
        const id = 'q' + (awaitHash(x.key));
        const q = byId.get(id);
        assert.ok(q, course + '/' + lang + ' missing ' + id);
        assert.equal(q.question, stripHtml(x.text), course + '/' + lang + ' ' + id + ' stem');
        assert.equal(q.explanation, stripHtml(x.ex), course + '/' + lang + ' ' + id + ' explanation');
        const packed = new Set(q.options);
        for (const opt of x.opts) assert.ok(packed.has(stripHtml(opt)), course + '/' + lang + ' ' + id + ' option');
      }
      if (raw.LESSONS) {
        for (const [topic, paras] of Object.entries(raw.LESSONS)) {
          const src = (Array.isArray(paras) ? paras : [paras]).map(stripHtml);
          assert.deepEqual(pack.lessons[topic], src, course + '/' + lang + ' lesson ' + topic);
        }
      }
    }
  }
});

function awaitHash(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

const CHANGED = {
  asgf: ['qpdxrf8', 'q1kbc92i', 'q1i3pgxz', 'q1852hwg'],
  agentic: ['q17d70x9', 'q1hi8jis', 'q155ktfu', 'qyfz5yx', 'q1jmjo6q'],
  aiio: ['q1y0dyvj', 'q17zsrie'],
  amad: ['q1nj2673', 'q5e012t', 'q1g4q1xd', 'qenfwbu', 'q1ugxbz9', 'q1ehx2fm', 'qddtm4a'],
  rocm: ['q1trxt7x', 'q1ospz51', 'q1h4j0rs'],
  rocmp: ['q1fiip6', 'q1ln4pb8'],
};

function tokens(text) {
  const s = String(text);
  const out = new Set();
  for (const m of s.matchAll(/\$?\d[\d.,]*/g)) out.add(m[0].replace(/[.,]$/, ''));
  for (const m of s.matchAll(/--[A-Za-z0-9-]+/g)) out.add(m[0]);
  for (const m of s.matchAll(/\b(?:nvidia-smi|hipLaunchKernelGGL|nvidia\.com\/gpu|WWW-Authenticate|Authorization|NeMo Curator|NeMo Agent Toolkit|NeMo Relay|NeMo Fabric|NeMo Helix)\b/g)) out.add(m[0]);
  for (const m of s.matchAll(/kernel<<<[^>]+>>>\(args\)/g)) out.add(m[0]);
  for (const m of s.matchAll(/\/dev\/(?:kfd|dri)/g)) out.add(m[0]);
  const arrows = (s.match(/→/g) || []).length;
  if (arrows) out.add('arrows:' + arrows);
  return out;
}

function digits(s) {
  return String(s).replace(/[^\d]/g, '');
}

function assertTokens(label, src, dst) {
  const dstDigits = digits(dst);
  for (const tok of tokens(src)) {
    if (tok.startsWith('arrows:')) {
      const n = Number(tok.slice(7));
      const got = (dst.match(/→/g) || []).length;
      assert.ok(got >= n, `${label} lost arrows ${got} < ${n}`);
    } else if (/^\$?\d/.test(tok)) {
      assert.ok(dstDigits.includes(digits(tok)), `${label} missing number ${tok}`);
    } else {
      assert.ok(dst.includes(tok), `${label} missing ${tok}`);
    }
  }
}

test('changed items keep English numbers, commands, flags and identifiers in every translation', () => {
  for (const [course, ids] of Object.entries(CHANGED)) {
    const en = buildPack(course, 'en', { courses });
    for (const lang of LANGS) {
      if (lang === 'en') continue;
      const pack = buildPack(course, lang, { courses });
      for (const id of ids) {
        const a = en.questions.find(q => q.id === id);
        const b = pack.questions.find(q => q.id === id);
        assert.ok(a && b, course + ' ' + id + ' ' + lang);
        const src = [a.question, ...a.options, a.explanation].join('\n');
        const dst = [b.question, ...b.options, b.explanation, b.questionEn || '', ...(b.optionsEn || [])].join('\n');
        assertTokens(`${course}/${lang}/${id}`, src, dst);
      }
    }
  }
  const lessonIds = { asgf: ['1.3', '6.1'], agentic: ['7.4'] };
  for (const [course, topics] of Object.entries(lessonIds)) {
    const en = buildPack(course, 'en', { courses });
    for (const lang of LANGS) {
      if (lang === 'en') continue;
      const pack = buildPack(course, lang, { courses });
      for (const topic of topics) {
        assertTokens(`${course}/${lang}/lesson:${topic}`, (en.lessons[topic] || []).join('\n'), (pack.lessons[topic] || []).join('\n'));
      }
    }
  }
});

test('exam claims are labeled as ASG Academy settings and retakes are not stated', () => {
  const files = ['course.js', 'app.js', 'mcp/tutor-text.mjs', 'mcp/server.mjs', 'mcp/pack-core.mjs', 'index.html', 'site-lang.js',
    'lang/en.js', 'lang/es.js', 'lang/vi.js', 'lang/pt.js', 'lang/ar.js', 'lang/id.js'];
  const blob = files.map(f => readFileSync(join(ROOT, f), 'utf8')).join('\n');
  assert.doesNotMatch(blob, /пересдачи разрешены|retakes allowed|se permiten reintentos|retestes permitidos|pengulangan diizinkan/);
  assert.doesNotMatch(blob, /ты готов к настоящему экзамену\. Закрепи|you're ready for the real exam|Ready for the \{0\} exam|Next step: the real exam/);
  assert.match(blob, /AMD does not publish its question count or pass mark/);
  assert.match(blob, /70% here is an unofficial ASG Academy guide/);
  const amd = buildPack('rocm', 'en', { courses });
  assert.match(amd.course.exam.passingScoreNote, /ASG Academy/);
  assert.match(amd.course.exam.passingScoreNote, /AMD does not publish/);
  const nv = buildPack('aiio', 'en', { courses });
  assert.match(nv.course.exam.passingScoreNote, /ASG Academy/);
  assert.match(nv.course.exam.passingScoreNote, /unofficial/);
});

test('Vietnamese fallback shows the English question together and leaves other questions in Vietnamese', () => {
  const en = buildPack('rocmp', 'en', { courses }).questions.find(q => q.id === 'qe007il');
  const vi = buildPack('rocmp', 'vi', { courses }).questions.find(q => q.id === 'qe007il');
  assert.equal(vi.question, en.question);
  assert.deepEqual([...vi.options].sort(), [...en.options].sort());
  assert.equal(vi.explanation, en.explanation);
  const kept = buildPack('rocmp', 'vi', { courses }).questions.find(q => q.id === 'q1ln4pb8');
  assert.match(kept.question, /Theo tài liệu vLLM/);
  assert.match(kept.options.join(' '), /--max-num-batched-tokens/);
  const power = buildPack('asgf', 'vi', { courses }).questions.find(q => q.id === 'q1i3pgxz');
  const powerEn = buildPack('asgf', 'en', { courses }).questions.find(q => q.id === 'q1i3pgxz');
  assert.equal(power.question, powerEn.question);
  // The restored Vietnamese rack question still has a garbled stem and a garbled distractor, so it is shown in English.
  const rack = buildPack('asgf', 'vi', { courses }).questions.find(q => q.id === 'qpdxrf8');
  const rackEn = buildPack('asgf', 'en', { courses }).questions.find(q => q.id === 'qpdxrf8');
  assert.equal(rack.question, rackEn.question);
  const pay = buildPack('agentic', 'vi', { courses }).questions.find(q => q.id === 'q155ktfu');
  const payEn = buildPack('agentic', 'en', { courses }).questions.find(q => q.id === 'q155ktfu');
  assert.equal(pay.explanation, payEn.explanation);
});

test('Vietnamese questions shown in English keep the English correct answer', () => {
  for (const course of Object.keys(courses)) {
    const vi = buildPack(course, 'vi', { courses }).questions;
    const en = new Map(buildPack(course, 'en', { courses }).questions.map(q => [q.id, q]));
    for (const q of vi) {
      const e = en.get(q.id);
      if (!e || q.question !== e.question || q.explanation !== e.explanation) continue;
      assert.equal(q.options['ABCD'.indexOf(q.answer)], e.options['ABCD'.indexOf(e.answer)], course + ' ' + q.id + ' correct answer');
    }
  }
});

test('wrong keys now agree with the corrected explanations', () => {
  const asgf = buildPack('asgf', 'en', { courses }).questions.find(q => q.id === 'qpdxrf8');
  const keyed = asgf.options['ABCD'.indexOf(asgf.answer)];
  assert.match(keyed, /14 kW/);
  assert.match(asgf.explanation, /14 kW/);
  assert.doesNotMatch(asgf.options.join(' '), /one node per rack and after checks/i);
  const ag = buildPack('agentic', 'en', { courses });
  const q = ag.questions.find(x => x.id === 'q17d70x9');
  const order = q.options['ABCD'.indexOf(q.answer)];
  assert.match(order, /DIR/);
  assert.match(order, /automatic entry of the issuer in its register/);
  const lesson = (ag.lessons['7.4'] || []).join(' ');
  assert.match(lesson, /structurer/);
  assert.match(lesson, /automatically enters the CNAD register/);
});
