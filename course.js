// Courses: ASG Compute Foundations comes first and is the default for new learners (NCA-AIIO for those who already study it); each course loads its own question bank, map and videos, and keeps its own progress.
// Course texts are Russian originals passed through tr(), like the rest of the UI.
const COURSES = {
  // ASG Compute Foundations: the first ASG course, for partners and interns. Internal two-part final test:
  // part A = this quiz (75% overall, at least 60% in every module), part B = the shared career reaching the launch of the first model, plus a short case.
  asgf: {
    code: 'ASG-CF', name: 'ASG Compute Foundations', app: 'ASG Academy', ls: '-asgf', vendor: null, track: 'asg', qlang: 'all',
    files: ['asgf/data.js', 'asgf/figs-index.js', 'mapart.js', 'dc/mapart-dc.js', 'asgf/map.js', 'asgf/videos.js'], lang: ['lang', 'figs-lang'],
    exam: { n: 35, min: 45, pass: 0.75, dmin: 0.6, partB: true, info: 'Внутренний итоговый тест ASG Compute, а не сертификация NVIDIA или AMD. 35 вопросов за 45 минут, нужно 75 % в целом и не меньше 60 % в каждом модуле. Цены и характеристики GPU меняются: свежие цифры для клиента подтверждает команда.' },
  },
  // ASG Agentic Foundations: the second ASG course, for staff and partner onboarding: AI agents, MCP, Agent Cloud,
  // money for machines, x402 and MPP, asset and GPU tokenization, ASG Pay and ASG Card. Same two-part test as ASG-CF;
  // part B counts the Agentic campus (campus.js) instead of the shared career.
  agentic: {
    code: 'ASG-AF', name: 'ASG Agentic Foundations', app: 'ASG Academy', ls: '-agentic', vendor: null, track: 'asg', qlang: 'all',
    files: ['agentic/data.js', 'agentic/figs-index.js', 'mapart.js', 'dc/mapart-dc.js', 'agentic/map.js', 'agentic/videos.js'], lang: ['lang', 'figs-lang'],
    exam: { n: 40, min: 45, pass: 0.75, dmin: 0.6, partB: true, info: 'Внутренний итоговый тест ASG Compute. 40 вопросов за 45 минут, нужно 75 % в целом и не меньше 60 % в каждом модуле. Протоколы и продукты быстро меняются: свежие условия для клиента подтверждает команда. Темы о токенизации — обучение, а не юридическая или инвестиционная консультация.',
      cases: {
        eng: { name: 'Инженер', ask: 'Агенту клиента нужно вызывать платный инструмент через MCP и платить за каждый вызов в USDC. Опиши поток от первого запроса до чека: кто участвует, что приходит в ответе 402, как агент платит, как не заплатить дважды и как ограничить траты.',
          rub: ['Назвал участников: агент, сервер инструмента, фасилитатор или платёжная сеть', 'Описал порядок: запрос → 402 с условиями → оплата → повтор с доказательством → результат и чек', 'Указал бюджет на запуск и шаг и что будет при его превышении', 'Упомянул ключ идемпотентности, чтобы не заплатить дважды', 'Сказал, где хранится ключ кошелька и что платёж в блокчейне не отменить'] },
        partner: { name: 'Партнёр', ask: 'Объясни в 5–7 предложениях техническому директору стартапа, зачем его агентам Agent Cloud и ASG Pay и как начать.',
          rub: ['Одной фразой сказал, что агенту нужны вычисления и деньги без договоров', 'Объяснил Agent Cloud: сервисы через MCP с оплатой за вызов', 'Объяснил ASG Pay: пополнение кошелька агента по одной ссылке', 'Не обещал цену, лимиты или сроки и не рассказывал о чужих сделках', 'Закончил понятным следующим шагом'] },
      } },
  },
  aiio: {
    qru: 'qru/aiio.js',
    code: 'NCA-AIIO', name: 'AI Infrastructure and Operations', app: 'ASG Academy', ls: '',
    files: ['data.js', 'figs/index.js', 'mapart.js', 'map.js', 'videos.js'],
    exam: { n: 50, min: 60, url: 'https://www.nvidia.com/en-us/learn/certification/ai-infrastructure-operations-associate/', course: 'https://www.nvidia.com/en-us/training/academy/course-detail/?id=course%3A15139841' },
  },
  amad: {
    qru: 'qru/amad.js',
    code: 'NCA-AMAD', name: 'AI Model and Application Development', app: 'ASG Academy', ls: '-amad',
    files: ['amad/data.js', 'amad/figs-index.js', 'mapart.js', 'amad/map.js', 'amad/videos.js'], lang: ['lang', 'figs-lang'],
    exam: { n: 60, min: 60, url: 'https://www.nvidia.com/en-us/learn/certification/ai-model-application-development-associate/', course: 'https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+C-FX-30+V1' },
  },
  // AMD ROCm Certified Associate: free, 5 AI Academy modules. The 30-question, 80% mock is an ASG Academy setting.
  rocm: {
    qru: 'qru/rocm.js',
    code: 'ROCM-CA', name: 'ROCm Certified Associate', app: 'ASG Academy', ls: '-rocm', vendor: 'AMD', track: 'amd',
    files: ['rocm/data.js', 'rocm/figs-index.js', 'mapart.js', 'rocm/map.js', 'rocm/videos.js'], lang: ['lang', 'figs-lang'],
    exam: { n: 30, min: 60, pass: 0.8, url: 'https://developer.amd.com/rocm-certified/', course: 'https://developer.amd.com/academy',
      info: 'Бесплатная сертификация AMD: пять модулей и экзамен, в который входят вопросы и практические задания. Бейдж действует 24 месяца. Пробный экзамен ASG Academy: 30 вопросов, 60 минут, порог 80%. Это наши настройки: AMD не публикует число вопросов и проходной балл.' },
  },
  rocmp: {
    qru: 'qru/rocmp.js',
    code: 'ROCM-CP', name: 'ROCm Certified Professional (prep)', app: 'ASG Academy', ls: '-rocmp', vendor: 'AMD', track: 'amd', soon: true,
    files: ['rocmp/data.js', 'rocmp/figs-index.js', 'mapart.js', 'rocmp/map.js', 'rocmp/videos.js'], lang: ['lang', 'figs-lang'],
    exam: { n: 30, min: 60, pass: 0.8, url: 'https://developer.amd.com/rocm-certified/', course: 'https://developer.amd.com/academy',
      info: 'AMD обещает экзамен Professional в I квартале 2027 года и ещё не опубликовала его формат. Курс готовит по объявленным темам. Пробный экзамен ASG Academy: 30 вопросов, 60 минут, порог 80%. Это наши настройки, а не опубликованный формат AMD.' },
  },
  // Data center build track: independent courses (no vendor exam), questions written in Russian and translated, final test instead of a mock exam.
  dcb: {
    code: 'DC-BUILD', name: 'Data Center Design and Construction', app: 'ASG Academy', ls: '-dcb', vendor: null, track: 'dc', qlang: 'all',
    files: ['dcb/data.js', 'dcb/figs-index.js', 'mapart.js', 'dc/mapart-dc.js', 'dcb/map.js', 'dcb/videos.js'], lang: ['lang', 'figs-lang'],
    exam: { n: 40, min: 50, pass: 0.7, info: 'Итоговый тест курса, а не официальная сертификация. Он проверяет, что ты уверенно знаешь материал. Следующий шаг для карьеры — профильные программы: CDCP от EPI, DCDC от BICSI или курсы Uptime Institute (ATD, AOS).' },
  },
  dcai: {
    code: 'DC-AI', name: 'AI Factory Design and Build', app: 'ASG Academy', ls: '-dcai', vendor: null, track: 'dc', qlang: 'all',
    files: ['dcai/data.js', 'dcai/figs-index.js', 'mapart.js', 'dc/mapart-dc.js', 'dcai/map.js', 'dcai/videos.js'], lang: ['lang', 'figs-lang'],
    exam: { n: 30, min: 40, pass: 0.7, info: 'Итоговый тест курса, а не официальная сертификация. Данные о стойках и питании меняются с каждым поколением GPU: сверяйся с актуальными руководствами NVIDIA, ASHRAE и OCP перед проектом.' },
  },
};
// Career paths by role: an ordered list of courses across vendors, so a learner (or a team admin) follows one route
// from basics to exam instead of picking courses one by one. Keys missing from COURSES are skipped.
const ROLES = [
  { id: 'partner', name: 'Партнёр и стажёр ASG Compute', desc: 'Основы AI-вычислений, ЦОД и как работает ASG Compute', courses: ['asgf', 'agentic', 'dcai', 'aiio'] },
  { id: 'infra', name: 'Инженер ИИ-инфраструктуры', desc: 'Серверы GPU, сеть, хранение и эксплуатация кластеров', courses: ['asgf', 'aiio', 'rocm', 'rocmp'] },
  { id: 'dev', name: 'Разработчик ИИ-приложений', desc: 'Модели, инференс, агенты и перенос кода на GPU', courses: ['asgf', 'amad', 'rocm', 'rocmp'] },
  { id: 'dc', name: 'Строитель и оператор ЦОД', desc: 'Проект, питание, охлаждение и запуск фабрики ИИ', courses: ['asgf', 'dcb', 'dcai', 'aiio'] },
];
const roleCourses = r => r.courses.filter(k => Object.prototype.hasOwnProperty.call(COURSES, k));
const getRole = () => { try { const r = localStorage.getItem('aiio-role'); return ROLES.find(x => x.id === r) || null; } catch (e) { return null; } };
const setRole = id => { try { localStorage.setItem('aiio-role', id); } catch (e) {} };
// Courses whose whole path was finished on this device (written when the "path finished" card first shows).
const doneCourses = () => { try { const a = JSON.parse(localStorage.getItem('aiio-done') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
const markDone = k => { const a = doneCourses(); if (!a.includes(k)) { a.push(k); try { localStorage.setItem('aiio-done', JSON.stringify(a)); } catch (e) {} } };
// The course a role sends the learner to now: the first one in its order not finished yet (the last one if all are).
const roleNext = r => { const list = roleCourses(r), done = doneCourses(); return list.find(k => !done.includes(k)) || list[list.length - 1]; };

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
  // AMD ROCm Certified (developer.amd.com/rocm-certified): Associate is live and free; Professional and Expert are announced.
  { zone: 'AMD ROCm Certified', vendor: 'AMD', items: [
    { code: 'ROCM-CA', name: 'ROCm Certified Associate', lvl: 'Associate', price: tr('Бесплатно'), dur: tr('1 ч'), vendor: 'AMD' },
    { code: 'ROCM-CP', name: 'ROCm Certified Professional', lvl: 'Professional', price: tr('скоро'), dur: tr('с I кв. 2027'), vendor: 'AMD' },
    { code: 'ROCM-CE', name: 'ROCm Certified Expert', lvl: 'Expert', price: tr('скоро'), dur: tr('капстоун, 2027'), vendor: 'AMD' },
  ] },
];
const COURSE = (() => {
  const requested = typeof URLSearchParams !== 'undefined' && new URLSearchParams(location.search).get('course');
  if (requested && Object.hasOwn(COURSES, requested) && !COURSES[requested].soon) {
    try { localStorage.setItem('aiio-course', requested); } catch {}
    return requested;
  }
  try { const c = localStorage.getItem('aiio-course'); if (c && Object.prototype.hasOwnProperty.call(COURSES, c)) return c; } catch (e) {}
  // Someone who already studies NCA-AIIO on this device keeps it; everyone new starts with ASG Compute Foundations.
  try { if (localStorage.getItem('aiio-path-v2') || localStorage.getItem('aiio-path-v1')) return 'aiio'; } catch (e) {}
  return 'asgf';
})();
const CM = COURSES[COURSE];
function setCourse(c) {
  const current = new URL(location.href);
  if (current.searchParams.has('course')) {
    current.searchParams.set('course', c);
    history.replaceState(null, '', current);
  }
  try { localStorage.setItem('aiio-course', c); } catch (e) {} location.reload(); }
document.documentElement.dataset.course = COURSE;
// Course translations load after the shared table and before the course data, which calls tr() as it loads.
// qru: Russian translations of a vendor course's English exam questions and options (Russian learners only).
// Question translations live in lang/<code>.js and each course's lang-<code>.js (es, vi, pt, ar, id).
(LANG === 'vi' ? ['vi-en-questions.js'] : []).concat(CM.lang && LANG !== 'ru' ? CM.lang.map(f => COURSE + '/' + f + '-' + LANG + '.js') : [], CM.qru && LANG === 'ru' ? [CM.qru] : [], CM.files).forEach(f => document.write('<script src="' + f + '"><\/script>'));
