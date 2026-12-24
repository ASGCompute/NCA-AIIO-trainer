// Courses: NCA-AIIO stays the default; each course loads its own question bank, map and videos, and keeps its own progress.
// Course texts are Russian originals passed through tr(), like the rest of the UI.
const COURSES = {
  aiio: {
    code: 'NCA-AIIO', name: 'AI Infrastructure and Operations', app: 'AIIO Path', ls: '',
    files: ['data.js', 'figs/index.js', 'mapart.js', 'map.js', 'videos.js'],
    exam: { n: 50, min: 60, url: 'https://www.nvidia.com/en-us/learn/certification/ai-infrastructure-operations-associate/', course: 'https://www.nvidia.com/en-us/training/academy/course-detail/?id=course%3A15139841' },
  },
  amad: {
    code: 'NCA-AMAD', name: 'AI Model and Application Development', app: 'AMAD Path', ls: '-amad',
    files: ['amad/data.js', 'amad/figs-index.js', 'mapart.js', 'amad/map.js', 'amad/videos.js'], lang: ['lang', 'figs-lang'],
    exam: { n: 60, min: 60, url: 'https://www.nvidia.com/en-us/learn/certification/ai-model-application-development-associate/', course: 'https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+C-FX-30+V1' },
  },
  // Data center build track: independent courses (no vendor exam), questions written in Russian and translated, final test instead of a mock exam.
  dcb: {
    code: 'DC-BUILD', name: 'Data Center Design and Construction', app: 'DC Build Path', ls: '-dcb', vendor: null, track: 'dc', qlang: 'all',
    files: ['dcb/data.js', 'dcb/figs-index.js', 'mapart.js', 'dc/mapart-dc.js', 'dcb/map.js', 'dcb/videos.js'], lang: ['lang', 'figs-lang'],
    exam: { n: 40, min: 50, pass: 0.7, info: 'Итоговый тест курса, а не официальная сертификация. Он проверяет, что ты уверенно знаешь материал. Следующий шаг для карьеры — профильные программы: CDCP от EPI, DCDC от BICSI или курсы Uptime Institute (ATD, AOS).' },
  },
  dcai: {
    code: 'DC-AI', name: 'AI Factory Design and Build', app: 'AI Factory Path', ls: '-dcai', vendor: null, track: 'dc', qlang: 'all',
    files: ['dcai/data.js', 'dcai/figs-index.js', 'mapart.js', 'dc/mapart-dc.js', 'dcai/map.js', 'dcai/videos.js'], lang: ['lang', 'figs-lang'],
    exam: { n: 30, min: 40, pass: 0.7, info: 'Итоговый тест курса, а не официальная сертификация. Данные о стойках и питании меняются с каждым поколением GPU: сверяйся с актуальными руководствами NVIDIA, ASHRAE и OCP перед проектом.' },
  },
};
// The NVIDIA certification ladder shown on the map campus; codes that match a course above can be opened from there.
const CERTS = [
  { zone: 'AI Infrastructure', items: [
    { code: 'NCA-AIIO', name: 'AI Infrastructure and Operations', lvl: 'Associate', price: '$125', dur: tr('1 ч') },
    { code: 'NCP-AII', name: 'AI Infrastructure', lvl: 'Professional', price: '$400', dur: tr('2 ч') },
    { code: 'NCP-AIO', name: 'AI Operations', lvl: 'Professional', price: '$500', dur: tr('2 ч') },
    { code: 'NCP-AIN', name: 'AI Networking', lvl: 'Professional', price: '$500', dur: tr('2 ч') },
    { code: 'NCP-ARI', name: 'AI Rack and Interconnect', lvl: 'Professional', price: '$400', dur: tr('2 ч') },
  ] },
  { zone: 'Generative AI', items: [
    { code: 'NCA-GENL', name: 'Generative AI LLMs', lvl: 'Associate', price: '$125', dur: tr('1 ч') },
    { code: 'NCA-GENM', name: 'Generative AI Multimodal', lvl: 'Associate', price: '$125', dur: tr('1 ч') },
    { code: 'NCA-AMAD', name: 'AI Model and Application Development', lvl: 'Associate', price: '$125', dur: tr('1 ч') },
    { code: 'NCP-GENL', name: 'Generative AI LLMs', lvl: 'Professional', price: '$200', dur: tr('2 ч') },
    { code: 'NCP-AAI', name: 'Agentic AI', lvl: 'Professional', price: '$200', dur: tr('2 ч') },
  ] },
  { zone: 'Data Science', items: [
    { code: 'NCA-ADS', name: 'Accelerated Data Science', lvl: 'Associate', price: '$125', dur: tr('1 ч') },
    { code: 'NCP-ADS', name: 'Accelerated Data Science', lvl: 'Professional', price: '$200', dur: tr('2 ч') },
  ] },
  { zone: 'Simulation and Physical AI', items: [
    { code: 'NCP-OUSD', name: 'OpenUSD Development', lvl: 'Professional', price: '$200', dur: tr('2 ч') },
  ] },
];
const COURSE = (() => {
  try { const c = localStorage.getItem('aiio-course'); if (c && Object.prototype.hasOwnProperty.call(COURSES, c)) return c; } catch (e) {}
  return 'aiio';
})();
const CM = COURSES[COURSE];
function setCourse(c) { try { localStorage.setItem('aiio-course', c); } catch (e) {} location.reload(); }
document.documentElement.dataset.course = COURSE;
// Course translations load after the shared table and before the course data, which calls tr() as it loads.
(CM.lang && LANG !== 'ru' ? CM.lang.map(f => COURSE + '/' + f + '-' + LANG + '.js') : []).concat(CM.files).forEach(f => document.write('<script src="' + f + '"><\/script>'));
