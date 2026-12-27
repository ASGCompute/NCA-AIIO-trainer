// Course path shapes used to detect a finished Academy course from synced Mini App state.
// A course is complete when every topic is at max level (3) and every unit test is passed,
// matching pathDone() in the web / iOS app.
export const NODE_MAX = 3;

export const COURSES = {
  asgf: {
    code: 'ASG-CF', name: 'ASG Compute Foundations',
    topics: ['1.1', '1.2', '1.3', '1.4', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '4.3', '4.4', '5.1', '5.2', '5.3', '6.1', '6.2', '6.3', '7.1', '7.2', '7.3', '7.4', '8.1', '8.2', '8.3'],
    units: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'],
    award: { en: 'Foundations Graduate', ru: 'Выпускник Foundations', es: 'Graduado Foundations', vi: 'Tốt nghiệp Foundations', pt: 'Formado em Foundations', ar: 'خريج Foundations', id: 'Lulusan Foundations' },
  },
  agentic: {
    code: 'ASG-AF', name: 'ASG Agentic Foundations',
    topics: ['1.1', '1.2', '1.3', '1.4', '2.1', '2.2', '2.3', '2.4', '3.1', '3.2', '3.3', '4.1', '4.2', '4.3', '4.4', '5.1', '5.2', '5.3', '5.4', '6.1', '6.2', '6.3', '6.4', '6.5', '7.1', '7.2', '7.3', '7.4', '7.5', '8.1', '8.2', '8.3', '9.1', '9.2', '9.3'],
    units: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9'],
    award: { en: 'Agentic Graduate', ru: 'Выпускник Agentic', es: 'Graduado Agentic', vi: 'Tốt nghiệp Agentic', pt: 'Formado em Agentic', ar: 'خريج Agentic', id: 'Lulusan Agentic' },
  },
  aiio: {
    code: 'NCA-AIIO', name: 'AI Infrastructure and Operations',
    topics: ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '2.9', '2.10', '3.1', '3.2', '3.3', '3.4'],
    units: ['d1', 'd2', 'd3'],
    award: { en: 'AIIO Pathfinder', ru: 'Путь AIIO пройден', es: 'Camino AIIO completado', vi: 'Hoàn thành lộ trình AIIO', pt: 'Trilha AIIO concluída', ar: 'اكتمل مسار AIIO', id: 'Jalur AIIO selesai' },
  },
  amad: {
    code: 'NCA-AMAD', name: 'AI Model and Application Development',
    topics: ['1.1', '1.2', '1.3', '1.4', '1.5', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '4.3', '4.4', '4.5', '5.1', '5.2', '5.3', '5.4', '6.1', '6.2', '6.3', '7.1', '7.2', '7.3', '8.1', '8.2', '8.3'],
    units: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'],
    award: { en: 'AMAD Pathfinder', ru: 'Путь AMAD пройден', es: 'Camino AMAD completado', vi: 'Hoàn thành lộ trình AMAD', pt: 'Trilha AMAD concluída', ar: 'اكتمل مسار AMAD', id: 'Jalur AMAD selesai' },
  },
  rocm: {
    code: 'ROCM-CA', name: 'ROCm Certified Associate',
    topics: ['1.1', '1.2', '1.3', '1.4', '2.1', '2.2', '2.3', '2.4', '2.5', '3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '4.3', '4.4', '4.5', '5.1', '5.2', '5.3', '5.4', '5.5'],
    units: ['d1', 'd2', 'd3', 'd4', 'd5'],
    award: { en: 'ROCm Associate Path', ru: 'Путь ROCm Associate', es: 'Camino ROCm Associate', vi: 'Lộ trình ROCm Associate', pt: 'Trilha ROCm Associate', ar: 'مسار ROCm Associate', id: 'Jalur ROCm Associate' },
  },
  rocmp: {
    code: 'ROCM-CP', name: 'ROCm Certified Professional (prep)',
    topics: ['1.1', '1.2', '1.3', '1.4', '2.1', '2.2', '2.3', '2.4', '3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '4.3', '4.4', '5.1', '5.2', '5.3', '5.4'],
    units: ['d1', 'd2', 'd3', 'd4', 'd5'],
    award: { en: 'ROCm Pro Prep', ru: 'Подготовка ROCm Pro', es: 'Prep ROCm Pro', vi: 'Ôn ROCm Pro', pt: 'Preparação ROCm Pro', ar: 'تحضير ROCm Pro', id: 'Persiapan ROCm Pro' },
  },
  dcb: {
    code: 'DC-BUILD', name: 'Data Center Design and Construction',
    topics: ['1.1', '1.2', '1.3', '2.1', '2.2', '2.3', '3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '4.3', '5.1', '5.2', '5.3', '6.1', '6.2', '6.3', '7.1', '7.2', '7.3', '8.1', '8.2', '8.3'],
    units: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'],
    award: { en: 'DC Builder', ru: 'Строитель ЦОД', es: 'Constructor de CPD', vi: 'Người xây trung tâm dữ liệu', pt: 'Construtor de data center', ar: 'باني مركز البيانات', id: 'Pembangun pusat data' },
  },
  dcai: {
    code: 'DC-AI', name: 'AI Factory Design and Build',
    topics: ['1.1', '1.2', '1.3', '2.1', '2.2', '2.3', '3.1', '3.2', '3.3', '3.4', '4.1', '4.2', '5.1', '5.2', '6.1', '6.2'],
    units: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'],
    award: { en: 'AI Factory Builder', ru: 'Строитель AI Factory', es: 'Constructor de AI Factory', vi: 'Người xây AI Factory', pt: 'Construtor de AI Factory', ar: 'باني AI Factory', id: 'Pembangun AI Factory' },
  },
};

export const COURSE_IDS = Object.keys(COURSES);

export function courseComplete(id, state) {
  const meta = COURSES[id];
  if (!meta || !state || typeof state !== 'object') return false;
  const nodes = state.nodes && typeof state.nodes === 'object' ? state.nodes : {};
  const units = state.units && typeof state.units === 'object' ? state.units : {};
  return meta.topics.every(t => (Number(nodes[t]) || 0) >= NODE_MAX) && meta.units.every(d => !!units[d]);
}

export function completedCourseIds(progress = {}, extraDone = []) {
  const courses = progress && progress.courses && typeof progress.courses === 'object' ? progress.courses : {};
  const done = new Set();
  for (const id of COURSE_IDS) if (courseComplete(id, courses[id])) done.add(id);
  if (Array.isArray(extraDone)) extraDone.forEach(id => { if (COURSES[id]) done.add(id); });
  if (Array.isArray(progress.done)) progress.done.forEach(id => { if (COURSES[id]) done.add(id); });
  return [...done];
}

export function progressStats(user) {
  const progress = user && user.progress || {};
  const courses = progress.courses && typeof progress.courses === 'object' ? progress.courses : {};
  let xp = 0, lessons = 0, streak = 0, started = 0;
  for (const s of Object.values(courses)) {
    if (!s || typeof s !== 'object') continue;
    started++;
    xp += Number(s.xp) || 0;
    lessons += Number(s.stats && s.stats.lessons) || 0;
    streak = Math.max(streak, Number(s.streak && s.streak.count) || 0);
  }
  const snap = progress.snapshot || {};
  streak = Math.max(streak, Number(snap.streak) || 0);
  const completed = completedCourseIds(progress);
  return { xp, lessons, streak, started, completed };
}

export function finishedCourseState(id, extra = {}) {
  const meta = COURSES[id];
  if (!meta) return null;
  const nodes = Object.fromEntries(meta.topics.map(t => [t, NODE_MAX]));
  const units = Object.fromEntries(meta.units.map(d => [d, true]));
  return {
    v: 2, onboarded: true, xp: extra.xp || 400, nodes, units,
    stats: { lessons: extra.lessons || meta.topics.length, answered: 40, correct: 36 },
    streak: extra.streak || { day: '2026-12-26', count: extra.streakCount || 5, best: extra.streakCount || 5 },
    badges: ['gold'],
    _t: Date.now(),
  };
}
