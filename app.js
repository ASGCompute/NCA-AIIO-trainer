(() => {
'use strict';
const $app = document.getElementById('app');
const MIN = 60e3, DAY = 864e5;
const INTERVAL = [0, 10 * MIN, 1 * DAY, 3 * DAY, 7 * DAY, 16 * DAY];
const MAX_HEARTS = 5, HEART_MS = 30 * MIN, NODE_LEVELS = 3, MAX_FREEZES = 2;
// Each course keeps its own progress; NCA-AIIO keeps the original keys, so nothing moves for existing learners.
const LS = 'aiio-path-v2' + CM.ls, LS_OLD = 'aiio-path-v1', LS_EXAM = 'aiio-path-exam-v1' + CM.ls;
// A course can bring its own level names, tips and map ranks (COURSE_UI in its data file).
const CU = typeof COURSE_UI !== 'undefined' ? COURSE_UI : {};
const MILESTONES = [3, 7, 14, 30, 50, 100, 200, 365];
const LEVELS = CU.levels || [
  [0, tr('Один GPU')], [120, tr('PCIe-карта')], [300, tr('NVLink-пара')], [550, tr('Узел DGX')], [900, tr('Стойка')],
  [1350, 'Scalable Unit'], [1900, 'BasePOD'], [2600, 'SuperPOD'], [3500, 'AI Factory'], [4600, tr('Архитектор AI Factory')],
];
// Several vendors and course kinds share one shell: a course without vendor (e.g. data center build) is an independent course
// with a final test instead of a vendor exam. Missing fields keep the original NVIDIA behaviour.
const VENDOR = CM.vendor === undefined ? 'NVIDIA' : CM.vendor;
document.documentElement.dataset.vendor = VENDOR ? VENDOR.toLowerCase() : 'asg';
const PASS = CM.exam && typeof CM.exam.pass === 'number' ? CM.exam.pass : 0.7, PASS_PCT = Math.round(PASS * 100);
const ENG_ONLY = CM.qlang !== 'all';
// Vendor exams are written in English. Learners in every language except English see the questions translated
// (qru/*.js and the language tables) with an EN button for the original wording; English learners see the original.
const XL = LANG !== 'en' && ENG_ONLY;
const TRADEMARK = { NVIDIA: 'NVIDIA, DGX, BlueField, NVLink и другие названия: товарные знаки NVIDIA Corporation.', AMD: 'AMD, Instinct, ROCm и другие названия: товарные знаки Advanced Micro Devices, Inc.' };
const legalLine = () => VENDOR ? tr('Независимая образовательная платформа. Подготовка по открытой программе экзамена {0} {1}.', VENDOR, CM.code) + ' ' + tr(TRADEMARK[VENDOR] || '{0} и названия продуктов: товарные знаки их владельцев.', VENDOR) : tr('Независимый учебный курс. Нормы и стандарты упоминаются для обучения; при проектировании сверяйтесь с действующими редакциями.');
// Exam tab heading: "Practice exam" instead of "Mock exam" (Aidar, 2026-12-29). Only this screen; other uses keep their wording.
const PRACTICE_EXAM_WORD = { en: 'Practice exam', es: 'Examen de práctica', pt: 'Exame de prática', vi: 'Đề thi thử', ar: 'الاختبار التدريبي', id: 'Ujian latihan' };
const examWord = () => (VENDOR ? tr('Пробный экзамен') : tr('Итоговый тест'));
const examTabWord = () => (VENDOR ? (PRACTICE_EXAM_WORD[LANG] || tr('Пробный экзамен')) : tr('Итоговый тест'));

// ── icons ──
const I = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  dc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="8" height="18" rx="1.5"/><rect x="13" y="3" width="8" height="18" rx="1.5"/><path d="M5.5 7h3M5.5 11h3M5.5 15h3M15.5 7h3M15.5 11h3M15.5 15h3" stroke-linecap="round"/></svg>',
  fire: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3.5-1.5 5.2-1.5 7.6 0 1.3.9 2.2 2 2.2 1.6 0 2.3-1.6 1.8-3.7C17 10 19 12.8 19 15.5 19 19.6 15.9 22 12 22s-7-2.4-7-6.4C5 10.7 9.8 8.3 12 2z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 2 4 13.5h6.5L9.5 22 20 9.5h-6.6L13.5 2z"/></svg>',
  gem: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 3h11L22 9l-10 12L2 9zm1 2-2.4 3.5h3.6L10 5zm4.3 0-1.4 3.5h3.2L12.2 5zm4.4 0 1.3 3.5h3.6L16.7 5zM5 10.5l5.7 6.8-2.3-6.8zm5.5 0L12 15.6l1.5-5.1zm5.1 0-2.3 6.8 5.7-6.8z"/></svg>',
  ice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7.5a5 5 0 0 1 10 0V10h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1zm2 0h6V7.5a3 3 0 0 0-6 0V10z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5 10-11"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2.5 11h2.5v9h5v-6h4v6h5v-9h2.5z"/></svg>',
  dumbbell: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9h2V7h3v10H5v-2H3zm18 0h-2V7h-3v10h3v-2h2zM9 11h6v2H9z"/></svg>',
  exam: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5zM7 12h10v2H7zm0 4h7v2H7z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4.5"/><path d="M3 21c.8-4.4 4.4-7 9-7s8.2 2.6 9 7z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v2h4v3a5 5 0 0 1-4.6 5A5 5 0 0 1 13 15.9V19h4v2H7v-2h4v-3.1A5 5 0 0 1 7.6 13 5 5 0 0 1 3 8V5h4zm10 4v4a3 3 0 0 0 2-3V7zM5 7v1a3 3 0 0 0 2 3V7z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5a.5.5 0 0 0 0 1H20v3H6.5A2.5 2.5 0 0 1 4 19.5z"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 3h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM3 7h1.5v12.5H17V21H4.5A1.5 1.5 0 0 1 3 19.5z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
  chip: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 2h2v2h2V2h2v2h1a3 3 0 0 1 3 3v1h2v2h-2v2h2v2h-2v2h2v2h-2v1a3 3 0 0 1-3 3h-1v2h-2v-2h-2v2H9v-2H8a3 3 0 0 1-3-3v-1H3v-2h2v-2H3v-2h2V8H3V6h2V7a3 3 0 0 1 3-3h1zm0 6v8h6V8z"/></svg>',
  chest: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1H4zm0 3h7v2h2v-2h7v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>',
  quest: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h11l3 3v15H5zm3 6v2h8V9zm0 4v2h8v-2zm0 4v2h5v-2z"/></svg>',
  shop: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16l1.5 5a3 3 0 0 1-5.5 1.8A3 3 0 0 1 12 12a3 3 0 0 1-4-1.2A3 3 0 0 1 2.5 9zm1 9.5c1.2.6 2.6.6 3.8 0 1 .6 2.1.8 3.2.6 1 .2 2.2 0 3.2-.6 1.2.6 2.6.6 3.8 0V20H5z"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a6 6 0 0 1 6 6v4l2 4H4l2-4V8a6 6 0 0 1 6-6zm-2.5 16h5a2.5 2.5 0 0 1-5 0z"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9h4l5-4v14l-5-4H3zm13.5-1.5a6 6 0 0 1 0 9l-1.4-1.4a4 4 0 0 0 0-6.2zM19 5a9.5 9.5 0 0 1 0 14l-1.4-1.4a7.5 7.5 0 0 0 0-11.2z"/></svg>',
};

I.gear = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
I.cal = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h3v3H8z" fill="currentColor" stroke="none"/></svg>';
I.cube = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7z"/><path d="M3.5 7 12 11.5 20.5 7M12 11.5v10"/></svg>';

// ── mascot "Тензор" ──
// Concept 7 front view (0 degrees, symmetrical) body: transparent WebP of the anodized cube (icons/tensor-body.webp); the screen faces and the antenna ball are live SVG on top.
// One drawing, many faces: CSS shows the face of the state. Friendly by default; it gets stern only when the learner
// skips days or the data center sits idle or overheats (overdue reviews). lv 0-3 = how warm the friendly face is,
// it grows with progress (blush, then sparkles, then a glowing screen). 'sad' is kept as an alias of 'support'.
const MASCOT_STATES = ['idle', 'happy', 'cheer', 'proud', 'think', 'support', 'worried', 'angry', 'sleep'];
function mascot(state = 'idle', size = 96, lv = 0) {
  if (state === 'sad') state = 'support';
  if (!MASCOT_STATES.includes(state)) state = 'idle';
  const E = '#FFA067', star = (x, y, r = 7.5) => { const q = r * .27; return `M${x} ${y - r} L${x + q} ${y - q} L${x + r} ${y} L${x + q} ${y + q} L${x} ${y + r} L${x - q} ${y + q} L${x - r} ${y} L${x - q} ${y - q}Z`; };
  return `<svg class="mascot ${state} lv${Math.max(0, Math.min(3, lv | 0))}" width="${size}" height="${Math.round(size * 1.1)}" viewBox="0 0 120 132" aria-hidden="true">
    <ellipse class="shadow" cx="60" cy="126" rx="34" ry="4.5" fill="#000" opacity=".45"/>
    <g class="body-g">
      <image class="body" href="icons/tensor-body.webp" x="5.89" y="3" width="108.23" height="126" preserveAspectRatio="xMidYMid meet"/>
      <g class="steam" fill="#c9c9c9"><circle cx="15" cy="24" r="5"/><circle cx="9" cy="15" r="3.5"/><circle cx="105" cy="24" r="5"/><circle cx="111" cy="15" r="3.5"/></g>
      <circle class="ant halo" cx="60" cy="9.68" r="9.4" fill="#FF6A13" opacity=".22"/>
      <circle class="ant ball" cx="60" cy="9.68" r="5.5" fill="#FF6A13"/>
      <ellipse class="ball-hi" cx="58.1" cy="7.78" rx="1.9" ry="1.35" fill="#fff" opacity=".42" transform="rotate(-30 58.1 7.78)"/>
      <g class="face-g" transform="translate(-1.55 3.01) scale(1.024)"><rect class="screen" x="30" y="32" width="60" height="42" rx="11" fill="none" stroke="none" stroke-width="2.4"/>
      <rect class="tint" x="31" y="33" width="58" height="40" rx="10" fill="#ff2d2d" opacity="0"/>
      <g class="blush" fill="#ff6f8a"><ellipse cx="37" cy="64" rx="4.5" ry="2.4"/><ellipse cx="83" cy="64" rx="4.5" ry="2.4"/></g>
      <g class="f f-idle"><ellipse class="eye" cx="46" cy="52" rx="6" ry="7.5" fill="${E}"/><ellipse class="eye" cx="74" cy="52" rx="6" ry="7.5" fill="${E}"/><circle cx="48.2" cy="49" r="2" fill="#fff"/><circle cx="76.2" cy="49" r="2" fill="#fff"/><path d="M50 63 q10 8 20 0" stroke="${E}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
      <g class="f f-happy"><path d="M40 55 q6 -9 12 0" stroke="${E}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M68 55 q6 -9 12 0" stroke="${E}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M49 61 h22 q-1 11 -11 11 q-10 0 -11 -11z" fill="${E}"/><ellipse cx="60" cy="69" rx="5" ry="2.4" fill="#ff6f8a"/></g>
      <g class="f f-cheer"><path d="${star(46, 52)}" fill="#FFD166"/><path d="${star(74, 52)}" fill="#FFD166"/><path d="M48 61 h24 q-1 12 -12 12 q-11 0 -12 -12z" fill="${E}"/><ellipse cx="60" cy="70" rx="5.5" ry="2.6" fill="#ff6f8a"/></g>
      <g class="f f-proud"><path d="M40 54 q6 -8 12 0" stroke="${E}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M68 54 q6 -8 12 0" stroke="${E}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M47 62 q13 10 26 0" stroke="${E}" stroke-width="3.8" fill="none" stroke-linecap="round"/></g>
      <g class="f f-think"><ellipse cx="47" cy="51" rx="5" ry="6.5" fill="${E}"/><ellipse cx="75" cy="51" rx="5" ry="6.5" fill="${E}"/><circle cx="49" cy="47.5" r="1.8" fill="#fff"/><circle cx="77" cy="47.5" r="1.8" fill="#fff"/><path d="M69 41 q6 -4 12 -1" stroke="${E}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="64" cy="66" r="2.8" stroke="${E}" stroke-width="2.6" fill="none"/></g>
      <g class="f f-support"><ellipse class="eye" cx="46" cy="53" rx="5.5" ry="6.5" fill="${E}"/><ellipse class="eye" cx="74" cy="53" rx="5.5" ry="6.5" fill="${E}"/><circle cx="48" cy="50.5" r="1.8" fill="#fff"/><circle cx="76" cy="50.5" r="1.8" fill="#fff"/><path d="M40 44 q5 -3.2 11 -2.6" stroke="${E}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M80 44 q-5 -3.2 -11 -2.6" stroke="${E}" stroke-width="3" stroke-linecap="round"/><path d="M52 64 q8 6 16 0" stroke="${E}" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
      <g class="f f-worried"><ellipse cx="46" cy="53" rx="5" ry="5.6" fill="#FFC14D"/><ellipse cx="74" cy="53" rx="5" ry="5.6" fill="#FFC14D"/><circle cx="47.6" cy="51" r="1.6" fill="#fff"/><circle cx="75.6" cy="51" r="1.6" fill="#fff"/><path d="M39 45 L51 39.5" stroke="#FFC14D" stroke-width="3" stroke-linecap="round"/><path d="M81 45 L69 39.5" stroke="#FFC14D" stroke-width="3" stroke-linecap="round"/><path d="M50 67 q2.5 -3 5 0 q2.5 3 5 0 q2.5 -3 5 0 q2.5 3 5 0" stroke="#FFC14D" stroke-width="2.8" fill="none" stroke-linecap="round"/><path class="drop" d="M93 27 q4.5 6.5 0 9.5 q-4.5 -3 0 -9.5z" fill="#5ec8ff"/></g>
      <g class="f f-angry"><path d="M41 50 h10 v4 a5 5 0 0 1 -10 0z" fill="#ff7a5a"/><path d="M69 50 h10 v4 a5 5 0 0 1 -10 0z" fill="#ff7a5a"/><path d="M38 41 L52 47" stroke="#ff5a4f" stroke-width="4.5" stroke-linecap="round"/><path d="M82 41 L68 47" stroke="#ff5a4f" stroke-width="4.5" stroke-linecap="round"/><path d="M51 68 q9 -6 18 0" stroke="#ff7a5a" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>
      <g class="f f-sleep"><path d="M40 53 h11" stroke="#8a4a20" stroke-width="4" stroke-linecap="round"/><path d="M69 53 h11" stroke="#8a4a20" stroke-width="4" stroke-linecap="round"/><path d="M55 66 q5 3 10 0" stroke="#8a4a20" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      </g>
      <g class="spark" fill="#FFD166"><path d="${star(9, 36, 5)}"/><path d="${star(112, 46, 4)}"/><path d="${star(100, 10, 3.5)}"/></g>
      <text class="zzz" x="94" y="22" fill="#9a9a9a" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="14">z z</text>
    </g>
  </svg>`;
}

// ── helpers ──
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pad = n => String(n).padStart(2, '0');
const dayKey = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const parseDay = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d.getTime()); };
const today = () => dayKey();
const yesterday = () => addDays(today(), -1);
const vibrate = kind => fx.haptic(kind);
const plural = (n, a, b, c) => { if (LANG !== 'ru') return n === 1 ? a : c; const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
const days = n => n + ' ' + plural(n, tr('день'), tr('дня'), tr('дней'));

Q.forEach(x => { x.id = 'q' + hash(x.key); });
// Vietnamese only: a reviewed list of questions whose translation is definitely corrupted is shown in English,
// stem, options and explanation together. Remove an id from vi-en-questions.js after that question is retranslated.
if (LANG === 'vi' && typeof VI_EN !== 'undefined' && VI_EN[COURSE]) {
  Q.forEach(x => {
    const en = VI_EN[COURSE][x.id];
    if (!en) return;
    x.text = en.q; x.opts = en.o.slice(); x.ex = en.ex; x.viEn = true;
  });
}
G.forEach(x => { x.id = 'g' + hash(x[3]); x.t = x[0]; x.term = x[1]; x.def = x[2]; x.d = 'd' + x[0].split('.')[0]; });
const QBY = Object.fromEntries(Q.map(x => [x.id, x]));
const GBY = Object.fromEntries(G.map(x => [x.id, x]));
const TKEYS = Object.keys(TOPICS);
const UNITS = Object.keys(DOMAINS);
const unitTopics = d => TKEYS.filter(t => 'd' + t.split('.')[0] === d);

// ── state ──
const fresh = () => ({ v: 2, onboarded: false, xp: 0, cards: {}, nodes: {}, units: {}, day1: '', goal: 30, streakGoal: 7,
  streak: { day: '', count: 0, best: 0 }, freezes: 1, freezeDays: [], activeDays: {}, lostStreak: 0, milestones: [],
  sound: true, remindAt: '20:00',
  stats: { answered: 0, correct: 0, lessons: 0, bestCombo: 0, flash: 0, perfect: 0, quests: 0 },
  exams: [], badges: [], unlockAll: false, figq: {}, examDate: '', legendSeen: false, introSeen: {}, vids: {}, figs: {}, flashDay: { day: '', n: 0 }, fab: 0 });
let S = fresh();
// Saved state and imported codes are untrusted: every field is type-checked, clamped and rebuilt from fresh().
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v, d, lo = 0, hi = 1e15) => (typeof v === 'number' && isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
const int = (v, d, lo, hi) => Math.round(num(v, d, lo, hi));
const arr = v => (Array.isArray(v) ? v : []);
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const DAYRE = /^\d{4}-\d\d-\d\d$/;
const pick = (o, ok, f) => { const r = {}; if (isObj(o)) Object.keys(o).forEach(k => { if (k !== '__proto__' && ok(k)) { const v = f(o[k]); if (v !== undefined) r[k] = v; } }); return r; };
const codeSum = json => hash('aiio-path' + CM.ls + ':' + json + ':' + json.length);
// Older codes have no checksum: keep them working, but cap XP at what the recorded activity could have earned.
function plausible(o) {
  const st = isObj(o.stats) ? o.stats : {}, n = k => int(st[k], 0, 0, 1e7);
  const cap = 500 + 60 * n('lessons') + 3 * n('answered') + 2 * n('flash') + 150 * arr(o.exams).length + 50 * n('quests');
  if (typeof o.xp === 'number') o.xp = Math.min(o.xp, cap);
  return o;
}
function normalize(o) {
  const s = fresh(), now = Date.now();
  if (!isObj(o)) return s;
  s.onboarded = !!o.onboarded;
  s.xp = int(o.xp, 0, 0, 1e7);
  s.day1 = typeof o.day1 === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.day1) ? o.day1 : '';
  s.goal = [10, 20, 30, 50].includes(o.goal) ? o.goal : 30;
  s.streakGoal = [7, 14, 30, 60].includes(o.streakGoal) ? o.streakGoal : 7;
  if (isObj(o.streak)) s.streak = { day: typeof o.streak.day === 'string' && DAYRE.test(o.streak.day) ? o.streak.day : '', count: int(o.streak.count, 0, 0, 1e5), best: int(o.streak.best, 0, 0, 1e5) };
  s.freezes = int(o.freezes, 1, 0, MAX_FREEZES);
  s.freezeDays = arr(o.freezeDays).filter(k => typeof k === 'string' && DAYRE.test(k)).slice(-120);
  s.activeDays = pick(o.activeDays, k => DAYRE.test(k), v => (typeof v === 'number' ? num(v, 0, 0, 1e5) : undefined));
  s.lostStreak = int(o.lostStreak, 0, 0, 1e5);
  s.milestones = arr(o.milestones).filter(m => MILESTONES.includes(m));
  s.sound = o.sound !== false;
  s.remindAt = typeof o.remindAt === 'string' && /^\d\d:\d\d$/.test(o.remindAt) ? o.remindAt : '20:00';
  if (isObj(o.stats)) Object.keys(s.stats).forEach(k => { s.stats[k] = int(o.stats[k], 0, 0, 1e7); });
  s.exams = arr(o.exams).filter(e => isObj(e) && typeof e.score === 'number').slice(-100).map(e => ({ at: num(e.at, now, 0, now), score: num(e.score, 0, 0, 1), by: Object.fromEntries(UNITS.map(d => { const b = isObj(e.by) ? arr(e.by[d]) : []; return [d, [int(b[0], 0, 0, 50), int(b[1], 0, 0, 50)]]; })) }));
  s.badges = arr(o.badges).filter(b => typeof b === 'string' && BADGES.some(x => x[0] === b));
  s.unlockAll = !!o.unlockAll;
  s.legendSeen = !!(o.legendSeen || (o.introSeen && o.introSeen.legend));
  if (isObj(o.flashDay) && typeof o.flashDay.day === 'string' && DAYRE.test(o.flashDay.day)) s.flashDay = { day: o.flashDay.day, n: int(o.flashDay.n, 0, 0, 999) };
  s.introSeen = pick(o.introSeen, k => has(TOPICS, k), () => 1);
  s.vids = pick(o.vids, k => /^[\w-]{1,40}$/.test(k), v => num(v, now, 0, now));
  s.figs = pick(o.figs, k => typeof FIGS !== 'undefined' && has(FIGS, k), v => num(v, now, 0, now));
  s.cards = pick(o.cards, k => has(QBY, k) || has(GBY, k), c => (isObj(c) ? migrateCard({ b: int(c.b, 0, 0, 5), due: num(c.due, 0, 0, 1e15), c: int(c.c, 0, 0, 1e5), w: int(c.w, 0, 0, 1e5), s: num(c.s, 0, 0, 36500), d: num(c.d, 0, 0, 10), l: num(c.l, 0, 0, 1e15), h: int(c.h, 0, 0, 1e5) }) : undefined));
  s.figq = pick(o.figq, k => typeof FIGS !== 'undefined' && has(FIGS, k), v => (isObj(v) ? { best: int(v.best, 0, 0, 99), n: int(v.n, 1, 1, 99), at: num(v.at, now, 0, now) } : undefined));
  s.examDate = typeof o.examDate === 'string' && DAYRE.test(o.examDate) ? o.examDate : '';
  s.nodes = pick(o.nodes, k => has(TOPICS, k), v => int(v, 0, 0, NODE_LEVELS));
  s.units = pick(o.units, k => has(DOMAINS, k), v => (v ? true : undefined));
  // Factory stages of the old per-course build (before the shared career): read once to carry them over, never shown.
  s.fab = Math.min(int(o.fab, 0, 0, FAC.length), facMaxFor(s.xp));
  // Part B case of a two-part final test (ASG-CF): the learner's own answer and self-check, kept on this device only.
  if (isObj(o.caseB)) s.caseB = { role: o.caseB.role === 'partner' ? 'partner' : 'eng', text: typeof o.caseB.text === 'string' ? o.caseB.text.slice(0, 4000) : '', checks: arr(o.caseB.checks).filter((n, i, a) => Number.isInteger(n) && n >= 0 && n < 5 && a.indexOf(n) === i) };
  return s;
}
let lastRaw = null, brokenRaw = null;
function loadState() {
  let raw = null;
  try { raw = localStorage.getItem(LS); } catch (e) { return fresh(); }
  if (raw) {
    // A state saved before onboarding finished (e.g. the learner picked another course on the welcome screen) holds nothing worth keeping.
    try { lastRaw = raw; const s = normalize(JSON.parse(raw)); if (s.onboarded || s.xp || s.stats.lessons) return s; }
    catch (e) { brokenRaw = raw; try { localStorage.setItem(LS + '-broken', raw); } catch (e2) {} return fresh(); }
  }
  try {
    const old = COURSE === 'aiio' && localStorage.getItem(LS_OLD);
    if (old) {
      const o = JSON.parse(old), s = normalize({ xp: o.xp, cards: o.cards, nodes: o.nodes, units: o.units, goal: o.goal, exams: o.exams, badges: o.badges, unlockAll: o.unlockAll, introSeen: o.introSeen, stats: o.stats, onboarded: true });
      if (o.streak && typeof o.streak.day === 'string') { const [y, m, d] = o.streak.day.split('-').map(Number); if (y && m && d) { s.streak = { day: dayKey(new Date(y, m - 1, d).getTime()), count: int(o.streak.count, 0, 0, 1e5), best: int(o.streak.best || o.streak.count, 0, 0, 1e5) }; s.activeDays[s.streak.day] = 1; } }
      return s;
    }
  } catch (e) {}
  // First visit to a course after another one: keep the learner's settings, skip the onboarding questions.
  try {
    for (const c of Object.keys(COURSES)) {
      if (c === COURSE) continue;
      const o = JSON.parse(localStorage.getItem('aiio-path-v2' + COURSES[c].ls) || 'null');
      if (isObj(o) && o.onboarded) { const s = normalize({ goal: o.goal, streakGoal: o.streakGoal, sound: o.sound, remindAt: o.remindAt, legendSeen: o.legendSeen, onboarded: true }); s.newCourse = true; return s; }
    }
  } catch (e) {}
  return fresh();
}
// Returns false when the browser refused to store the data (quota, private mode).
const save = () => { try { const raw = JSON.stringify(S); localStorage.setItem(LS, raw); lastRaw = raw; remindSoon(); return true; } catch (e) { return false; } };
// Another tab may have saved newer progress: pick it up before changing anything.
function sync() {
  let raw = null; try { raw = localStorage.getItem(LS); } catch (e) { return false; }
  if (!raw || raw === lastRaw) return false;
  try { S = normalize(JSON.parse(raw)); lastRaw = raw; return true; } catch (e) { return false; }
}

// ── streak engine (with freezes) ──
let streakEvent = null; // {type:'freeze'|'lost', n}
function settleStreak() {
  const t = today(), y = yesterday(), last = S.streak.day;
  // A clock moved back (travel west, manual change) makes the last day look like the future: leave the streak alone.
  if (!last || last === t || last === y || !S.streak.count || parseDay(last) > parseDay(t)) return;
  const missed = [];
  for (let k = addDays(last, 1); k !== t && missed.length < 400; k = addDays(k, 1)) missed.push(k);
  if (missed.length <= S.freezes) {
    S.freezes -= missed.length; S.freezeDays = S.freezeDays.concat(missed).slice(-120);
    S.streak.day = y; streakEvent = { type: 'freeze', n: missed.length };
  } else {
    S.lostStreak = S.streak.count; S.streak.count = 0; streakEvent = { type: 'lost', n: S.lostStreak };
  }
  save();
}
const doneToday = () => S.streak.day === today();
const streakAlive = () => S.streak.count > 0 && (doneToday() || S.streak.day === yesterday());
const streakNow = () => (streakAlive() ? S.streak.count : 0);
const atRisk = () => streakAlive() && !doneToday() && new Date().getHours() >= 17;

const todayXP = () => S.activeDays[today()] || 0;

const box = id => (S.cards[id] ? S.cards[id].b : 0);
const domainMastery = d => { const qs = Q.filter(x => x.d === d); return qs.reduce((s, x) => s + box(x.id), 0) / (qs.length * 5); };
const pNow = id => { const c = S.cards[id]; if (!c || !c.s) return 0.25; return 0.25 + 0.75 * recall(c); };
const domainP = d => { const qs = Q.filter(x => x.d === d); return qs.reduce((s, x) => s + pNow(x.id), 0) / qs.length; };
const srsReadiness = () => UNITS.reduce((s, d) => s + domainP(d) * DOMAINS[d].w / 100, 0);
// Forecast blends spaced-repetition strength with the last mock exams; null until there is enough data.
function readiness() {
  const ex = S.exams.slice(-3);
  if (!ex.length && S.stats.answered < 30) return null;
  const r = srsReadiness();
  return ex.length ? 0.5 * r + 0.5 * ex.reduce((s, e) => s + e.score, 0) / ex.length : r;
}
const nodeLevel = t => S.nodes[t] || 0;
// The first topic of a section opens after the previous section's unit test is passed.
const gateUnit = t => { const i = TKEYS.indexOf(t); if (i <= 0) return null; const d = 'd' + t.split('.')[0], pd = 'd' + TKEYS[i - 1].split('.')[0]; return d !== pd && !S.units[pd] ? pd : null; };
const nodeUnlocked = t => { if (S.unlockAll || nodeLevel(t) >= 1) return true; const i = TKEYS.indexOf(t); return i === 0 || (nodeLevel(TKEYS[i - 1]) >= 1 && !gateUnit(t)); };
const unitTestUnlocked = d => S.unlockAll || unitTopics(d).every(t => nodeLevel(t) >= 1);
// When every open topic of a section is started but its unit test is not passed, the test is the next step
const pendingTest = () => { if (S.unlockAll || TKEYS.some(t => nodeUnlocked(t) && nodeLevel(t) === 0)) return null; return UNITS.find(d => !S.units[d] && unitTestUnlocked(d)) || null; };
const currentNode = () => TKEYS.find(t => nodeUnlocked(t) && nodeLevel(t) === 0) || (pendingTest() ? null : TKEYS.find(t => nodeUnlocked(t) && nodeLevel(t) < NODE_LEVELS)) || null;

// ── spaced repetition: FSRS-5 (open-source memory model; beats fixed Leitner boxes in large-scale benchmarks) ──
// Each card keeps stability s (days until recall drops to 90%), difficulty d (1..10) and the last review l.
// Ratings: 1 forgot, 2 recalled but unsure (or hard), 3 recalled, 4 easy. The old box b (0..5) is derived for the UI.
const FW = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
const F_DECAY = -0.5, F_FACTOR = 19 / 81, RETAIN = 0.9;
const clampD = d => Math.min(10, Math.max(1, d));
const d0 = g => clampD(FW[4] - Math.exp(FW[5] * (g - 1)) + 1);
const recall = (c, t = Date.now()) => (c && c.s ? Math.pow(1 + F_FACTOR * Math.max(0, t - c.l) / DAY / c.s, F_DECAY) : 0);
const intervalDays = st => Math.max(1, Math.min(365, Math.round(st / F_FACTOR * (Math.pow(RETAIN, 1 / F_DECAY) - 1))));
const boxOf = st => (!st ? 0 : st < 1 ? 1 : st < 3 ? 2 : st < 7 ? 3 : st < 16 ? 4 : 5);
// Progress saved by the old Leitner scheduler becomes an equivalent FSRS memory, so nobody loses anything.
function migrateCard(c) {
  if (c.s || !c.b) { c.b = boxOf(c.s); return c; }
  c.s = [0, 0.4, 1, 3, 7, 16][c.b]; c.d = clampD(5 + Math.min(3, c.w) - Math.min(2, c.c / 4));
  c.l = c.due ? Math.max(0, c.due - INTERVAL[c.b]) : Date.now();
  return c;
}
function grade(id, ok, rating) {
  const g = ok ? (rating || 3) : 1, now = Date.now();
  const c = S.cards[id] || { b: 0, due: 0, c: 0, w: 0, s: 0, d: 0, l: 0, h: 0 };
  if (!c.s) { c.s = FW[g - 1]; c.d = d0(g); }
  else {
    const elapsed = Math.max(0, now - c.l) / DAY, R = recall(c, now);
    // difficulty moves toward the rating with linear damping, then reverts slightly to the mean
    c.d = clampD(FW[7] * d0(4) + (1 - FW[7]) * (c.d - FW[6] * (g - 3) * (10 - c.d) / 9));
    if (elapsed < 1) c.s = c.s * Math.exp(FW[17] * (g - 3 + FW[18]));
    else if (g === 1) c.s = Math.min(c.s, FW[11] * Math.pow(c.d, -FW[12]) * (Math.pow(c.s + 1, FW[13]) - 1) * Math.exp(FW[14] * (1 - R)));
    else c.s = c.s * (1 + Math.exp(FW[8]) * (11 - c.d) * Math.pow(c.s, -FW[9]) * (Math.exp(FW[10] * (1 - R)) - 1) * (g === 2 ? FW[15] : 1) * (g === 4 ? FW[16] : 1));
  }
  c.s = Math.min(36500, Math.max(0.05, c.s));
  c.l = now;
  // A miss comes back within the same session (10 min); everything else waits until recall would drop to 90%.
  c.due = g === 1 ? now + INTERVAL[1] : now + intervalDays(c.s) * DAY;
  if (ok) c.c++; else c.w++;
  if (g === 2) c.h++;
  c.b = boxOf(c.s);
  S.cards[id] = c;
}

// What a rating would schedule, for the labels under the buttons ("in 3 days").
function previewDue(id, ok, rating) {
  const keep = S.cards[id], copy = keep ? Object.assign({}, keep) : undefined;
  grade(id, ok, rating); const due = S.cards[id].due;
  if (copy) S.cards[id] = copy; else delete S.cards[id];
  return due;
}
const fmtIn = due => { const m = Math.round((due - Date.now()) / MIN); if (m < 60) return tr('{0} мин', Math.max(1, m)); const dd = Math.round(m / 1440); return dd < 1 ? tr('{0} ч', Math.round(m / 60)) : dd < 31 ? days(dd) : tr('{0} мес', Math.round(dd / 30)); };

// ── sound, haptics, motion: fx.js (shared with the Factory map and the Pro sheet) ──
const fx = window.FX || { play() {}, haptic() {}, burst() {}, burstAt() {}, float() {}, flyTo: () => Promise.resolve(), pop() {}, shake() {}, glow() {}, meter() {}, celebrate: () => Promise.resolve(), calm: () => true, setSound() {}, prefs: {}, set() {} };
const sfx = {
  ok: step => fx.play('ok', { step }),
  bad: () => fx.play('bad'),
  done: () => fx.play('done'),
  tap: () => fx.play('tap'),
  coin: () => fx.play('coin'),
};
// Big moments (level up, unit passed, exam passed) never cover a question: they wait for the result screen.
const momentQ = [];
function moment(o) { momentQ.push(o); if (view !== 'lesson' && view !== 'examrun') flushMoments(); }
let momentBusy = false;
function flushMoments(delay = 0) {
  if (momentBusy || !momentQ.length) return;
  momentBusy = true; bigShown = true;
  // At most one big moment at a time: the most important one shows, the rest stay in the profile (unit > streak > the rest).
  const rank = o => (o.kind === 'exam' ? 0 : o.kind === 'unit' ? 1 : o.kind === 'streak' ? 2 : 3);
  momentQ.sort((a, b) => rank(a) - rank(b)); momentQ.length = 1;
  setTimeout(() => { const o = momentQ.shift(); fx.celebrate(Object.assign({ btn: tr('Продолжить') }, o)).then(() => { momentBusy = false; flushMoments(250); }); }, delay);
}

// ── sharing an achievement: share.js draws the card (ASG Academy logo, the size each network wants) and opens the share sheet ──
const canShare = () => typeof SHARE !== 'undefined';
let lastDone = null;
const facGpu = k => FAC.slice(0, k + 1).reduce((m, x) => Math.max(m, x.gpu || 0), 0);
function shareOf(arg) {
  const [kind, v] = String(arg).split(':');
  const code = CM.code;
  if (kind === 'unit') { const i = UNITS.indexOf(v) + 1, n = DOMAINS[v] ? DOMAINS[v].name : ''; return { eyebrow: tr('Раздел закрыт'), big: i, unit: tr('из {0}', UNITS.length), ring: i / UNITS.length, title: n, sub: tr('Ещё один раздел {0} позади. Иду дальше.', code), text: tr('Раздел «{0}» закрыт в ASG Academy. Готовлюсь к {1}.', n, code) }; }
  if (kind === 'exam') return { eyebrow: tr('Пробный экзамен сдан'), big: +v, unit: '%', ring: +v / 100, title: tr('Пробный экзамен {0} сдан', code), sub: tr('Следующий шаг: повторить слабые модули.'), text: tr('{0}% на пробном экзамене {1} в ASG Academy.', +v, code) };
  if (kind === 'streak') { const n = +v, nx = MILESTONES.find(m => m > n) || n; return { eyebrow: tr('Серия'), big: n, unit: plural(n, tr('день'), tr('дня'), tr('дней')), ring: MILESTONES.includes(n) ? 1 : n / nx, title: tr('{0} без пропусков', days(n)), sub: tr('Маленький шаг каждый день, и цель всё ближе.'), text: tr('Серия {0} в ASG Academy: учусь каждый день.', days(n)) }; }
  if (kind === 'lesson' && lastDone) return { eyebrow: lastDone.test ? tr('Контрольная сдана') : tr('Урок пройден'), big: lastDone.acc, unit: '%', ring: lastDone.acc / 100, title: lastDone.name, sub: tr('Точность {0}%. Ещё один шаг к {1}.', lastDone.acc, code), text: tr('Ещё один шаг в ASG Academy: {0}.', lastDone.name) };
  if (kind === 'path') return { eyebrow: tr('Путь пройден'), big: 100, unit: '%', ring: 1, title: tr('Курс {0} пройден!', code), sub: tr('Все темы на максимуме. Впереди экзамен.'), text: tr('Курс {0} в ASG Academy пройден на 100%.', code) };
  if (kind === 'badge') { const b = BADGES.find(x => x[0] === v); if (b) return { eyebrow: tr('Достижение'), ring: 1, title: b[1], sub: b[2], text: tr('Новое достижение в ASG Academy: {0}.', b[1]) }; }
  if (kind === 'fac' && +v >= 0 && +v < CAREER_N) { const i = +v, k = i - CAREER_PRE_N, g = k >= 0 ? facGpu(k) : 0, nm = careerTxt(i, 'n'); return { eyebrow: careerCh(i), big: g || '', unit: g ? 'GPU' : '', title: nm, sub: tr('Строю свою фабрику ИИ. Должность: {0}.', careerRole(i + 1)), art: factoryShareArt(i), scene: k >= 0 ? (typeof facScene === 'function' ? facScene(k + 1, { ghost: false }) : '') : careerArt(i), text: tr('Строю свою фабрику ИИ в ASG Academy: {0}.', nm) }; }
  return null;
}
function shareNow(arg) { const o = canShare() && shareOf(arg); if (o) SHARE.open(Object.assign({ kind: String(arg).split(':')[0], course: CM.code + ' · ' + CM.name }, o)); }
// The quiet share link used on result screens and sheets (one line under the main button, never a second big button).
const shareLink = arg => canShare() ? `<button class="share-l" type="button" data-share="${esc(arg)}">${SHARE.icon}<span>${tr('Поделиться')}</span></button>` : '';
// Options for FX.celebrate that add its share link.
const shareOpt = arg => canShare() ? { share: () => shareNow(arg), shareLabel: tr('Поделиться'), shareIcon: SHARE.icon } : {};
if (canShare()) SHARE.attach({ mascot, toast: m => toast(m), now: shareNow });

// ── toast + confetti ──
let toastT;
// Toasts wait while a lesson or exam question is on screen, so they never cover the question or the answer sheet.
if (typeof PRO !== 'undefined') PRO.attach({ toast: m => toast(m), refresh: () => { if (view === 'profile') renderProfile(); }, sfx: k => { if (sfx[k]) sfx[k](); }, confetti: () => confetti() });
const toastQ = [];
// The result screens stay clear too: their recap card is what the learner should read, so toasts wait for the path.
const quietView = () => view === 'lesson' || view === 'examrun' || view === 'done' || view === 'stage';
function toast(msg) { if (!msg) return; if (quietView()) { toastQ.push(msg); setTimeout(() => { if (!quietView() && toastQ.length && document.getElementById('toast').hidden) toast(toastQ.shift()); }, 80); return; } const t = document.getElementById('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; if (toastQ.length) toast(toastQ.shift()); }, 2600); }
const flushToasts = () => { if (toastQ.length) setTimeout(() => toast(toastQ.shift()), 600); };
let confettiRun = 0;
function confetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.getElementById('confetti'), ctx = c.getContext('2d'), run = ++confettiRun;
  const w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1;
  c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); c.style.opacity = '1';
  const cols = ['#FF6A13', '#FFA067', '#F4F0E8', '#ffc800', '#3DD68C'];
  const ps = Array.from({ length: 130 }, () => ({ x: w / 2, y: h * 0.32, vx: (Math.random() - 0.5) * 13, vy: -Math.random() * 13 - 4, r: Math.random() * 6 + 4, c: cols[Math.floor(Math.random() * cols.length)], a: Math.random() * 6 }));
  // Elapsed time comes from performance.now() inside the frame, and a timer wipes the canvas regardless,
  // so the pieces can never stay frozen on screen (a throttled or backgrounded tab, a second burst, a resize).
  const t0 = performance.now(), wipe = () => { if (run === confettiRun) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.width, c.height); c.style.opacity = '0'; } };
  setTimeout(wipe, 2600);
  (function frame() {
    if (run !== confettiRun) return;
    const k = performance.now() - t0;
    if (k > 2300) return wipe();
    ctx.clearRect(0, 0, w, h);
    ps.forEach(p => { p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.a += 0.15; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = k > 1700 ? Math.max(0, (2300 - k) / 600) : 1; ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
    requestAnimationFrame(frame);
  })();
}

// ── progress ──
let pendingStreak = false, goalHit = false, bigShown = false;
function addXP(n) {
  if (n <= 0) return 0;
  const t = today();
  const wasBelow = todayXP() < S.goal;
  S.xp += n; S.activeDays[t] = (S.activeDays[t] || 0) + n;
  if (S.streak.day !== t && !(S.streak.day && parseDay(S.streak.day) > parseDay(t))) {
    S.streak.count = S.streak.day === yesterday() && S.streak.count ? S.streak.count + 1 : 1;
    S.streak.day = t; S.streak.best = Math.max(S.streak.best || 0, S.streak.count);
    pendingStreak = true; S.lostStreak = 0;
    const m = MILESTONES.find(x => x === S.streak.count);
    if (m && !S.milestones.includes(m)) { S.milestones.push(m); pendingStreak = false; const fz = m >= 7 && S.freezes < MAX_FREEZES; if (fz) S.freezes++;
      moment(Object.assign({ kind: 'streak', badge: `<div class="lvl-badge">${I.fire}<b>${m}</b></div>`, title: tr('Серия {0}!', days(m)), sub: fz ? tr('+1 заморозка серии') : tr('Маленький шаг каждый день, и цель всё ближе.'), sound: 'streak' }, shareOpt('streak:' + m))); }
  }
  if (wasBelow && todayXP() >= S.goal) goalHit = true;
  return n;
}
const BADGES = [
  ['first', tr('Первый урок'), tr('Пройди первый урок'), () => S.stats.lessons >= 1],
  ['perfect', tr('Без ошибок'), tr('Урок без единой ошибки'), () => S.stats.perfect >= 1],
  ['combo10', tr('Серия ×10'), tr('10 верных ответов подряд'), () => S.stats.bestCombo >= 10],
  ['s3', tr('Искра'), tr('Серия 3 дня'), () => (S.streak.best || 0) >= 3],
  ['s7', tr('Неделя огня'), tr('Серия 7 дней'), () => (S.streak.best || 0) >= 7],
  ['pweek', tr('Идеальная неделя'), tr('7 дней подряд без заморозок'), () => perfectWeek()],
  ['s30', tr('Месяц'), tr('Серия 30 дней'), () => (S.streak.best || 0) >= 30],
  ...UNITS.map((d, i) => ['u' + (i + 1), DOMAINS[d].ru, tr('Контрольная раздела {0}', i + 1), () => !!S.units[d]]),
  ['gold', tr('Золотой путь'), tr('Все уроки на максимум'), () => TKEYS.every(t => nodeLevel(t) >= NODE_LEVELS)],
  ['exam1', tr('Первый экзамен'), tr('Пройди пробный экзамен'), () => S.exams.length >= 1],
  ['pass', tr('Сдано'), tr('{0}% на пробном экзамене', PASS_PCT), () => S.exams.some(e => e.score >= PASS && !domFail(e.by).length)],
  ['ace', tr('Отличник'), tr('85% на пробном экзамене'), () => S.exams.some(e => e.score >= 0.85)],
];
function perfectWeek() { let k = today(); if (!S.activeDays[k]) k = yesterday(); for (let i = 0; i < 7; i++) { if (!S.activeDays[k] || S.freezeDays.includes(k)) return false; k = addDays(k, -1); } return true; }
// Achievements are collected quietly in the profile: the result screen already has its one moment.
function checkBadges() { BADGES.forEach(([id, , , t]) => { if (!S.badges.includes(id) && t()) S.badges.push(id); }); }

// ── chrome ──
let tab = 'learn', view = 'learn', openNode = null, L = null, F = null, exam = null, notesD = 'd1', resetAsk = false, onb = { step: 0 }, settingsFrom = 'profile';
// "Reset progress" clears everything this device learned: every course, the shared career (Factory), finished courses,
// the chosen career path and one-time notices. Settings (language, sound, drawing theme, reminders) stay. The page then
// reloads so nothing kept in memory (S, career totals read once at load) can bring the old progress back.
function resetAll() {
  try {
    const keys = [LS_OLD, LS_LES, 'asg-career-v1', CAMPUS_LS, 'aiio-done', 'aiio-role', 'aiio-fac-story'];
    Object.values(COURSES).forEach(c => keys.push('aiio-path-v2' + c.ls, 'aiio-path-exam-v1' + c.ls, 'aiio-path-v2' + c.ls + '-broken'));
    keys.forEach(k => localStorage.removeItem(k));
    Object.keys(localStorage).filter(k => k.startsWith('asg-streakpop-') || k.startsWith('aiio-ennote-')).forEach(k => localStorage.removeItem(k));
    sessionStorage.removeItem('aiio-reopen');
  } catch (e) {}
  location.reload();
}
function statusBar() {
  return `<div class="status">
    <span class="logo" title="${CM.app}">${ASG_MARK}<b>Academy</b></span>
    <div class="status-r">
      <button class="stat xp" data-tab="map" aria-label="${tr('Опыт')}: ${careerXP()} XP">${I.bolt}<span>${careerXP()}</span></button>
      ${tab === 'profile' ? `<button class="icon-btn" data-settings aria-label="${tr('Настройки')}">${I.gear}</button>` : ''}
    </div>
  </div>`;
}
function tabBar() {
  const t = (id, icon, label, dot) => `<button class="tab ${tab === id ? 'on' : ''}" data-tab="${id}" aria-label="${label}" ${tab === id ? 'aria-current="page"' : ''}><span class="ti">${icon}${dot ? '<span class="dot"></span>' : ''}</span><span class="tl">${label}</span></button>`;
  return `<nav class="tabs" aria-label="${tr('Разделы')}"><div class="tabs-in">${t('learn', I.home, tr('Путь'))}${t('map', I.dc, tr('ЦОД'), careerReady() || campusReady())}${t('practice', I.book, tr('Обучение'))}${t('exam', I.exam, VENDOR ? tr('Экзамен') : tr('Тест'))}${t('profile', I.user, tr('Профиль'))}</div></nav>`;
}
// Screens animate in only when the view (or lesson step) changes, not on every re-render.
let lastKey = '';
function enterCls() { const k = view + (view === 'lesson' && L ? ':' + L.i : '') + (view === 'examrun' && exam ? ':' + exam.i : '') + (view === 'flash' && F ? ':' + F.i : ''); const c = k !== lastKey ? ' enter' : ''; lastKey = k; return c; }
// Keyboard users keep their place: the focused control is found again after a re-render, or focus moves to the new screen's heading.
let kbd = false, stepAt = 0;
document.addEventListener('keydown', () => { kbd = true; }, true);
document.addEventListener('pointerdown', () => { kbd = false; }, true);
function focusKey() { const a = document.activeElement; if (!a || a === document.body || !$app.contains(a)) return null; const at = [...a.attributes].find(x => x.name.startsWith('data-')); return at ? `[${at.name}="${CSS.escape(at.value)}"]` : null; }
function paint(html, entering) {
  const fk = focusKey();
  $app.innerHTML = html; enhance();
  if (entering) { stepAt = performance.now(); window.scrollTo(0, 0); }
  if (!kbd) return;
  const el = (!entering && fk && $app.querySelector(fk + ':not([disabled])')) || $app.querySelector('h1, h2, .qtext, [data-flip]');
  if (el) { if (!el.matches('button, a, input, textarea, summary')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
}
function page(html) { const e = enterCls(); if (tab !== 'learn' || e) navPush(); paint(`<main class="screen${e}">${statusBar()}${html}</main>${tabBar()}`, !!e); }
// The bottom sheet is fixed, so the scrolling body needs at least the sheet's height of free space below it.
// Otherwise the feedback (or the exam's finish confirmation) covers the options and cannot be scrolled clear.
function fitSheetSpace() {
  const body = $app.querySelector('.lesson-body'), sheet = $app.querySelector('.screen.full > .sheet');
  if (!body || !sheet) return;
  const h = Math.ceil(sheet.getBoundingClientRect().height);
  if (h > 0) body.style.paddingBottom = (h + 24) + 'px';
}
window.addEventListener('resize', () => fitSheetSpace());
function full(html) { const e = enterCls(); navPush(); paint(`<main class="screen full${e}">${html}</main>`, !!e); }
// Android back button: one history entry stands for "inside the app"; popping it goes back a level instead of leaving.
let navDepth = 0, ignorePop = false;
function navPush() { if (navDepth || (view === 'learn' && tab === 'learn')) return; try { history.pushState({ aiio: 1 }, ''); navDepth = 1; } catch (e) {} }
try { history.scrollRestoration = 'manual'; } catch (e) {}
function navRoot() { if (navDepth) { navDepth = 0; ignorePop = true; try { history.back(); } catch (e) { ignorePop = false; } } }
window.addEventListener('popstate', () => {
  if (window.FIGV && FIGV.popped()) return;
  if (window.NVL3D && NVL3D.popped()) return;
  if (window.FIG3D && FIG3D.popped()) return;
  if (ignorePop) { ignorePop = false; return; }
  navDepth = 0;
  if (view === 'lesson' && L) { storeLesson(); L = null; toast(tr('Урок сохранён. Продолжишь с того же места')); tab = 'learn'; return home(); }
  if (view === 'examrun') { clearTimeout(tickT); toast(tr('Экзамен не на паузе: таймер идёт')); tab = 'exam'; return home(); }
  if (view === 'onb' && onb.step > 0) { onb.step--; return renderOnboarding(); }
  if (['learn', 'map', 'practice', 'exam', 'profile'].includes(view) && tab !== 'learn') { tab = 'learn'; return home(); }
  F = null; if (view === 'lesson') L = null;
  if (view !== 'learn') return home();
});
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function enhance() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const to = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduced() || !to) { el.textContent = to + suf; return; }
    const t0 = performance.now(), dur = 700 + Math.min(600, to * 8);
    (function f(t) { const k = Math.max(0, Math.min(1, (t - t0) / dur)), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(f); })(t0);
  });
}
// 3D tilt for map tiles and hero cards
document.addEventListener('pointermove', e => {
  const el = e.target.closest && e.target.closest('.tilt'); if (!el || reduced() || e.pointerType === 'touch') return;
  const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty('--ry', (x * 14).toFixed(1) + 'deg'); el.style.setProperty('--rx', (-y * 14).toFixed(1) + 'deg'); el.style.setProperty('--gx', (x + 0.5) * 100 + '%'); el.style.setProperty('--gy', (y + 0.5) * 100 + '%');
});
document.addEventListener('pointerout', e => { const el = e.target.closest && e.target.closest('.tilt'); if (el && !el.contains(e.relatedTarget)) { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); } });

// ── mascot lines ──
const TIPS = CU.tips || [
  tr('NVLink связывает GPU <b>внутри</b> узла или стойки NVL72, InfiniBand и Ethernet связывают узлы <b>между</b> собой.'),
  tr('PUE = вся мощность ЦОД / мощность IT. Идеал: <b>1,0</b>.'),
  tr('MIG делит GPU максимум на <b>7</b> изолированных частей.'),
  tr('Gb/s делим на 8, чтобы получить GB/s: 400G ≈ <b>50 ГБ/с</b>.'),
  tr('DCGM: мониторинг и диагностика GPU в масштабе всего ЦОД.'),
  tr('DGX H100: <b>8 GPU</b>, 640 ГБ HBM3, ~10,2 кВт.'),
  tr('RoCE v2 требует lossless Ethernet: <b>PFC + ECN</b>.'),
  tr('DPU BlueField разгружает CPU: сеть, хранение, безопасность.'),
  tr('sbatch: отправить задачу в Slurm, squeue: посмотреть очередь.'),
  tr('Обучение: forward + backward. Инференс: только forward.'),
];
// Tensor's mood on the home screen. Friendly by default and warmer the further the learner gets; worried when the streak
// or a few reviews are at risk; stern only when days are skipped or the data center stands idle or overheats.
function daysAway() {
  const ks = Object.keys(S.activeDays).filter(k => S.activeDays[k]);
  if (!ks.length) return 0;
  const last = ks.sort().pop(), d = Math.round((parseDay(today()) - parseDay(last)) / 864e5);
  return Math.max(0, d);
}
function mascotLevel() {
  const st = streakNow(), b = careerBuilt(), n = S.stats.lessons || 0;
  return st >= 14 || b >= 20 || n >= 60 ? 3 : st >= 5 || b >= 8 || n >= 20 ? 2 : n >= 3 || st >= 2 ? 1 : 0;
}
const HOT_ANGRY = 4; // this many overheated topics and Tensor stops being polite
function mascotLine() {
  const away = S.stats.lessons ? daysAway() : 0, hot = svcList().length, lv = mascotLevel();
  if (S.lostStreak) return ['angry', `${tr('Серия в {0} сгорела, а ЦОД простаивает. Хватит отдыхать: один урок за 5 минут, и запускаем всё заново.', days(S.lostStreak))}`, 0];
  if (away >= 2) return ['angry', `${tr('Тебя не было {0}. GPU простаивают, клиенты ждут. Возвращайся: один урок, и ЦОД снова в работе.', days(away))}`, 0];
  if (streakEvent && streakEvent.type === 'freeze') return ['worried', `${tr('Заморозка спасла твою серию: пропущено {0}. Сегодня не пропускай!', days(streakEvent.n))}`, 0];
  if (hot >= HOT_ANGRY) return ['angry', `${tr('Авария! {0}, стойки работают на половине мощности. Срочно в «Повтор дня».', hotTxt(hot))}`, 0];
  if (hot) return ['worried', `${hotTxt(hot)}. ${tr('Нажми «Повтор дня», и мощность вернётся.')}`, 0];
  if (atRisk()) return ['worried', `${tr('Серия в {0} под угрозой! Один урок, и огонь горит дальше.', days(S.streak.count))}`, 0];
  if (!S.stats.lessons) return ['happy', VENDOR ? tr('Привет, я <b>Тензор</b>! Пройдём путь к сертификату {0} вместе. Жми на первый урок.', CM.code) : tr('Привет, я <b>Тензор</b>! Пройдём курс {0} вместе. Жми на первый урок.', CM.code), 0];
  if (doneToday() && todayXP() >= S.goal) return [lv >= 2 ? 'cheer' : 'proud', lv >= 3 ? tr('Цель дня выполнена, серия <b>{0}</b>. Ты работаешь как настоящий инженер ЦОД, я тобой горжусь!', days(S.streak.count)) : tr('Цель дня выполнена, серия <b>{0}</b>. Ещё урок для закрепления?', days(S.streak.count)), lv];
  if (doneToday()) return ['happy', tr('Хорошее начало дня! До цели осталось {0} XP, давай добьём.', Math.max(0, S.goal - todayXP())), lv];
  const h = new Date().getHours();
  const tip = TIPS[(new Date().getDate() + h) % TIPS.length];
  const cheer = lv >= 3 ? tr('Ты уже далеко зашёл, так держать! ') : lv >= 2 ? tr('Отличный темп! ') : '';
  return ['idle', cheer + (h >= 5 && h < 12 ? tr('Доброе утро! ') : h >= 18 ? tr('Добрый вечер! ') : '') + tr('Факт дня: ') + tip, lv];
}

// ── LEARN ──
const OFFS = [0, 46, 72, 46, 0, -46, -72, -46];
function renderLearn() {
  view = 'learn'; tab = 'learn';
  const cur = currentNode();
  const [ms, line, mlv] = mascotLine();
  let k = 0;
  const units = UNITS.map((d, ui) => {
    const D = DOMAINS[d];
    const tps = unitTopics(d);
    let nodes = '';
    tps.forEach((t, idx) => {
      const off = OFFS[k++ % OFFS.length];
      const lvl = nodeLevel(t), un = nodeUnlocked(t), done = lvl >= NODE_LEVELS;
      const icon = !un ? I.lock : done ? I.trophy : lvl > 0 ? I.check : I.star;
      nodes += `<div class="node-wrap" style="transform:translateX(${off}px)">
        ${t === cur && openNode !== t ? `<span class="start-bubble">${lvl ? tr('Дальше') : tr('Старт')}</span>` : ''}
        <button class="node ${!un ? 'locked' : done ? 'done' : ''} ${t === cur ? 'cur' : ''}" style="${lvl >= 2 ? '--lvl2:var(--green-l)' : ''}" data-node="${t}" aria-label="${t} ${esc(TOPICS[t])}, ${un ? tr('уровень {0} из {1}', lvl, NODE_LEVELS) : tr('закрыто')}" aria-expanded="${openNode === t}">${icon}${un && lvl ? `<span class="crowns">${lvl}/${NODE_LEVELS}</span>` : ''}</button>
        <span class="node-label">${t} · ${esc(TOPICS[t])}</span>
      </div>`;
      if (openNode === t) nodes += popNode(t);
    });
    const tOpen = openNode === 'test-' + d, tUn = unitTestUnlocked(d), passed = !!S.units[d];
    const tCur = pendingTest() === d;
    nodes += `<div class="node-wrap">${tCur && !tOpen ? `<span class="start-bubble">${tr('Дальше')}</span>` : ''}<button class="node test ${!tUn ? 'locked' : passed ? 'done' : ''} ${tCur ? 'cur' : ''}" data-node="test-${d}" aria-label="${tr('Контрольная раздела')}">${tUn ? I.trophy : I.lock}</button><span class="node-label">${tr('Контрольная раздела')}</span></div>${tOpen ? popTest(d, tUn, passed) : ''}`;
    return `<section class="u${ui + 1}">
      <div class="unit"><div><div class="k">${tr('Раздел')} ${ui + 1}</div><h2>${esc(D.name)}</h2></div><button class="notes-btn" data-notes="${d}" aria-label="${tr('Конспект')}" title="${tr('Конспект')}">${I.book}</button><i class="u-prog" style="width:${Math.round(domainMastery(d) * 100)}%" aria-hidden="true"></i></div>
      <div class="path">${nodes}</div>
    </section>`;
  }).join('');
  page(`${coachCard(ms, line, cur, mlv)}${remindAsk()}
    ${units}${pathDone()}`);
  if (streakEvent) { streakEvent = null; }
  const curEl = document.querySelector('.node.cur');
  // The path always opens at the top, where Tensor and the next step are (Aidar); only a re-render in place keeps its scroll.
  window.scrollTo(0, learnY !== null ? learnY : 0);
  learnY = window.scrollY;
  // an opened lesson card: bring the node and its card to the middle of the space above the tab bar
  const pop = openNode && document.querySelector('.popover'), nb = openNode && document.querySelector(`[data-node="${openNode}"]`);
  if (pop && nb) {
    const top = nb.getBoundingClientRect().top, bottom = pop.getBoundingClientRect().bottom;
    const bar = document.querySelector('.tabs'), barH = bar ? bar.getBoundingClientRect().height + 16 : 100, head = document.querySelector('.status');
    const headH = head ? head.getBoundingClientRect().height : 0, room = window.innerHeight - barH - headH;
    const y = Math.max(0, window.scrollY + (bottom - top <= room ? (top + bottom) / 2 - headH - room / 2 : top - headH - 12));
    window.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    learnY = y;
  }
}
// The path remembers where it was scrolled, so coming back to the app does not jump to the top.
let learnY = null;
window.addEventListener('scroll', () => { if (view === 'learn') learnY = window.scrollY; }, { passive: true });
// One card on top of the path: Tensor names the single next step (running exam > unfinished lesson > due review > next lesson),
// and the exam countdown folded into one footer row. Fewer choices, one obvious tap (100-learner test, Aidar's feedback).
function coachCard(ms, line, cur, mlv = 0) {
  const ex = loadExam(), sl = loadLesson(), now = Date.now();
  const due = Q.filter(x => S.cards[x.id] && S.cards[x.id].due <= now).length, test = pendingTest();
  const risk = atRisk() ? tr('Серия {0} под угрозой. ', days(S.streak.count)) : '';
  let say, btn, extra = '';
  if (ex) {
    const left = Math.max(0, Math.ceil((ex.end - now) / MIN));
    say = left ? tr('Идёт {0}, осталось {1} мин. Таймер не ждёт.', VENDOR ? tr('пробный экзамен') : tr('итоговый тест'), left) : tr('Время вышло. Открой, чтобы увидеть результат.');
    btn = `<button class="btn" data-exam>${tr('Вернуться')}</button>`;
  } else if (sl) {
    const total = sl.items.filter(x => !x.again).length, done = Math.min(sl.i, total);
    say = risk + tr('Закончим «{0}»? Осталось {1}.', sl.topic ? TOPICS[sl.topic] : (sl.kind === 'lesson' || sl.kind === 'test') ? tr('Контрольная раздела') : tr('Повторить сейчас'), total - done);
    btn = `<button class="btn" data-resume>${tr('Продолжить урок')}</button>`;
    extra = `<button class="x" data-dropless aria-label="${tr('Удалить незаконченный урок')}">${I.x}</button>`;
  } else if (svcList().length) {
    // Tensor's line names the "Повтор дня" button, so the card must show exactly that button.
    say = line;
    btn = `<button class="btn" data-service>${tr('Повтор дня')}</button>`;
  } else if (due >= 3 || (due && !cur && !test)) {
    const n = Math.min(due, 10);
    say = risk + tr('Пора повторить {0}, пока не забылось.', n + ' ' + plural(n, tr('вопрос'), tr('вопроса'), tr('вопросов')));
    btn = `<button class="btn" data-service>${tr('Повторить · 2 мин')}</button>`;
  } else if (test) {
    say = risk + tr('Раздел пройден. Сдай контрольную, чтобы открыть следующий.');
    btn = `<button class="btn" data-test="${test}">${tr('Контрольная раздела')}</button>`;
  } else if (cur && risk) {
    say = risk + tr('Один урок, и огонь горит дальше.');
    btn = `<button class="btn" data-start="${cur}">${tr('Начать урок')}</button>`;
  } else {
    // Every line that asks for a lesson gets its own button; only the fact of the day is just talk.
    say = line;
    const ask = ms !== 'idle' && cur;
    btn = ask ? `<button class="btn" data-start="${cur}">${!S.stats.lessons ? tr('Начать первый урок') : nodeLevel(cur) ? tr('Продолжить путь') : tr('Начать урок')}</button>` : '';
  }
  return `<section class="coach">
    <div class="coach-top">${mascot(ms, 56, mlv)}<div class="bubble">${say}</div>${extra}</div>
    ${btn}
  </section>`;
}
function resumeCards() {
  const ex = loadExam(), sl = loadLesson();
  let h = '';
  if (ex) { const left = Math.max(0, Math.ceil((ex.end - Date.now()) / MIN)); h += `<button class="resume-card" data-exam><span class="ic">${I.exam}</span><span class="tx"><b>${left ? (VENDOR ? tr('Идёт пробный экзамен') : tr('Идёт итоговый тест')) : (VENDOR ? tr('Время экзамена вышло') : tr('Время теста вышло'))}</b><span>${left ? tr('Осталось {0} мин · таймер не останавливается', left) : tr('Открой, чтобы увидеть результат')}</span></span></button>`; }
  if (sl) h += `<div class="resume-card"><span class="ic">${I.play}</span><span class="tx"><b>${tr('Незаконченный урок')}</b><span>${esc(sl.topic ? sl.topic + ' ' + TOPICS[sl.topic] : (sl.kind === 'lesson' || sl.kind === 'test') ? tr('Контрольная раздела') : tr('Повторить сейчас'))} · ${Math.min(sl.i, sl.items.filter(x => !x.again).length)}/${sl.items.filter(x => !x.again).length}</span></span><button class="btn sm" data-resume>${tr('Продолжить')}</button><button class="x" data-dropless aria-label="${tr('Удалить незаконченный урок')}">${I.x}</button></div>`;
  return h;
}
let legendOpen = false;
function legendCard() {
  if (!legendOpen || S.legendSeen) return '';
  return `<div class="card legend"><h3>${tr('Что значат значки')}</h3>
    <div class="lg"><span class="stat fire">${I.fire}</span><span>${tr('Серия: сколько дней подряд ты занимаешься')}</span></div>
    <button class="btn sm dark" data-legend-ok>${tr('Понятно')}</button></div>`;
}
function pathDone() {
  if (!TKEYS.every(t => nodeLevel(t) >= NODE_LEVELS) || !UNITS.every(d => S.units[d])) return '';
  markDone(COURSE);
  return `<div class="card finale">${mascot('cheer', 96)}<h2>${tr('Путь пройден!')}</h2><p class="muted">${tr('Все темы на максимуме и все контрольные сданы. Теперь сдай пробный экзамен несколько раз подряд на 80% и выше, и можно записываться на настоящий.')}</p><button class="btn" data-tab="exam">${tr('К пробному экзамену')}</button>${shareLink('path')}${nextCourse()}</div>`;
}
// After a finished path: offer the other courses. Progress of each course is kept apart.
function nextCourse() {
  // With a career path chosen, its next course comes first; the other courses follow.
  const role = getRole(), done = doneCourses(), first = role ? roleCourses(role).filter(k => k !== COURSE && !done.includes(k)) : [];
  const rest = first.concat(Object.keys(COURSES).filter(k => k !== COURSE && !first.includes(k)));
  if (!rest.length) return '';
  return `<div class="next-course"><h3>${tr('Следующий курс')}</h3><p class="muted small">${tr('Можно начать новый экзамен. Прогресс этого курса сохранится, вернуться можно в профиле.')}</p><div class="courses">${rest.map(k => `<button class="course" data-course="${k}"><span class="ccode mono">${COURSES[k].code}</span><b>${COURSES[k].name}</b><span class="muted small">${courseMeta(k)}</span></button>`).join('')}</div></div>`;
}
// ── exam date and today's plan: spread the remaining topics over the days left, keeping the last days for mock exams ──
const examDaysLeft = () => (S.examDate ? Math.round((parseDay(S.examDate) - parseDay(today())) / DAY) : null);
function planCard() {
  const dl = examDaysLeft();
  if (dl === null) return S.stats.lessons >= 1 ? `<button class="plan-cta" data-settings><span class="ic">${I.cal}</span><span><b>${VENDOR ? tr('Когда экзамен?') : tr('Когда итоговый тест?')}</b><span class="muted small">${tr('Укажи дату, и я разложу темы и повторения по дням')}</span></span></button>` : '';
  if (dl < 0) return '';
  const left = TKEYS.filter(t => nodeLevel(t) < 1).length, deep = TKEYS.filter(t => nodeLevel(t) < 2).length;
  const now = Date.now(), due = Q.concat(G).filter(x => S.cards[x.id] && S.cards[x.id].due <= now).length;
  const studyDays = Math.max(1, dl - Math.min(3, Math.floor(dl / 4)));
  const perDay = left ? Math.ceil(left / studyDays) : deep ? Math.ceil(deep / studyDays) : 0;
  const r = readiness(), mockNow = !left && (dl <= 3 || !S.exams.length);
  const items = [
    perDay ? [left ? tr('Новые темы: {0}', perDay) : tr('Углубить темы: {0}', perDay), left ? tr('осталось {0} из {1}', left, TKEYS.length) : tr('второй уровень')] : null,
    due ? [tr('Повторение: {0}', Math.min(due, 30)), tr('по графику памяти')] : null,
    mockNow ? [view === 'exam' ? examTabWord() : examWord(), tr('{0} вопросов, {1} мин', CM.exam.n, CM.exam.min)] : null,
  ].filter(Boolean);
  const risk = left && perDay > 3;
  return `<div class="plan card"><div class="plan-h"><span class="eyebrow">${tr('План на сегодня')}</span><span class="mono plan-d ${dl <= 7 ? 'soon' : ''}">${dl ? (VENDOR ? tr('до экзамена {0}', days(dl)) : tr('до теста {0}', days(dl))) : (VENDOR ? tr('экзамен сегодня') : tr('тест сегодня'))}</span></div>
    ${items.length ? `<ul class="plan-l">${items.map(([a, b]) => `<li><b>${a}</b><span class="muted small">${b}</span></li>`).join('')}</ul>` : `<p class="muted small">${tr('На сегодня всё сделано. Отдыхай или пройди пробный экзамен.')}</p>`}
    ${r !== null ? `<div class="kv small"><span class="muted">${tr('Прогноз балла')}</span><span class="mono" style="color:var(--${r >= PASS ? 'green' : 'red'})">${Math.round(r * 100)}%</span></div>` : ''}
    ${risk ? `<p class="plan-warn small">${tr('Темп высокий. Если не успеваешь, сдвинь дату: лучше прийти подготовленным.')}</p>` : ''}</div>`;
}
function reviewCTA() {
  const now = Date.now(), n = Q.filter(x => S.cards[x.id] && S.cards[x.id].due <= now).length;
  if (!n) return '';
  const hot = svcList().length;
  return `<button class="review-cta" data-service><span class="ic">${I.target}</span><span class="tx">${tr('<b>Повтор дня · {0} {1}</b>', Math.min(n, 10), plural(Math.min(n, 10), tr('вопрос'), tr('вопроса'), tr('вопросов')))}<span>${hot ? hotTxt(hot) + tr(', повтор вернёт мощность') : tr('Вспомнить сейчас, пока не забылось: так запоминается надолго')}</span></span><span class="go"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></span></button>`;
}
function popNode(t) {
  const un = nodeUnlocked(t), lvl = nodeLevel(t);
  if (!un) { const g = gateUnit(t); return `<div class="popover locked"><h3>${esc(TOPICS[t])}</h3><p class="sub">${g && nodeLevel(TKEYS[TKEYS.indexOf(t) - 1]) >= 1 ? tr('Сначала сдай контрольную раздела {0}: она в конце раздела.', UNITS.indexOf(g) + 1) : tr('Пройди предыдущий урок, чтобы открыть этот. Или открой все уроки в профиле.')}</p></div>`; }
  const done = lvl >= NODE_LEVELS;
  return `<div class="popover"><h3>${esc(TOPICS[t])}</h3>
    <div class="lvl-dots">${Array.from({ length: NODE_LEVELS }, (_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('')}</div>
    <p class="sub">${done ? tr('Пройдено на максимум. Повтор закрепит знания.') : tr('Уровень {0} из {1}', lvl + 1, NODE_LEVELS) + ' · ' + LEVEL_INFO[lvl]()}</p>
    <button class="btn" data-start="${t}">${loadLesson() && loadLesson().topic === t ? tr('Продолжить') : done ? tr('Повторить') : tr('Начать')}</button>
    <button class="btn dark" data-theory="${t}">${tr('Теория')}</button>
  </div>`;
}
function popTest(d, un, passed) {
  if (!un) return `<div class="popover locked"><h3>${tr('Контрольная раздела')}</h3><p class="sub">${tr('Откроется, когда пройдёшь все уроки раздела хотя бы на первый уровень.')}</p></div>`;
  return `<div class="popover"><h3>${tr('Контрольная:')} ${esc(DOMAINS[d].name)}</h3><p class="sub">${tr('12 вопросов по всему разделу. Чтобы сдать, нужно 9 верных с первой попытки.')} ${passed ? tr('Уже сдана, пересдача для тренировки.') : tr('Сдай и получи кубок, 50 кристаллов и доступ к следующему разделу.')}</p>
    <button class="btn" data-test="${d}">${tr('Начать')}</button></div>`;
}
// ── theory / notes ──
let glossFrom = null;

// ── interactive figures (figs/): loaded only when opened, so the app shell stays light ──
let figCss = null, figJs = null;
const figFor = t => (typeof FIG_OF !== 'undefined' && FIG_OF[t]) || null;
const figsFor = t => (typeof FIGS_OF !== 'undefined' && FIGS_OF[t]) || [];
// The part of a topic's figure that a question is about: the first part whose keywords match the question or its answer.
function figNodeFor(id, ...texts) { const f = typeof FIGS !== 'undefined' && FIGS[id]; if (!f) return ''; for (const t of texts) { const n = f.nodes.find(x => x[3] && x[3].test(t)); if (n) return n[0]; } return ''; }
function figBtn(id, node, label) { return id ? `<button class="btn sm dark figbtn" data-fig="${id}"${node ? ` data-fignode="${node}"` : ''}>${I.cube}<span>${label || tr('Разобрать на схеме')}</span></button>` : ''; }
// Practice: the diagram count with the right Russian plural (25 схем, 21 схема, 22 схемы).
const figCountText = (n, seen) => LANG === 'ru' ? `${n} ${plural(n, 'схема', 'схемы', 'схем')} · просмотрено ${seen}` : tr('{0} схемы · просмотрено {1}', n, seen);
function figCard(id) { if (!id) return ''; const seen = S.figs[id]; if (FIGS[id].d3) return `<button class="prac figcard figcard-3d${seen ? ' seen' : ''}" data-fig="${id}"><span class="ic" style="background:var(--ice)">${I.cube}<span class="fig3d" dir="ltr">3D</span></span><span><h3>${esc(FIGS[id].title)}</h3></span>${seen ? `<span class="mono small green">${I.check}</span>` : ''}</button>`; return `<button class="prac figcard" data-fig="${id}"><span class="ic" style="background:var(--ice)">${I.cube}</span><span><h3>${esc(FIGS[id].title)}</h3><span class="muted small">${tr('Интерактивная схема темы')}</span></span><span class="mono small ${seen ? 'green' : 'muted'}">${seen ? I.check : ''}</span></button>`; }
function figSeen(id) { if (S.figs[id]) return; S.figs[id] = Date.now(); addXP(5); save(); toast(tr('+5 XP за схему')); }
// "Check yourself" on a drawing: XP for each part found first try, more when the personal best improves.
function figQuiz(id, ok, n) {
  const prev = S.figq[id], best = prev ? prev.best : 0;
  const xp = ok > best ? ok - best + 2 : ok === n ? 2 : 1;
  S.figq[id] = { best: Math.max(best, ok), n, at: Date.now() };
  addXP(xp); save(); toast(tr('+{0} XP за чертёж', xp));
}
let fig3d = null, f3Load = null;
function hasWebGL() { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))); } catch (e) { return false; } }
function openFigure(id, node) {
  if (typeof FIGS === 'undefined' || !FIGS[id]) return;
  const add = (tag, attrs) => new Promise((ok, no) => { const e = document.createElement(tag); Object.assign(e, attrs); e.onload = ok; e.onerror = no; document.head.appendChild(e); });
  // the NVL72 rack opens as a real 3D model; without WebGL it falls back to the flat diagram
  if (id === 't2-2b' && !node && hasWebGL()) {
    fig3d = fig3d || Promise.all([add('link', { rel: 'stylesheet', href: 'figs/3d/nvl72.css' }), add('script', { src: 'figs/3d/three.min.js' }).then(() => add('script', { src: 'figs/3d/OrbitControls.js' })).then(() => add('script', { src: 'figs/3d/nvl72.js' }))]).catch((e) => { fig3d = null; throw e; });
    fig3d.then(() => NVL3D.open({ onSeen: () => figSeen(id) })).catch(() => toast(tr('Не удалось загрузить схему. Проверьте интернет и попробуйте ещё раз.')));
    return;
  }
  // figures marked d3 are real 3D scenes (figs/3d/engine.js); without WebGL they show their still picture in the flat viewer
  if (FIGS[id].d3 && hasWebGL()) {
    f3Load = f3Load || Promise.all([add('link', { rel: 'stylesheet', href: 'figs/3d/engine.css' }), (window.THREE ? Promise.resolve() : add('script', { src: 'figs/3d/three.min.js' })).then(() => (THREE.OrbitControls ? null : add('script', { src: 'figs/3d/OrbitControls.js' }))).then(() => add('script', { src: 'figs/3d/lib.js' })).then(() => add('script', { src: 'figs/3d/engine.js' }))]).catch((e) => { f3Load = null; throw e; });
    const c = COURSES[COURSE] || {}, accent = { nvidia: '#76b900', amd: '#ff4b52' }[trackOf(c)] || '#ff6a13';
    f3Load.then(() => FIG3D.open(id, { node, code: c.code, accent, onSeen: figSeen, onQuiz: figQuiz, onClose: () => { if (view === 'figs') { const y = window.scrollY; renderFigs(); window.scrollTo(0, y); } } })).catch(() => toast(tr('Не удалось загрузить схему. Проверьте интернет и попробуйте ещё раз.')));
    return;
  }
  figCss = figCss || add('link', { rel: 'stylesheet', href: 'figs/view.css' }).catch(() => { figCss = null; });
  figJs = figJs || (window.FIGV ? Promise.resolve() : add('script', { src: 'figs/view.js' }).catch(e => { figJs = null; throw e; }));
  Promise.all([figCss, figJs]).then(() => FIGV.open(id, { node, onSeen: figSeen, onQuiz: figQuiz, onClose: () => { if (view === 'figs') { const y = window.scrollY; renderFigs(); window.scrollTo(0, y); } } })).catch(() => toast(tr('Не удалось загрузить схему. Проверьте интернет и попробуйте ещё раз.')));
}
function renderFigs() {
  view = 'figs';
  const all = Object.keys(FIGS), seen = all.filter(id => S.figs[id]).length;
  full(`<div class="lesson-top"><button class="x" data-back aria-label="${tr('Закрыть')}">${I.x}</button><h2 style="font-size:1.125rem">${tr('Интерактивные схемы')}</h2><span class="mono small muted">${seen}/${all.length}</span></div>
    <div class="hero" style="grid-template-columns:72px 1fr">${mascot('cheer', 72)}<div class="bubble">${tr('Каждую тему можно разобрать как устройство: нажмите на деталь, чтобы увидеть её цифры для экзамена.')}</div></div>
    ${UNITS.filter(d => unitTopics(d).some(t => figsFor(t).length)).map(d => `<h2 class="sub-h">${esc(DOMAINS[d].name)}</h2><div class="list">${unitTopics(d).flatMap(t => figsFor(t).map(id => [t, id])).map(([t, id]) => `<button class="vid figrow ${S.figs[id] ? 'seen' : ''}" data-fig="${id}"><span class="vi">${S.figs[id] ? I.check : I.cube}</span><span class="vt"><b>${esc(FIGS[id].title)}${FIGS[id].nw ? ` <span class="newtag">${tr('Новое')}</span>` : ''}</b><span class="muted small">${t} · ${esc(TOPICS[t])}</span></span></button>`).join('')}</div>`).join('')}
    <div style="height:24px"></div>`);
}
// Re-reading feels productive but recalling works better: on a repeat visit the definitions start covered.
let theoryHide = null;
function renderTheory(t, thenStart) {
  if (view !== 'theory' || !glossFrom || glossFrom[0] !== t) theoryHide = nodeLevel(t) >= 1;
  view = 'theory'; glossFrom = [t, thenStart];
  const cards = G.filter(g => g.t === t);
  // A course may give each topic a short connected text (LESSONS in its data.js); it comes before the cards.
  const lesson = typeof LESSONS !== 'undefined' && Array.isArray(LESSONS[t]) && LESSONS[t].length ? LESSONS[t] : null;
  full(`<div class="lesson-top"><button class="x" data-back aria-label="${tr('Закрыть')}">${I.x}</button><h2 style="font-size:1.125rem">${esc(TOPICS[t])}</h2></div>
    <div class="lesson-body" style="padding-bottom:110px">
      <div class="hero" style="grid-template-columns:72px 1fr">${mascot('think', 72)}<div class="bubble">${lesson ? tr('Прочитай коротко о теме и пробеги понятия. Потом проверим, что запомнилось.') : tr('Сначала пробеги ключевые понятия. Потом проверим, что запомнилось.')}</div></div>
      ${lesson ? `<div class="lesson-txt">${lesson.map(p => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
      ${figsFor(t).map(figCard).join('')}
      ${TKEYS.indexOf(t) < 2 ? `<button class="btn sm dark gl-link" data-gloss>${tr('Новичок в IT? Сначала словарь базовых терминов')}</button>` : ''}
      ${cards.length ? `<div class="seg2 thide" role="group" aria-label="${tr('Как читать')}"><button data-thide="0" aria-pressed="${!theoryHide}">${tr('Читать')}</button><button data-thide="1" aria-pressed="${theoryHide}">${tr('Вспомнить')}</button></div>${theoryHide ? `<p class="muted small">${tr('Попробуй вспомнить определение, потом нажми на карточку. Так запоминается прочнее, чем при перечитывании.')}</p>` : ''}` : ''}
      <div class="theory ${theoryHide ? 'hide' : ''}">${cards.map(g => theoryHide ? `<button class="t" data-tcard aria-expanded="false"><b>${esc(g.term)}</b><span>${esc(g.def)}</span><em>${tr('Показать')}</em></button>` : `<div class="t"><b>${esc(g.term)}</b><span>${esc(g.def)}</span></div>`).join('') || tr('<p class="muted">Для этой подтемы карточек нет, учимся сразу на вопросах.</p>')}</div>
    </div>
    <div class="sheet"><div class="sheet-in"><button class="btn" data-start="${t}" data-skipintro="1">${thenStart ? tr('Понятно, к заданиям') : tr('Начать урок')}</button></div></div>`);
}
// Notes = the unit's cheat sheet. Open it before a lesson or a unit test, or after mistakes; every topic leads straight back
// to practice, and the weakest one is marked, so reading always ends in retrieval (testing beats re-reading).
function renderNotes(d) {
  view = 'notes'; notesD = d;
  const tps = unitTopics(d), open = tps.filter(t => nodeUnlocked(t));
  const weak = open.slice().sort((a, b) => nodeLevel(a) - nodeLevel(b))[0] || null, ui = UNITS.indexOf(d), m = Math.round(domainMastery(d) * 100);
  const figs = tps.flatMap(t => figsFor(t).map(id => `<button class="chip" data-fig="${id}">${I.cube}<span>${t} ${esc(FIGS[id].title)}</span></button>`)).join('');
  full(`<div class="lesson-top"><button class="x" data-back aria-label="${tr('Закрыть')}">${I.x}</button><h2 style="font-size:1.125rem">${tr('Конспект')}</h2></div>
    <div class="ntabs" role="tablist">${UNITS.map((u, i) => `<button role="tab" aria-selected="${u === d}" class="${u === d ? 'on' : ''}" data-notes="${u}"><b>${i + 1}</b><i style="--m:${Math.round(domainMastery(u) * 100)}%"></i></button>`).join('')}</div>
    <div class="n-head"><div class="k">${tr('Раздел')} ${ui + 1}</div><h2>${esc(DOMAINS[d].name)}</h2>
      <div class="n-m"><div class="meter"><i style="width:${m}%"></i></div><span class="mono small">${tr('освоено {0}%', m)}</span></div>
      <p class="muted small">${tr('Пробеги глазами, потом проверь себя: так запоминается лучше.')}</p></div>
    <div class="n-topics">${tps.map(t => { const un = nodeUnlocked(t), lv = nodeLevel(t); return `<div class="n-t ${t === weak && lv < NODE_LEVELS ? 'weak' : ''} ${un ? '' : 'locked'}">
      <div class="n-tt"><span class="mono small muted">${t}</span><b>${esc(TOPICS[t])}</b><span class="lvl-dots">${Array.from({ length: NODE_LEVELS }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</span>${t === weak && lv < NODE_LEVELS ? `<span class="n-weak">${tr('слабое место')}</span>` : ''}</div>
      ${un ? `<div class="n-tb"><button class="btn sm dark" data-theory="${t}">${tr('Теория')}</button><button class="btn sm" data-start="${t}">${lv ? tr('Проверить себя') : tr('Начать урок')}</button></div>` : `<span class="muted small">${tr('Откроется по пути')}</span>`}</div>`; }).join('')}</div>
    ${figs ? `<div class="figchips"><span class="muted small">${tr('Схемы раздела')}</span>${figs}</div>` : ''}
    <div class="notes">${NOTES[d].map(([h, items]) => `<h3>${esc(h)}</h3><ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('')}</div>
    ${weak ? `<div class="n-cta"><button class="btn" data-start="${weak}">${tr('Проверить себя: {0}', esc(TOPICS[weak]))}</button></div>` : ''}`);
  const on = document.querySelector('.ntabs .on'), strip = document.querySelector('.ntabs');
  if (on && strip) strip.scrollLeft = on.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2;
}

function renderGloss() {
  view = 'gloss';
  full(`<div class="lesson-top"><button class="x" data-back aria-label="${tr('Закрыть')}">${I.x}</button><h2 style="font-size:1.125rem">${tr('Словарь для новичка')}</h2></div>
    <div class="hero" style="grid-template-columns:72px 1fr">${mascot('think', 72)}<div class="bubble">${tr('Эти слова встречаются в вопросах с первого урока. Прочитай один раз, дальше будет проще.')}</div></div>
    <div class="theory gloss">${BASICS.map(([term, def]) => { const t = tr(term); return `<div class="t"><b${/[А-Яа-яЁё]/.test(t) ? '' : ' lang="en"'}>${esc(t)}</b><span>${esc(def)}</span></div>`; }).join('')}</div>`);
}

// ── streak screen ──
function renderStreak(celebrate) {
  view = 'streak';
  const st = streakNow(), t = today();
  const monday = addDays(t, -((parseDay(t).getDay() + 6) % 7));
  const week = [tr('Пн'), tr('Вт'), tr('Ср'), tr('Чт'), tr('Пт'), tr('Сб'), tr('Вс')].map((lbl, i) => {
    const k = addDays(monday, i), on = !!S.activeDays[k], ice = S.freezeDays.includes(k);
    return `<div class="d"><span class="c ${on ? 'on' : ice ? 'ice' : ''} ${k === t ? 'today' : ''}">${on ? I.fire : ice ? I.ice : ''}</span>${lbl}</div>`;
  }).join('');
  const start = addDays(monday, -21);
  const month = Array.from({ length: 28 }, (_, i) => { const k = addDays(start, i); const fut = parseDay(k) > parseDay(t); return `<span class="${fut ? 'fut' : S.activeDays[k] ? 'on' : S.freezeDays.includes(k) ? 'ice' : ''}">${parseDay(k).getDate()}</span>`; }).join('');
  const nextM = MILESTONES.find(m => m > st) || 365;
  const goalLeft = Math.max(0, S.streakGoal - st);
  full(`<div class="lesson-top"><button class="x" data-back aria-label="${tr('Закрыть')}">${I.x}</button><h2 style="font-size:1.125rem">${tr('Серия')}</h2></div>
    <div style="display:grid;gap:16px;padding-bottom:${celebrate ? 110 : 24}px">
      <div class="streak-hero">
        <svg class="flame-big ${st ? '' : 'off'} ${celebrate ? 'anim' : ''}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3.5-1.5 5.2-1.5 7.6 0 1.3.9 2.2 2 2.2 1.6 0 2.3-1.6 1.8-3.7C17 10 19 12.8 19 15.5 19 19.6 15.9 22 12 22s-7-2.4-7-6.4C5 10.7 9.8 8.3 12 2z"/></svg>
        <div class="streak-num ${st ? '' : 'off'}">${st}</div>
        <h2>${celebrate ? (st === 1 ? tr('Серия началась!') : tr('Серия продлена!')) : st ? days(st) + tr(' подряд') : tr('Серии пока нет')}</h2>
        <p class="muted small">${doneToday() ? tr('Сегодня уже засчитано. Возвращайся завтра.') : st ? tr('Сегодня ещё не занимался. Один урок продлит серию.') : tr('Пройди урок, чтобы зажечь огонь.')}</p>
      </div>
      <div class="card"><div class="week">${week}</div></div>
      <div class="card">
        <div class="kv"><span>${tr('Цель серии')}</span><span class="mono">${Math.min(st, S.streakGoal)} / ${S.streakGoal}</span></div>
        <div class="meter"><i style="width:${Math.min(1, st / S.streakGoal) * 100}%;background:var(--orange)"></i></div>
        <p class="muted small">${goalLeft ? tr('Ещё ') + days(goalLeft) + tr(' до цели.') : tr('Цель достигнута! Поставь новую.')}</p>
        <div class="opts4">${[7, 14, 30, 60].map(g => `<button class="${S.streakGoal === g ? 'on' : ''}" data-sgoal="${g}" aria-pressed="${S.streakGoal === g}">${g}</button>`).join('')}</div>
      </div>
      <div class="card">
        <div class="kv"><span style="display:flex;gap:8px;align-items:center;color:var(--ice)">${I.ice.replace('<svg', '<svg width="22" height="22"')}${tr('Заморозки')}</span><span class="mono">${S.freezes} / ${MAX_FREEZES}</span></div>
        <p class="muted small">${tr('Если пропустишь день, заморозка сработает сама и серия не сгорит. Новая даётся на вехах серии: 7, 14, 30 дней и дальше.')}</p>
      </div>
      <div class="card"><h3>${tr('Последние 4 недели')}</h3><div class="month">${month}</div></div>
      <div class="card"><h3>${tr('Вехи · следующая')} ${nextM}</h3><div class="miles">${MILESTONES.map(m => `<div class="mile ${S.milestones.includes(m) || (S.streak.best || 0) >= m ? 'got' : ''}"><b>${m}</b>${m >= 7 ? `<span>${I.ice.replace('<svg', '<svg width="10" height="10"')}</span>` : ''}</div>`).join('')}</div><p class="muted small">${tr('Рекорд:')} ${days(S.streak.best || 0)}</p></div>
      <div class="card">
        <h3 style="display:flex;gap:8px;align-items:center">${I.bell.replace('<svg', '<svg width="20" height="20"')}${tr('Напоминание')}</h3>
        <p class="muted small">${tr('Поставь ежедневное напоминание, чтобы не терять серию.')}</p>
        ${remindBlock()}
      </div>
    </div>${celebrate ? `<div class="sheet"><div class="sheet-in"><button class="btn" data-back>${tr('Продолжить')}</button></div></div>` : ''}`);
  if (celebrate) { fx.play('streak'); fx.haptic('success'); const fl = $app.querySelector('.flame-big'); setTimeout(() => { fx.burstAt(fl, { n: 40, speed: 8, up: true, spread: 2.2, colors: ['#FF6A13', '#FFC800', '#FFA067', '#F4F0E8'], gravity: -0.05 }); fx.pop($app.querySelector('.streak-num')); }, 350); if (st > 1) confetti(); }
}
// ── reminders (notify.js in the browser; native.js schedules local notifications in the iOS app) ──
let remindT = null;
const dueCount = () => { const now = Date.now(); return Object.values(S.cards).filter(c => c && c.due && c.due <= now).length; };
const lastDay = () => Object.keys(S.activeDays).sort().pop() || '';
function remindSoon() {
  if (!window.NOTIFY) return;
  clearTimeout(remindT);
  remindT = setTimeout(() => { const cur = currentNode(); NOTIFY.sync({ at: S.remindAt || '20:00', day: today(), done: doneToday(), lastDay: lastDay(), streak: streakNow(), dues: Object.values(S.cards).map(c => c && c.due).filter(Boolean), examDays: examDaysLeft(), topic: cur ? TOPICS[cur] : '', code: CM.code }); }, 400);
}
async function remindToggle(on) {
  const N = window.NOTIFY;
  const el = document.getElementById('remind'); if (el && /^\d\d:\d\d$/.test(el.value)) S.remindAt = el.value;
  if (!N || N.status() === 'unsupported') { save(); return downloadICS(); }
  if (on) {
    const st = await N.enable();
    if (st === 'on') { fx.play('notify'); toast(tr('Напомню каждый день в {0}', S.remindAt)); }
    else if (st === 'denied') toast(tr('Уведомления запрещены в браузере. Разреши их в настройках сайта или добавь напоминание в календарь'));
  } else { N.disable(); toast(tr('Напоминания выключены')); }
  save();
  if (view === 'streak') renderStreak(false); else if (view === 'settings') renderSettings(); else if (view === 'learn') renderLearn();
}
// The reminder block on the Streak screen and in Settings: a real notification where the browser can show one,
// a calendar event everywhere else.
function remindBlock() {
  const st = window.NOTIFY ? NOTIFY.status() : 'unsupported';
  const time = `<input type="time" id="remind" value="${esc(S.remindAt)}" aria-label="${tr('Время напоминания')}">`;
  if (st === 'native' || st === 'unsupported') return `<div class="row remind-ctl">${time}<button class="btn sm" data-ics>${st === 'native' ? tr('Напомнить') : tr('Добавить в календарь')}</button></div>${st === 'unsupported' ? `<p class="muted small">${tr('Этот браузер не показывает уведомления от сайта. Календарь напомнит в нужное время.')}</p>` : ''}`;
  if (st === 'on') return `<div class="row remind-ctl">${time}<button class="btn sm dark" data-remind-off>${tr('Выключить')}</button></div><p class="muted small">${tr('Включено. Не чаще раза в день, с 8:00 до 21:30, и ни одного, если урок уже пройден. После перерыва напоминаю реже.')}</p><div class="link-row"><button class="link-btn" data-remind-test>${tr('Проверить')}</button><button class="link-btn" data-ics>${tr('Ещё и в календарь (.ics)')}</button></div>`;
  return `<div class="row remind-ctl">${time}<button class="btn sm" data-remind-on>${tr('Включить уведомления')}</button></div>${st === 'denied' ? `<p class="muted small">${tr('Уведомления запрещены в браузере. Разреши их в настройках сайта или добавь напоминание в календарь')}</p>` : ''}<div class="link-row"><button class="link-btn" data-ics>${tr('Или добавить в календарь (.ics)')}</button></div>`;
}
// Asked in the app first, after the first finished lesson, never on the first screen; "not now" asks again 3 lessons later.
function remindAsk() {
  if (!window.NOTIFY || !NOTIFY.shouldAsk(S.stats.lessons) || NOTIFY.status() === 'unsupported') return '';
  return `<div class="card ask-card"><div class="ask-ic">${I.bell}</div><div><h3>${tr('Не теряй темп')}</h3><p class="muted small">${tr('Напомню один раз в день в {0}, только если урок ещё не пройден. Время можно поменять в «Серии».', esc(S.remindAt))}</p>
    <div class="row"><button class="btn sm" data-ask-yes>${tr('Напоминать')}</button><button class="btn sm dark" data-ask-later>${tr('Не сейчас')}</button></div></div></div>`;
}
function downloadICS() {
  const v = (document.getElementById('remind') || {}).value || '20:00';
  S.remindAt = v; save();
  const [h, m] = v.split(':');
  const d = new Date(); const dt = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + CM.app + '//RU', 'BEGIN:VEVENT', 'UID:aiio-path-daily' + CM.ls + '@asgcompute', 'DTSTAMP:' + dt + 'T000000Z',
    'DTSTART:' + dt + 'T' + pad(h) + pad(m) + '00', 'DURATION:PT10M', 'RRULE:FREQ=DAILY', tr('SUMMARY:{0}: урок дня', CM.app), tr('DESCRIPTION:Сохрани серию: ') + location.href,
    'URL:' + location.href, 'BEGIN:VALARM', 'ACTION:DISPLAY', tr('DESCRIPTION:Пора на урок {0}', CM.app), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'aiio-path-reminder.ics';
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  toast(tr('Открой файл, чтобы добавить напоминание'));
}

// ── lesson engine ──
const LS_LES = 'aiio-path-lesson-v1';
const mcqItem = (q, rev) => ({ type: 'mcq', id: q.id, order: shuffle([0, 1, 2, 3]), rev: rev || false });
const pickQs = (pool, n) => shuffle(pool).sort((a, b) => box(a.id) - box(b.id)).slice(0, n);
// Two flashcards are too close to be each other's "false" definition when they share a key word or one names the other.
const STOP = new Set(['nvidia', 'gpu', 'gpus', 'the', 'and', 'for', 'with']);
const keyWords = g => ((g[3] + ' ' + g.term).match(/[A-Za-z][A-Za-z0-9-]{2,}/g) || []).map(w => w.toLowerCase()).filter(w => !STOP.has(w));
const SAME = [['nim', 'ai enterprise'], ['bf16', 'mixed precision'], ['ib поколения', 'quantum'], ['bluefield', 'doca'], ['bluefield', 'dpu'], ['rdma', 'gpudirect'], ['triton', 'dynamic batching']];
function confusable(a, b) {
  const wa = new Set(keyWords(a));
  if (keyWords(b).some(w => wa.has(w))) return true;
  const ta = (a[3] + ' ' + a.term).toLowerCase(), tb = (b[3] + ' ' + b.term).toLowerCase();
  if (a.def.toLowerCase().includes(b.term.toLowerCase()) || b.def.toLowerCase().includes(a.term.toLowerCase())) return true;
  return SAME.some(([x, y]) => (ta.includes(x) && (tb.includes(y) || b.def.toLowerCase().includes(y))) || (ta.includes(y) && (tb.includes(x) || b.def.toLowerCase().includes(x))));
}
function tfItem(t, d) {
  const pool = G.filter(g => g.t === t); const src = pool.length ? pool : G.filter(g => g.d === d);
  const g = src[Math.floor(Math.random() * src.length)];
  let truth = Math.random() < 0.5, shown = g;
  if (!truth) {
    const ok = o => o.id !== g.id && !confusable(g, o);
    const near = G.filter(o => o.t === g.t && ok(o)), dom = G.filter(o => o.d === g.d && ok(o));
    const cand = near.length ? near : dom.length ? dom : G.filter(ok);
    if (cand.length) shown = cand[Math.floor(Math.random() * cand.length)]; else truth = true;
  }
  return { type: 'tf', g: g.id, shown: shown.id, truth };
}
function matchItem(t, d) {
  let pool = shuffle(G.filter(g => g.t === t));
  if (pool.length < 4) pool = pool.concat(shuffle(G.filter(g => g.d === d && g.t !== t))).slice(0, 4);
  const ids = pool.slice(0, 4).map(g => g.id);
  return { type: 'match', ids, defs: shuffle(ids), done: [], selT: null, selD: null, bad: null, errors: 0, errIds: [] };
}
function interleaveQs(t, n) {
  // questions from earlier, already-started topics: due first, then weakest
  const idx = TKEYS.indexOf(t);
  const prev = Q.filter(x => TKEYS.indexOf(x.t) < idx && nodeLevel(x.t) >= 1);
  if (!prev.length) return [];
  const now = Date.now();
  const due = shuffle(prev.filter(x => S.cards[x.id] && S.cards[x.id].due <= now));
  return due.concat(pickQs(prev.filter(x => !due.includes(x)), n)).slice(0, n).map(q => mcqItem(q, 'prev'));
}
// Each level of a topic is a different lesson: level 2 mixes in earlier topics, level 3 drops the easy formats and adds neighbouring topics.
const LEVEL_INFO = [
  () => tr('5 вопросов темы, «верно или нет» и сопоставление'),
  () => tr('другие вопросы темы и два из прошлых тем'),
  () => tr('уровень экзамена: только вопросы, включая соседние темы'),
];
function startLesson(t) {
  const saved = loadLesson(); if (saved && saved.topic === t) return resumeLesson(saved);
  const d = 'd' + t.split('.')[0], lvl = Math.min(nodeLevel(t), NODE_LEVELS - 1);
  const qs = pickQs(Q.filter(x => x.t === t), 5).map(q => mcqItem(q));
  const prev = interleaveQs(t, lvl ? 2 : 1);
  let items;
  if (lvl === 0) items = [qs[0], qs[1], tfItem(t, d), qs[2], matchItem(t, d), qs[3], prev[0], qs[4]];
  else if (lvl === 1) items = [qs[0], prev[0], qs[1], matchItem(t, d), qs[2], tfItem(t, d), qs[3], prev[1], qs[4]];
  else { const near = pickQs(Q.filter(x => x.d === d && x.t !== t), 2).map(q => mcqItem(q, 'near')); items = [qs[0], qs[1], near[0], qs[2], prev[0], qs[3], near[1], qs[4], prev[1]]; }
  learnY = null;
  newLesson('lesson', items.filter(Boolean), { topic: t, d });
}
function startTest(d) {
  const saved = loadLesson(); if (saved && saved.kind === 'test' && saved.d === d) return resumeLesson(saved);
  const items = [];
  unitTopics(d).forEach(t => { const q = pickQs(Q.filter(x => x.t === t), 1)[0]; if (q) items.push(q); });
  const rest = pickQs(Q.filter(x => x.d === d && !items.includes(x)), 12 - items.length);
  learnY = null;
  newLesson('test', shuffle(items.concat(rest)).slice(0, 12).map(q => mcqItem(q)), { d });
}
function newLesson(kind, items, extra) { if (kind === 'lesson') try { window.ASGCountLesson?.(); } catch (e) {} L = Object.assign({ kind, items, i: 0, missed: [], correct: 0, wrong: 0, miss1: 0, paid: 0, combo: 0, sel: null, fb: null, t0: Date.now(), sid: Math.random().toString(36).slice(2) }, extra); storeLesson(); renderLesson(); }
// Lessons and unit tests survive a reload, the back button and a language switch.
const SAVED_KINDS = ['lesson', 'test', 'review', 'weak', 'refill', 'service'];
function storeLesson() {
  if (!L || !SAVED_KINDS.includes(L.kind)) return;
  const o = { kind: L.kind, topic: L.topic || null, d: L.d, items: L.items, i: L.i + (L.fb ? 1 : 0), missed: L.missed, correct: L.correct, wrong: L.wrong, miss1: L.miss1, paid: L.paid, secs: Math.round((Date.now() - L.t0) / 1000), at: Date.now(), sid: L.sid };
  try { localStorage.setItem(LS_LES, JSON.stringify(o)); L.stored = true; } catch (e) {}
}
function loadLesson() {
  try {
    const o = JSON.parse(localStorage.getItem(LS_LES) || 'null');
    if (!isObj(o) || !SAVED_KINDS.includes(o.kind) || (o.d != null && !(has(DOMAINS, o.d))) || (o.d == null && (o.kind === 'lesson' || o.kind === 'test')) || (o.topic && !(has(TOPICS, o.topic))) || Date.now() - num(o.at, 0) > 3 * DAY) return null;
    const items = arr(o.items).filter(it => isObj(it) && (it.type === 'mcq' ? QBY[it.id] : it.type === 'tf' ? GBY[it.g] && GBY[it.shown] : it.type === 'match' && arr(it.ids).every(id => GBY[id])));
    if (!items.length || items.length !== arr(o.items).length) return null;
    return Object.assign(o, { items, i: int(o.i, 0, 0, items.length), missed: arr(o.missed).filter(id => QBY[id] || GBY[id]), correct: int(o.correct, 0, 0, 99), wrong: int(o.wrong, 0, 0, 99), miss1: int(o.miss1, 0, 0, 99), paid: int(o.paid, 0, 0, 99) });
  } catch (e) { return null; }
}
const clearLesson = () => { try { localStorage.removeItem(LS_LES); } catch (e) {} };
function resumeLesson(o) {
  if (o && o.kind === 'lesson' && o.i < o.items.length) try { window.ASGCountLesson?.(); } catch (e) {}
  L = Object.assign({ combo: 0, sel: null, fb: null }, o, { t0: Date.now() - (o.secs || 0) * 1000 });
  L.items.forEach(it => { if (it.type === 'match') Object.assign(it, { done: [], selT: null, selD: null, bad: null, errors: 0, errIds: [] }); });
  if (L.i >= L.items.length) return safeFinish();
  renderLesson();
}
function announce(msg) { const el = document.getElementById('sr-live'); if (el) { el.textContent = ''; setTimeout(() => { el.textContent = msg; }, 60); } }
let showOrig = false;

function renderLesson() {
  view = 'lesson';
  const it = L.items[L.i];
  const pct = Math.round(L.i / L.items.length * 100);
  const top = `<div class="lesson-top"><button class="x" data-quit aria-label="${tr('Выйти, урок сохранится')}">${I.x}</button><div class="bar ${L.combo >= 3 ? 'hot' : ''}" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${tr('Прогресс урока')}"><i style="width:${pct}%"></i></div></div>`;
  const combo = L.combo >= 3 ? `<span class="combo ${L.combo >= 10 ? 'blaze' : ''}">${I.fire}${tr('Серия ×')}${L.combo}</span>` : '';
  const mark = (ok, label) => `<span class="mk ${ok ? 'ok' : 'no'}" aria-hidden="true">${ok ? I.check : I.x}</span><span class="sr">${label}</span>`;
  let body = '', canCheck = false;
  if (it.type === 'mcq') {
    const q = QBY[it.id], lock = !!L.fb, orig = showOrig && XL;
    const qlang = orig || q.viEn ? ' lang="en"' : '';
    body = `<p class="qtype">${it.rev === 'near' ? `<span class="rev">${tr('Из соседней темы')}</span>` : it.rev ? tr('<span class="rev">Повтор из прошлых тем</span>') : ''}${combo}<span>${q.t} ${esc(TOPICS[q.t])}</span>${XL ? `<button class="orig" data-orig aria-pressed="${orig}" aria-label="${tr('Показать оригинал на английском')}">EN</button>` : ''}</p>
      <div class="qtext"${qlang}>${esc(orig ? q.orig : q.text)}</div>
      <div class="choices"${qlang}>${it.order.map((oi, k) => {
        let cls = '', mk = '';
        if (lock) { if (oi === 0) { cls = 'right'; mk = mark(true, tr('Верный ответ')); } else if (k === L.sel) { cls = 'wrong'; mk = mark(false, tr('Твой ответ, неверно')); } } else if (k === L.sel) cls = 'sel';
        return `<button class="choice ${cls}" data-ch="${k}" ${lock ? 'disabled' : ''} aria-pressed="${k === L.sel}"><span class="n">${k + 1}</span><span>${esc(orig ? q.okeys[oi] : q.opts[oi])}</span>${mk}</button>`;
      }).join('')}</div>`;
    canCheck = L.sel !== null;
  } else if (it.type === 'tf') {
    const g = GBY[it.g], s = GBY[it.shown];
    body = `<p class="qtype">${combo}<span>${tr('Верно ли определение?')}</span></p>
      <div class="tf-card"><div class="term">${esc(g.term)}</div><div>${esc(s.def)}</div></div>
      <div class="choices">${[tr('Верно'), tr('Неверно')].map((lbl, k) => {
        let cls = '', mk = ''; const val = k === 0;
        if (L.fb) { if (val === it.truth) { cls = 'right'; mk = mark(true, tr('Верный ответ')); } else if (L.sel === k) { cls = 'wrong'; mk = mark(false, tr('Твой ответ, неверно')); } } else if (L.sel === k) cls = 'sel';
        return `<button class="choice ${cls}" data-ch="${k}" ${L.fb ? 'disabled' : ''} aria-pressed="${L.sel === k}"><span class="n">${k + 1}</span><span>${lbl}</span>${mk}</button>`;
      }).join('')}</div>`;
    canCheck = L.sel !== null;
  } else {
    body = `<p class="qtype">${combo}<span>${tr('Соедини термины с определениями')}</span></p>
      <div class="match">
        <div class="terms">${it.ids.map(id => `<button class="chip ${it.done.includes(id) ? 'ok' : it.selT === id ? 'sel' : ''}" data-mt="${id}" ${it.done.includes(id) ? 'disabled' : ''} aria-pressed="${it.selT === id}">${it.done.includes(id) ? `<span class="mk ok" aria-hidden="true">${I.check}</span>` : ''}${esc(GBY[id].term)}</button>`).join('')}</div>
        ${it.defs.map(id => `<button class="chip def ${it.done.includes(id) ? 'ok' : it.selD === id ? 'sel' : ''} ${it.bad === 'd' + id ? 'bad' : ''}" data-md="${id}" ${it.done.includes(id) ? 'disabled' : ''} aria-pressed="${it.selD === id}">${esc(GBY[id].def)}</button>`).join('')}
      </div>`;
  }
  let sheet = '';
  if (L.fb) {
    const ok = L.fb.ok;
    let ex = '';
    if (it.type === 'mcq') { const q = QBY[it.id]; const eo = showOrig && XL; ex = (ok ? '' : `<div class="answer">${tr('Правильно:')} <span${eo ? ' lang="en"' : ''}>${esc(eo ? q.okeys[0] : q.opts[0])}</span></div>`) + `<div class="ex">${esc(q.ex)}</div>`; }
    else if (it.type === 'tf') { const g = GBY[it.g]; ex = `<div class="ex"><b>${esc(g.term)}</b>: ${esc(g.def)}</div>`; }
    else ex = `<div class="ex">${it.errors ? tr('Ошибок при сопоставлении: ') + it.errors + '.' + it.errIds.map(id => `<br><b>${esc(GBY[id].term)}</b>: ${esc(GBY[id].def)}`).join('') : tr('Все пары с первой попытки.')}</div>`;
    const words = ok ? (L.combo >= 5 ? [tr('Ты в ударе!'), tr('Неудержимо!')] : [tr('Отлично!'), tr('Верно!'), tr('Так держать!'), tr('Точно в цель!')]) : [tr('Не совсем'), tr('Почти!'), tr('Запомним это')];
    sheet = `<div class="sheet ${ok ? 'ok' : 'bad'}"><div class="sheet-in">
      <div class="verdict">${mascot(ok ? (L.combo >= 5 ? 'cheer' : 'happy') : 'support', 56)}<h3><span class="mk ${ok ? 'ok' : 'no'}" aria-hidden="true">${ok ? I.check : I.x}</span>${words[Math.floor(Math.random() * words.length)]}</h3></div>
      ${L.conf === 'sure' ? `<div class="conf sure">${tr('Уверенная ошибка. Именно такие ошибки лучше всего исправляются, если сейчас вчитаться в объяснение.')}</div>` : L.conf === 'guess' ? `<div class="conf guess">${tr('Угадано. Вопрос вернётся раньше, чтобы знание закрепилось.')}</div>` : ''}
      ${ex}
      ${!ok && it.type === 'mcq' ? (fid => figBtn(fid, figNodeFor(fid, QBY[it.id].okeys[0], QBY[it.id].orig)))(figFor(QBY[it.id].t)) : ''}${!ok && it.type === 'tf' ? (fid => figBtn(fid, figNodeFor(fid, GBY[it.g].term)))(figFor(GBY[it.g].t)) : ''}
      <button class="btn ${ok ? '' : 'red'}" data-next id="go">${tr('Продолжить')}</button></div></div>`;
  } else if (it.type !== 'match') sheet = `<div class="sheet"><div class="sheet-in"><button class="btn" data-check id="go" ${canCheck ? '' : 'disabled'}>${tr('Проверить')}</button></div></div>`;
  full(top + `<div class="lesson-body">${body}</div>` + sheet);
  fitSheetSpace();
}
let fbAt = 0;
function check() {
  const it = L.items[L.i];
  if (L.fb || L.sel === null || it.type === 'match') return;
  let ok;
  // A correct answer that took long counts as 'hard' (rating 2), so it comes back sooner; no extra button needed.
  const r = (Date.now() - (L.qAt || L.t0)) / 1000 > 30 ? 2 : 3;
  if (it.type === 'mcq') { ok = it.order[L.sel] === 0; grade(it.id, ok, r); }
  else { ok = (L.sel === 0) === it.truth; grade(it.g, ok, r); }
  try { if (window.ASGAnalytics) { const q = QBY[it.id] || QBY[it.g] || {}; ASGAnalytics.track('quiz_answer', { course: COURSE, topic: q.t || '', correct: !!ok }); } } catch (e) {}
  L.conf = '';
  resolve(ok);
}
function resolve(ok) {
  const it = L.items[L.i];
  S.stats.answered++;
  if (ok) { L.correct++; L.combo++; S.stats.correct++; S.stats.bestCombo = Math.max(S.stats.bestCombo, L.combo); sfx.ok(L.combo - 1); vibrate('light'); }
  else {
    const hadCombo = L.combo; L.wrong++; L.combo = 0; vibrate('error'); sfx.bad(); if (hadCombo >= 5) L.lostCombo = hadCombo;
    if (!it.again) L.miss1++;
    const mk = it.type === 'mcq' ? it.id : it.type === 'tf' ? it.g : null; if (mk && !L.missed.includes(mk)) L.missed.push(mk);
    if (!it.again && it.type !== 'match') { const copy = Object.assign({}, it, { again: true }); if (copy.order) copy.order = shuffle([0, 1, 2, 3]); L.items.push(copy); }
  }
  L.fb = { ok }; fbAt = performance.now();
  if (it.type === 'mcq') { const q = QBY[it.id]; announce((ok ? tr('Верно!') : tr('Неверно.') + ' ' + tr('Правильно:') + ' ' + q.opts[0]) + ' ' + q.ex); }
  else announce(ok ? tr('Верно!') : tr('Неверно.'));
  save(); storeLesson(); renderLesson();
  answerFx(ok, it);
  const go = document.getElementById('go'); go && go.focus({ preventScroll: true });
}
// The moment right after "Check": sparks from the right answer, a shake on a wrong one,
// and a louder, higher chord every time the run of right answers reaches 3, 5, 10, 15...
const COMBO_MARKS = [3, 5, 10, 15, 20, 30, 50];
function answerFx(ok, it) {
  const right = $app.querySelector('.choice.right') || $app.querySelector('.chip.ok:last-of-type'), wrong = $app.querySelector('.choice.wrong');
  const bar = $app.querySelector('.lesson-top .bar');
  if (ok) {
    fx.burstAt(right, { n: 16, speed: 5.5, colors: ['#3DD68C', '#A6F0C6', '#F4F0E8', '#FF6A13'] });
    if (bar) { bar.classList.remove('shine'); void bar.offsetWidth; bar.classList.add('shine'); }
    if (COMBO_MARKS.includes(L.combo)) {
      const c = $app.querySelector('.combo');
      setTimeout(() => { fx.play('combo', { step: L ? L.combo : 3 }); fx.pop(c); fx.burstAt(c, { n: 22, speed: 6, shape: 'star', colors: ['#FF6A13', '#FFC800', '#FFA067'] }); fx.float(c, tr('×{0} подряд!', L ? L.combo : ''), 'combo-f'); }, 260);
    }
  } else {
    fx.shake(wrong || $app.querySelector('.match'));
    if (L.lostCombo) { const n = L.lostCombo; L.lostCombo = 0; setTimeout(() => toast(tr('Серия ×{0} прервана. Начнём новую!', n)), 0); }
  }
}
function next() {
  if (!L.fb) return;
  L.fb = null; L.sel = null; L.conf = ''; L.qAt = Date.now(); L.i++;
  storeLesson();
  if (L.i >= L.items.length) return safeFinish();
  renderLesson();
}
// If the result screen ever fails, the saved lesson must not stay stuck on its last step: clear it and go home.
function safeFinish() {
  try { finishLesson(); }
  catch (e) { console.error(e); clearLesson(); L = null; save(); home(); }
}
function matchTap(kind, id) {
  const it = L.items[L.i];
  if (it.done.includes(id)) return;
  it.bad = null;
  if (kind === 't') it.selT = it.selT === id ? null : id; else it.selD = it.selD === id ? null : id;
  if (it.selT && it.selD) {
    if (it.selT === it.selD) { it.done.push(it.selT); if (!it.errIds.includes(it.selT)) grade(it.selT, true); fx.play('select'); fx.haptic('light'); }
    else { it.errors++; it.bad = 'd' + it.selD; vibrate('error'); fx.play('bad'); if (!it.errIds.includes(it.selT)) { it.errIds.push(it.selT); grade(it.selT, false); } }
    it.selT = null; it.selD = null;
  }
  if (it.done.length === it.ids.length) { L.sel = 0; resolve(it.errors <= 1); return; }
  renderLesson();
}
// The same saved lesson can be open in two tabs (PWA and browser). Whichever finishes first gets the reward.
function finishedElsewhere() {
  if (!L || !L.stored || !SAVED_KINDS.includes(L.kind)) return false;
  const o = loadLesson();
  return !o || o.sid !== L.sid;
}
function finishLesson() {
  if (finishedElsewhere()) { L = null; sync(); toast(tr('Этот урок уже засчитан в другой вкладке')); return home(); }
  const k = L.kind, perfect = L.wrong === 0, n1 = L.items.filter(x => !x.again).length;
  const secs = Math.round((Date.now() - L.t0) / 1000);
  const acc = Math.round(L.correct / Math.max(1, L.correct + L.wrong) * 100), acc1 = (n1 - L.miss1) / Math.max(1, n1);
  let xp = 0, title = tr('Урок пройден!'), note = '', failed = false;
  if (k === 'lesson') {
    const lvl = nodeLevel(L.topic);
    xp = lvl >= NODE_LEVELS ? 5 : 10 + Math.min(L.correct, 8) - Math.min(L.wrong, 3) + (perfect ? 5 : 0);
    xp = Math.max(1, xp - L.paid);
    S.nodes[L.topic] = Math.min(NODE_LEVELS, lvl + 1);
    S.stats.lessons++; if (ab) [1, 3, 10].forEach(n => { if (S.stats.lessons === n) ab.goal('lesson' + n); }); if (typeof PRO !== 'undefined') PRO.moment('lesson', S.stats.lessons); if (perfect) { S.stats.perfect++; note = tr('Без единой ошибки! +5 XP бонус'); }
    if (lvl + 1 === NODE_LEVELS) note = tr('Тема пройдена на максимум!');
  } else if (k === 'test') {
    const had = !!S.units[L.d], last = UNITS.indexOf(L.d) === UNITS.length - 1;
    if (L.miss1 <= 3) {
      xp = had ? 10 : 30 + (perfect ? 10 : 0); S.units[L.d] = true;
      title = had ? tr('Контрольная пересдана') : tr('Контрольная сдана!');
      if (!had && !last) note = tr('Открыт следующий раздел');
    } else {
      failed = true; xp = Math.max(1, Math.round(L.correct / 2)); title = tr('Контрольная не сдана');
      note = tr('С первой попытки верно {0} из {1}, нужно 9. Повтори темы раздела и попробуй снова.', n1 - L.miss1, n1);
    }
  } else {
    xp = L.correct ? 5 + L.correct : 0;
    title = k === 'service' ? tr('ЦОД обслужен') : tr('Тренировка завершена');
  }
  const xpBefore = todayXP();
  addXP(xp); checkBadges();
  // A new career stage is the one big moment of this result: unit and streak moments then wait quietly in the profile.
  if (careerReady() || campusReady()) { momentQ.length = 0; pendingStreak = false; }
  if (k === 'test' && title === tr('Контрольная сдана!')) moment(Object.assign({ kind: 'unit', badge: I.trophy, title: tr('Раздел {0} закрыт!', UNITS.indexOf(L.d) + 1), sub: DOMAINS[L.d].name, sound: 'unlock' }, shareOpt('unit:' + L.d)));
  const shareable = !failed && (k === 'lesson' || (k === 'test' && title === tr('Контрольная сдана!')));
  if (shareable) lastDone = { test: k === 'test', acc, name: k === 'test' ? DOMAINS[L.d].name : TOPICS[L.topic] };
  if (SAVED_KINDS.includes(k)) clearLesson();
  save();
  view = 'done';
  full(`<div class="done-screen">
    ${mascot(failed ? 'support' : 'cheer', 130)}
    <h1>${title}</h1>
    ${note ? `<p class="muted">${note}</p>` : ''}
    <div class="done-stats">
      <div class="ds" style="--c:var(--gold)"><div class="h">${tr('Опыт')}</div><div class="v">${I.bolt}<span data-count="${xp}">0</span></div></div>
      <div class="ds" style="--c:var(--green)"><div class="h">${tr('Точность')}</div><div class="v"><span data-count="${acc}" data-suffix="%">0</span></div></div>
    </div>
    ${recap(L.missed)}
    <div class="card" style="width:100%;text-align:left"><div class="kv"><span>${tr('Цель дня')}</span><span class="mono">${Math.min(todayXP(), S.goal)} / ${S.goal} XP</span></div><div class="meter goal-m"><i style="width:${Math.min(1, todayXP() / S.goal) * 100}%;background:var(--orange)"></i></div><div class="kv"><span class="muted">${tr('Время')}</span><span class="mono">${Math.floor(secs / 60)}:${pad(secs % 60)}</span></div></div>
  </div>
  <button class="btn" data-after>${tr('Продолжить')}</button>
  ${shareable ? shareLink('lesson') : ''}`);
  if (failed) sfx.bad(); else { sfx.done(); confetti(); }
  doneFx(xpBefore, failed);
  L = null; fbAt = performance.now(); flushToasts();
}
// Result screen: XP tokens fly into the day goal bar, the bar fills from where it was,
// and reaching the day goal gets its own sound and sparks. Then any queued big moment (level up, unit passed) shows.
function doneFx(xpBefore, failed) {
  const m = $app.querySelector('.goal-m'), fill = m && m.querySelector('i'), xpEl = $app.querySelector('.ds .v');
  const from = Math.min(1, xpBefore / S.goal), to = Math.min(1, todayXP() / S.goal);
  if (fill) fx.meter(fill, from, to, 1000);
  if (!failed && xpEl && m && to > from) fx.flyTo(xpEl, m, I.bolt, 5, () => fx.play('tick'));
  const hit = goalHit;
  if (hit) {
    goalHit = false;
    setTimeout(() => { fx.play('goal'); fx.haptic('success'); fx.glow(m); fx.burstAt(m, { n: 30, speed: 7, shape: 'star' }); fx.float(m, tr('Дневная цель выполнена!'), 'goal-f'); }, 1150);
  }
  flushMoments(hit ? 2300 : 1300);
}
function recap(ids) {
  if (!ids || !ids.length) return '';
  const rows = ids.slice(0, 4).map(id => QBY[id] ? `<div class="rc"><span class="rq">${esc(QBY[id].text)}</span><b>${esc(QBY[id].opts[0])}</b></div>` : GBY[id] ? `<div class="rc"><b>${esc(GBY[id].term)}</b><span class="rq">${esc(GBY[id].def)}</span></div>` : '').join('');
  return `<div class="recap"><div class="eyebrow" style="color:var(--orange)">${tr('Запомни перед следующим уроком')}</div>${rows}<p class="muted sm">${tr('Эти вопросы вернутся в повторении через 10 минут, а потом по графику твоей памяти.')}</p></div>`;
}

function pickReview(n) {
  const now = Date.now();
  const due = Q.filter(x => S.cards[x.id] && S.cards[x.id].due <= now).sort((a, b) => box(a.id) - box(b.id));
  let pick = due.slice(0, n);
  if (pick.length < n) pick = pick.concat(shuffle(Q.filter(x => S.cards[x.id] && !pick.includes(x))).sort((a, b) => box(a.id) - box(b.id)).slice(0, n - pick.length));
  if (pick.length < n) pick = pick.concat(shuffle(Q.filter(x => !pick.includes(x) && nodeUnlocked(x.t))).slice(0, n - pick.length));
  return shuffle(pick);
}
const weakQs = () => Q.filter(x => S.cards[x.id] && S.cards[x.id].w > 0 && S.cards[x.id].b <= 2);
function startReview(kind) {
  const qs = kind === 'refill' ? pickReview(3) : kind === 'weak' ? shuffle(weakQs()).slice(0, 12) : pickReview(10);
  if (!qs.length) { toast(tr('Пока нечего повторять')); return; }
  newLesson(kind, qs.map(q => mcqItem(q)));
}

// ── PRACTICE ──
let learnSeg = 'train';
function renderPractice() {
  view = 'practice'; tab = 'practice';
  const now = Date.now();
  const due = Q.filter(x => S.cards[x.id] && S.cards[x.id].due <= now).length;
  const weak = Q.filter(x => S.cards[x.id] && S.cards[x.id].w > 0 && S.cards[x.id].b <= 2).length;
  const gDue = G.filter(x => S.cards[x.id] && S.cards[x.id].due <= now).length;
  const item = (act, color, icon, title, sub, badge, dis) => `<button class="prac" data-${act} ${dis ? 'disabled' : ''}><span class="ic" style="background:${color}">${icon}</span><span><h3>${title}</h3><span class="muted small">${sub}</span></span>${badge ? `<span class="badge">${badge}</span>` : '<span></span>'}</button>`;
  const nV = vidTotal(), seen = Object.keys(S.vids || {}).filter(k => VIDS_ALL.includes(k)).length;
  const seg = `<div class="seg" role="group" aria-label="${tr('Обучение')}"><button class="${learnSeg === 'train' ? 'on' : ''}" data-seg="train" aria-pressed="${learnSeg === 'train'}">${tr('Тренировки')}</button><button class="${learnSeg === 'video' ? 'on' : ''}" data-seg="video" aria-pressed="${learnSeg === 'video'}">${tr('Видео')} <span class="mono small">${seen}/${nV}</span></button></div>`;
  // One obvious action on top (review what is due now), mistakes next to it, then the materials. Progress per section
  // lives on the Exam tab as readiness, so it is not repeated here.
  const train = `<button class="btn review-main" data-review>${due ? tr('Повторить сейчас') + ' · ' + due : tr('Повторить сейчас')}</button>
    <p class="muted small" style="margin:8px 2px 14px">${due ? tr('{0} {1} пора повторить', due, plural(due, tr('вопрос'), tr('вопроса'), tr('вопросов'))) : tr('Слабые и новые вопросы')}</p>
    ${weak ? `<div class="list">${item('weak', 'var(--red)', I.x, tr('Работа над ошибками'), tr('{0} {1} с ошибками', weak, plural(weak, tr('вопрос'), tr('вопроса'), tr('вопросов'))), weak, false)}</div>` : ''}
    <h2 class="sub-h">${tr('Материалы')}</h2>
    <div class="list">
      ${item('flash', 'var(--ice)', I.cards, tr('Карточки'), G.length + tr(' терминов и цифр') + (gDue ? ' · ' + gDue + tr(' к повторению') : ''), gDue || '', false)}
      ${Object.keys(FIGS).length ? item('figs', 'var(--ice)', I.cube, tr('Схемы'), figCountText(Object.keys(FIGS).length, Object.keys(FIGS).filter(id => S.figs[id]).length), '', false) : ''}
      ${item('notes', '#f2f2f2', I.book, tr('Конспект'), tr('Главное по каждому разделу'), '', false)}
      ${item('gloss', 'var(--gold)', I.chip, tr('Словарь для новичка'), tr('{0} базовых терминов простыми словами', BASICS.length), '', false)}
      ${item('seg="video"', '#ff3b30', I.play, tr('Видео по темам'), nV + tr(' ссылок на YouTube · просмотрено ') + seen, '', false)}
    </div>
`;
  page(`<h1 class="section-title">${tr('Обучение')}</h1>${seg}${learnSeg === 'video' ? renderVideos() : train}`);
}
const VIDS_ALL = [...VIDEOS.courses.map(c => c.id), ...VIDEOS.prep.map(c => c.id), ...Object.values(VIDEOS.domain).flat().map(x => x[0]), ...Object.values(VIDEOS.topic).flatMap(x => (x.v || []).map(v => v[0]))];
const vidTotal = () => VIDS_ALL.length;
function vlink(id, u, title, meta, kind) {
  const on = S.vids && S.vids[id];
  return `<a class="vid ${on ? 'seen' : ''}" href="${u}" target="_blank" rel="noopener" data-vid="${id}"><span class="vi ${kind || ''}">${on ? I.check : I.play}</span><span class="vt"><b>${esc(title)}</b><span class="muted small">${esc(meta)}</span></span></a>`;
}
// every video of a unit: jumps into long videos plus exact videos for its topics
const domVids = d => [...(VIDEOS.domain[d] || []).map(x => x[0]), ...unitTopics(d).flatMap(t => ((VIDEOS.topic[t] || {}).v || []).map(v => v[0]))];
function renderVideos() {
  const card = c => `<div class="vcard">${vlink(c.id, c.u, c.t, c.ch + ' · ' + c.len, 'big')}${c.parts ? `<div class="vparts">${c.parts.map(([n, s]) => `<a class="vchip" href="${YT(c.yt || '0WjfKQdfeMU', s)}" target="_blank" rel="noopener">${esc(n)} <span class="mono">${fmtT(s)}</span></a>`).join('')}</div>` : ''}</div>`;
  return `<div class="hero" style="grid-template-columns:72px 1fr">${mascot('cheer', 72)}<div class="bubble">${tr('Ссылки сразу открывают YouTube.')}</div></div>
    ${VIDEOS.courses.length ? `<h2 class="sub-h">${tr('С чего начать')}</h2>
    <div class="list">${VIDEOS.courses.map(card).join('')}</div>` : ''}
    ${VIDEOS.prep.length ? `<h2 class="sub-h">${tr('Как готовиться к экзамену')}</h2>
    <div class="list">${VIDEOS.prep.map(card).join('')}</div>` : ''}
    ${UNITS.map(d => `<details class="vdom" ${d === 'd1' ? 'open' : ''}><summary><span><b>${esc(DOMAINS[d].name)}</b> <span class="muted small">${tr('· {0}% экзамена', DOMAINS[d].w)}</span></span>${domVids(d).length ? `<span class="mono small">${domVids(d).filter(id => S.vids[id]).length}/${domVids(d).length}</span>` : ''}</summary>
      ${(VIDEOS.domain[d] || []).length ? `<div class="list">${VIDEOS.domain[d].map(([id, u, t, len]) => vlink(id, u, t, len, 'dom')).join('')}</div>` : ''}
      <p class="muted small vlab">${tr('По темам')}</p>
      <div class="vtopics">${unitTopics(d).map(t => { const x = VIDEOS.topic[t]; return `<div class="vtopic"><span class="tnum mono">${t}</span><span class="tnm">${esc(TOPICS[t])}</span><a class="vsearch" href="${YTQ(x.q)}" target="_blank" rel="noopener" aria-label="${tr('Найти видео на YouTube: {0}', esc(TOPICS[t]))}">${I.search}<span>YouTube</span></a>${(x.v || []).map(([id, u, tt, ch, len]) => `<div class="vfull">${vlink(id, u, tt, ch + ' · ' + len)}</div>`).join('')}</div>`; }).join('')}</div>
    </details>`).join('')}
    <p class="muted small" style="text-align:center;margin:18px 0 6px">${tr('Кнопка «YouTube» у темы открывает поиск по точному запросу, чтобы всегда были свежие ролики.')}</p>`;
}
const fmtT = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(ss).padStart(2, '0'); };
function startFlash() {
  const now = Date.now();
  const due = G.filter(x => S.cards[x.id] && S.cards[x.id].due <= now);
  // New cards come only from topics the learner has opened, so day one is not a wall of unknown terms.
  const open = t => S.unlockAll || nodeLevel(t) >= 1 || t === currentNode() || t === TKEYS[0];
  let pick = due.concat(shuffle(G.filter(x => !S.cards[x.id] && open(x.t)))).slice(0, 12);
  if (pick.length < 12) pick = pick.concat(shuffle(G.filter(x => !pick.includes(x) && open(x.t))).slice(0, 12 - pick.length));
  F = { items: shuffle(pick).map(x => x.id), i: 0, flip: false, ok: 0 };
  renderFlash();
}
function renderFlash() {
  view = 'flash';
  if (F.i >= F.items.length) {
    // Rewards follow what was actually remembered: nothing for a run of "don't remember".
    if (S.flashDay.day !== today()) S.flashDay = { day: today(), n: 0 };
    S.flashDay.n++;
    const n = F.items.length, good = F.ok >= Math.ceil(n / 2), xp = F.ok;
    addXP(xp); checkBadges(); save();
    const parts = [tr('Помню: {0} из {1}', F.ok, n), '+' + xp + ' XP'];
    full(`<div class="done-screen">${mascot(good ? 'cheer' : 'think', 120)}<h1>${tr('Карточки пройдены')}</h1><p class="muted">${parts.join(' · ')}</p>${good ? '' : `<p class="muted small">${tr('Забытые карточки вернутся завтра.')}</p>`}</div><button class="btn" data-after>${tr('Продолжить')}</button>`);
    sfx.done(); F = null; return;
  }
  const g = GBY[F.items[F.i]];
  full(`<div class="lesson-top"><button class="x" data-home aria-label="${tr('Выйти')}">${I.x}</button><div class="bar"><i style="width:${F.i / F.items.length * 100}%"></i></div></div>
    <div class="lesson-body">
      <p class="qtype">${g.t} ${esc(TOPICS[g.t])}</p>
      <button class="tf-card" data-flip style="min-height:250px;align-content:center;text-align:center;font:inherit;color:inherit">
        <div class="term" style="font-size:1.6875rem">${esc(g.term)}</div>
        ${F.flip ? `<div style="font-size:1.0625rem">${esc(g.def)}</div>` : tr('<div class="muted">Вспомни определение и нажми на карточку</div>')}
      </button>
    </div>
    <div class="sheet"><div class="sheet-in">${F.flip ? `<div class="row3">${[['0', 'red', tr('Не помню'), false, 1], ['2', 'gold', tr('С трудом'), true, 2], ['1', '', tr('Помню'), true, 3]].map(([v, cls, lbl, ok, r]) => `<button class="btn ${cls} fl" data-fl="${v}"><span>${lbl}</span><small>${fmtIn(previewDue(g.id, ok, r))}</small></button>`).join('')}</div>` : `<button class="btn dark" data-flip>${tr('Показать ответ')}</button>`}</div></div>`);
}

function loadExam() {
  try {
    const e = JSON.parse(localStorage.getItem(LS_EXAM) || 'null');
    if (!isObj(e) || !Array.isArray(e.items) || !e.items.length || !e.items.every(x => isObj(x) && has(QBY, x.id) && Array.isArray(x.order) && x.order.length === 4 && [0, 1, 2, 3].every(k => x.order.includes(k)))) return null;
    e.items.forEach(x => { x.a = x.a === null || x.a === undefined ? null : int(x.a, null, 0, 3); x.f = !!x.f; });
    e.i = int(e.i, 0, 0, e.items.length - 1); e.end = num(e.end, 0, 0, Date.now() + CM.exam.min * MIN);
    return e;
  } catch (e) { return null; }
}
function storeExam() {
  try {
    const o = loadExam();
    // Same exam open in another tab: keep answers given there for questions this tab has not answered.
    if (o && o.end === exam.end && o.items.length === exam.items.length) exam.items.forEach((x, k) => { const y = o.items[k]; if (y.id === x.id && x.a === null && y.a !== null && y.a !== undefined) { x.a = y.a; x.order = y.order; } if (y.id === x.id && y.f) x.f = x.f || y.f; });
    localStorage.setItem(LS_EXAM, JSON.stringify(exam)); exam.stored = true;
  } catch (e) {}
}
function clearExam() { try { localStorage.removeItem(LS_EXAM); } catch (e) {} }
const domShort = by => UNITS.map((d, i) => `D${i + 1} ${by[d][0]}/${by[d][1]}`).join(' · ');
// Two-part final test (CM.exam.partB, ASG-CF): part A = the quiz, part B = the Factory built in full plus a short case
// checked against a rubric. Total = 60% A + 40% B. Everything stays on this device until accounts can store results.
const domFail = by => (CM.exam.dmin ? UNITS.filter(d => by[d] && by[d][1] && by[d][0] / by[d][1] < CM.exam.dmin) : []);
// A course can bring its own part B cases (CM.exam.cases, same shape); otherwise the ASG-CF ones below.
const CASES = CM.exam.cases || {
  eng: { name: 'Инженер', ask: 'Клиент хочет запустить инференс модели на 70 млрд параметров в FP8 для сотен пользователей сразу. Площадка даёт 40 кВт на стойку, PUE 1,3. Подбери GPU и число узлов, посчитай мощность и напиши, что уточнить у клиента.',
    rub: ['Посчитал память: параметры × байты плюс запас под KV-кэш', 'Выбрал GPU и число узлов и объяснил почему', 'Посчитал мощность: узлы × кВт × PUE и сверил с кВт на стойку', 'Назвал сеть и хранилище под задачу', 'Перечислил, что уточнить у клиента: срок, бюджет, рост нагрузки'] },
  partner: { name: 'Партнёр', ask: 'Расскажи в 5–7 предложениях, что предлагает ASG Compute и как начать работу. Представь, что говоришь с техническим директором AI-стартапа.',
    rub: ['Одной фразой сказал, чем занимается ASG Compute', 'Назвал, для кого это и какую задачу решает', 'Назвал продукты и не обещал цену, сроки или SLA', 'Не назвал ASG «партнёром NVIDIA» и не рассказал о чужих сделках', 'Закончил понятным шагом: короткий звонок с командой через asgcompute.com'] },
};
const CASE_MIN = 250;
function partB() {
  const best = S.exams.filter(e => !domFail(e.by).length).reduce((m, e) => Math.max(m, e.score), 0);
  const c = S.caseB || { role: 'eng', text: '', checks: [] }, long = c.text.trim().length >= CASE_MIN;
  // The practical part counts once the shared career reaches the launch of the first model (end of the build chapter).
  const fab = COURSE === CAMPUS_COURSE ? Math.min(1, campusBuilt() / CAMPUS_N) : Math.min(1, careerBuilt() / (CAREER_LAUNCH + 1)), cs = long ? c.checks.length / 5 : 0, b = (fab + cs) / 2;
  const total = 0.6 * best + 0.4 * b;
  return { a: best, aOk: best >= PASS, fab, cs, b, total, done: best >= PASS && fab >= 1 && long && total >= PASS, c, long };
}
function partBCard() {
  if (!CM.exam.partB) return '';
  const p = partB(), c = p.c, cs = CASES[c.role], pc = x => Math.round(x * 100) + '%';
  const row = (ok, t, v) => `<div class="kv"><span>${ok ? I.check + ' ' : ''}${t}</span><span class="mono">${v}</span></div>`;
  return `<div class="card partb" style="margin-top:16px">
      <h3>${tr('Итог курса')}</h3>
      ${row(p.aOk, tr('Тест · 60%'), p.a ? pc(p.a) : tr('нет'))}
      ${row(p.fab >= 1, COURSE === CAMPUS_COURSE ? tr('Кампус запущен') : tr('Фабрика запущена'), Math.round(p.fab * 100) + '%')}
      ${row(p.long && p.c.checks.length === 5, tr('Практический кейс по критериям'), p.long ? p.c.checks.length + '/5' : tr('нет'))}
      <div class="meter"><i style="width:${p.total * 100}%${p.total < PASS ? ';background:var(--red)' : ''}"></i><span class="pass" style="left:${PASS_PCT}%"></span></div>
      <div class="kv"><b>${p.done ? tr('Курс сдан') : tr('Итог')}</b><span class="mono" style="font-weight:800;color:var(--${p.done ? 'green' : 'muted'})">${pc(p.total)}</span></div>
      <p class="muted small">${tr('Итог = 60% лучшего теста + 40% практики. Нужно {0}%, сданный тест и запущенная фабрика.', PASS_PCT)}</p>
      ${p.fab < 1 ? `<button class="btn sm dark" data-tab="map">${tr('Строить фабрику')}</button>` : ''}
    </div>
    <details class="card xinfo" style="margin-top:16px" ${c.text ? 'open' : ''}><summary><h3>${tr('Практический кейс')}</h3></summary>
      <div class="row" role="group" aria-label="${tr('Роль')}">${Object.entries(CASES).map(([k, v]) => `<button class="btn sm ${k === c.role ? '' : 'dark'}" data-caserole="${k}" aria-pressed="${k === c.role}">${tr(v.name)}</button>`).join('')}</div>
      <p class="case-ask">${tr(cs.ask)}</p>
      <textarea id="caseTxt" rows="7" aria-label="${tr('Твой ответ')}" placeholder="${tr('Твой ответ')}">${esc(c.text)}</textarea>
      <p class="muted small" id="caseLen">${p.long ? tr('Проверь себя по критериям ниже.') : tr('Напиши не меньше {0} знаков, потом проверь себя по критериям.', CASE_MIN)}</p>
      <div class="list">${cs.rub.map((r, i) => `<label class="kv small"><span>${tr(r)}</span><input type="checkbox" data-casechk="${i}" ${c.checks.includes(i) ? 'checked' : ''} ${p.long ? '' : 'disabled'}></label>`).join('')}</div>
      <p class="muted small">${tr('Ответ хранится только на этом устройстве. Сертификат с номером и проверкой появится вместе со входом в аккаунт.')}</p>
    </details>`;
}
function examTrackBar() {
  const cur = groupOf(CM);
  const tracks = [
    ['nvidia', 'NVIDIA', VENDOR_LOGOS ? TRACK_LOGO.nvidia : ''],
    ['amd', 'AMD', VENDOR_LOGOS ? TRACK_LOGO.amd : ''],
    ['asg', 'ASG Compute', ASG_MARK],
  ];
  const list = Object.entries(COURSES).filter(([, c]) => groupOf(c) === cur);
  return `<div class="xtracks" role="tablist" aria-label="${tr('Трек')}">${tracks.map(([id, name, logo]) => `<button class="xtrack ${id === cur ? 'on' : ''}" role="tab" aria-selected="${id === cur}" aria-label="${id === 'asg' ? 'ASG Compute' : name}" data-examtrack="${id}">${(EXAM_TILE_LOGO && EXAM_TILE_LOGO[id]) || `${logo}<span>${id === 'asg' ? 'ASG Compute' : name}</span>`}</button>`).join('')}</div>
    <div class="xcourses" role="group" aria-label="${tr('Курс')}">${list.map(([k, c]) => `<button class="xcourse ${k === COURSE ? 'on' : ''}" data-examcourse="${k}" aria-pressed="${k === COURSE}"><span class="mono">${c.code}</span><b>${c.name}</b><span class="muted small">${tr('{0} вопросов · {1} минут', c.exam.n, c.exam.min)}</span></button>`).join('')}</div>`;
}
function renderExamTab() {
  view = 'exam'; tab = 'exam';
  const r = readiness(), going = loadExam(), over = going && going.end <= Date.now();
  const canStart = Array.isArray(Q) && Q.length >= (CM.exam.n || 1);
  const hist = S.exams.slice(-8).reverse().map(e => `<div class="hrow"><div class="kv"><span>${new Date(e.at).toLocaleString(LOCALE, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span><span class="mono">${Math.round(e.score * 100)}%</span><span class="pill ${e.score >= PASS && !domFail(e.by).length ? 'ok' : 'no'}">${e.score >= PASS ? (domFail(e.by).length ? tr('Модуль ниже {0}%', Math.round(CM.exam.dmin * 100)) : '≥ ' + PASS_PCT + '%') : '< ' + PASS_PCT + '%'}</span></div><span class="muted small mono">${domShort(e.by)}</span></div>`).join('');
  const domRows = r === null ? '' : `<div class="dom-fc">${UNITS.map(d => { const p = domainP(d); return `<div class="dfc"><span class="muted small">${esc(DOMAINS[d].name)} <span class="mono">${DOMAINS[d].w}%</span></span><div class="meter"><i style="width:${Math.round(p * 100)}%;background:var(--${p >= PASS ? 'green' : p >= PASS - 0.15 ? 'gold' : 'red'})"></i></div><span class="mono small">${Math.round(p * 100)}%</span></div>`; }).join('')}</div>`;
  page(`<h1 class="section-title">${examTabWord()}</h1>${examTrackBar()}${planCard()}
    <div class="card">
      <div class="kv"><span>${tr('Прогноз балла сейчас')}</span><span class="mono" style="font-size:${r === null ? '1.05rem' : '1.5rem'};font-weight:800;white-space:nowrap;color:${r === null ? 'var(--muted)' : r >= PASS ? 'var(--green)' : 'var(--red)'}">${r === null ? tr('нет') : Math.round(r * 100) + '%'}</span></div>
      <div class="meter"><i style="width:${(r || 0) * 100}%${r !== null && r < PASS ? ';background:var(--red)' : ''}"></i><span class="pass" style="left:${PASS_PCT}%"></span></div>
      <p class="muted small">${r === null ? tr('Прогноз появится после 30 ответов или первого пробного экзамена.') : tr('Считает вероятность вспомнить каждый вопрос сегодня (модель памяти FSRS) и последние пробные экзамены. Черта отмечает ориентир {0}%.', PASS_PCT)}</p>
      ${domRows}
    </div>
    <div class="card" style="margin-top:16px">
      <h3>${VENDOR ? tr('Правила пробного экзамена') : tr('Правила теста')}</h3>
      <p class="muted small">${tr('{0} вопросов · {1} минут', CM.exam.n, CM.exam.min)} · ${tr('разбор в конце')}</p>
      <button class="btn" data-exam ${canStart ? '' : 'disabled'}>${canStart ? (over ? tr('Время вышло: посмотреть результат') : going ? (VENDOR ? tr('Продолжить экзамен') : tr('Продолжить тест')) : (VENDOR ? tr('Начать экзамен') : tr('Начать тест'))) : tr('Тест для этого курса ещё готовится')}</button>
    </div>
    ${partBCard()}
    ${examInfo()}
    ${hist ? `<h2 style="margin:22px 0 10px">${tr('История')}</h2><div>${hist}</div>` : ''}`);
}
function examInfo() {
  const links = (CM.exam.url ? `<a class="btn sm dark" href="${CM.exam.url}" target="_blank" rel="noopener">${tr('Экзамен')} ↗</a>` : '') + (CM.exam.course ? `<a class="btn sm dark" href="${CM.exam.course}" target="_blank" rel="noopener">${VENDOR ? tr('Курс {0}', VENDOR) : tr('Источник')} ↗</a>` : '');
  const info = CM.exam.info ? tr(CM.exam.info) : VENDOR === 'NVIDIA' ? tr('Онлайн с наблюдателем через Certiverse, $125, только на английском, сертификат на 2 года. NVIDIA не публикует проходной балл. 70% здесь неофициальный ориентир ASG Academy. Записываться стоит, когда стабильно берёшь 80%+ на пробных экзаменах.') : '';
  const chips = UNITS.map((d, i) => `<span class="xmod">${tr('Модуль {0}', i + 1)}: <b>${DOMAINS[d].exam}</b></span>`).join('');
  const rules = (CM.exam.dmin ? tr('Нужно не меньше {0}% в каждом модуле.', Math.round(CM.exam.dmin * 100)) + ' ' : '') + tr('Ответы и разбор только в конце. Сердца не тратятся.') + ' ' + tr('Таймер не останавливается: если выйти, время продолжает идти, как на настоящем экзамене.');
  return `<details class="card xinfo" style="margin-top:16px"><summary><h3>${VENDOR ? tr('Сам экзамен {0}', CM.code) : tr('О курсе {0}', CM.code)}</h3></summary><p class="muted small">${tr('Вопросов по модулям')}</p><div class="xmods">${chips}</div><p class="muted small">${rules}</p>${info ? `<p class="muted small">${info}</p>` : ''}${links ? `<div class="row">${links}</div>` : ''}</details>`;
}
function startExam() {
  if (typeof PRO !== 'undefined' && !PRO.has('mock_exam')) return PRO.open('mock_exam');
  exam = loadExam();
  if (exam && exam.end <= Date.now()) return finishExam(true);
  if (!exam) {
    // Fresh questions first: never-seen ones, then the weakest, spread evenly over the topics of each domain.
    const seen = new Set(S.exams.length ? Object.keys(S.cards) : []);
    let items = [];
    UNITS.forEach(d => {
      const byT = {};
      shuffle(Q.filter(x => x.d === d)).sort((a, b) => (seen.has(b.id) - seen.has(a.id)) || (box(b.id) - box(a.id))).forEach(x => { (byT[x.t] = byT[x.t] || []).push(x); });
      const pool = []; let more = true;
      while (more) { more = false; shuffle(Object.keys(byT)).forEach(t => { if (byT[t].length) { pool.push(byT[t].pop()); more = true; } }); }
      items = items.concat(pool.slice(0, DOMAINS[d].exam));
    });
    exam = { items: shuffle(items).map(x => ({ id: x.id, order: shuffle([0, 1, 2, 3]), a: null, f: false })), i: 0, end: Date.now() + CM.exam.min * MIN, confirm: false, grid: false, w10: false, w1: false };
    storeExam();
  }
  try { if (window.ASGAnalytics && exam) ASGAnalytics.track('mock_exam_start', { course: COURSE, questions: exam.items.length }); } catch (e) {}
  renderExam();
}
let tickT;
function tick() {
  clearTimeout(tickT);
  if (!exam || view !== 'examrun') return;
  const left = exam.end - Date.now();
  if (left <= 0) return finishExam(true);
  const el = document.getElementById('timer');
  if (el) { el.textContent = pad(Math.floor(left / MIN)) + ':' + pad(Math.floor(left % MIN / 1000)); el.classList.toggle('low', left < 5 * MIN); }
  const warn = (k, ms, msg) => { if (left < ms && !exam[k]) { exam[k] = true; storeExam(); announce(msg); const w = document.getElementById('xwarn'); if (w) { w.textContent = msg; w.hidden = false; } } };
  if (left > 5 * MIN) warn('w10', 10 * MIN, tr('Осталось 10 минут')); else if (left > MIN) warn('w5', 5 * MIN, tr('Осталось 5 минут')); warn('w1', MIN, tr('Осталась 1 минута'));
  tickT = setTimeout(tick, 500);
}
function renderExam() {
  view = 'examrun';
  const it = exam.items[exam.i], q = QBY[it.id];
  const nAns = exam.items.filter(x => x.a !== null).length, orig = showOrig && XL;
  const qlang = orig || (QBY[it.id] && QBY[it.id].viEn) ? ' lang="en"' : '';
  const grid = exam.items.map((x, k) => `<button class="cell ${x.a !== null ? 'ans' : ''} ${x.f ? 'flag' : ''} ${k === exam.i ? 'cur' : ''}" data-cell="${k}" aria-label="${tr('Вопрос {0}', k + 1)}${x.a !== null ? ', ' + tr('есть ответ') : ''}${x.f ? ', ' + tr('отмечен') : ''}">${k + 1}</button>`).join('');
  full(`<div class="lesson-top"><button class="x" data-home aria-label="${tr('Выйти, таймер идёт')}">${I.x}</button><div class="bar"><i style="width:${nAns / exam.items.length * 100}%"></i></div><span class="timer" id="timer" role="timer" aria-label="${tr('Осталось времени')}">--:--</span></div>
    <div class="lesson-body" style="padding-bottom:150px">
      <p class="xwarn" id="xwarn" role="status" hidden></p>
      <div class="kv"><span class="qtype">${tr('Вопрос {0} из', exam.i + 1)} ${exam.items.length}${XL ? ` <button class="orig" data-orig aria-pressed="${orig}" aria-label="${tr('Показать оригинал на английском')}">EN</button>` : ''}</span><button class="btn sm dark" style="flex:none" data-flag aria-pressed="${it.f}">${it.f ? tr('★ Отмечен') : tr('☆ Отметить')}</button></div>
      <div class="qtext"${qlang}>${esc(orig ? q.orig : q.text)}</div>
      <div class="choices"${qlang}>${it.order.map((oi, k) => `<button class="choice ${it.a === k ? 'sel' : ''}" data-xa="${k}" aria-pressed="${it.a === k}"><span class="n">${String.fromCharCode(65 + k)}</span><span>${esc(orig ? q.okeys[oi] : q.opts[oi])}</span></button>`).join('')}</div>
      <button class="btn sm dark" style="justify-self:start" data-grid aria-expanded="${!!exam.grid}">${exam.grid ? tr('Скрыть карту') : tr('Карта вопросов · ') + nAns + '/' + exam.items.length}</button>
      ${exam.grid ? `<div class="grid50">${grid}</div>` : ''}
      ${exam.confirm ? `<div class="confirm" role="alert"><span>${exam.items.length - nAns ? tr('Без ответа: ') + (exam.items.length - nAns) + '. ' : ''}${(VENDOR ? tr('Завершить экзамен?') : tr('Завершить тест?'))}</span><div class="row"><button class="btn red" data-fin-yes>${tr('Завершить')}</button><button class="btn dark" data-fin-no>${(VENDOR ? tr('Вернуться к экзамену') : tr('Вернуться к тесту'))}</button></div></div>` : `<button class="btn sm dark" style="justify-self:start;color:var(--red)" data-fin>${(VENDOR ? tr('Завершить экзамен') : tr('Завершить тест'))}</button>`}
    </div>
    <div class="sheet"><div class="sheet-in"><div class="row"><button class="btn dark" data-xprev ${exam.i === 0 ? 'disabled' : ''}>${tr('Назад')}</button><button class="btn" data-xnext ${exam.i === exam.items.length - 1 ? 'disabled' : ''}>${tr('Далее')}</button></div></div></div>`);
  fitSheetSpace();
  tick();
}
function finishExam(timedOut) {
  clearTimeout(tickT);
  if (exam.stored) { const o = loadExam(); if (!o || o.end !== exam.end) { exam = null; sync(); toast(tr('Этот экзамен уже завершён в другой вкладке')); tab = 'exam'; return renderExamTab(); } storeExam(); }
  const res = exam.items.map(x => ({ id: x.id, ok: x.a !== null && x.order[x.a] === 0, x }));
  const answered = res.filter(r => r.x.a !== null);
  const correct = res.filter(r => r.ok).length, score = correct / res.length;
  const by = {}; UNITS.forEach(d => { by[d] = [0, 0]; });
  // Only questions the learner actually answered feed spaced repetition and the accuracy stats.
  res.forEach(r => { const d = QBY[r.id].d; by[d][1]++; if (r.ok) by[d][0]++; if (r.x.a !== null) grade(r.id, r.ok); });
  // An exam with almost no answers is not a real attempt: it does not enter the history, forecast or badges.
  const counts = answered.length >= 10, today = new Date().toDateString(), again = S.exams.some(e => new Date(e.at).toDateString() === today);
  if (counts) S.exams.push({ at: Date.now(), score, by });
  S.stats.answered += answered.length; S.stats.correct += correct;
  const dfail = domFail(by), pass = score >= PASS && !dfail.length;
  try { if (window.ASGAnalytics) ASGAnalytics.track('mock_exam_submit', { course: COURSE, score: Math.round(score * 1000) / 1000, passed: pass, timed_out: !!timedOut }); } catch (e) {}
  if (ab && counts) { ab.goal('exam1'); if (pass) ab.goal('exam_pass'); }
  if (counts && typeof PRO !== 'undefined') PRO.moment('exam', { pass, score });
  // Full XP once a day; repeat runs the same day earn a little, so the exam is not an XP farm.
  const xp = !answered.length ? 0 : again ? Math.round(correct / 5) : correct + (pass ? 20 : 0);
  addXP(xp); if (counts) checkBadges(); save(); clearExam(); exam = null;
  view = 'examres';
  full(`<div class="lesson-top"><button class="x" data-home aria-label="${tr('Закрыть')}">${I.x}</button><h2 style="font-size:1.125rem">${tr('Результат')}</h2></div>
    <div style="display:grid;grid-template-columns:minmax(0,1fr);gap:14px;padding-bottom:20px">
      ${timedOut ? `<div class="card warn-card" role="status"><b>${tr('Время вышло')}</b><span class="muted small">${tr('Тест завершился сам через {0} минут. Вопросы без ответа засчитаны как неверные, но в повторение не попали.', CM.exam.min)}</span></div>` : ''}
      ${!counts ? `<div class="card warn-card" role="status"><b>${tr('Попытка не засчитана')}</b><span class="muted small">${tr('Меньше 10 ответов: результат не попал в историю, прогноз и достижения.')}</span></div>` : again && answered.length ? `<p class="muted small" style="text-align:center">${tr('Повторный экзамен за день: опыта меньше, полный опыт снова завтра.')}</p>` : ''}
      <div class="card" style="text-align:center;justify-items:center">${mascot(pass ? 'cheer' : 'support', 90)}<div style="font-family:var(--f-display);font-size:3.25rem;font-weight:900;color:${pass ? 'var(--green)' : 'var(--red)'}">${Math.round(score * 100)}%</div><span class="pill ${pass ? 'ok' : 'no'}">${pass ? tr('Выше ориентира {0}%', PASS_PCT) : score >= PASS ? tr('Модуль ниже {0}%', Math.round(CM.exam.dmin * 100)) : tr('Ниже ориентира {0}%', PASS_PCT)}</span>${dfail.length ? `<p class="muted small">${tr('Нужно не меньше {0}% в каждом модуле. Подтяни: {1}.', Math.round(CM.exam.dmin * 100), dfail.map(d => DOMAINS[d].ru).join(', '))}</p>` : ''}<p class="muted small">${correct} ${tr('из {0} верно · +{1} XP', res.length, xp)}</p>${VENDOR === 'NVIDIA' ? `<p class="muted small">${tr('NVIDIA не публикует проходной балл. 70% здесь неофициальный ориентир ASG Academy.')}</p>` : VENDOR === 'AMD' ? `<p class="muted small">${tr('AMD не публикует проходной балл. {0}% здесь порог пробного экзамена ASG Academy.', PASS_PCT)}</p>` : ''}</div>
      <div class="card">${UNITS.map(d => { const [c, n] = by[d], p = n ? c / n : 0; return `<div style="display:grid;gap:4px"><div class="kv"><span>${esc(DOMAINS[d].name)}</span><span class="mono" style="white-space:nowrap">${c}/${n} · ${Math.round(p * 100)}%</span></div><div class="meter"><i style="width:${p * 100}%;background:var(--${p >= (CM.exam.dmin || PASS) ? 'green' : 'red'})"></i><span class="pass"></span></div></div>`; }).join('')}
        <div class="grid50" style="margin-top:6px" role="list" aria-label="${tr('Ответы по вопросам')}">${res.map((r, k) => `<span class="cell ${r.ok ? 'ok' : r.x.a === null ? 'skip' : 'no'}" role="listitem" aria-label="${tr('Вопрос {0}', k + 1)}: ${r.ok ? tr('верно') : r.x.a === null ? tr('без ответа') : tr('неверно')}">${k + 1}</span>`).join('')}</div>
        <p class="muted small legend-row"><span class="cell ok">✓</span>${tr('верно')} <span class="cell no">✗</span>${tr('неверно')} <span class="cell skip">–</span>${tr('без ответа')}</p></div>
      ${res.some(r => !r.ok) ? `<h2>${tr('Разбор ошибок')}</h2>${res.filter(r => !r.ok).map(r => { const q = QBY[r.id]; const y = r.x.a !== null ? q.opts[r.x.order[r.x.a]] : null; return `<div class="rv"><span class="tag">${q.t} ${esc(TOPICS[q.t])}</span><b>${esc(q.text)}</b>${XL ? `<span class="muted small" lang="en">EN: ${esc(q.orig)}</span>` : ''}${y ? `<span class="no">✗ ${esc(y)}</span>` : tr('<span class="muted">Без ответа</span>')}<span class="ok">✓ ${esc(q.opts[0])}</span><span class="muted">${esc(q.ex)}</span>${(fid => figBtn(fid, figNodeFor(fid, q.okeys[0], q.orig)))(figFor(q.t))}</div>`; }).join('')}` : ''}
      ${weakQs().length ? `<button class="btn" data-weak>${tr('Работа над ошибками')}</button>` : `<button class="btn" data-home>${tr('Готово')}</button>`}
    </div>`);
  if (pass) { sfx.done(); confetti(); moment(Object.assign({ kind: 'exam', badge: I.trophy, title: tr('Экзамен сдан!'), sub: CM.exam.partB ? tr('{0}%: тест сдан. Осталась практика: фабрика и короткий кейс.', Math.round(score * 100)) : VENDOR ? tr('{0}%: пробный экзамен ASG Academy сдан. Это ещё не значит, что ты готов к настоящему экзамену: повтори слабые модули и пройди ещё один пробный экзамен.', Math.round(score * 100)) : tr('{0}%: итоговый тест ASG Academy сдан. Повтори слабые модули и пройди ещё один пробный тест.', Math.round(score * 100)), sound: 'level' }, shareOpt('exam:' + Math.round(score * 100)))); }
  flushToasts();
}

// ── PROFILE ──
function renderProfile() {
  view = 'profile'; tab = 'profile';
  const b = careerBuilt();
  const acc = S.stats.answered ? Math.round(S.stats.correct / S.stats.answered * 100) : 0;
  page(`<h1 class="section-title">${tr('Профиль')}</h1>
    ${typeof PRO !== 'undefined' ? PRO.profileCard() : ''}
    <button class="card career-card" data-tab="map">
      <div class="kv"><span class="muted">${tr('Твоя карьера')}</span><span class="mono">${careerXP()} XP</span></div>
      <h2>${careerRole(b)}</h2>
    </button>
    <div class="stats-grid" style="margin-top:12px">
      <button class="stat-box" data-streak style="text-align:left"><b style="color:var(--orange)">${I.fire}${streakNow()}</b><span>${tr('Серия · рекорд')} ${S.streak.best || 0}</span></button>
      <div class="stat-box"><b style="color:var(--gold)">${I.bolt}${todayXP()}</b><span>${tr('XP сегодня из')} ${S.goal}</span></div>
      <div class="stat-box"><b style="color:var(--green)">${S.stats.lessons}</b><span>${tr('Уроков пройдено')}</span></div>
      <div class="stat-box"><b>${acc}%</b><span>${tr('Точность ответов')}</span></div>
    </div>
    ${S.badges.length ? `<h2 style="margin:22px 0 4px">${tr('Достижения')}</h2>
    <div>${BADGES.filter(([id]) => S.badges.includes(id)).map(([id, n, d]) => `<div class="ach got"><span class="medal">${I.star}</span><span>${esc(n)}<small>${esc(d)}</small></span>${canShare() ? `<button class="share-i" type="button" data-share="badge:${id}" aria-label="${tr('Поделиться')}: ${esc(n)}">${SHARE.icon}</button>` : ''}</div>`).join('')}</div>` : ''}
    <h2 style="margin:24px 0 12px">${tr('Курс')}</h2>${coursePick()}
    <p class="muted small" style="margin-top:12px">${tr('У каждого курса свой прогресс и серия, а карьера и фабрика общие: XP из любого курса двигает одну стройку.')}</p>
    <button class="prac" data-settings style="margin-top:20px"><span class="ic" style="background:var(--surface-3);color:var(--ink)">${I.gear}</span><span><h3>${tr('Настройки')}</h3><span class="muted small">${tr('Язык, дата экзамена, цель дня, звук, ИИ-репетитор, перенос прогресса')}</span></span><span></span></button>
    <p class="muted small" style="margin-top:20px;text-align:center">${legalLine()}</p>`);
}

// ── settings: everything that configures the app, apart from progress itself ──
function renderSettings() {
  view = 'settings';
  const dl = examDaysLeft(), ft = (() => { try { return localStorage.getItem('aiio-figtheme') === 'light' ? 'light' : 'blueprint'; } catch (e) { return 'blueprint'; } })();
  const acct = typeof accountPanel === 'function' ? accountPanel() : '';
  full(`<div class="lesson-top set-top"><button class="x" data-back aria-label="${tr('Назад')}">${I.x}</button><h2>${tr('Настройки')}</h2>${langMenu()}</div>
    <div class="settings">
    <section class="set-g"><h2 class="set-h">${VENDOR ? tr('Дата экзамена') : tr('Дата итогового теста')}</h2>
    <div class="set-card"><label class="date-row"><span>${tr('Когда сдаёшь')}</span><span class="date-field${S.examDate ? '' : ' is-empty'}"><input type="date" id="examDate" value="${S.examDate}" min="${today()}" aria-describedby="examDateHint">${S.examDate ? '' : `<span class="date-ph">${I.cal}<span>${tr('Выбрать дату')}</span></span>`}</span></label>
      <p class="muted small set-note" id="examDateHint">${dl === null ? tr('Укажи дату, и на главном экране появится план на каждый день: сколько новых тем и повторений нужно, чтобы успеть.') : dl < 0 ? tr('Дата прошла. Укажи новую, если пересдаёшь.') : tr('До экзамена {0}. План на день показан на главном экране.', days(dl))}</p>
      ${S.examDate ? `<button class="btn sm dark" data-examdate-clear>${tr('Убрать дату')}</button>` : ''}</div></section>
    <section class="set-g"><h2 class="set-h">${tr('Цель дня')}</h2>
    <div class="set-card"><div class="opts4">${[10, 20, 30, 50].map(g => `<button class="${S.goal === g ? 'on' : ''}" data-goal="${g}" aria-pressed="${S.goal === g}">${g} XP</button>`).join('')}</div>
    <p class="muted small set-note">${tr('Урок даёт около 15–20 XP. 30 XP это 2 урока, примерно 10 минут.')}</p></div></section>
    <section class="set-g"><h2 class="set-h">${tr('Напоминание')}</h2>
    <div class="set-card">${remindBlock()}</div></section>
    <section class="set-g"><h2 class="set-h">${tr('Чертежи')}</h2>
    <div class="set-card"><div class="seg2" role="group" aria-label="${tr('Стиль чертежа')}"><button data-figtheme-set="blueprint" aria-pressed="${ft === 'blueprint'}">${tr('Чертёж')}</button><button data-figtheme-set="light" aria-pressed="${ft === 'light'}">${tr('Иллюстрация')}</button></div>
    <p class="muted small set-note">${tr('«Чертёж»: синий инженерный лист со штампом. «Иллюстрация»: светлая бумага. Переключается и прямо на схеме.')}</p></div></section>
    <section class="set-g"><h2 class="set-h">${tr('Обучение')}</h2>
    <div class="set-card">
      <button class="set-row" data-sound role="switch" aria-checked="${S.sound}"><span class="set-ic">${I.sound}</span><span class="set-tx">${tr('Звуки')}</span><i class="sw"></i></button>
      <button class="set-row" data-haptics role="switch" aria-checked="${!!fx.prefs.haptics}"><span class="set-ic">${I.bolt}</span><span class="set-tx">${tr('Вибрация')}<small>${tr('Короткий отклик на ответы, где телефон это умеет')}</small></span><i class="sw"></i></button>
      <button class="set-row" data-calm role="switch" aria-checked="${fx.prefs.motion === 'calm'}"><span class="set-ic">${I.ice}</span><span class="set-tx">${tr('Спокойная анимация')}<small>${tr('Без искр, полётов и вспышек. Включается сама, если в системе уменьшено движение')}</small></span><i class="sw"></i></button>
      <button class="set-row" data-unlock role="switch" aria-checked="${S.unlockAll}"><span class="set-ic">${I.lock}</span><span class="set-tx">${tr('Открыть все уроки сразу')}<small>${tr('Без последовательного пути и контрольных')}</small></span><i class="sw"></i></button>
    </div></section>
    ${acct ? `<section class="set-g">${acct}</section>` : ''}
    ${ab ? `<section class="set-g"><h2 class="set-h">${tr('Конфиденциальность')}</h2><div class="set-card">${ab.panel()}</div></section>` : ''}
    ${typeof agentPanel === 'function' ? `<section class="set-g"><h2 class="set-h">${tr('ИИ-репетитор')}</h2>${agentPanel()}</section>` : ''}
    <section class="set-g"><h2 class="set-h">${tr('Перенос прогресса')}</h2>
    <div class="set-card">
      <p class="muted small">${tr('Прогресс хранится на этом устройстве. Чтобы перенести на другое, скопируй код и вставь его там.')}</p>
      <div class="row"><button class="btn sm dark" data-export>${tr('Скопировать код')}</button><button class="btn sm dark" data-import>${tr('Вставить код')}</button></div>
      <textarea id="xfer" aria-label="${tr('Код прогресса')}" placeholder="${tr('Здесь появится код прогресса, или вставь сюда код с другого устройства')}" hidden></textarea>
      <button class="btn sm" data-import-go hidden id="importGo">${tr('Загрузить прогресс')}</button>
      ${resetAsk ? `<div class="confirm"><span>${tr('Удалить весь прогресс на этом устройстве? Сотрутся все курсы, карьера и Factory. Отменить это нельзя.')}</span><div class="row"><button class="btn red" data-reset-yes>${tr('Удалить')}</button><button class="btn dark" data-reset-no>${tr('Отмена')}</button></div></div>` : tr('<button class="btn sm dark" style="color:var(--red)" data-reset>Сбросить прогресс</button>')}
    </div></section>
    <p class="muted small" style="margin-top:8px;text-align:center">${legalLine()} ${ab && ab.on ? tr('Прогресс хранится только на этом устройстве. Отправляются лишь анонимные счётчики, если они включены выше.') : tr('Прогресс хранится только на этом устройстве и никуда не отправляется.')}</p>
    </div>`);
}

// ── onboarding ──
// Language flags, one style for all seven: 3:2, rounded, a thin rim and a soft sheen (.flag in style.css).
const flagSvg = (vb, body, slice) => `<span class="flag" aria-hidden="true"><svg viewBox="${vb}"${slice ? ' preserveAspectRatio="xMidYMid slice"' : ''}>${body}</svg></span>`;
const FLAG = {
  // Union Jack drawn at its own 2:1 and cropped to 3:2, so the crosses keep their true proportions.
  en: flagSvg('0 0 60 30', '<clipPath id="flag-uk"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#flag-uk)" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/>', true),
  ru: flagSvg('0 0 9 6', '<path fill="#fff" d="M0 0h9v2H0z"/><path fill="#0039A6" d="M0 2h9v2H0z"/><path fill="#D52B1E" d="M0 4h9v2H0z"/>'),
  // Spain's flag (red, yellow twice as wide, red), the plain version without the coat of arms, which is unreadable at 22 px.
  es: flagSvg('0 0 3 2', '<path fill="#AA151B" d="M0 0h3v2H0z"/><path fill="#F1BF00" d="M0 .5h3v1H0z"/>'),
  // Vietnam: red field with a centered gold star, drawn at 3:2 so it matches the other flags.
  vi: flagSvg('0 0 30 20', '<path fill="#DA251D" d="M0 0h30v20H0z"/><path fill="#FF0" d="M15 3.2l1.76 5.42h5.7l-4.61 3.35 1.76 5.42L15 14.04l-4.61 3.35 1.76-5.42-4.61-3.35h5.7z"/>'),
  // Brazil, drawn at 3:2: green field, gold diamond, blue disc.
  pt: flagSvg('0 0 30 20', '<path fill="#009C3B" d="M0 0h30v20H0z"/><path fill="#FFDF00" d="M15 1.7 28.2 10 15 18.3 1.8 10z"/><circle cx="15" cy="10" r="4.15" fill="#002776"/>'),
  // Arabic is a language, not one country: a compact badge with the letter ain, same 3:2 frame as the flags.
  ar: flagSvg('0 0 30 20', '<path fill="#0E6B4F" d="M0 0h30v20H0z"/><text x="15" y="14.2" text-anchor="middle" font-size="12" font-family="Noto Sans Arabic, Inter, sans-serif" fill="#F4F0E8">ع</text>'),
  id: flagSvg('0 0 30 20', '<path fill="#FF0000" d="M0 0h30v10H0z"/><path fill="#fff" d="M0 10h30v10H0z"/>'),
};
// Courses: a card list for Profile and onboarding (the only places to switch course).
const courseOf = code => Object.keys(COURSES).find(k => COURSES[k].code === code);
function courseInfo(k) {
  if (k === COURSE) return { xp: S.xp, lessons: S.stats.lessons, seen: Object.keys(S.cards).length };
  try { const o = JSON.parse(localStorage.getItem('aiio-path-v2' + COURSES[k].ls) || 'null'); if (isObj(o)) return { xp: int(o.xp, 0, 0, 1e7), lessons: int(o.stats && o.stats.lessons, 0, 0, 1e6), seen: isObj(o.cards) ? Object.keys(o.cards).length : 0 }; } catch (e) {}
  return null;
}
const courseMeta = k => { const i = courseInfo(k); return i && (i.xp || i.lessons) ? tr('{0} XP · уроков: {1}', i.xp, i.lessons) : i && i.seen ? tr('Начат · вопросов: {0}', i.seen) : tr('Ещё не начат'); };
// Catalog order follows the career: the ASG base first, then building the data center, then filling it (NVIDIA, AMD).
const TRACKS = [['asg', 'ASG Compute'], ['nvidia', 'NVIDIA'], ['amd', 'AMD']];
// Picker group: our own data center courses sit under ASG Compute (Aidar, 2026-12-25), after ASG Compute Foundations.
const groupOf = c => trackOf(c) === 'dc' ? 'asg' : trackOf(c);
// Vendor logos on the course-picker track headings (Aidar's call). One switch: set VENDOR_LOGOS = false to go back to name badges.
// Controls the course-picker logos, track badges and exam tiles. The App Store build sets window.ASG_STORE_BUILD = true
// (native/sync-web.mjs, release step).
// The mobile app is private for now (Aidar, 2026-12-29), so the logos show in every build.
// Before any App Store submission, turn the NVIDIA/AMD logos off again until written permission from NVIDIA and AMD exists
// (Apple App Review Guideline 5.2.1). To switch back for that build, change the line below to:
// const VENDOR_LOGOS = !window.ASG_STORE_BUILD;
// The ASG mark is the company's own and stays in every build.
const VENDOR_LOGOS = true;
const TRACK_LOGO = {
  nvidia: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z"/></svg>',
  amd: '<svg viewBox="0 8.9 24 6.2" class="wm" role="img" aria-label="AMD"><path fill="currentColor" d="M18.324 9.137l1.559 1.56h2.556v2.557L24 14.814V9.137zM2 9.52l-2 4.96h1.309l.37-.982H3.9l.408.982h1.338L3.432 9.52zm4.209 0v4.955h1.238v-3.092l1.338 1.562h.188l1.338-1.556v3.091h1.238V9.52H10.47l-1.592 1.845L7.287 9.52zm6.283 0v4.96h2.057c1.979 0 2.88-1.046 2.88-2.472 0-1.36-.937-2.488-2.747-2.488zm1.237.91h.792c1.17 0 1.63.711 1.63 1.57 0 .728-.372 1.572-1.616 1.572h-.806zm-10.985.273l.791 1.932H2.008zm17.137.307l-1.604 1.603v2.25h2.246l1.604-1.607h-2.246z"/></svg>',
};

// Exam tab tiles: the logo alone, no caption (Aidar, 2026-12-29). Files are unchanged official artwork:
// NVIDIA horizontal logo, white wordmark: https://github.com/NVIDIA/bionemo-framework/blob/main/docs/docs/assets/images/logo-white.svg
// AMD white logo: https://www.amd.com/content/dam/code/images/header/amd-header-logo.svg
// ASG Compute signature for dark backgrounds: brand kit wordmark-v3-final.
// Inline SVG: the iOS bundle copies only files listed in sw.js and a few folders, so separate logo files may be missing there.
// When VENDOR_LOGOS is false, the tiles keep the earlier logo/caption form.
const EXAM_TILE_LOGO = VENDOR_LOGOS ? {
  nvidia: '<svg xmlns="http://www.w3.org/2000/svg" class="xt-logo xt-nvidia" viewBox="0 0 164 30" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;" aria-hidden="true" focusable="false"><g><path d="M160.352,24.069L160.352,23.62L160.64,23.62C160.797,23.62 161.011,23.632 161.011,23.824C161.011,24.032 160.901,24.069 160.715,24.069L160.352,24.069M160.352,24.384L160.544,24.384L160.991,25.168L161.481,25.168L160.987,24.352C161.242,24.333 161.452,24.212 161.452,23.868C161.452,23.441 161.157,23.303 160.659,23.303L159.938,23.303L159.938,25.168L160.352,25.168L160.352,24.384M162.45,24.238C162.45,23.143 161.599,22.508 160.65,22.508C159.695,22.508 158.845,23.143 158.845,24.238C158.845,25.333 159.695,25.971 160.65,25.971C161.598,25.971 162.45,25.333 162.45,24.238M161.93,24.238C161.93,25.036 161.343,25.572 160.65,25.572L160.65,25.566C159.937,25.572 159.361,25.036 159.361,24.238C159.361,23.441 159.938,22.907 160.65,22.907C161.344,22.907 161.93,23.441 161.93,24.238" style="fill:white;"/><path d="M96.374,5.707L96.376,25.367L101.928,25.367L101.928,5.707L96.374,5.707ZM52.697,5.681L52.697,25.367L58.3,25.367L58.3,10.086L62.67,10.1C64.107,10.1 65.1,10.445 65.793,11.184C66.672,12.12 67.03,13.628 67.03,16.389L67.03,25.367L72.457,25.367L72.457,14.49C72.457,6.727 67.509,5.68 62.668,5.68L52.698,5.68L52.697,5.681ZM105.314,5.708L105.314,25.367L114.32,25.367C119.118,25.367 120.684,24.569 122.377,22.78C123.575,21.524 124.348,18.766 124.348,15.753C124.348,12.99 123.693,10.525 122.551,8.99C120.494,6.245 117.531,5.708 113.106,5.708L105.314,5.708ZM110.822,9.988L113.209,9.988C116.672,9.988 118.912,11.544 118.912,15.579C118.912,19.616 116.672,21.171 113.209,21.171L110.822,21.171L110.822,9.988ZM88.369,5.708L83.735,21.288L79.295,5.709L73.302,5.708L79.642,25.367L87.645,25.367L94.036,5.708L88.369,5.708ZM126.932,25.367L132.485,25.367L132.485,5.709L126.93,5.708L126.932,25.367ZM142.496,5.715L134.743,25.36L140.218,25.36L141.445,21.888L150.62,21.888L151.781,25.36L157.725,25.36L149.913,5.714L142.496,5.715ZM146.1,9.3L149.464,18.504L142.631,18.504L146.101,9.3L146.1,9.3Z" style="fill:white;"/><path d="M16.889,8.985L16.889,6.28C17.151,6.26 17.417,6.247 17.687,6.238C25.087,6.006 29.942,12.597 29.942,12.597C29.942,12.597 24.698,19.879 19.076,19.879C18.333,19.882 17.594,19.764 16.889,19.529L16.889,11.325C19.769,11.673 20.349,12.945 22.081,15.833L25.933,12.585C25.933,12.585 23.121,8.897 18.381,8.897C17.866,8.897 17.373,8.933 16.889,8.985ZM16.889,0.047L16.889,4.09C17.154,4.069 17.42,4.052 17.687,4.042C27.977,3.696 34.682,12.482 34.682,12.482C34.682,12.482 26.982,21.846 18.959,21.846C18.224,21.846 17.535,21.778 16.889,21.663L16.889,24.161C17.442,24.231 18.015,24.273 18.613,24.273C26.078,24.273 31.477,20.461 36.705,15.948C37.572,16.642 41.121,18.331 41.85,19.071C36.879,23.231 25.295,26.586 18.727,26.586C18.113,26.584 17.5,26.552 16.889,26.49L16.889,30L45.264,30L45.264,0.047L16.889,0.047ZM16.889,19.529L16.889,21.662C9.984,20.432 8.067,13.254 8.067,13.254C8.067,13.254 11.383,9.58 16.889,8.985L16.889,11.325L16.878,11.324C13.988,10.977 11.731,13.677 11.731,13.677C11.731,13.677 12.996,18.221 16.889,19.529ZM4.625,12.943C4.625,12.943 8.717,6.903 16.889,6.28L16.889,4.088C7.838,4.815 0,12.48 0,12.48C0,12.48 4.439,25.313 16.889,26.488L16.889,24.16C7.753,23.011 4.625,12.943 4.625,12.943Z" style="fill:rgb(118,185,0);"/></g></svg>',
  amd: '<svg xmlns="http://www.w3.org/2000/svg" class="xt-logo xt-amd" viewBox="0 0 139.72 33.32" aria-hidden="true" focusable="false"><path fill="#fff" d="M33,31.14H25.21l-2.37-5.72H9.92L7.76,31.14H.14L11.78,2.26h8.34Zm-16.89-22L11.83,20.39h8.89Z" transform="translate(-0.14 -0.03)"/><path fill="#fff" d="M61.1,2.26h6.27V31.14h-7.2v-18l-7.79,9.06h-1.1L43.49,13.1v18h-7.2V2.26h6.27L51.83,13Z" transform="translate(-0.14 -0.03)"/><path fill="#fff" d="M85.61,2.26c10.54,0,16,6.56,16,14.48,0,8.3-5.25,14.4-16.77,14.4H72.86V2.26ZM80.06,25.85h4.7c7.24,0,9.4-4.91,9.4-9.15,0-5-2.67-9.15-9.48-9.15H80.06Z" transform="translate(-0.14 -0.03)"/><polygon fill="#fff" points="130.64 9.08 115.75 9.08 106.68 0 139.72 0 139.72 33.05 130.64 23.97 130.64 9.08"/><polygon fill="#fff" points="115.74 23.98 115.74 10.9 106.4 20.24 106.4 33.33 119.48 33.33 128.82 23.98 115.74 23.98"/></svg>',
  asg: '<svg xmlns="http://www.w3.org/2000/svg" class="xt-logo xt-asg" viewBox="0.0 0.0 2313.86 326.27" aria-hidden="true" focusable="false"><path fill="#FF6A13" d="M 205.38 0.00 L 0.00 265.00 L 70.85 265.00 L 205.38 91.42 L 339.90 265.00 L 410.75 265.00 Z M 725.50 5.00 L 725.50 61.00 L 506.90 61.00 C 487.90 61.00 479.90 69.00 479.90 83.00 C 479.90 97.00 488.90 105.00 507.90 105.00 L 635.50 105.00 C 694.50 105.00 725.50 133.00 725.50 184.00 C 725.50 235.00 692.50 265.00 633.50 265.00 L 423.90 265.00 L 380.50 209.00 L 633.50 209.00 C 657.50 209.00 669.50 201.00 669.50 185.00 C 669.50 168.00 658.50 161.00 635.50 161.00 L 507.90 161.00 C 452.90 161.00 423.90 133.00 423.90 83.00 C 423.90 34.00 454.90 5.00 506.90 5.00 L 725.50 5.00 Z M 1047.84 5.00 L 1047.84 61.00 L 872.84 61.00 C 821.84 61.00 794.84 89.00 794.84 135.00 C 794.84 181.00 822.84 209.00 872.84 209.00 L 991.84 209.00 L 991.84 160.00 L 893.84 160.00 L 893.84 107.00 L 1047.84 107.00 L 1047.84 265.00 L 872.84 265.00 C 789.84 265.00 738.84 214.00 738.84 135.00 C 738.84 56.00 789.84 5.00 872.84 5.00 L 1047.84 5.00 Z"/><path fill="#F4F0E8" d="M 1221.65 268.52 C 1270.90 268.52 1308.43 238.03 1315.76 190.39 L 1276.47 190.39 C 1270.32 218.10 1249.80 233.78 1221.95 233.78 C 1181.78 233.78 1157.75 202.85 1157.75 155.95 C 1157.75 108.75 1181.93 77.82 1221.95 77.82 C 1249.94 77.82 1270.46 93.65 1276.33 121.50 L 1315.76 121.50 C 1308.43 73.72 1270.90 43.08 1221.65 43.08 C 1161.41 43.08 1118.76 87.35 1118.76 155.95 C 1118.76 224.10 1161.41 268.52 1221.65 268.52 Z M 1402.79 268.52 C 1448.38 268.52 1479.16 235.83 1479.16 187.75 C 1479.16 139.68 1448.38 106.70 1402.79 106.70 C 1357.21 106.70 1326.43 139.68 1326.43 187.75 C 1326.43 235.83 1357.21 268.52 1402.79 268.52 Z M 1402.79 237.59 C 1378.90 237.59 1363.80 218.68 1363.80 187.75 C 1363.80 156.68 1379.05 137.62 1402.79 137.62 C 1426.39 137.62 1441.64 156.83 1441.64 187.75 C 1441.64 218.54 1426.54 237.59 1402.79 237.59 Z M 1497.74 265.00 L 1534.68 265.00 L 1534.68 172.66 C 1534.68 150.52 1548.90 138.50 1565.60 138.50 C 1582.02 138.50 1593.75 149.50 1593.75 166.35 L 1593.75 265.00 L 1629.66 265.00 L 1629.66 170.02 C 1629.66 151.55 1641.24 138.50 1660.00 138.50 C 1675.83 138.50 1688.73 147.59 1688.73 168.11 L 1688.73 265.00 L 1725.81 265.00 L 1725.81 162.84 C 1725.81 126.48 1703.24 107.14 1673.93 107.14 C 1651.35 107.14 1632.88 118.57 1624.68 136.45 C 1618.23 118.72 1601.08 107.14 1580.12 107.14 C 1560.62 107.14 1542.89 117.10 1533.50 137.04 L 1533.50 110.21 L 1497.74 110.21 Z M 1752.86 326.27 L 1789.80 326.27 L 1789.80 241.69 L 1790.24 241.69 C 1799.91 259.28 1816.18 268.08 1836.41 268.08 C 1876.86 268.08 1903.39 235.68 1903.39 187.46 C 1903.39 139.82 1876.42 107.14 1836.55 107.14 C 1816.47 107.14 1799.32 115.34 1789.65 131.76 L 1789.21 131.76 L 1789.21 110.21 L 1752.86 110.21 Z M 1827.76 237.15 C 1803.57 237.15 1787.74 217.66 1787.74 187.46 C 1787.74 157.41 1803.57 137.77 1827.76 137.77 C 1850.63 137.77 1866.02 155.51 1866.02 187.46 C 1866.02 219.56 1850.63 237.15 1827.76 237.15 Z M 1976.94 268.08 C 1998.34 268.08 2014.03 258.70 2024.58 241.25 L 2024.58 265.00 L 2060.93 265.00 L 2060.93 110.21 L 2023.85 110.21 L 2023.85 197.72 C 2023.85 224.10 2009.48 235.68 1989.99 235.68 C 1970.20 235.68 1958.77 223.81 1958.77 201.09 L 1958.77 110.21 L 1921.83 110.21 L 1921.83 206.96 C 1921.83 246.68 1944.55 268.08 1976.94 268.08 Z M 2167.32 110.21 L 2135.80 110.21 L 2135.80 68.00 L 2098.72 68.00 L 2098.72 110.21 L 2071.75 110.21 L 2071.75 139.97 L 2098.72 139.97 L 2098.72 226.01 C 2098.72 252.54 2113.52 265.00 2145.04 265.00 L 2167.32 265.00 L 2167.32 235.24 L 2151.49 235.24 C 2139.47 235.24 2135.80 231.58 2135.80 220.59 L 2135.80 139.97 L 2167.32 139.97 Z M 2241.16 268.52 C 2277.36 268.52 2306.09 247.56 2311.95 217.22 L 2277.36 217.22 C 2273.11 230.41 2260.65 239.35 2242.04 239.35 C 2217.12 239.35 2202.75 222.49 2201.87 197.28 L 2313.86 197.28 L 2313.86 187.17 C 2313.86 139.68 2284.25 106.70 2239.69 106.70 C 2196.30 106.70 2165.67 140.70 2165.67 187.75 C 2165.67 234.66 2194.69 268.52 2241.16 268.52 Z M 2202.17 171.78 C 2204.66 149.64 2218.88 136.01 2240.28 136.01 C 2261.68 136.01 2276.04 149.64 2278.39 171.78 Z"/></svg>',
} : null;
// Web only: the vendor logo stands where the course code was; the code moves into the details line. VENDOR_LOGOS=false brings the codes back.
const courseLogo = c => { const t = trackOf(c); return t === 'amd' ? TRACK_LOGO.amd : t === 'nvidia' ? `${TRACK_LOGO.nvidia}<i>NVIDIA</i>` : `${ASG_MARK}`; };
const trackBadge = (id, name) => {
  if (!VENDOR_LOGOS && (id === 'amd' || id === 'nvidia')) return `<span class="vbadge vb-${esc(id)}">${tr(name)}</span>`;
  if (id === 'amd') return `<span class="vbadge vl vl-amd">${TRACK_LOGO.amd}</span>`;
  if (id === 'nvidia') return `<span class="vbadge vl vl-nvidia">${TRACK_LOGO.nvidia}<b>NVIDIA</b></span>`;
  return `<span class="vbadge vl vl-asg">${ASG_MARK}<b>${id === 'asg' ? 'Compute' : tr(name)}</b></span>`; // our own tracks carry the ASG mark
};
const trackOf = c => c.track || (c.vendor === null ? 'dc' : (c.vendor || 'NVIDIA').toLowerCase());
const VENDOR_C = { nvidia: '#76b900', amd: '#ff4b52' };
const courseBtn = (k, c) => `<button class="course ${k === COURSE ? 'on' : ''}" style="--vendor-c:${VENDOR_C[trackOf(c)] || 'var(--green)'}" data-course="${k}" aria-pressed="${k === COURSE}"><span class="ccode ${VENDOR_LOGOS ? 'clogo' : 'mono'}">${VENDOR_LOGOS ? courseLogo(c) : c.code}${c.soon ? ` <span class="soon">${tr('скоро')}</span>` : ''}</span><b>${c.name}</b><span class="muted small">${VENDOR_LOGOS ? `<span class="mono">${c.code}</span> · ` : ''}${k === 'asgf' ? tr('Основной курс') + ' · ' : ''}${courseMeta(k)}</span>${k === COURSE ? `<span class="cchk">${I.check}</span>` : ''}</button>`;
function coursePick() {
  const all = Object.entries(COURSES), known = TRACKS.map(t => t[0]);
  const groups = TRACKS.concat(all.map(([, c]) => groupOf(c)).filter((t, i, a) => !known.includes(t) && a.indexOf(t) === i).map(t => [t, t])).map(([id, name]) => [name, all.filter(([, c]) => groupOf(c) === id), id]).filter(g => g[1].length);
  const flat = groups.length < 2;
  // Vendor headings are a name badge in the vendor's colour, never a logo (logo use needs the vendor's written permission).
  const head = (name, list, id) => `<div class="ctrack">${trackBadge(id, name)}<span class="ccount">${list.length} ${plural(list.length, tr('курс'), tr('курса'), tr('курсов'))}</span></div>`;
  return rolePick() + `<div class="courses" role="group" aria-label="${tr('Курс')}">${groups.map(([name, list, id]) => (flat ? '' : head(name, list, id)) + list.map(([k, c]) => courseBtn(k, c)).join('')).join('')}</div>`;
}
// Career paths above the vendor groups: a 2x2 grid (4 in a row when the column is wide) of drawn roles; the picked role shows
// its course route under the grid. A tap picks the role and opens its next course.
// Small drawn characters for the career-path cards (flat, ASG palette). viewBox 160x120, transparent background.
const ROLE_ART = (() => {
  const SK = '#E8B18A', SKD = '#C98C66', HR = '#2B2320', OR = '#FF6A13', EM = '#B84400', IV = '#F4F0E8', ST = '#B5ADA5', GR = '#5E5850', CB = '#1c1a18', C3 = '#2e2a26';
  const floor = '<ellipse cx="80" cy="113" rx="58" ry="5" fill="#000" opacity=".4"/>';
  const face = (x, y, o = {}) => `<rect x="${x - 5}" y="${y + 10}" width="10" height="10" rx="3" fill="${SKD}"/><circle cx="${x - 14.5}" cy="${y + 1}" r="3.2" fill="${SKD}"/><circle cx="${x + 14.5}" cy="${y + 1}" r="3.2" fill="${SKD}"/><circle cx="${x}" cy="${y}" r="14.5" fill="${SK}"/>` +
    (o.hair === false ? '' : `<path d="M${x - 15} ${y + 1} C${x - 16} ${y - 13} ${x - 8} ${y - 17} ${x + 1} ${y - 17} C${x + 11} ${y - 17} ${x + 16} ${y - 11} ${x + 15} ${y + 1} C${x + 12} ${y - 6} ${x + 6} ${y - 9} ${x - 1} ${y - 9} C${x - 7} ${y - 9} ${x - 12} ${y - 6} ${x - 15} ${y + 1} Z" fill="${o.hc || HR}"/>`) +
    `<circle cx="${x - 5}" cy="${y + 2}" r="1.7" fill="${CB}"/><circle cx="${x + 5}" cy="${y + 2}" r="1.7" fill="${CB}"/><path d="M${x - 4} ${y + 8} q4 3.2 8 0" stroke="${EM}" stroke-width="1.8" fill="none" stroke-linecap="round"/>` +
    (o.glasses ? `<g fill="none" stroke="${CB}" stroke-width="1.5"><circle cx="${x - 5}" cy="${y + 2}" r="4"/><circle cx="${x + 5}" cy="${y + 2}" r="4"/><path d="M${x - 1} ${y + 2}h2"/></g>` : '');
  return {
    // Developer at a laptop with a code bubble
    dev: floor +
      `<rect x="57" y="48" width="46" height="52" rx="12" fill="${C3}"/>` +
      `<path d="M50 104 V84 C50 70 63 63 80 63 C97 63 110 70 110 84 V104 Z" fill="${OR}"/><path d="M73 63 L80 74 L87 63" fill="none" stroke="${EM}" stroke-width="2.5" stroke-linejoin="round"/>` +
      face(80, 44, { glasses: 1 }) +
      `<rect x="30" y="80" width="10" height="12" rx="2" fill="${IV}"/><path d="M40 83 h3 a3 3 0 0 1 0 6 h-3" fill="none" stroke="${IV}" stroke-width="2"/><path d="M33 76 q-2 -3 0 -6 M37 76 q-2 -3 0 -6" stroke="${ST}" stroke-width="1.4" fill="none" stroke-linecap="round"/>` +
      `<rect x="18" y="92" width="124" height="7" rx="3" fill="${GR}"/><rect x="26" y="99" width="5" height="13" fill="${GR}"/><rect x="129" y="99" width="5" height="13" fill="${GR}"/>` +
      `<rect x="55" y="66" width="50" height="27" rx="3" fill="#cfc8bf"/><rect x="55" y="66" width="50" height="27" rx="3" fill="none" stroke="#9f978e" stroke-width="1"/><circle cx="80" cy="79.5" r="4" fill="${OR}"/><rect x="49" y="91" width="62" height="3.5" rx="1.5" fill="#9f978e"/>` +
      `<ellipse cx="51" cy="90" rx="6" ry="4" fill="${SK}"/><ellipse cx="109" cy="90" rx="6" ry="4" fill="${SK}"/>` +
      `<g><rect x="104" y="12" width="44" height="26" rx="9" fill="${CB}" stroke="${OR}" stroke-width="2"/><path d="M112 38 l-4 8 l10 -8" fill="${CB}" stroke="${OR}" stroke-width="2" stroke-linejoin="round"/><rect x="110" y="36" width="10" height="4" fill="${CB}"/>` +
      `<path d="M117 19 l-6 6 l6 6 M135 19 l6 6 l-6 6 M129 18 l-6 14" fill="none" stroke="${OR}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    // Data center builder: hard hat, hi-vis vest, holding a blueprint
    dc: floor +
      `<rect x="62" y="92" width="11" height="19" fill="#3a3631"/><rect x="77" y="92" width="11" height="19" fill="#3a3631"/><rect x="59" y="107" width="15" height="6" rx="2.5" fill="${CB}"/><rect x="76" y="107" width="15" height="6" rx="2.5" fill="${CB}"/>` +
      `<path d="M52 96 V80 C52 68 62 61 75 61 C88 61 98 68 98 80 V96 Z" fill="#3e4a57"/>` +
      `<path d="M56 96 V78 C56 69 62 64 69 63 L75 76 L81 63 C88 64 94 69 94 78 V96 Z" fill="${OR}"/><rect x="56" y="84" width="38" height="4" fill="${IV}"/><rect x="62" y="66" width="4" height="30" fill="${IV}" opacity=".9"/><rect x="84" y="66" width="4" height="30" fill="${IV}" opacity=".9"/>` +
      `<path d="M52 78 C46 84 46 92 50 98" stroke="#3e4a57" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="51" cy="99" r="4.5" fill="${SK}"/>` +
      face(75, 42, { hair: false }) +
      `<path d="M58 38 C58 25 66 19 75 19 C84 19 92 25 92 38 Z" fill="${OR}"/><rect x="54" y="36" width="42" height="5" rx="2.5" fill="${EM}"/><rect x="72" y="19" width="6" height="18" rx="2" fill="#ff8a45"/>` +
      `<path d="M97 72 L108 70" stroke="#3e4a57" stroke-width="9" stroke-linecap="round"/>` +
      `<g transform="rotate(-8 124 70)"><rect x="104" y="48" width="44" height="44" rx="2" fill="#1f5f99"/><g stroke="#7fb4e6" stroke-width=".6" opacity=".7"><path d="M104 59h44M104 70h44M104 81h44M115 48v44M126 48v44M137 48v44"/></g>` +
      `<path d="M111 84 V64 L126 55 L141 64 V84 Z M120 84 V73 H132 V84" fill="none" stroke="${IV}" stroke-width="1.8" stroke-linejoin="round"/>` +
      `<rect x="101" y="46" width="6" height="48" rx="3" fill="#cfe3f5"/><rect x="145" y="46" width="6" height="48" rx="3" fill="#cfe3f5"/></g>` +
      `<circle cx="107" cy="71" r="4.5" fill="${SK}"/>`,
    // Infrastructure engineer next to a GPU rack, tablet with a live graph
    infra: floor +
      `<rect x="100" y="16" width="44" height="96" rx="4" fill="${CB}" stroke="#45403a" stroke-width="1.5"/>` +
      [0, 1, 2, 3, 4, 5].map(i => `<rect x="104" y="${21 + i * 15}" width="36" height="11" rx="2" fill="#26231f"/><circle cx="109" cy="${26.5 + i * 15}" r="1.8" fill="${i === 3 ? OR : '#3DD68C'}"/><circle cx="114" cy="${26.5 + i * 15}" r="1.8" fill="#3DD68C" opacity="${i % 2 ? 1 : .45}"/><path d="M120 ${24 + i * 15}h16M120 ${27 + i * 15}h16M120 ${30 + i * 15}h16" stroke="#45403a" stroke-width="1"/>`).join('') +
      `<path d="M104 66 C88 66 92 86 82 86" stroke="${OR}" stroke-width="2" fill="none"/>` +
      `<rect x="44" y="92" width="11" height="19" fill="#2b2826"/><rect x="59" y="92" width="11" height="19" fill="#2b2826"/><rect x="41" y="107" width="15" height="6" rx="2.5" fill="${CB}"/><rect x="58" y="107" width="15" height="6" rx="2.5" fill="${CB}"/>` +
      `<path d="M34 96 V80 C34 68 44 61 57 61 C70 61 80 68 80 80 V96 Z" fill="#34404d"/><path d="M50 61 L57 70 L64 61" fill="none" stroke="${OR}" stroke-width="3" stroke-linejoin="round"/>` +
      face(57, 42, { hc: '#4a3426' }) +
      `<path d="M42 40 C42 24 72 24 72 40" stroke="${CB}" stroke-width="3" fill="none"/><rect x="39" y="37" width="6" height="10" rx="3" fill="${CB}"/><rect x="69" y="37" width="6" height="10" rx="3" fill="${CB}"/><path d="M42 46 C42 54 48 56 53 55" stroke="${CB}" stroke-width="2" fill="none"/><circle cx="54" cy="55" r="2" fill="${OR}"/>` +
      `<path d="M38 76 C44 84 52 86 58 84" stroke="#34404d" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M76 76 C76 84 72 86 68 86" stroke="#34404d" stroke-width="9" fill="none" stroke-linecap="round"/>` +
      `<rect x="54" y="72" width="30" height="22" rx="3" fill="${CB}" stroke="${ST}" stroke-width="1.5"/><path d="M58 88 l5 -5 l4 3 l5 -7 l7 3" fill="none" stroke="${OR}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<circle cx="58" cy="85" r="4" fill="${SK}"/><circle cx="68" cy="87" r="4" fill="${SK}"/>`,
    // Partner / intern: waving, ASG badge on a lanyard, folder under the arm
    partner: floor +
      `<g opacity=".9"><rect x="114" y="30" width="34" height="82" rx="3" fill="#26231f"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="119" y="${37 + i * 14}" width="9" height="7" rx="1" fill="${i === 1 || i === 3 ? OR : '#45403a'}" opacity="${i === 1 || i === 3 ? .85 : 1}"/><rect x="133" y="${37 + i * 14}" width="9" height="7" rx="1" fill="${i === 2 ? OR : '#45403a'}" opacity=".85"/>`).join('') + `</g>` +
      `<rect x="62" y="92" width="11" height="19" fill="#2b2826"/><rect x="77" y="92" width="11" height="19" fill="#2b2826"/><rect x="59" y="107" width="15" height="6" rx="2.5" fill="${CB}"/><rect x="76" y="107" width="15" height="6" rx="2.5" fill="${CB}"/>` +
      `<path d="M52 96 V80 C52 68 62 61 75 61 C88 61 98 68 98 80 V96 Z" fill="#33302c"/><path d="M68 62 L75 96 L82 62 Z" fill="${IV}"/><path d="M68 62 L75 74 L82 62" fill="none" stroke="#33302c" stroke-width="2"/>` +
      `<path d="M69 64 L75 80 L81 64" fill="none" stroke="${OR}" stroke-width="1.8"/><rect x="68" y="79" width="14" height="11" rx="2" fill="${OR}"/><rect x="71" y="82" width="8" height="2" rx="1" fill="${CB}"/><rect x="71" y="86" width="5" height="1.6" rx=".8" fill="${CB}"/>` +
      `<path d="M96 72 C104 64 108 52 108 42" stroke="#33302c" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="108" cy="38" r="5" fill="${SK}"/><path d="M114 30 q4 4 2 10 M118 27 q6 6 3 15" stroke="${OR}" stroke-width="1.8" fill="none" stroke-linecap="round"/>` +
      `<g transform="rotate(-10 52 84)"><rect x="40" y="72" width="16" height="22" rx="2" fill="${OR}"/><rect x="40" y="72" width="16" height="22" rx="2" fill="none" stroke="${EM}" stroke-width="1"/></g><path d="M54 76 C48 82 48 88 52 92" stroke="#33302c" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="54" cy="92" r="4.5" fill="${SK}"/>` +
      face(75, 42, { hc: '#5a3a24' }),
  };
})();
// Approved 3D role cards (4:3). Keys are the ROLES ids, which stay unchanged.
const ROLE_CARD = { partner: '01-partner-intern.png', infra: '02-ai-infra-engineer.png', dev: '03-ai-app-developer.png', dc: '04-dc-builder-operator.png' };
function rolePick() {
  const cur = getRole();
  const rs = ROLES.map(r => [r, roleCourses(r)]).filter(([, l]) => l.length > 1);
  if (!rs.length) return '';
  const cards = rs.map(([r]) => {
    const on = cur && cur.id === r.id;
    return `<button class="role ${on ? 'on' : ''}" data-role="${r.id}" aria-pressed="${!!on}"><img class="rart" src="./assets/role-cards/${ROLE_CARD[r.id] || ''}" alt="" aria-hidden="true" width="1152" height="864" decoding="async"><b>${tr(r.name)}</b>${on ? `<span class="rok">${I.check}</span>` : ''}</button>`;
  }).join('');
  const picked = !!(cur && rs.some(([r]) => r.id === cur.id));
  // No "Your route" block and no "Or pick a single course" line: the learner is already picking a course (Aidar, 2026-12-25).
  const route = picked ? '' : `<p class="rhint muted small">${tr('Нажми на роль: покажем, какие курсы пройти и в каком порядке')}</p>`;
  return `<div class="rhead"><h3>${tr('Выбери свой карьерный путь')}</h3></div><div class="rwrap"><div class="roles" role="group" aria-label="${tr('Выбери свой карьерный путь')}">${cards}</div>${route}</div>`;
}
// Compact flag menu for the start screen and the Settings header.
const langMenu = () => `<details class="lsel"><summary aria-label="${tr('Язык')}: ${LANGS[LANG]}">${FLAG[LANG]}<b>${LANG.toUpperCase()}</b><svg viewBox="0 0 24 24" class="chev" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><div class="lmenu" role="menu">${Object.entries(LANGS).map(([k, v]) => `<button role="menuitemradio" aria-checked="${k === LANG}" class="${k === LANG ? 'on' : ''}" data-lang="${k}">${FLAG[k]}<span>${v}</span>${k === LANG ? I.check : ''}</button>`).join('')}</div></details>`;

const ab = typeof AB !== 'undefined' ? AB : null;
function renderOnboarding() {
  view = 'onb';
  // A brand-new learner enters the new-user experiments once (ab.js); the goal test only changes the preselected goal.
  if (ab && !onb.ab) { onb.ab = 1; ab.enroll(); if (ab.v('onb_goal') === 'g10') S.goal = 10; }
  const steps = [
    () => `<div class="onbtop">${langMenu()}</div><div class="onb"><div class="onb-hero">${mascot('happy', 118)}<div class="bubble onb-bubble"><h1>${tr('Привет! Я <span class="green">Тензор</span>.')}</h1><p class="muted">${VENDOR === 'NVIDIA' ? tr('Помогу подготовиться к экзамену NVIDIA {0} Associate. По 5–10 минут в день: короткие уроки, повторение в нужный момент и пробный экзамен как настоящий.', CM.name) : VENDOR ? tr('Помогу подготовиться к экзамену {0} {1}. По 5–10 минут в день: короткие уроки, повторение в нужный момент и пробный экзамен как настоящий.', VENDOR, CM.name) : tr('Помогу освоить курс «{0}». По 5–10 минут в день: короткие уроки, повторение в нужный момент и итоговый тест.', CM.name)}</p></div></div>${coursePick()}<div class="onb-cta"><button class="btn" data-onb="1">${tr('Поехали')}</button></div><button class="link-btn" data-onbimport>${tr('У меня уже есть код прогресса')}</button>${onb.imp ? `<textarea id="xfer" aria-label="${tr('Код прогресса')}" placeholder="${tr('Вставь код прогресса с другого устройства')}"></textarea><button class="btn sm" data-import-go id="importGo">${tr('Загрузить прогресс')}</button>` : ''}<p class="onb-legal">${legalLine()}</p></div>`,
    () => `<div class="onb">${mascot('think', 100)}<h1>${tr('Сколько заниматься в день?')}</h1><div class="choices">${[[10, tr('Легко'), tr('~5 мин')], [20, tr('Нормально'), tr('~8 мин')], [30, tr('Серьёзно'), tr('~12 мин')], [50, tr('Интенсив'), tr('~20 мин')]].map(([g, a, b]) => `<button class="choice ${S.goal === g ? 'sel' : ''}" data-ogoal="${g}" aria-pressed="${S.goal === g}"><span>${a} · ${g} XP</span><span class="muted">${b}</span></button>`).join('')}</div><button class="btn" data-onb="2">${tr('Дальше')}</button></div>`,
    () => `<div class="onb">${mascot('idle', 100)}<h1>${tr('Какую серию берём в цель?')}</h1><p class="muted">${tr('Те, кто ставит цель серии, занимаются заметно регулярнее. Огонь горит, пока ты учишься каждый день, а заморозка спасёт в пропущенный.')}</p><div class="choices">${[[7, tr('Неделя')], [14, tr('Две недели')], [30, tr('Месяц')], [60, tr('Два месяца')]].map(([g, a]) => `<button class="choice ${S.streakGoal === g ? 'sel' : ''}" data-osgoal="${g}" aria-pressed="${S.streakGoal === g}"><span>${a}</span><span class="muted">${days(g)}</span></button>`).join('')}</div><button class="btn" data-onb="3">${tr('Начать первый урок')}</button></div>`,
  ];
  full((onb.step ? `<div class="onbtop left"><button class="x" data-onbback aria-label="${tr('Назад')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button></div>` : '') + steps[onb.step]());
}

// ASG Compact mark from the brand kit master (ASG_Compact_Orange.svg), unmodified path; "Academy" is set beside it in Ivory.
const ASG_MARK = '<svg class="asg" viewBox="0 0 1047.84 265" role="img" aria-label="ASG"><path fill="#FF6A13" d="M 205.38 0.00 L 0.00 265.00 L 70.85 265.00 L 205.38 91.42 L 339.90 265.00 L 410.75 265.00 Z M 725.50 5.00 L 725.50 61.00 L 506.90 61.00 C 487.90 61.00 479.90 69.00 479.90 83.00 C 479.90 97.00 488.90 105.00 507.90 105.00 L 635.50 105.00 C 694.50 105.00 725.50 133.00 725.50 184.00 C 725.50 235.00 692.50 265.00 633.50 265.00 L 423.90 265.00 L 380.50 209.00 L 633.50 209.00 C 657.50 209.00 669.50 201.00 669.50 185.00 C 669.50 168.00 658.50 161.00 635.50 161.00 L 507.90 161.00 C 452.90 161.00 423.90 133.00 423.90 83.00 C 423.90 34.00 454.90 5.00 506.90 5.00 L 725.50 5.00 Z M 1047.84 5.00 L 1047.84 61.00 L 872.84 61.00 C 821.84 61.00 794.84 89.00 794.84 135.00 C 794.84 181.00 822.84 209.00 872.84 209.00 L 991.84 209.00 L 991.84 160.00 L 893.84 160.00 L 893.84 107.00 L 1047.84 107.00 L 1047.84 265.00 L 872.84 265.00 C 789.84 265.00 738.84 214.00 738.84 135.00 C 738.84 56.00 789.84 5.00 872.84 5.00 L 1047.84 5.00 Z"/></svg>';
// ── tycoon map ──
const DUCK = '<svg viewBox="0 0 512 512" class="duck" aria-hidden="true"><g fill="#76b900">' + [0, 1, 2, 3, 4].map(i => `<rect x="${150 + i * 48}" y="80" width="20" height="44" rx="6"/><rect x="${150 + i * 48}" y="388" width="20" height="44" rx="6"/><rect x="80" y="${150 + i * 48}" width="44" height="20" rx="6"/><rect x="388" y="${150 + i * 48}" width="44" height="20" rx="6"/>`).join('') + '</g><rect x="116" y="116" width="280" height="280" rx="44" fill="#141414" stroke="#76b900" stroke-width="12"/><path d="M168 300 L156 256 L206 286 Z" fill="#f2b705"/><ellipse cx="250" cy="318" rx="94" ry="52" fill="#ffc800"/><circle cx="292" cy="230" r="50" fill="#ffc800"/><path d="M334 222 q38 -6 46 12 q-12 18 -46 14 z" fill="#ff8a00"/><path d="M212 312 q40 -26 80 2 q-36 34 -80 -2 z" fill="#e0a800"/><circle cx="304" cy="220" r="9" fill="#050505"/><circle cx="307" cy="217" r="3" fill="#fff"/></svg>';
const lvOf = t => Math.min(3, nodeLevel(t));
// A topic needs service when it has overdue reviews (learned cards or past mistakes); the GPU racks then run at half power.
const svcDue = t => { const now = Date.now(); return Q.filter(x => x.t === t && S.cards[x.id] && S.cards[x.id].due <= now && (S.cards[x.id].b >= 2 || S.cards[x.id].w > 0)).length; };
const hotTxt = n => n + ' ' + plural(n, tr('тема ждёт повтора'), tr('темы ждут повтора'), tr('тем ждут повтора'));
const svcList = () => TKEYS.filter(t => lvOf(t) && svcDue(t));

// ── Career (career.js): one story and one campus for every course; XP opens the stages in order ──
// XP of the Agentic course builds only its campus (campus.js); every other course builds the data center career.
const dcXP = () => careerOtherXP.xp + (COURSE === CAMPUS_COURSE ? 0 : S.xp);
const campusXP = () => campusOtherXP + (COURSE === CAMPUS_COURSE ? S.xp : 0);
// What the learner has earned in all courses, for the top bar and the profile.
const careerXP = () => dcXP() + campusXP();
let CAR = { b: 0 };
function careerInit() {
  const o = careerRead();
  if (o) { CAR = { b: Math.min(CAREER_N, Math.max(0, o.b | 0)) }; return; }
  // First start with the shared career: everything already earned or built stands, with no cascade of screens.
  const old = Math.max(careerOtherXP.fab, S.fab || 0);
  CAR = { b: Math.min(CAREER_N, Math.max(careerAvailFor(dcXP()), old ? old + CAREER_PRE_N : 0)) };
  if (S.onboarded || CAR.b) careerWrite(CAR);
}
// Another tab (or course page) may have built further: never go back.
const careerBuilt = () => { const o = careerRead(); if (o && o.b > CAR.b) CAR = { b: Math.min(CAREER_N, o.b | 0) }; return CAR.b; };
const careerAvail = () => Math.max(careerBuilt(), careerAvailFor(dcXP()));
const careerReady = () => careerAvail() > careerBuilt();
function careerBuild() {
  const b = careerBuilt();
  if (b >= careerAvail()) return -1;
  CAR = { b: b + 1 }; careerWrite(CAR);
  return b;
}
// The Agentic campus: its own built count, opened in order by the Agentic course's XP.
let CAMP = { b: 0 };
function campusInit() { const o = campusRead(); CAMP = { b: o ? Math.min(CAMPUS_N, Math.max(0, o.b | 0)) : 0 }; }
const campusBuilt = () => { const o = campusRead(); if (o && o.b > CAMP.b) CAMP = { b: Math.min(CAMPUS_N, o.b | 0) }; return CAMP.b; };
const campusAvail = () => Math.max(campusBuilt(), campusAvailFor(campusXP()));
const campusReady = () => campusAvail() > campusBuilt();
// The campus exists for a learner only once the Agentic course has given it XP (or something stands).
const campusShown = () => campusXP() > 0 || campusBuilt() > 0;
function campusBuild() { const b = campusBuilt(); if (b >= campusAvail()) return -1; CAMP = { b: b + 1 }; campusWrite(CAMP); return b; }
// Which place the Factory tab shows: the campus while the Agentic course is open, the data center otherwise.
let facSeg = COURSE === CAMPUS_COURSE ? 'campus' : 'dc', stageKind = 'dc';
let facOpen = null, facNew = -1, facStep = 0, stageDone = -1;
const facStatsHTML = (n, hot) => {
  // Only what already exists is shown: power once the substation stands, GPUs and PFLOPS once servers arrive.
  const gpu = facStat(n, 'gpu'), pf = Math.round(gpu * 2 * (hot ? 0.5 : 1)), mw = facStat(n, 'mw');
  const pw = mw >= 1000 ? [(mw / 1000).toLocaleString(LOCALE, { maximumFractionDigits: 1 }), tr('ГВт')] : [mw, tr('МВт')];
  const cells = [mw && [pw[0], pw[1], ''], gpu && [gpu.toLocaleString(LOCALE), tr('GPU'), ''], gpu && [pf.toLocaleString(LOCALE), tr('PFLOPS'), hot ? 'hot' : '']].filter(Boolean);
  return cells.length ? `<div class="fac-hud" style="grid-template-columns:repeat(${cells.length},1fr)">${cells.map(([v, l, c]) => `<div class="${c}"><b class="mono">${v}</b><span>${l}</span></div>`).join('')}</div>` : '';
};
const chTag = i => careerCh(i);
// The picture of a stage: the flat drawing before there is land, the campus scene from the plot on.
function stagePic(i, built, fresh) {
  const k = i - CAREER_PRE_N;
  if (careerFlat(i)) return careerArt(i);
  // A construction stage with its own 3D illustration shows it here; the campus on the Factory tab keeps its progression.
  const illu = factoryIllu(i);
  if (illu) return illuImg(illu, careerTxt(i, 'n'));
  return facScene(built ? k + 1 : k, { ghost: !built, fresh: fresh ? k : -1 });
}
// Tensor as the foreman in Factory: stern when the site stands idle or racks overheat, cheerful when a stage can be built.
function foremanMood(ready) {
  const hot = svcList().length, away = S.stats.lessons ? daysAway() : 0;
  if (hot >= HOT_ANGRY) return ['angry', tr('Стойки перегреты, мощность упала вдвое. Сначала повтор, потом стройка!') + ' '];
  if (away >= 2) return ['angry', tr('Стройка стоит уже {0}. Рабочие ждут, техника простаивает.', days(away)) + ' '];
  if (hot) return ['worried', tr('Часть стоек греется, не забудь про повтор.') + ' '];
  return [ready ? 'cheer' : 'idle', ''];
}
function careerNext() {
  const b = careerBuilt();
  if (b >= CAREER_N) return `<div class="fac-next done"><b>${tr('Карьера пройдена: фабрика построена и растёт.')}</b><span class="muted small">${tr('Держи мощность: повторяй темы, иначе стойки перегреваются.')}</span></div>`;
  const ready = careerReady(), xp = dcXP(), need = CAREER_T[b], prev = b ? CAREER_T[b - 1] : 0;
  const fm = foremanMood(ready), les = Math.max(1, Math.ceil((need - xp) / 18)), next = currentNode() || TKEYS.find(t => nodeUnlocked(t) && nodeLevel(t) < NODE_LEVELS);
  return `<div class="fac-next ${ready ? 'ready' : ''}">
    <div class="fn-top"><span class="eyebrow">${tr('Следующий этап')} · ${chTag(b)}</span></div>
    <div class="fn-say">${mascot(fm[0], 44, mascotLevel())}<button class="fn-name" data-cstage="${b}"><span class="fn-who">${tr('Тензор, прораб')}</span><span>${fm[1]}${careerSay(b)}</span></button></div>
    ${ready ? `<button class="btn fn-go" data-sbuild>${careerGo(b)}</button>` : `<div class="meter"><i style="width:${Math.max(0, Math.min(100, (xp - prev) / Math.max(1, need - prev) * 100))}%"></i></div>
    <div class="fn-row"><span class="muted small">${careerTxt(b, 'n')} · ${plural(les, tr('≈ {0} урок', les), tr('≈ {0} урока', les), tr('≈ {0} уроков', les))}</span>${next ? `<button class="btn sm" data-start="${next}">${tr('Заработать уроком')}</button>` : `<button class="btn sm" data-tab="practice">${tr('Заработать уроком')}</button>`}</div>`}
  </div>`;
}
function careerPlan() {
  const b = careerBuilt();
  if (b < 2) return '';
  // Only chapters already reached are named; the rest stay a mystery, counted in one line.
  const chs = CAREER_CH.map(([from, nm], j) => { const to = j + 1 < CAREER_CH.length ? CAREER_CH[j + 1][0] : CAREER_N; return [nm, Array.from({ length: to - from }, (_, q) => from + q)]; });
  const seen = chs.filter(([, ids]) => ids[0] <= b), left = chs.length - seen.length;
  return `<div class="fac-plan" role="list" aria-label="${tr('План стройки')}">${seen.map(([nm, ids]) => {
    const got = ids.filter(k => k < b).length, cur = ids.includes(b);
    return `<div class="fp ${got === ids.length ? 'full' : ''} ${cur ? 'cur' : ''}" role="listitem"><span class="fp-n">${tr(nm)}</span><span class="fp-d">${ids.map(k => `<i class="${k < b ? 'f' : k === b ? 'c' : ''}"></i>`).join('')}</span></div>`;
  }).join('')}${left ? `<div class="fp more" role="listitem"><span class="fp-n">${tr('Дальше: новые роли')}</span><span class="fp-d"><i></i></span></div>` : ''}</div>`;
}
function careerSheet(i) {
  const b = careerBuilt(), built = i < b;
  return `<button class="backdrop" data-fclose aria-label="${tr('Закрыть')}"></button><div class="sheet objsheet" role="dialog" aria-modal="true" aria-labelledby="fach"><div class="sheet-in">
    <div class="eyebrow">${chTag(i)}</div><h3 id="fach">${careerTxt(i, 'n')}</h3><div class="muted sm">${careerTxt(i, 's')}</div>
    ${built || i === b ? `<div class="fact"><b>${tr('Что это и зачем')}.</b> ${careerTxt(i, 'f')}</div>` : ''}
    ${built ? `<button class="btn dark" data-fclose>${tr('Закрыть')}</button>${shareLink('fac:' + i)}` : i === b && careerReady() ? `<button class="btn" data-sbuild>${careerGo(i)}</button>` : i === b ? `<button class="btn dark" data-fclose>${tr('Закрыть')}</button>` : `<button class="btn" disabled>${I.lock} ${tr('Сначала построй этап «{0}»', careerTxt(b, 'n'))}</button>`}
  </div></div>`;
}
// The one big moment after a lesson that opened a stage: Tensor tells what comes next, one tap builds it,
// then the same screen shows what was built, why it matters and, at the end of a chapter, the new role.
function renderStage() {
  if (stageKind === 'campus') return renderCampusStage();
  view = 'stage';
  const done = stageDone >= 0, i = done ? stageDone : careerBuilt();
  if (i >= CAREER_N) return home();
  const promo = done && careerRole(i + 1) !== careerRole(i);
  full(`<div class="done-screen stage-screen">
    <div class="eyebrow">${chTag(i)}</div>
    <div class="stage-pic ${done ? 'built' : 'ghost'} ${careerFlat(i) ? 'art' : ''}">${stagePic(i, done, done)}</div>
    <h1>${careerTxt(i, 'n')}</h1>
    ${done ? (promo ? `<div class="fac-promo">${mascot('cheer', 52)}<div><span class="eyebrow">${tr('Новая роль')}</span><b>${careerRole(i + 1)}</b></div></div>` : '') + `<div class="fact"><b>${tr('Что это и зачем')}.</b> ${careerTxt(i, 'f')}</div>`
      : `<div class="fn-say">${mascot('happy', 52)}<div class="bubble"><span class="fn-who">${tr('Тензор, прораб')}</span><span>${careerSay(i)}</span></div></div>`}
  </div>
  ${done ? `<button class="btn" data-stagedone>${tr('Дальше')}</button>${shareLink('fac:' + i)}` : `<button class="btn fn-go" data-sbuild>${careerGo(i)}</button>`}`);
  if (done) {
    fx.play('build'); fx.haptic('heavy'); confetti();
    setTimeout(() => { const pic = $app.querySelector('.stage-pic'); fx.burstAt(pic, { n: 36, speed: 8, shape: 'spark', colors: ['#FF6A13', '#F4F0E8', '#ffc800'] }); if (promo) fx.play('level'); }, 500);
  }
}
function stageBuild() {
  const k = careerBuild();
  if (k < 0) return view === 'stage' ? home() : renderMap();
  if (view === 'stage') { stageDone = k; return renderStage(); }
  // On the Factory tab the new part drops into the campus, then its card opens with what was built and why.
  facNew = k - CAREER_PRE_N; facOpen = null;
  fx.play('build'); fx.haptic('success');
  renderMap(); confetti();
  const sc = $app.querySelector('.fac-scene'); if (sc) sc.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  if (sc) setTimeout(() => fx.burstAt(sc, { n: 28, shape: 'spark', colors: ['#FF6A13', '#F4F0E8', '#ffc800'] }), 650);
  facNew = -1;
  setTimeout(() => { if (view === 'map' && facOpen === null) { facOpen = k; renderMap(); } }, 1300);
}

// The 3D campus (factory3d.js + three.js) loads on the first visit to the tab; until then, and without WebGL, the flat drawing shows.
// One renderer lives for the whole session in a host element that every re-render moves into the new scene slot.
let fac3d = null, fac3dHost = null, fac3dLoad = null, fac3dKey = '';
function fac3dAttach(n, fresh, ghost, hot) {
  const slot = $app.querySelector('.fac-scene'); if (!slot || !hasWebGL()) return;
  const add = src => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.head.appendChild(e); });
  fac3dLoad = fac3dLoad || (window.THREE ? Promise.resolve() : add('figs/3d/three.min.js')).then(() => (window.FAC3D ? null : add('factory3d.js'))).catch(e => { fac3dLoad = null; throw e; });
  fac3dLoad.then(() => {
    const slot2 = $app.querySelector('.fac-scene'); if (!slot2 || view !== 'map' || facSeg !== 'dc') return;
    const vendor = CM.vendor === undefined ? 'NVIDIA' : CM.vendor;
    if (!fac3dHost) { fac3dHost = document.createElement('div'); fac3dHost.className = 'fac3d-host'; }
    slot2.innerHTML = ''; slot2.appendChild(fac3dHost); slot2.classList.add('is3d');
    const key = [COURSE, n, ghost, hot].join(':');
    if (!fac3d) { fac3d = FAC3D.mount(fac3dHost, n, { vendor, ghost, hot, onPick: k => { if (view === 'map') { facOpen = k + CAREER_PRE_N; sfx.tap(); renderMap(); } } }); if (fresh >= 0 && fac3d) fac3d.set(n, fresh); }
    else if (key !== fac3dKey || fresh >= 0) fac3d.set(n, fresh, { vendor, ghost, hot });
    else fac3d.resume();
    fac3dKey = key;
  }).catch(() => {});
}

function renderMap() {
  if (!campusShown()) facSeg = 'dc';
  if (facSeg === 'campus') return renderCampus();
  view = 'map';
  const b = careerBuilt(), n = careerFab(b), svc = svcList(), gpuOn = facStat(n, 'gpu') > 0, hot = gpuOn && svc.length > 0, ready = Math.round((readiness() || 0) * 100);
  const zones = CERTS.filter(z => (z.vendor === undefined ? 'NVIDIA' : z.vendor) === VENDOR && VENDOR);
  const certs = zones.map(z => `<div class="zone"><div class="zone-h">${z.zone}</div><div class="certs">${z.items.map(c => {
    const active = c.code === CM.code, other = !active && courseOf(c.code);
    const inner = `<div class="cert-top"><span class="ccode mono">${c.code}</span>${active ? `<span class="cbadge">${ready}%</span>` : other ? `<span class="cbadge go">${tr('В профиле')}</span>` : I.lock}</div>
      <div class="cname">${c.name}</div><div class="cmeta">${c.lvl} · ${c.price} · ${c.dur}</div>
      ${active ? `<div class="meter"><i style="width:${ready}%"></i></div>` : ''}`;
    return other ? `<button class="cert avail" data-tab="profile" aria-label="${tr('Сменить курс можно в профиле')}">${inner}</button>` : `<div class="cert ${active ? 'active' : 'locked'}">${inner}</div>`;
  }).join('')}</div></div>`).join('');
  const intro = b === 0 && !facStorySeen();
  const story = `<div class="fac-story">${mascot(facStep === 2 ? 'happy' : 'idle', 64)}<div class="fs-txt"><span class="fn-who">${tr('Тензор, прораб')}</span><p>${tr(CAREER_INTRO[facStep])}</p><span class="fs-dots">${CAREER_INTRO.map((_, i) => `<i class="${i <= facStep ? 'f' : ''}"></i>`).join('')}</span></div></div>
    <div class="row2">${facStep < CAREER_INTRO.length - 1 ? `<button class="btn dark" data-fskip>${tr('Пропустить')}</button><button class="btn" data-fstory>${tr('Дальше')}</button>` : `<button class="btn fn-go" data-fstory style="grid-column:1/-1">${tr('Начать карьеру')}</button>`}</div>`;
  // Before the land is ours the hero shows the drawing of the latest step; from the purchase on, the campus itself.
  const landAt = CAREER_PRE_N - 2, campus = b > landAt, last = Math.max(0, b - 1);
  const flatNow = !campus;
  const scene = flatNow ? `<div class="car-scene ${b ? '' : 'ghost'}">${careerArt(b ? last : 0)}</div>` : facScene(n, { fresh: facNew, hot, ghost: !intro && b < CAREER_POST_AT });
  // Counters follow the market: kilowatts in colocation, megawatts on our own site, a gigawatt at the end.
  const colo = !campus && careerColo(b);
  const hud = colo ? `<div class="fac-hud" style="grid-template-columns:repeat(2,1fr)"><div><b class="mono">${colo.kw}</b><span>${tr('кВт')}</span></div><div><b class="mono">${colo.gpu}</b><span>GPU</span></div></div>`
    : b > CAREER_POST_AT ? facStatsHTML(n, hot).replace(/<b class="mono">[\d.,\s]+<\/b><span>[^<]*<\/span>/, `<b class="mono">1</b><span>${tr('ГВт')}</span>`) : campus ? facStatsHTML(n, hot) : '';
  if (campus3d) { campus3d.dispose(); campus3d = null; campus3dKey = ''; }
  page(`${facSegHTML()}<div class="fac-hero ${intro ? 'intro' : ''}">
      <div class="fac-top"><div><div class="eyebrow">${intro ? tr('Твоя карьера') : tr('Твоя роль')}</div><h1 class="dc-rank">${careerRole(b)}</h1></div></div>
      <div class="fac-scene ${flatNow ? 'flat' : ''}">${scene}</div>
      ${intro ? story : `${hud}
      ${hot ? `<div class="svc-bar"><div><b>${tr('Перегрев: мощность −50%')}</b><span>${hotTxt(svc.length)}. ${tr('Пора повторить темы, иначе работают на 50% мощности.')}</span></div><button class="btn sm gold" data-service>${tr('Обслужить')}</button></div>` : ''}
      ${careerNext()}
      ${careerPlan()}`}
    </div>
    ${zones.length && n >= 9 ? (VENDOR === 'NVIDIA' ? `<h2 class="sec-h">${tr('Кампус NVIDIA')}</h2>
    <p class="muted sm">${tr('Здания с курсом в приложении можно открыть сразу: нажми, чтобы переключиться. Остальные сертификации NVIDIA появятся позже.')}</p>
    ${certs}
    <p class="muted small">${tr('Цены и форматы экзаменов указаны на октябрь 2026 года. Актуальные смотри на сайте NVIDIA.')}</p>
    <a class="link-sm" href="https://www.nvidia.com/en-us/learn/certification/" target="_blank" rel="noopener">${tr('Все сертификации на nvidia.com ↗')}</a>` : `<h2 class="sec-h">${tr('Кампус {0}', VENDOR)}</h2>${certs}`) : ''}
    ${facOpen !== null ? careerSheet(facOpen) : ''}`);
  if (!flatNow) fac3dAttach(n, facNew, !intro && b < CAREER_POST_AT, hot);
}

// ── Agentic campus on the Factory tab ──
const facSegHTML = () => campusShown() ? `<div class="seg fac-seg" role="group" aria-label="${tr('ЦОД')}"><button class="${facSeg === 'dc' ? 'on' : ''}" data-facseg="dc" aria-pressed="${facSeg === 'dc'}">${tr('ЦОД')}${careerReady() ? '<span class="dot"></span>' : ''}</button><button class="${facSeg === 'campus' ? 'on' : ''}" data-facseg="campus" aria-pressed="${facSeg === 'campus'}">${tr('Кампус')}${campusReady() ? '<span class="dot"></span>' : ''}</button></div>` : '';
let campus3d = null, campus3dHost = null, campus3dLoad = null, campus3dKey = '';
function campus3dAttach(n, fresh, ghost, sel = '.fac-scene.campus', where = 'map') {
  const slot = $app.querySelector(sel); if (!slot || !hasWebGL()) return;
  const add = src => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.head.appendChild(e); });
  campus3dLoad = campus3dLoad || (window.THREE ? Promise.resolve() : add('figs/3d/three.min.js')).then(() => (window.CAMPUS3D ? null : add('campus3d.js'))).catch(e => { campus3dLoad = null; throw e; });
  campus3dLoad.then(() => {
    const slot2 = $app.querySelector(sel); if (!slot2 || view !== where || (where === 'map' && facSeg !== 'campus')) return;
    if (!campus3dHost) { campus3dHost = document.createElement('div'); campus3dHost.className = 'fac3d-host'; }
    slot2.innerHTML = ''; slot2.appendChild(campus3dHost); slot2.classList.add('is3d');
    const key = [n, ghost, where].join(':');
    if (!campus3d) { campus3d = CAMPUS3D.mount(campus3dHost, n, { ghost, onPick: k => { if (view === 'map' && facSeg === 'campus') { facOpen = k; sfx.tap(); renderMap(); } } }); if (fresh >= 0 && campus3d) campus3d.set(n, fresh); }
    else if (key !== campus3dKey || fresh >= 0) campus3d.set(n, fresh, { ghost });
    else campus3d.resume();
    campus3dKey = key;
  }).catch(() => {});
}
function campusNext() {
  const b = campusBuilt();
  if (b >= CAMPUS_N) return `<div class="fac-next done"><b>${tr('Кампус запущен: команды на местах, агенты работают.')}</b></div>`;
  const ready = campusReady(), xp = campusXP(), need = CAMPUS_T[b], prev = b ? CAMPUS_T[b - 1] : 0;
  const fm = foremanMood(ready), les = Math.max(1, Math.ceil((need - xp) / 18)), here = COURSE === CAMPUS_COURSE, next = here && (currentNode() || TKEYS.find(t => nodeUnlocked(t) && nodeLevel(t) < NODE_LEVELS));
  return `<div class="fac-next ${ready ? 'ready' : ''}">
    <div class="fn-top"><span class="eyebrow">${tr('Следующий этап')} · ${tr('Agentic-кампус')}</span></div>
    <div class="fn-say">${mascot(fm[0], 44, mascotLevel())}<button class="fn-name" data-cstage="${b}"><span class="fn-who">${tr('Тензор, прораб')}</span><span>${fm[1]}${campusTxt(b, 'say')}</span></button></div>
    ${ready ? `<button class="btn fn-go" data-sbuild>${campusTxt(b, 'go')}</button>` : `<div class="meter"><i style="width:${Math.max(0, Math.min(100, (xp - prev) / Math.max(1, need - prev) * 100))}%"></i></div>
    <div class="fn-row"><span class="muted small">${campusTxt(b, 'n')} · ${plural(les, tr('≈ {0} урок', les), tr('≈ {0} урока', les), tr('≈ {0} уроков', les))}</span>${next ? `<button class="btn sm" data-start="${next}">${tr('Заработать уроком')}</button>` : ''}</div>`}
  </div>`;
}
function campusPlan() {
  const b = campusBuilt();
  if (b < 2) return '';
  return `<div class="fac-plan" role="list" aria-label="${tr('План стройки')}"><div class="fp ${b >= CAMPUS_N ? 'full' : 'cur'}" role="listitem"><span class="fp-n">${tr('Agentic-кампус')}</span><span class="fp-d">${CAMPUS.map((_, k) => `<i class="${k < b ? 'f' : k === b ? 'c' : ''}"></i>`).join('')}</span></div></div>`;
}
function campusSheet(i) {
  const b = campusBuilt(), built = i < b;
  return `<button class="backdrop" data-fclose aria-label="${tr('Закрыть')}"></button><div class="sheet objsheet" role="dialog" aria-modal="true" aria-labelledby="fach"><div class="sheet-in">
    <div class="eyebrow">${tr('Agentic-кампус')}</div><h3 id="fach">${campusTxt(i, 'n')}</h3><div class="muted sm">${campusTxt(i, 's')}</div>
    ${built || i === b ? `<div class="fact"><b>${tr('Что это и зачем')}.</b> ${campusTxt(i, 'f')}</div>` : ''}
    ${built ? `<button class="btn dark" data-fclose>${tr('Закрыть')}</button>` : i === b && campusReady() ? `<button class="btn" data-sbuild>${campusTxt(i, 'go')}</button>` : i === b ? `<button class="btn dark" data-fclose>${tr('Закрыть')}</button>` : `<button class="btn" disabled>${I.lock} ${tr('Сначала открой этап «{0}»', campusTxt(b, 'n'))}</button>`}
  </div></div>`;
}
function renderCampus() {
  view = 'map';
  const b = campusBuilt(), gl = hasWebGL();
  if (fac3d) { fac3d.dispose(); fac3d = null; fac3dKey = ''; }
  page(`${facSegHTML()}<div class="fac-hero">
      <div class="fac-top"><div><div class="eyebrow">${tr('Курс Agentic')}</div><h1 class="dc-rank">${tr('Agentic-кампус')}</h1></div></div>
      <div class="fac-scene campus ${gl ? '' : 'flat'}">${gl ? '<div class="fac3d-wait"></div>' : '<img class="fac-illu" src="assets/factory/overview-agentic-campus.png" alt="" decoding="async">'}</div>
      ${campusNext()}
      ${campusPlan()}
    </div>
    ${facOpen !== null ? campusSheet(Math.min(facOpen, CAMPUS_N - 1)) : ''}`);
  if (gl) campus3dAttach(b, facNew, b < CAMPUS_N);
}
// The campus moment after an Agentic lesson that opened a stage: the same screen as the career's, with the campus picture.
function renderCampusStage() {
  view = 'stage';
  const done = stageDone >= 0, i = done ? stageDone : campusBuilt();
  if (i >= CAMPUS_N) { stageKind = 'dc'; return home(); }
  full(`<div class="done-screen stage-screen">
    <div class="eyebrow">${tr('Agentic-кампус')}</div>
    <div class="stage-pic ${done ? 'built' : 'ghost'} art"><img class="fac-illu" src="assets/factory/overview-agentic-campus.png" alt="" decoding="async"></div>
    <h1>${campusTxt(i, 'n')}</h1>
    ${done ? `<div class="fact"><b>${tr('Что это и зачем')}.</b> ${campusTxt(i, 'f')}</div>`
      : `<div class="fn-say">${mascot('happy', 52)}<div class="bubble"><span class="fn-who">${tr('Тензор, прораб')}</span><span>${campusTxt(i, 'say')}</span></div></div>`}
  </div>
  ${done ? `<button class="btn" data-stagedone>${tr('Дальше')}</button>` : `<button class="btn fn-go" data-sbuild>${campusTxt(i, 'go')}</button>`}`);
  // The 3D campus takes the place of the flat drawing once it has loaded: the next stage as a blueprint, then the new part landing.
  if (hasWebGL()) campus3dAttach(done ? i + 1 : i, done ? i : -1, !done, '.stage-pic', 'stage');
  if (done) { fx.play('build'); fx.haptic('heavy'); confetti(); setTimeout(() => fx.burstAt($app.querySelector('.stage-pic'), { n: 36, speed: 8, shape: 'spark', colors: ['#FF6A13', '#F4F0E8', '#ffc800'] }), 500); }
}
function campusStageBuild() {
  const k = campusBuild();
  if (k < 0) return view === 'stage' ? (stageKind = 'dc', home()) : renderMap();
  if (view === 'stage') { stageDone = k; return renderCampusStage(); }
  facNew = k; facOpen = null; fx.play('build'); fx.haptic('success');
  renderMap(); confetti(); facNew = -1;
  setTimeout(() => { if (view === 'map' && facSeg === 'campus' && facOpen === null) { facOpen = k; renderMap(); } }, 1300);
}

// ── router ──
const TABS = () => ({ learn: renderLearn, map: renderMap, practice: renderPractice, exam: renderExamTab, profile: renderProfile });
let updateReady = false;
function home() { if (updateReady) { location.reload(); return; } openNode = null; if (tab === 'learn') navRoot(); TABS()[tab](); if (tab !== 'learn') window.scrollTo(0, 0);  flushToasts(); }
// Re-render the current tab in place (another tab saved, or the app came back to the foreground) without losing scroll or open popovers.
function refresh() { const y = window.scrollY; TABS()[tab](); window.scrollTo(0, y); }

$app.addEventListener('click', e => {
  $app.querySelectorAll('details.lsel[open]').forEach(ls => { if (!e.target.closest('summary') || !ls.contains(e.target)) ls.open = false; });
  sync();
  const a = e.target.closest('a[data-vid]');
  if (a) { const id = a.dataset.vid; if (!S.vids[id]) { S.vids[id] = Date.now(); addXP(5); save(); a.classList.add('seen'); a.querySelector('.vi').innerHTML = I.check; const vx = a.querySelector('.vx'); if (vx) vx.textContent = ''; toast(tr('+5 XP за видео')); } return; }
  const fst = e.target.closest('svg [data-fstage]');
  if (fst && view === 'map') { facOpen = +fst.dataset.fstage + CAREER_PRE_N; sfx.tap(); return renderMap(); }
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const d = b.dataset;
  // A fast double tap must not skip the answer sheet or pick something on the screen that just appeared.
  const since = performance.now();
  if (('next' in d || 'after' in d) && since - fbAt < 450) return;
  if ((d.ch !== undefined || d.mt || d.md || d.xa !== undefined || d.fl !== undefined) && since - stepAt < 300) return;
  if (d.share) { sfx.tap(); return shareNow(d.share); }
  if (d.fig) return openFigure(d.fig, d.fignode);
  if (d.tab) {
    if (d.tab !== tab) fx.play('tab');
    tab = d.tab; resetAsk = false; facOpen = null;
    // the Path tab always starts from the top of the path
    if (d.tab === 'learn') { const here = view === 'learn'; openNode = null; learnY = here ? window.scrollY : 0; home(); return window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    return home();
  }
  if (d.lang) { if (d.lang !== LANG) { try { sessionStorage.setItem('aiio-reopen', view); } catch (e) {} setLang(d.lang); } return; }
  if (d.role) { const r = ROLES.find(x => x.id === d.role); if (!r) return; setRole(r.id); const k = roleNext(r); if (k !== COURSE) { if (L) storeLesson(); return setCourse(k); } sfx.tap(); return view === 'onb' ? renderOnboarding() : home(); }
  if (d.course) { if (d.course !== COURSE) { if (L) storeLesson(); setCourse(d.course); } return; }
  if (d.examcourse) { try { sessionStorage.setItem('aiio-reopen', 'exam'); } catch (e) {} if (d.examcourse !== COURSE) { if (L) storeLesson(); setCourse(d.examcourse); } return; }
  if (d.examtrack) {
    const first = Object.keys(COURSES).find(k => groupOf(COURSES[k]) === d.examtrack);
    try { sessionStorage.setItem('aiio-reopen', 'exam'); } catch (e) {}
    if (first && groupOf(CM) !== d.examtrack) { if (L) storeLesson(); setCourse(first); }
    return;
  }
  if (d.seg) { learnSeg = d.seg; sfx.tap(); renderPractice(); window.scrollTo(0, 0); return; }
  if ('streak' in d) return renderStreak(false);
  if (d.node) { openNode = openNode === d.node ? null : d.node; sfx.tap(); return renderLearn(); }
  if (d.start) {
    if (!S.introSeen[d.start] && !d.skipintro && G.some(g => g.t === d.start)) { S.introSeen[d.start] = 1; save(); return renderTheory(d.start, true); }
    S.introSeen[d.start] = 1; save(); return startLesson(d.start);
  }
  if (d.theory) return renderTheory(d.theory, false);
  if (d.thide !== undefined) { theoryHide = d.thide === '1'; const [t, s0] = glossFrom; return renderTheory(t, s0); }
  if ('tcard' in d) { const o = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!o)); sfx.tap(); return; }
  if (d.test) return startTest(d.test);
  if ('resume' in d) { const sl = loadLesson(); if (!sl) { toast(tr('Урок не найден, начни заново')); return home(); } return resumeLesson(sl); }
  if ('dropless' in d) { clearLesson(); return renderLearn(); }
  if ('gloss' in d) { if (view !== 'theory') glossFrom = null; return renderGloss(); }
  if ('legendOpen' in d) { legendOpen = !legendOpen; return renderLearn(); }
  if ('legendOk' in d) { S.legendSeen = true; save(); return renderLearn(); }
  if ('orig' in d) { showOrig = !showOrig; return view === 'examrun' ? renderExam() : renderLesson(); }
  if ('onbback' in d) { onb.step = Math.max(0, onb.step - 1); return renderOnboarding(); }
  if ('onbimport' in d) { onb.imp = !onb.imp; renderOnboarding(); const ta = document.getElementById('xfer'); if (ta) ta.focus(); return; }
  if (d.notes !== undefined) return renderNotes(d.notes || notesD);
  if ('figs' in d) return renderFigs();
  if (d.cstage !== undefined) { facOpen = +d.cstage; sfx.tap(); return renderMap(); }
  if (d.facseg) { if (facSeg !== d.facseg) { facSeg = d.facseg; facOpen = null; sfx.tap(); renderMap(); } return; }
  if ('sbuild' in d) return (view === 'stage' ? stageKind === 'campus' : view === 'map' && facSeg === 'campus') ? campusStageBuild() : stageBuild();
  if ('stagedone' in d) { stageDone = -1; stageKind = 'dc'; return home(); }
  if ('fstory' in d) { if (facStep < CAREER_INTRO.length - 1) { facStep++; sfx.tap(); return renderMap(); } facStoryDone(); facStep = 0; if (typeof FX !== 'undefined' && FX.play) FX.play('whoosh'); return renderMap(); }
  if ('fskip' in d) { facStep = CAREER_INTRO.length - 1; return renderMap(); }
  if ('fclose' in d) { facOpen = null; return renderMap(); }
  if ('after' in d) { if (campusReady() || careerReady()) { stageKind = campusReady() ? 'campus' : 'dc'; bigShown = false; stageDone = -1; return renderStage(); } const pop = pendingStreak && !bigShown; pendingStreak = false; bigShown = false; home(); if (pop) streakPop('done'); return; }
  // The glossary opened from a theory page closes back to that page.
  if ('back' in d && view === 'gloss' && glossFrom) { const [t, s0] = glossFrom; glossFrom = null; return renderTheory(t, s0); }
  if ('back' in d && view === 'settings') { resetAsk = false; tab = settingsFrom || 'profile'; return home(); }
  if ('back' in d || 'home' in d) { if (view === 'examrun') { clearTimeout(tickT); toast(tr('Экзамен не на паузе: таймер идёт')); } L = null; F = null; return home(); }
  if ('quit' in d) { if (L && SAVED_KINDS.includes(L.kind) && L.i + (L.fb ? 1 : 0) > 0) { storeLesson(); toast(tr('Урок сохранён. Продолжишь с того же места')); } else if (L && SAVED_KINDS.includes(L.kind)) clearLesson(); L = null; return home(); }
  if (d.ch !== undefined) { if (!L.fb) { L.sel = +d.ch; fx.play('select'); fx.haptic('select'); renderLesson(); } return; }
  if ('check' in d) return check();
  if ('next' in d) return next();
  if (d.mt) return matchTap('t', d.mt);
  if (d.md) return matchTap('d', d.md);
  if ('review' in d) return startReview('review');
  if ('weak' in d) return startReview('weak');
  if ('service' in d) return startReview('service');
  if ('flash' in d) return startFlash();
  if ('flip' in d) { F.flip = !F.flip; return renderFlash(); }
  if (d.fl !== undefined) { const id = F.items[F.i], ok = d.fl !== '0'; grade(id, ok, d.fl === '2' ? 2 : 3); S.stats.flash++; if (ok) F.ok++; F.i++; F.flip = false; save(); return renderFlash(); }
  if (d.sgoal) { S.streakGoal = +d.sgoal; save(); return renderStreak(false); }
  if ('ics' in d) return downloadICS();
  if (d.caserole) { S.caseB = Object.assign({ text: '', checks: [] }, S.caseB, { role: d.caserole === 'partner' ? 'partner' : 'eng', checks: [] }); save(); return renderExamTab(); }
  if ('exam' in d) { if (view !== 'examrun') showOrig = false; return startExam(); }
  if (d.xa !== undefined) { exam.items[exam.i].a = +d.xa; storeExam(); return renderExam(); }
  if (d.cell !== undefined) { exam.i = +d.cell; storeExam(); return renderExam(); }
  if ('flag' in d) { exam.items[exam.i].f = !exam.items[exam.i].f; storeExam(); return renderExam(); }
  if ('grid' in d) { exam.grid = !exam.grid; return renderExam(); }
  if ('xprev' in d) { exam.i--; exam.confirm = false; storeExam(); renderExam(); return window.scrollTo(0, 0); }
  if ('xnext' in d) { exam.i++; exam.confirm = false; storeExam(); renderExam(); return window.scrollTo(0, 0); }
  if ('fin' in d) { exam.confirm = true; renderExam(); const c = $app.querySelector('.confirm'), sh = $app.querySelector('.screen.full > .sheet'); if (c && sh) { const over = c.getBoundingClientRect().bottom + 12 - sh.getBoundingClientRect().top; if (over > 0) window.scrollBy(0, over); } const y = $app.querySelector('[data-fin-yes]'); if (y) y.focus({ preventScroll: true }); return; }
  if ('finNo' in d) { exam.confirm = false; return renderExam(); }
  if ('finYes' in d) { finishExam(); return window.scrollTo(0, 0); }
  if ('settings' in d) { resetAsk = false; settingsFrom = tab; return renderSettings(); }
  if (d.goal) { S.goal = +d.goal; save(); return renderSettings(); }
  if (d.abToggle !== undefined && ab) { ab.toggle(); return renderSettings(); }
  if ('sound' in d) { S.sound = !S.sound; fx.setSound(S.sound); save(); sfx.tap(); return renderSettings(); }
  if ('haptics' in d) { fx.set('haptics', !fx.prefs.haptics); fx.haptic('success'); return renderSettings(); }
  if ('calm' in d) { fx.set('motion', fx.prefs.motion === 'calm' ? 'full' : 'calm'); return renderSettings(); }
  if ('remindOn' in d) return remindToggle(true);
  if ('remindOff' in d) return remindToggle(false);
  if ('remindTest' in d) { if (window.NOTIFY) NOTIFY.test(); return; }
  if ('askYes' in d) return remindToggle(true);
  if ('askLater' in d) { if (window.NOTIFY) NOTIFY.later(S.stats.lessons); return renderLearn(); }
  if ('unlock' in d) { S.unlockAll = !S.unlockAll; save(); return renderSettings(); }
  if ('examdateClear' in d) { S.examDate = ''; save(); return renderSettings(); }
  if (d.figthemeSet) { try { localStorage.setItem('aiio-figtheme', d.figthemeSet); } catch (e) {} return renderSettings(); }
  if ('export' in d) {
    const json = JSON.stringify(S), code = btoa(unescape(encodeURIComponent(JSON.stringify({ s: S, k: codeSum(json) }))));
    const ta = document.getElementById('xfer'); ta.hidden = false; ta.value = code; ta.select();
    (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(() => toast(tr('Код скопирован')), () => toast(tr('Выдели код и скопируй вручную')));
    return;
  }
  if ('import' in d) { const ta = document.getElementById('xfer'); ta.hidden = false; ta.value = ''; ta.focus(); document.getElementById('importGo').hidden = false; return; }
  if ('importGo' in d) {
    const code = (document.getElementById('xfer').value || '').replace(/\s+/g, '');
    let obj = null;
    if (code.length && code.length < 400000) { try { obj = JSON.parse(decodeURIComponent(escape(atob(code)))); } catch (err) { obj = null; } }
    // Current codes carry a checksum; a code that was edited by hand is refused.
    if (isObj(obj) && isObj(obj.s) && 'k' in obj) obj = obj.k === codeSum(JSON.stringify(obj.s)) ? obj.s : 'bad';
    else if (isObj(obj)) obj = plausible(obj);
    if (obj === 'bad') { toast(tr('Код изменён вручную или повреждён')); return; }
    if (!isObj(obj) || typeof obj.xp !== 'number') { toast(code.length >= 400000 ? tr('Код слишком длинный, это не код прогресса') : tr('Код не подошёл. Скопируй его целиком ещё раз')); return; }
    const prev = S;
    S = normalize(obj); S.onboarded = true;
    if (!save()) { S = prev; toast(tr('Не удалось сохранить: в браузере нет места')); return; }
    clearLesson(); onb.imp = false; toast(tr('Прогресс загружен')); tab = 'profile'; return view === 'settings' ? renderSettings() : renderProfile();
  }
  if ('reset' in d) { resetAsk = true; return renderSettings(); }
  if ('resetNo' in d) { resetAsk = false; return renderSettings(); }
  if ('resetYes' in d) { resetAll(); return; }
  if (d.ogoal) { S.goal = +d.ogoal; return renderOnboarding(); }
  if (d.osgoal) { S.streakGoal = +d.osgoal; return renderOnboarding(); }
  if (d.onb) { const n = +d.onb; if (n < 3) { onb.step = n; return renderOnboarding(); } S.onboarded = true; save(); S.introSeen[TKEYS[0]] = 1; setTimeout(enExamNote, 300); if (ab) ab.goal('onb_done'); if (ab && ab.v('first_step') === 'quiz') return startLesson(TKEYS[0]); return renderTheory(TKEYS[0], true); }
});
// The part B case answer saves as it is typed; the rubric unlocks once it is long enough.
$app.addEventListener('input', e => {
  if (e.target.id !== 'caseTxt') return;
  const c = S.caseB || (S.caseB = { role: 'eng', text: '', checks: [] }), was = c.text.trim().length >= CASE_MIN;
  c.text = e.target.value.slice(0, 4000); save();
  const now = c.text.trim().length >= CASE_MIN;
  if (was !== now) { $app.querySelectorAll('[data-casechk]').forEach(x => { x.disabled = !now; }); const l = document.getElementById('caseLen'); if (l) l.textContent = now ? tr('Проверь себя по критериям ниже.') : tr('Напиши не меньше {0} знаков, потом проверь себя по критериям.', CASE_MIN); }
});
$app.addEventListener('change', e => {
  if (e.target.dataset && e.target.dataset.casechk !== undefined) { const c = S.caseB || (S.caseB = { role: 'eng', text: '', checks: [] }), i = +e.target.dataset.casechk; c.checks = e.target.checked ? c.checks.filter(x => x !== i).concat(i) : c.checks.filter(x => x !== i); save(); return renderExamTab(); }
  if (e.target.id === 'remind' && /^\d\d:\d\d$/.test(e.target.value)) { S.remindAt = e.target.value; save(); }
  if (e.target.id === 'examDate') { const v = e.target.value; S.examDate = DAYRE.test(v) ? v : ''; save(); renderSettings(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const ls = $app.querySelector('details.lsel[open]'); if (ls) { ls.open = false; ls.querySelector('summary').focus(); return; }
    if (view === 'learn' && openNode) { const t = openNode; openNode = null; renderLearn(); const b = $app.querySelector(`[data-node="${t}"]`); if (b) b.focus({ preventScroll: true }); return; }
    if (view === 'map' && facOpen !== null) { facOpen = null; return renderMap(); }
    if (view === 'examrun' && exam && exam.confirm) { exam.confirm = false; renderExam(); const b = $app.querySelector('[data-fin]'); if (b) b.focus(); return; }
  }
  if (e.metaKey || e.ctrlKey || e.altKey || /textarea|input|select/i.test(e.target.tagName)) return;
  // Enter and Space on a focused control do what that control says; the shortcuts below only apply when nothing is focused.
  const onCtl = e.target !== document.body && e.target.closest && e.target.closest('button, a, summary, [tabindex]:not([tabindex="-1"])');
  if ((e.key === 'Enter' || e.key === ' ') && onCtl) return;
  const n = parseInt(e.key, 10);
  if (view === 'lesson' && L) {
    const it = L.items[L.i];
    if (it.type !== 'match' && !L.fb && n >= 1 && n <= (it.type === 'tf' ? 2 : 4)) { L.sel = n - 1; renderLesson(); }
    else if (e.key === 'Enter') { e.preventDefault(); L.fb ? next() : check(); }
  } else if (view === 'flash' && F) {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); F.flip = !F.flip; renderFlash(); }
    else if (F.flip && n >= 1 && n <= 3) document.querySelector(`[data-fl="${['0', '2', '1'][n - 1]}"]`).click();
  } else if (view === 'examrun' && exam) {
    if (n >= 1 && n <= 4) { exam.items[exam.i].a = n - 1; storeExam(); renderExam(); }
    else if (e.key === 'ArrowRight' && exam.i < exam.items.length - 1) { exam.i++; exam.confirm = false; storeExam(); renderExam(); }
    else if (e.key === 'ArrowLeft' && exam.i > 0) { exam.i--; exam.confirm = false; storeExam(); renderExam(); }
  }
});
const ROOT = () => ['learn', 'map', 'practice', 'exam', 'profile'].includes(view);
document.addEventListener('visibilitychange', () => { if (document.hidden) return remindSoon(); sync(); if (ROOT()) { settleStreak(); refresh(); } });
window.addEventListener('storage', e => { if (e.key === LS && sync() && ROOT()) refresh(); });
// The service worker serves everything from cache, so a new version shows up as a new worker taking over.
// Right after launch reload into it; later in a session the new version simply opens next time.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  const hadSW = !!navigator.serviceWorker.controller;
  // A new version took over: reload now if nothing is in progress, otherwise on the next tab change.
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!hadSW) return; if (view !== 'lesson' && view !== 'examrun' && !(window.FIGV && FIGV.isOpen()) && !(window.NVL3D && NVL3D.isOpen()) && !(window.FIG3D && FIG3D.isOpen())) location.reload(); else updateReady = true; });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
}

document.title = VENDOR ? tr('{0}: подготовка к {1} {2}', CM.app, VENDOR, CM.code) : CM.app + ': ' + CM.name;
// If anything in the saved data still breaks the first render, show a way out instead of a blank screen.
function recovery(err) {
  let raw = brokenRaw; try { raw = raw || localStorage.getItem(LS); } catch (e) {}
  $app.innerHTML = `<main class="screen full"><div class="done-screen"><h1>${tr('Данные повреждены')}</h1><p class="muted">${tr('Сохранённый прогресс не удалось открыть. Скопируй данные на всякий случай и начни заново.')}</p><textarea id="rawdata" aria-label="${tr('Сохранённые данные')}" readonly>${esc(raw || String(err))}</textarea></div><div style="display:grid;gap:12px"><button class="btn dark" id="rcopy">${tr('Скопировать данные')}</button><button class="btn red" id="rreset">${tr('Начать заново')}</button></div></main>`;
  document.getElementById('rcopy').onclick = () => { const t = document.getElementById('rawdata'); t.select(); try { navigator.clipboard.writeText(t.value); } catch (e) {} };
  document.getElementById('rreset').onclick = () => { try { localStorage.setItem(LS + '-broken', raw || ''); localStorage.removeItem(LS); localStorage.removeItem(LS_EXAM); localStorage.removeItem(LS_LES); } catch (e) {} location.reload(); };
}
// The streak lives in a small pop-up, at most once a day each: a nudge when the app opens and today is not done yet,
// and a short "streak extended" after the first lesson of the day (skipped when a bigger moment already showed).
function streakPop(kind) {
  const st = streakNow(), t = today(), k = 'asg-streakpop-' + kind;
  if (view !== 'learn' && kind === 'remind') return;
  if (kind === 'remind' && (!st || doneToday())) return;
  if (document.querySelector('.streakpop') || document.querySelector('.objsheet')) return;
  try { if (localStorage.getItem(k) === t) return; localStorage.setItem(k, t); } catch (e) { return; }
  const monday = addDays(t, -((parseDay(t).getDay() + 6) % 7));
  const week = [tr('Пн'), tr('Вт'), tr('Ср'), tr('Чт'), tr('Пт'), tr('Сб'), tr('Вс')].map((lbl, i) => {
    const d = addDays(monday, i), on = !!S.activeDays[d], ice = S.freezeDays.includes(d);
    return `<div class="d"><span class="c ${on ? 'on' : ice ? 'ice' : ''} ${d === t ? 'today' : ''}">${on ? I.fire : ice ? I.ice : ''}</span>${lbl}</div>`;
  }).join('');
  const done = kind === 'done';
  const title = done ? (st === 1 ? tr('Серия началась!') : tr('Серия продлена!')) : days(st) + tr(' подряд');
  const sub = done ? tr('Возвращайся завтра, чтобы огонь не погас.') : tr('Один урок сегодня продлит серию.');
  const box = document.createElement('div'); box.className = 'streakpop';
  box.innerHTML = `<button class="backdrop" data-spclose aria-label="${tr('Закрыть')}"></button><div class="sheet objsheet sp-sheet" role="dialog" aria-modal="true" aria-labelledby="sph"><div class="sheet-in">
    <div class="sp-hero"><svg class="flame-big ${done ? 'anim' : ''}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3.5-1.5 5.2-1.5 7.6 0 1.3.9 2.2 2 2.2 1.6 0 2.3-1.6 1.8-3.7C17 10 19 12.8 19 15.5 19 19.6 15.9 22 12 22s-7-2.4-7-6.4C5 10.7 9.8 8.3 12 2z"/></svg><div class="streak-num">${st}</div></div>
    <h3 id="sph">${title}</h3><p class="muted">${sub}</p>
    <div class="week">${week}</div>
    <button class="btn" data-spgo>${done ? tr('Продолжить') : tr('Начать урок')}</button>
    ${done ? '' : `<button class="btn ghost" data-spclose>${tr('Позже')}</button>`}</div></div>`;
  const close = () => box.remove();
  box.querySelectorAll('[data-spclose]').forEach(b => b.addEventListener('click', close));
  box.querySelector('[data-spgo]').addEventListener('click', () => { close(); if (!done) { const g = $app.querySelector('[data-start]'); if (g) g.click(); } });
  document.body.appendChild(box);
  if (done) { fx.play && fx.play('streak'); }
  setTimeout(() => { const b = box.querySelector('[data-spgo]'); if (b) b.focus(); }, 50);
}
// With Russian selected, a vendor course (NVIDIA, AMD) is fully in Russian here, but the real exam is English only:
// say so once per course, the first time the learner opens it. English and Spanish learners don't get this notice.
function enExamNote() {
  if (LANG !== 'ru' || !ENG_ONLY) return;
  const k = 'aiio-ennote-' + COURSE;
  try { if (localStorage.getItem(k)) return; } catch (e) { return; }
  const box = document.createElement('div');
  box.innerHTML = `<button class="backdrop" data-ennote aria-label="Закрыть"></button><div class="sheet objsheet" role="dialog" aria-modal="true" aria-labelledby="ennoteh"><div class="sheet-in">
    <h3 id="ennoteh">Экзамен ${esc(VENDOR || '')} ${esc(CM.code)} идёт на английском</h3>
    <p class="muted">Здесь весь курс на русском: вопросы, ответы и пояснения. Настоящий экзамен ${esc(VENDOR || '')} сдают только на английском, поэтому под вопросом есть кнопка EN с оригиналом. Перед экзаменом прорешай часть вопросов в оригинале, чтобы привыкнуть к английским формулировкам.</p>
    <button class="btn" data-ennote>Понятно</button></div></div>`;
  const close = () => { try { localStorage.setItem(k, '1'); } catch (e) {} box.remove(); };
  box.querySelectorAll('[data-ennote]').forEach(b => b.addEventListener('click', close));
  document.body.appendChild(box);
  setTimeout(() => { const b = box.querySelector('.btn'); if (b) b.focus(); }, 50);
}
// A tap on a reminder: ?go=review opens a review session (when something is due), ?go=lesson the path at the next lesson.
function goFromReminder(go) {
  if (!go) return;
  try { const u = new URL(location.href); u.searchParams.delete('go'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) {}
  if (!S.onboarded || view === 'lesson' || view === 'examrun') return;
  if (go === 'review' && dueCount() > 0) return startReview('review');
  tab = 'learn'; openNode = currentNode(); learnY = null; renderLearn();
}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.type === 'aiio-go') goFromReminder(e.data.go); });
// The iOS app (native.js) fires the same thing when a local notification is tapped: dispatchEvent(new CustomEvent('aiio-go', { detail: 'review' })).
window.addEventListener('aiio-go', e => goFromReminder(e.detail));
// A small, stable surface for add-ons loaded after this file (agent.js: the AI tutor panel).
window.APP = { page, full, esc, toast, I, save, home, sync, get S() { return S; }, get view() { return view; }, set view(v) { view = v; }, renderSettings };
try {
  S = loadState();
  settleStreak(); careerInit(); campusInit(); fx.setSound(S.sound); if (window.NOTIFY) NOTIFY.init({ days, plural }); save();
  try { history.replaceState({ aiio: 0 }, ''); } catch (e) {}
  let reopen = null; try { reopen = sessionStorage.getItem('aiio-reopen'); sessionStorage.removeItem('aiio-reopen'); } catch (e) {}
  if (!S.onboarded) renderOnboarding(); else if (reopen === 'settings') { tab = 'profile'; renderSettings(); } else if (reopen === 'profile') renderProfile(); else if (reopen === 'exam') { tab = 'exam'; renderExamTab(); } else renderLearn();
  if (S.onboarded && !reopen) setTimeout(() => streakPop('remind'), 600);
  if (S.onboarded) enExamNote(); // new learners see it when onboarding ends, after they picked the course
  goFromReminder(new URLSearchParams(location.search).get('go'));
  if (S.newCourse) { delete S.newCourse; toast(tr('Курс {0}: свой прогресс с нуля. Прогресс другого курса сохранён.', CM.code)); }
  if (brokenRaw) toast(tr('Сохранение было повреждено, копия отложена. Начинаем с чистого листа'));
} catch (err) { recovery(err); }
})();
