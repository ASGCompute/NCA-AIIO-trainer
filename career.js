// Career: one story for the whole app. The learner joins ASG Compute as an intern, gets the papers, the power and the land,
// then builds the AI Factory (the 20 construction stages in factory.js) and scales it. One campus per learner, shared by
// every course: XP from any course moves the same story, so switching courses never starts over on an empty plot.
// Stages open in a fixed order at XP thresholds; nothing is bought, and the only currency is XP.

// Stages before construction: onboarding and development. Keys are the Russian originals, as everywhere in the app.
const CAREER_PRE = [
  { go: 'Начать день', n: 'Первый день в ASG Compute', s: 'Пропуск, ноутбук и знакомство с командой.', f: 'AI-фабрика — это ЦОД, который производит токены: обучает модели и отвечает на запросы. Её строят под заказчика и его нагрузку, а не «на всякий случай».', say: 'Добро пожаловать в ASG Compute! Сегодня ты стажёр. Вот пропуск, ноутбук и команда, с которой мы построим AI-фабрику.' },
  { go: 'Надеть каску', n: 'Техника безопасности', s: 'Каска, жилет и правила площадки.', f: 'Главные риски на стройке и в ЦОД — высокое напряжение, работа на высоте и тяжёлые грузы. Работы на оборудовании под напряжением идут только по допуску и с блокировкой (LOTO).', say: 'На площадке без каски ни шагу. Сначала правила: напряжение, высота и тяжёлые грузы.' },
  { go: 'Изучить клиентов', n: 'Кто заказывает вычисления', s: 'Клиенты, их задачи и сроки.', f: 'Мощности для AI покупают гиперскейлеры, AI-лаборатории, неооблака и крупные компании. Им важны срок запуска, цена GPU-часа и надёжность.', say: 'Зачем всё это? Клиентам нужны тысячи GPU. Разберёмся, кто они и что им важно.' },
  { go: 'Поставить сервер', n: 'Стойка в колокейшне', s: 'Свой GPU-сервер в чужом ЦОД.', f: 'Колокейшн: ты арендуешь место, питание и охлаждение в чужом ЦОД и ставишь туда свои серверы. Платишь за киловатты и стойки. Так стартуют быстро и без своей стройки.', say: 'Начнём с малого: ставим наш первый GPU-сервер в колокейшн. 8 GPU, около 10 кВт.', kw: 10, gpu: 8 },
  { go: 'Открыть продажи', n: 'Первые клиенты', s: 'Продаём GPU-часы.', f: 'Клиенты арендуют GPU по часам или на месяцы. Считают цену GPU-часа, загрузку и окупаемость: простаивающий GPU приносит только расходы.', say: 'Сервер работает, пора искать клиентов. Продаём GPU-часы.', kw: 10, gpu: 8 },
  { go: 'Арендовать клетку', n: 'Клетка в колокейшне', s: 'Своя огороженная зона на 4 стойки.', f: 'Когда стоек больше, арендуют клетку (cage): огороженную зону со своим доступом. Но в колокейшне быстро упираешься в лимит киловатт на стойку и чужие правила.', say: 'Клиентов больше, места мало. Берём клетку на 4 стойки, около 50 кВт.', kw: 50, gpu: 32 },
  { go: 'Подписать офтейк', n: 'Офтейк-контракт', s: 'Клиент берёт мощность на годы вперёд.', f: 'Офтейк — долгосрочный контракт: клиент заранее обязуется покупать мощность несколько лет. Под такой контракт проще найти финансирование на свой ЦОД.', say: 'Крупный клиент хочет тысячи GPU на несколько лет. В колокейшн столько не влезет: строим свой ЦОД.', kw: 50, gpu: 32 },
  { go: 'Выбрать площадку', n: 'Поиск площадки', s: 'Карта участков: мощность, оптика, вода.', f: 'Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату, воде и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.', say: 'Ищем землю. Главный вопрос: сколько мегаватт можно получить и как скоро.' },
  { go: 'Подать заявку', n: 'Заявка на мощность', s: 'Запрос в энергокомпанию на мегаватты.', f: 'Энергокомпания выдаёт технические условия: сколько МВт, на каком напряжении и к какому сроку. Для крупных AI-кампусов очередь на подключение может занять годы.', say: 'Пишем заявку в энергокомпанию: сначала 20 МВт, потом больше.' },
  { go: 'Договориться', n: 'Переговоры с энергетиками', s: 'Сроки, тариф и очереди подключения.', f: 'Договариваются о графике ввода мощности по очередям, тарифе и о том, кто платит за подстанцию и линию. Часто мощность дают поэтапно: сначала часть, потом остальное.', say: 'Садимся за стол с энергетиками. Договариваемся о сроках, цене и очередях подключения.' },
  { go: 'Получить разрешения', n: 'Разрешения', s: 'Назначение земли, экология, стройка.', f: 'Нужны разрешённое использование земли, экологическая оценка (шум генераторов, вода, выбросы) и разрешение на строительство по проекту.', say: 'Без разрешений стройку не начать. Собираем документы и печати.' },
  { go: 'Купить землю', n: 'Покупка земли', s: 'Договор подписан, участок наш.', f: 'Перед сделкой проверяют права на землю, обременения, грунт и подъезды. Часто берут опцион: землю выкупают, только когда есть мощность и разрешения.', say: 'Мощность и разрешения есть. Подписываем договор, участок наш!' },
  { go: 'Утвердить проект', n: 'Проект и бюджет', s: 'Чертежи ЦОД и смета.', f: 'Проект задаёт мощность IT, плотность на стойку, резервирование (N+1 или 2N) и охлаждение. По нему считают CapEx и срок стройки.', say: 'Инженеры чертят ЦОД и считают бюджет. Завтра выходим на площадку.' },
];
// After the factory: the campus grows toward a gigawatt, as the largest AI campuses do.
const CAREER_POST = [
  { go: 'Начать кампус', n: 'Гигаваттный кампус', s: 'Новые залы и подстанции, до 1 ГВт.', f: 'Крупнейшие AI-кампусы проектируют на сотни мегаватт и гигаватты. Их строят очередями и под каждую очередь заранее договариваются о мощности.', say: 'Клиенты хотят ещё больше. Планируем кампус на гигаватт: новые залы, подстанции и линии.', mw: 1000 },
];
const CAREER_PRE_N = CAREER_PRE.length;
const CAREER_N = CAREER_PRE_N + FAC.length + CAREER_POST.length;
// Index of "First model in training": a course's practical part counts as done once the learner gets here.
const CAREER_LAUNCH = CAREER_PRE.length + 15;
// [first stage index, chapter, role while working in it]. The order follows the market: kilowatts in someone else's
// data center first, then a long-term customer, then an own site from megawatts up, then a gigawatt campus.
const CAREER_CH = [
  [0, 'Онбординг', 'Стажёр'], [3, 'Колокейшн', 'Младший инженер'], [7, 'Девелопмент', 'Аналитик проекта'], [13, 'Площадка и энергия', 'Руководитель проекта'], [15, 'Здание', 'Инженер-строитель'],
  [17, 'Резерв и охлаждение', 'Инженер инфраструктуры'], [21, 'Монтаж IT', 'Инженер ЦОД'], [25, 'Софт и запуск', 'Инженер эксплуатации'], [29, 'Масштаб и клиенты', 'Директор AI-фабрики'],
];
// XP needed for each stage. First wins come fast (the first lesson opens day one at the company); a full course of
// ASG Compute Foundations reaches the launch of the first model; the scale chapter grows with further courses.
const CAREER_T = [1, 25, 45, 70, 95, 125, 160, 195, 235, 275, 320, 365, 410]
  .concat(Array.from({ length: 16 }, (_, k) => 460 + Math.round(k * 440 / 15 / 5) * 5))
  .concat([1200, 1600, 2100, 2700, 3500]);

const careerChIdx = i => { let c = 0; CAREER_CH.forEach(([k], j) => { if (i >= k) c = j; }); return c; };
const careerCh = i => tr(CAREER_CH[careerChIdx(Math.min(i, CAREER_N - 1))][1]);
// Role for a learner who has built b stages: the chapter of the next stage (the last chapter once everything stands).
const careerRole = b => tr(CAREER_CH[careerChIdx(Math.min(b, CAREER_N - 1))][2]);
const careerAvailFor = xp => { let n = 0; while (n < CAREER_N && xp >= CAREER_T[n]) n++; return n; };
const CAREER_POST_AT = CAREER_PRE_N + FAC.length;
// Stages drawn as flat pictures rather than the campus scene: everything before construction and after the factory.
const careerFlat = i => i < CAREER_PRE_N || i >= CAREER_POST_AT;
const careerOwn = i => (i < CAREER_PRE_N ? CAREER_PRE[i] : i >= CAREER_POST_AT ? CAREER_POST[i - CAREER_POST_AT] : null);
const careerTxt = (i, k) => (careerOwn(i) ? tr(careerOwn(i)[k]) : facTxt(FAC[i - CAREER_PRE_N], k));
// The action of a stage: construction stages are built, the others have their own verb (sign, buy, rent...).
const careerGo = i => tr(careerOwn(i) && careerOwn(i).go ? careerOwn(i).go : 'Построить');
const careerSay = i => tr(careerOwn(i) ? careerOwn(i).say : FAC_STORY[i - CAREER_PRE_N]);
// Construction stages standing for b built career stages (what the campus scene draws).
const careerFab = b => Math.max(0, Math.min(FAC.length, b - CAREER_PRE_N));
// Kilowatts and GPUs of the colocation chapter, for the counters before there is a site of our own.
const careerColo = b => CAREER_PRE.slice(0, Math.min(b, CAREER_PRE_N)).reduce((a, x) => (x.kw ? x : a), null);

// Built stages live outside every course's progress, on this device, like the rest of the progress.
const CAREER_LS = 'asg-career-v1';
const careerRead = () => { try { const o = JSON.parse(localStorage.getItem(CAREER_LS) || 'null'); return o && typeof o.b === 'number' ? o : null; } catch (e) { return null; } };
const careerWrite = o => { try { localStorage.setItem(CAREER_LS, JSON.stringify(o)); } catch (e) {} };
// XP earned in the other courses on this device (read once per page load: only the open course changes during a visit).
const careerOtherXP = (() => {
  let sum = 0, fab = 0;
  try {
    Object.keys(COURSES).forEach(k => {
      if (k === COURSE || k === 'agentic') return; // the Agentic course builds its own campus (campus.js)
      const o = JSON.parse(localStorage.getItem('aiio-path-v2' + COURSES[k].ls) || 'null');
      if (o && typeof o.xp === 'number' && isFinite(o.xp)) sum += Math.max(0, Math.min(1e6, o.xp));
      if (o && typeof o.fab === 'number') fab = Math.max(fab, o.fab);
    });
  } catch (e) {}
  return { xp: sum, fab };
})();

const CAREER_INTRO = [
  'Мир строит AI-фабрики быстрее, чем находит людей, которые умеют это делать. Инженеры AI-инфраструктуры сейчас одни из самых нужных специалистов.',
  'Ты приходишь в ASG Compute стажёром. Путь как на рынке: сначала стойка в чужом ЦОД, потом свои мегаватты, своя земля, стройка, тысячи GPU и гигаватт.',
  'Каждый урок двигает проект вперёд. Строишь фабрику — осваиваешь профессию.',
];

// Flat drawings for the stages before there is a plot to show: ASG black, ivory and orange, no gradients.
function careerArt(i) {
  const O = '#FF6A13', IV = '#F4F0E8', G = '#3a3632', M = '#8a8580', D = '#1c1a18';
  const t = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const art = [
    // 0 · badge and laptop
    `<rect x="70" y="40" width="96" height="134" rx="12" fill="${IV}"/><rect x="70" y="40" width="96" height="28" rx="12" fill="${O}"/><rect x="70" y="56" width="96" height="12" fill="${O}"/><text x="118" y="60" text-anchor="middle" font-size="14" font-weight="800" fill="${D}">ASG</text><circle cx="118" cy="100" r="20" fill="${M}"/><circle cx="118" cy="94" r="8" fill="${IV}"/><path d="M104 114a14 12 0 0 1 28 0" fill="${IV}"/><rect x="88" y="132" width="60" height="8" rx="4" fill="${G}"/><text x="118" y="160" text-anchor="middle" font-size="11" font-weight="800" letter-spacing="1.5" fill="${O}">${t(tr('Стажёр').toUpperCase())}</text><rect x="104" y="22" width="28" height="22" rx="4" fill="none" stroke="${M}" stroke-width="4"/>
     <rect x="196" y="82" width="110" height="72" rx="8" fill="${G}"/><rect x="204" y="90" width="94" height="56" rx="4" fill="${D}"/><path d="M214 124l14-12 12 8 18-18 18 14" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M184 154h134l-10 12H194z" fill="${M}"/>`,
    // 1 · hard hat, vest stripes and a high-voltage sign
    `<path d="M70 140a60 54 0 0 1 120 0z" fill="${O}"/><rect x="58" y="138" width="144" height="14" rx="7" fill="${O}"/><rect x="124" y="84" width="12" height="54" rx="6" fill="#e05a0c"/><path d="M84 152h92" stroke="${D}" stroke-width="3"/>
     <path d="M262 52l50 88h-100z" fill="${IV}"/><path d="M262 66l38 66h-76z" fill="#ffc800"/><path d="M266 80l-14 26h12l-6 22 18-30h-12l8-18z" fill="${D}"/><rect x="214" y="150" width="96" height="10" rx="5" fill="${M}"/><rect x="214" y="166" width="96" height="10" rx="5" fill="${IV}"/>`,
    // 2 · customers to GPUs
    `${[[44, 'Cloud'], [64, 'AI Lab'], [84, 'Enterprise']].map(([x, l], k) => `<rect x="${x}" y="${34 + k * 52}" width="96" height="38" rx="10" fill="${G}"/><text x="${x + 48}" y="${58 + k * 52}" text-anchor="middle" font-size="12" font-weight="700" fill="${IV}">${l}</text><path d="M${x + 96} ${53 + k * 52}C${x + 130} ${53 + k * 52} 250 110 270 110" fill="none" stroke="${O}" stroke-width="3" stroke-dasharray="6 5"/>`).join('')}
     <rect x="262" y="70" width="80" height="80" rx="12" fill="${O}"/><rect x="276" y="84" width="52" height="52" rx="6" fill="${D}"/><text x="302" y="116" text-anchor="middle" font-size="15" font-weight="900" fill="${IV}">GPU</text>${[0, 1, 2].map(k => `<rect x="${282 + k * 16}" y="60" width="6" height="10" rx="2" fill="${M}"/><rect x="${282 + k * 16}" y="150" width="6" height="10" rx="2" fill="${M}"/>`).join('')}`,
    // 3 · our rack among others in a colocation hall
    `<rect x="30" y="30" width="300" height="160" rx="12" fill="${G}"/>${[0, 1, 2, 3, 4, 5].map(c => [0, 1].map(r => { const x = 52 + c * 46, y = 50 + r * 74, me = c === 3 && r === 1; return `<rect x="${x}" y="${y}" width="32" height="56" rx="4" fill="${me ? O : '#4d4843'}"/>${[0, 1, 2, 3].map(q => `<rect x="${x + 5}" y="${y + 7 + q * 12}" width="22" height="6" rx="2" fill="${me ? D : '#5d5852'}"/>`).join('')}`; }).join('')).join('')}<rect x="168" y="196" width="120" height="0"/><text x="206" y="210" text-anchor="middle" font-size="12" font-weight="800" fill="${O}">8 GPU · 10 kW</text>`,
    // 4 · selling GPU-hours
    `<rect x="40" y="70" width="110" height="80" rx="10" fill="${O}"/>${[0, 1, 2, 3].map(q => `<rect x="52" y="${82 + q * 15}" width="86" height="9" rx="3" fill="${D}"/>`).join('')}${[[262, 46], [296, 110], [262, 172]].map(([x, y]) => `<path d="M150 110C200 110 210 ${y} ${x - 26} ${y}" fill="none" stroke="${IV}" stroke-width="2.5" stroke-dasharray="5 5"/><circle cx="${x}" cy="${y - 8}" r="11" fill="${IV}"/><path d="M${x - 17} ${y + 18}a17 15 0 0 1 34 0z" fill="${IV}"/>`).join('')}<rect x="150" y="18" width="96" height="30" rx="15" fill="${G}"/><text x="198" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="#ffc800">$ / GPU·h</text>`,
    // 5 · a cage of four racks
    `<rect x="30" y="30" width="300" height="160" rx="12" fill="${G}"/><rect x="96" y="54" width="168" height="112" rx="6" fill="none" stroke="${IV}" stroke-width="2.5"/><path d="${Array.from({ length: 13 }, (_, q) => `M${96 + q * 14} 54v112`).join('')}" stroke="${IV}" stroke-width="1" opacity=".35"/>${[0, 1, 2, 3].map(c => `<rect x="${112 + c * 36}" y="72" width="28" height="76" rx="4" fill="${O}"/>${[0, 1, 2, 3, 4].map(q => `<rect x="${116 + c * 36}" y="${80 + q * 13}" width="20" height="6" rx="2" fill="${D}"/>`).join('')}`).join('')}${[46, 290].map(x => `<rect x="${x}" y="72" width="26" height="76" rx="4" fill="#4d4843"/>`).join('')}<text x="180" y="184" text-anchor="middle" font-size="12" font-weight="800" fill="${O}">32 GPU · 50 kW</text>`,
    // 6 · offtake contract
    `<rect x="100" y="18" width="160" height="184" rx="10" fill="${IV}"/><text x="180" y="50" text-anchor="middle" font-size="14" font-weight="900" letter-spacing="2" fill="${D}">OFFTAKE</text><rect x="120" y="62" width="120" height="5" rx="2.5" fill="#cfc9c0"/><rect x="120" y="74" width="104" height="5" rx="2.5" fill="#cfc9c0"/><text x="180" y="112" text-anchor="middle" font-size="22" font-weight="900" fill="${O}">2 048 GPU</text><text x="180" y="136" text-anchor="middle" font-size="14" font-weight="800" fill="${M}">5 yrs · take-or-pay</text><path d="M122 178q14-16 28 0t28 0" fill="none" stroke="${D}" stroke-width="2.5"/><path d="M196 178q14-16 28 0t20 -4" fill="none" stroke="${O}" stroke-width="2.5"/>`,
    // 7 · map with sites, fibre and a power line
    `<rect x="40" y="28" width="280" height="164" rx="14" fill="${G}"/><path d="M40 120C110 100 150 150 220 126S300 90 320 98" fill="none" stroke="#4d4843" stroke-width="10"/><path d="M60 192L180 28" stroke="#4d4843" stroke-width="6"/><path d="M90 28v164M250 28v164" stroke="${IV}" stroke-width="1.5" stroke-dasharray="3 6" opacity=".5"/>
     ${[[96, 70], [190, 158], [268, 64]].map(([x, y]) => `<path d="M${x} ${y}c-10-14-14-20-14-27a14 14 0 0 1 28 0c0 7-4 13-14 27z" fill="${M}"/><circle cx="${x}" cy="${y - 27}" r="5" fill="${G}"/>`).join('')}<path d="M226 150c-14-18-18-26-18-35a18 18 0 0 1 36 0c0 9-4 17-18 35z" fill="${O}"/><circle cx="226" cy="115" r="6" fill="${IV}"/><path d="M300 40l-8 30 8 0-8 30" fill="none" stroke="#ffc800" stroke-width="4" stroke-linejoin="round"/>`,
    // 8 · request for power
    `<rect x="96" y="22" width="150" height="178" rx="10" fill="${IV}"/><rect x="112" y="42" width="80" height="8" rx="4" fill="${M}"/><rect x="112" y="58" width="118" height="6" rx="3" fill="#cfc9c0"/><rect x="112" y="70" width="104" height="6" rx="3" fill="#cfc9c0"/><text x="171" y="130" text-anchor="middle" font-size="40" font-weight="900" fill="${D}">20 MW</text><rect x="112" y="152" width="118" height="6" rx="3" fill="#cfc9c0"/><path d="M112 180q12-14 24 0t24 0" fill="none" stroke="${D}" stroke-width="2.5"/>
     <circle cx="272" cy="76" r="34" fill="${O}"/><path d="M278 52l-20 30h14l-6 22 22-32h-14l8-20z" fill="${IV}"/>`,
    // 9 · negotiation at a table
    `<rect x="60" y="138" width="240" height="14" rx="6" fill="${M}"/><rect x="80" y="152" width="10" height="44" fill="${G}"/><rect x="270" y="152" width="10" height="44" fill="${G}"/>
     <circle cx="104" cy="86" r="18" fill="${IV}"/><path d="M74 138a30 30 0 0 1 60 0z" fill="${O}"/><circle cx="256" cy="86" r="18" fill="${IV}"/><path d="M226 138a30 30 0 0 1 60 0z" fill="${G}" stroke="${M}" stroke-width="2"/>
     <rect x="58" y="18" width="86" height="40" rx="12" fill="${G}"/><path d="M92 58l8 10 6-10z" fill="${G}"/><text x="101" y="44" text-anchor="middle" font-size="15" font-weight="800" fill="${IV}">MW</text><rect x="214" y="18" width="92" height="40" rx="12" fill="${O}"/><path d="M252 58l8 10 6-10z" fill="${O}"/><text x="260" y="44" text-anchor="middle" font-size="15" font-weight="800" fill="${D}">$/kWh</text><path d="M158 124h44" stroke="${IV}" stroke-width="3" stroke-dasharray="4 4"/>`,
    // 10 · permits with stamps
    `${[[70, 46, -8], [130, 34, 0], [190, 46, 8]].map(([x, y, r], k) => `<g transform="rotate(${r} ${x + 50} ${y + 70})"><rect x="${x}" y="${y}" width="100" height="140" rx="8" fill="${k === 1 ? IV : '#d9d3ca'}"/><rect x="${x + 14}" y="${y + 18}" width="60" height="6" rx="3" fill="${M}"/><rect x="${x + 14}" y="${y + 32}" width="72" height="5" rx="2.5" fill="#bdb6ac"/><rect x="${x + 14}" y="${y + 44}" width="66" height="5" rx="2.5" fill="#bdb6ac"/><circle cx="${x + 64}" cy="${y + 104}" r="22" fill="none" stroke="${O}" stroke-width="4"/><path d="M${x + 53} ${y + 104}l8 8 14-16" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}`,
    // 11 · land deed and the plot with a flag
    `<path d="M40 150l120-56 160 40-120 64z" fill="#2c3a24"/><path d="M40 150l120-56 160 40-120 64z" fill="none" stroke="${O}" stroke-width="3" stroke-dasharray="8 6"/><rect x="176" y="70" width="4" height="62" fill="${IV}"/><path d="M180 70h40l-10 12 10 12h-40z" fill="${O}"/>
     <rect x="236" y="20" width="96" height="76" rx="8" fill="${IV}"/><rect x="250" y="34" width="50" height="6" rx="3" fill="${M}"/><rect x="250" y="48" width="66" height="5" rx="2.5" fill="#cfc9c0"/><circle cx="306" cy="76" r="12" fill="${O}"/><path d="M300 76l4 4 8-8" fill="none" stroke="${IV}" stroke-width="3" stroke-linecap="round"/>`,
    // 12 · blueprint
    `<rect x="40" y="24" width="280" height="172" rx="12" fill="#14263a"/><path d="M40 52h280M40 80h280M40 108h280M40 136h280M40 164h280M68 24v172M96 24v172M124 24v172M152 24v172M180 24v172M208 24v172M236 24v172M264 24v172M292 24v172" stroke="#24405e" stroke-width="1"/>
     <rect x="84" y="62" width="150" height="96" fill="none" stroke="${IV}" stroke-width="3"/><path d="M84 110h150M159 62v96" stroke="${IV}" stroke-width="1.5" stroke-dasharray="5 4"/>${[0, 1, 2, 3].map(k => `<rect x="${96 + k * 34}" y="72" width="20" height="30" fill="none" stroke="${O}" stroke-width="2"/>`).join('')}<rect x="244" y="70" width="44" height="40" fill="none" stroke="${O}" stroke-width="2.5"/><path d="M84 176h150M84 170v12M234 170v12" stroke="#ffc800" stroke-width="2"/><text x="159" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#ffc800">60 m</text><text x="266" y="134" text-anchor="middle" font-size="12" font-weight="800" fill="${IV}">20 MW</text>`,
    // after the factory · gigawatt campus plan
    `<rect x="24" y="20" width="312" height="180" rx="14" fill="#2c3a24"/>${[[44, 40], [124, 40], [204, 40], [44, 116], [124, 116], [204, 116]].map(([x, y], q) => `<rect x="${x}" y="${y}" width="68" height="60" rx="6" fill="${q === 0 ? O : q < 3 ? IV : 'none'}" stroke="${IV}" stroke-width="2" ${q >= 3 ? 'stroke-dasharray="6 5"' : ''}/>`).join('')}<rect x="286" y="40" width="34" height="136" rx="6" fill="${G}"/>${[0, 1, 2].map(q => `<rect x="292" y="${50 + q * 42}" width="22" height="30" rx="3" fill="${M}"/>`).join('')}<path d="M336 60h-16M336 110h-16M336 160h-16" stroke="#ffc800" stroke-width="3"/><text x="160" y="194" text-anchor="middle" font-size="13" font-weight="900" fill="#ffc800">1 GW</text>`,
  ][i < CAREER_PRE_N ? i : CAREER_PRE_N + (i - CAREER_POST_AT)];
  const svg = art ? `<svg class="car-art" viewBox="0 0 360 220" role="img" aria-label="${t(careerTxt(i, 'n'))}" font-family="Inter, system-ui, sans-serif">${art}</svg>` : '';
  // The 3D illustration of this stage (Design, Part 2) when there is one; otherwise the flat drawing above.
  const illu = factoryIllu(i);
  return illu ? illuImg(illu, careerTxt(i, 'n')) : svg;
}

// 3D illustrations for the career and the AI Factory build (assets/factory/). Keys are career stage indices:
// 0..12 the steps before construction, 13..32 the 20 construction stages (FAC), 33 the gigawatt campus.
const FACTORY_ILLU_DIR = 'assets/factory/';
const CAREER_ILLU = { 0: 'career-01-first-day', 1: 'career-02-safety', 2: 'career-03-who-buys-compute', 3: 'career-04-colocation-rack', 4: 'career-05-first-clients', 5: 'career-06-colo-cage', 6: 'career-07-offtake-contract', 7: 'career-08-site-search', 8: 'career-09-power-request', 9: 'career-10-utility-talks', 10: 'career-11-permits', 11: 'career-12-land', 12: 'career-13-project-budget' };
// Construction stages without their own illustration (spine-leaf network, storage, drivers, scheduler, inference) keep the campus scene.
const FAC_ILLU = ['block-01-site-plot', 'block-02-substation-powerline', 'block-03-building-shell', 'block-04-data-hall', 'block-05-ups-batteries', 'block-06-diesel-generators', 'block-07-chillers-drycoolers', 'block-08-liquid-cooling-cdu', 'block-09-racks-pdu', null, 'milestone-first-gpu-servers', null, null, null, 'milestone-operations-monitoring', 'milestone-factory-online', 'factory-hero-campus', 'factory-hero-campus', 'milestone-factory-online', 'factory-hero-campus'];
function factoryIllu(i) {
  if (i < 0 || i >= CAREER_N) return '';
  if (i < CAREER_PRE_N) return CAREER_ILLU[i] || '';
  if (i >= CAREER_POST_AT) return 'milestone-gigawatt-campus';
  return FAC_ILLU[i - CAREER_PRE_N] || '';
}
const illuImg = (name, label) => `<img class="fac-illu" src="${FACTORY_ILLU_DIR}${name}.png" alt="" decoding="async">`;
// Picture for a Factory share card: the stage illustration, or the campus hero for construction stages without one.
function factoryShareArt(i) {
  const n = factoryIllu(i) || (i >= CAREER_PRE_N && i < CAREER_POST_AT ? 'factory-hero-campus' : '');
  return n ? FACTORY_ILLU_DIR + n + '.png' : '';
}

(function careerDict() {
  const T = {
    en: {
      'Начать день': 'Start the day', 'Надеть каску': 'Put on the hard hat', 'Изучить клиентов': 'Study the customers', 'Поставить сервер': 'Install the server', 'Открыть продажи': 'Start selling', 'Арендовать клетку': 'Rent the cage', 'Подписать офтейк': 'Sign the offtake', 'Выбрать площадку': 'Pick the site', 'Подать заявку': 'File the request', 'Договориться': 'Close the deal', 'Получить разрешения': 'Get the permits', 'Купить землю': 'Buy the land', 'Утвердить проект': 'Approve the design', 'Начать кампус': 'Start the campus', 
      'Стойка в колокейшне': 'A rack in colocation', 'Свой GPU-сервер в чужом ЦОД.': 'Our own GPU server in someone else\'s data center.',
      'Колокейшн: ты арендуешь место, питание и охлаждение в чужом ЦОД и ставишь туда свои серверы. Платишь за киловатты и стойки. Так стартуют быстро и без своей стройки.': 'Colocation: you rent space, power and cooling in someone else\'s data center and install your own servers. You pay for kilowatts and racks. It is a fast start with no construction of your own.',
      'Начнём с малого: ставим наш первый GPU-сервер в колокейшн. 8 GPU, около 10 кВт.': 'We start small: our first GPU server goes into a colocation site. 8 GPUs, about 10 kW.',
      'Первые клиенты': 'First customers', 'Продаём GPU-часы.': 'Selling GPU-hours.',
      'Клиенты арендуют GPU по часам или на месяцы. Считают цену GPU-часа, загрузку и окупаемость: простаивающий GPU приносит только расходы.': 'Customers rent GPUs by the hour or by the month. What counts is the price per GPU-hour, utilization and payback: an idle GPU only costs money.',
      'Сервер работает, пора искать клиентов. Продаём GPU-часы.': 'The server is running, time to find customers. We sell GPU-hours.',
      'Клетка в колокейшне': 'A cage in colocation', 'Своя огороженная зона на 4 стойки.': 'Our own fenced area for 4 racks.',
      'Когда стоек больше, арендуют клетку (cage): огороженную зону со своим доступом. Но в колокейшне быстро упираешься в лимит киловатт на стойку и чужие правила.': 'With more racks you rent a cage: a fenced area with its own access. But in colocation you soon hit the kilowatts-per-rack limit and someone else\'s rules.',
      'Клиентов больше, места мало. Берём клетку на 4 стойки, около 50 кВт.': 'More customers, not enough room. We take a cage for 4 racks, about 50 kW.',
      'Офтейк-контракт': 'Offtake contract', 'Клиент берёт мощность на годы вперёд.': 'A customer commits to capacity for years.',
      'Офтейк — долгосрочный контракт: клиент заранее обязуется покупать мощность несколько лет. Под такой контракт проще найти финансирование на свой ЦОД.': 'An offtake is a long-term contract: the customer commits in advance to buy capacity for several years. With such a contract it is easier to finance a data center of your own.',
      'Крупный клиент хочет тысячи GPU на несколько лет. В колокейшн столько не влезет: строим свой ЦОД.': 'A big customer wants thousands of GPUs for several years. That will not fit in colocation: we build our own data center.',
      'Гигаваттный кампус': 'Gigawatt campus', 'Новые залы и подстанции, до 1 ГВт.': 'New halls and substations, up to 1 GW.',
      'Крупнейшие AI-кампусы проектируют на сотни мегаватт и гигаватты. Их строят очередями и под каждую очередь заранее договариваются о мощности.': 'The largest AI campuses are designed for hundreds of megawatts and gigawatts. They are built in phases, with power agreed in advance for each phase.',
      'Клиенты хотят ещё больше. Планируем кампус на гигаватт: новые залы, подстанции и линии.': 'Customers want even more. We plan a gigawatt campus: new halls, substations and lines.',
      'Колокейшн': 'Colocation', 'Младший инженер': 'Junior engineer', 'кВт': 'kW',
      'тема ждёт повтора': 'topic needs review', 'темы ждут повтора': 'topics need review', 'тем ждут повтора': 'topics need review',
      'Ты приходишь в ASG Compute стажёром. Путь как на рынке: сначала стойка в чужом ЦОД, потом свои мегаватты, своя земля, стройка, тысячи GPU и гигаватт.': 'You join ASG Compute as an intern. The path follows the market: first a rack in someone else\'s data center, then your own megawatts, land, construction, thousands of GPUs and a gigawatt.',
      'Держи мощность: повторяй темы, иначе стойки перегреваются.': 'Keep it at full power: review topics, or the racks overheat.',
      'У каждого курса свой прогресс и серия, а карьера и фабрика общие: XP из любого курса двигает одну стройку.': 'Each course has its own progress and streak, while the career and the factory are shared: XP from any course moves the same build.',
      '+1 заморозка серии': '+1 streak freeze', 'Забытые карточки вернутся завтра.': 'Forgotten cards come back tomorrow.',
      'Если пропустишь день, заморозка сработает сама и серия не сгорит. Новая даётся на вехах серии: 7, 14, 30 дней и дальше.': 'If you miss a day, a freeze kicks in by itself and the streak survives. You get a new one at streak milestones: 7, 14, 30 days and on.',
      'Повторить сейчас': 'Review now',
      'Часть B · фабрика запущена': 'Part B · factory launched', 'Итог = 60% лучшего теста + 40% части B. Нужно {0}%, сданный тест и запущенная фабрика.': 'Total = 60% of your best test + 40% of part B. You need {0}%, a passed test and a launched factory.',
      'Первый день в ASG Compute': 'First day at ASG Compute', 'Пропуск, ноутбук и знакомство с командой.': 'Badge, laptop and meeting the team.',
      'AI-фабрика — это ЦОД, который производит токены: обучает модели и отвечает на запросы. Её строят под заказчика и его нагрузку, а не «на всякий случай».': 'An AI factory is a data center that produces tokens: it trains models and answers requests. It is built for a customer and their workload, not "just in case".',
      'Добро пожаловать в ASG Compute! Сегодня ты стажёр. Вот пропуск, ноутбук и команда, с которой мы построим AI-фабрику.': 'Welcome to ASG Compute! Today you are an intern. Here is your badge, your laptop and the team we will build an AI factory with.',
      'Техника безопасности': 'Site safety', 'Каска, жилет и правила площадки.': 'Hard hat, vest and site rules.',
      'Главные риски на стройке и в ЦОД — высокое напряжение, работа на высоте и тяжёлые грузы. Работы на оборудовании под напряжением идут только по допуску и с блокировкой (LOTO).': 'The main risks on site and in a data center are high voltage, work at height and heavy loads. Work on energized equipment needs a permit and lockout/tagout (LOTO).',
      'На площадке без каски ни шагу. Сначала правила: напряжение, высота и тяжёлые грузы.': 'No hard hat, no site. Rules first: voltage, height and heavy loads.',
      'Кто заказывает вычисления': 'Who buys compute', 'Клиенты, их задачи и сроки.': 'Customers, their workloads and deadlines.',
      'Мощности для AI покупают гиперскейлеры, AI-лаборатории, неооблака и крупные компании. Им важны срок запуска, цена GPU-часа и надёжность.': 'AI capacity is bought by hyperscalers, AI labs, neoclouds and large enterprises. They care about time to launch, price per GPU-hour and reliability.',
      'Зачем всё это? Клиентам нужны тысячи GPU. Разберёмся, кто они и что им важно.': 'Why all this? Customers need thousands of GPUs. Let us see who they are and what they care about.',
      'Поиск площадки': 'Site search', 'Карта участков: мощность, оптика, вода.': 'A map of sites: power, fibre, water.',
      'Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату, воде и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.': 'A site is chosen first by available power and how soon the grid can connect it, then by fibre, climate, water and flood risk. For AI data centers, power is the scarcest resource today.',
      'Ищем землю. Главный вопрос: сколько мегаватт можно получить и как скоро.': 'We look for land. The key question: how many megawatts, and how soon.',
      'Заявка на мощность': 'Power request', 'Запрос в энергокомпанию на мегаватты.': 'Asking the utility for megawatts.',
      'Энергокомпания выдаёт технические условия: сколько МВт, на каком напряжении и к какому сроку. Для крупных AI-кампусов очередь на подключение может занять годы.': 'The utility issues connection terms: how many MW, at what voltage and by when. For large AI campuses the connection queue can take years.',
      'Пишем заявку в энергокомпанию: сначала 20 МВт, потом больше.': 'We file a request with the utility: 20 MW first, more later.',
      'Переговоры с энергетиками': 'Talks with the utility', 'Сроки, тариф и очереди подключения.': 'Dates, tariff and connection phases.',
      'Договариваются о графике ввода мощности по очередям, тарифе и о том, кто платит за подстанцию и линию. Часто мощность дают поэтапно: сначала часть, потом остальное.': 'The sides agree on a phased power schedule, the tariff and who pays for the substation and the line. Power often comes in phases: part first, the rest later.',
      'Садимся за стол с энергетиками. Договариваемся о сроках, цене и очередях подключения.': 'We sit down with the utility and agree on dates, price and connection phases.',
      'Разрешения': 'Permits', 'Назначение земли, экология, стройка.': 'Land use, environment, construction.',
      'Нужны разрешённое использование земли, экологическая оценка (шум генераторов, вода, выбросы) и разрешение на строительство по проекту.': 'You need the right land use, an environmental review (generator noise, water, emissions) and a building permit for the design.',
      'Без разрешений стройку не начать. Собираем документы и печати.': 'No permits, no construction. We collect the papers and the stamps.',
      'Покупка земли': 'Buying the land', 'Договор подписан, участок наш.': 'Contract signed, the land is ours.',
      'Перед сделкой проверяют права на землю, обременения, грунт и подъезды. Часто берут опцион: землю выкупают, только когда есть мощность и разрешения.': 'Before closing, the title, encumbrances, soil and access roads are checked. An option is common: the land is bought only once power and permits are secured.',
      'Мощность и разрешения есть. Подписываем договор, участок наш!': 'Power and permits are in place. We sign: the land is ours!',
      'Проект и бюджет': 'Design and budget', 'Чертежи ЦОД и смета.': 'Data center drawings and the cost plan.',
      'Проект задаёт мощность IT, плотность на стойку, резервирование (N+1 или 2N) и охлаждение. По нему считают CapEx и срок стройки.': 'The design sets the IT power, density per rack, redundancy (N+1 or 2N) and cooling. CapEx and the build schedule are calculated from it.',
      'Инженеры чертят ЦОД и считают бюджет. Завтра выходим на площадку.': 'The engineers draw the data center and price it. Tomorrow we go on site.',
      'Онбординг': 'Onboarding', 'Девелопмент': 'Development', 'Площадка и энергия': 'Site and power', 'Здание': 'Building', 'Резерв и охлаждение': 'Backup and cooling', 'Монтаж IT': 'IT fit-out', 'Софт и запуск': 'Software and launch', 'Масштаб и клиенты': 'Scale and customers',
      'Стажёр': 'Intern', 'Аналитик проекта': 'Project analyst', 'Руководитель проекта': 'Project manager', 'Инженер-строитель': 'Construction engineer', 'Инженер инфраструктуры': 'Infrastructure engineer', 'Инженер ЦОД': 'Data center engineer', 'Инженер эксплуатации': 'Operations engineer', 'Директор AI-фабрики': 'AI factory director',
      'Ты приходишь в ASG Compute стажёром. Впереди весь путь: документы, мощность, земля, стройка, GPU и первые клиенты.': 'You join ASG Compute as an intern. The whole path is ahead: papers, power, land, construction, GPUs and the first customers.',
      'Каждый урок двигает проект вперёд. Строишь фабрику — осваиваешь профессию.': 'Every lesson moves the project forward. Build the factory, learn the profession.',
      'Начать карьеру': 'Start the career', 'Глава {0} · {1}': 'Chapter {0} · {1}', 'Этап {0} из {1}': 'Stage {0} of {1}', 'Построить': 'Build', 'Готово': 'Done', 'Новая роль': 'New role',
      'Следующий этап': 'Next stage', 'Откроется через ≈ {0}': 'Opens in ≈ {0}', 'Готов к постройке': 'Ready to build', 'Смотреть ЦОД': 'View data center', 'Карьера пройдена: фабрика построена и растёт.': 'Career complete: the factory is built and growing.',
      'Каждый урок двигает стройку. Этапы открываются по порядку.': 'Every lesson moves the build. Stages open in order.', 'ГВт': 'GW', 'Твоя карьера': 'Your career', 'Пройдено этапов': 'Stages done', 'Дальше: новые роли': 'Next: new roles', 'Возвращайся завтра, чтобы огонь не погас.': 'Come back tomorrow to keep the fire going.', 'Один урок сегодня продлит серию.': 'One lesson today keeps your streak going.',
    },
    es: {
      'Начать день': 'Empezar el día', 'Надеть каску': 'Ponerse el casco', 'Изучить клиентов': 'Conocer a los clientes', 'Поставить сервер': 'Instalar el servidor', 'Открыть продажи': 'Empezar a vender', 'Арендовать клетку': 'Alquilar la jaula', 'Подписать офтейк': 'Firmar el offtake', 'Выбрать площадку': 'Elegir el terreno', 'Подать заявку': 'Presentar la solicitud', 'Договориться': 'Cerrar el acuerdo', 'Получить разрешения': 'Obtener los permisos', 'Купить землю': 'Comprar el terreno', 'Утвердить проект': 'Aprobar el proyecto', 'Начать кампус': 'Empezar el campus', 
      'Стойка в колокейшне': 'Un rack en colocation', 'Свой GPU-сервер в чужом ЦОД.': 'Nuestro servidor GPU en un centro de datos ajeno.',
      'Колокейшн: ты арендуешь место, питание и охлаждение в чужом ЦОД и ставишь туда свои серверы. Платишь за киловатты и стойки. Так стартуют быстро и без своей стройки.': 'Colocation: alquilas espacio, energía y refrigeración en un centro de datos ajeno e instalas tus servidores. Pagas por kilovatios y racks. Es un arranque rápido sin obra propia.',
      'Начнём с малого: ставим наш первый GPU-сервер в колокейшн. 8 GPU, около 10 кВт.': 'Empezamos en pequeño: nuestro primer servidor GPU va a un colocation. 8 GPU, unos 10 kW.',
      'Первые клиенты': 'Primeros clientes', 'Продаём GPU-часы.': 'Vendemos horas de GPU.',
      'Клиенты арендуют GPU по часам или на месяцы. Считают цену GPU-часа, загрузку и окупаемость: простаивающий GPU приносит только расходы.': 'Los clientes alquilan GPU por horas o por meses. Cuentan el precio por hora de GPU, la utilización y el retorno: una GPU ociosa solo cuesta dinero.',
      'Сервер работает, пора искать клиентов. Продаём GPU-часы.': 'El servidor funciona, hay que buscar clientes. Vendemos horas de GPU.',
      'Клетка в колокейшне': 'Una jaula en colocation', 'Своя огороженная зона на 4 стойки.': 'Nuestra zona cercada para 4 racks.',
      'Когда стоек больше, арендуют клетку (cage): огороженную зону со своим доступом. Но в колокейшне быстро упираешься в лимит киловатт на стойку и чужие правила.': 'Con más racks se alquila una jaula (cage): una zona cercada con acceso propio. Pero en colocation pronto chocas con el límite de kilovatios por rack y con normas ajenas.',
      'Клиентов больше, места мало. Берём клетку на 4 стойки, около 50 кВт.': 'Más clientes, poco espacio. Tomamos una jaula de 4 racks, unos 50 kW.',
      'Офтейк-контракт': 'Contrato offtake', 'Клиент берёт мощность на годы вперёд.': 'Un cliente compromete capacidad por años.',
      'Офтейк — долгосрочный контракт: клиент заранее обязуется покупать мощность несколько лет. Под такой контракт проще найти финансирование на свой ЦОД.': 'Un offtake es un contrato a largo plazo: el cliente se compromete a comprar capacidad durante varios años. Con él es más fácil financiar un centro de datos propio.',
      'Крупный клиент хочет тысячи GPU на несколько лет. В колокейшн столько не влезет: строим свой ЦОД.': 'Un gran cliente quiere miles de GPU durante varios años. No caben en un colocation: construimos nuestro propio centro de datos.',
      'Гигаваттный кампус': 'Campus de un gigavatio', 'Новые залы и подстанции, до 1 ГВт.': 'Nuevas salas y subestaciones, hasta 1 GW.',
      'Крупнейшие AI-кампусы проектируют на сотни мегаватт и гигаватты. Их строят очередями и под каждую очередь заранее договариваются о мощности.': 'Los mayores campus de IA se diseñan para cientos de megavatios y gigavatios. Se construyen por fases, con la potencia acordada de antemano para cada fase.',
      'Клиенты хотят ещё больше. Планируем кампус на гигаватт: новые залы, подстанции и линии.': 'Los clientes quieren aún más. Planificamos un campus de un gigavatio: nuevas salas, subestaciones y líneas.',
      'Колокейшн': 'Colocation', 'Младший инженер': 'Ingeniero júnior', 'кВт': 'kW',
      'тема ждёт повтора': 'tema por repasar', 'темы ждут повтора': 'temas por repasar', 'тем ждут повтора': 'temas por repasar',
      'Ты приходишь в ASG Compute стажёром. Путь как на рынке: сначала стойка в чужом ЦОД, потом свои мегаватты, своя земля, стройка, тысячи GPU и гигаватт.': 'Llegas a ASG Compute como becario. El camino sigue al mercado: primero un rack en un centro de datos ajeno, luego tus propios megavatios, terreno, obra, miles de GPU y un gigavatio.',
      'Держи мощность: повторяй темы, иначе стойки перегреваются.': 'Mantén la potencia: repasa los temas o los racks se sobrecalientan.',
      'У каждого курса свой прогресс и серия, а карьера и фабрика общие: XP из любого курса двигает одну стройку.': 'Cada curso tiene su progreso y su racha; la carrera y la fábrica son comunes: el XP de cualquier curso mueve la misma obra.',
      '+1 заморозка серии': '+1 congelación de racha', 'Забытые карточки вернутся завтра.': 'Las tarjetas olvidadas vuelven mañana.',
      'Если пропустишь день, заморозка сработает сама и серия не сгорит. Новая даётся на вехах серии: 7, 14, 30 дней и дальше.': 'Si fallas un día, la congelación actúa sola y la racha sigue. Recibes una nueva en los hitos de racha: 7, 14, 30 días y más.',
      'Повторить сейчас': 'Repasar ahora',
      'Часть B · фабрика запущена': 'Parte B · fábrica en marcha', 'Итог = 60% лучшего теста + 40% части B. Нужно {0}%, сданный тест и запущенная фабрика.': 'Total = 60% de tu mejor test + 40% de la parte B. Necesitas {0}%, el test aprobado y la fábrica en marcha.',
      'Первый день в ASG Compute': 'Primer día en ASG Compute', 'Пропуск, ноутбук и знакомство с командой.': 'Credencial, portátil y conocer al equipo.',
      'AI-фабрика — это ЦОД, который производит токены: обучает модели и отвечает на запросы. Её строят под заказчика и его нагрузку, а не «на всякий случай».': 'Una fábrica de IA es un centro de datos que produce tokens: entrena modelos y responde peticiones. Se construye para un cliente y su carga, no «por si acaso».',
      'Добро пожаловать в ASG Compute! Сегодня ты стажёр. Вот пропуск, ноутбук и команда, с которой мы построим AI-фабрику.': '¡Bienvenido a ASG Compute! Hoy eres becario. Aquí tienes tu credencial, tu portátil y el equipo con el que construiremos una fábrica de IA.',
      'Техника безопасности': 'Seguridad en obra', 'Каска, жилет и правила площадки.': 'Casco, chaleco y normas de obra.',
      'Главные риски на стройке и в ЦОД — высокое напряжение, работа на высоте и тяжёлые грузы. Работы на оборудовании под напряжением идут только по допуску и с блокировкой (LOTO).': 'Los riesgos principales en obra y en un centro de datos son la alta tensión, el trabajo en altura y las cargas pesadas. Trabajar con equipos energizados exige permiso y bloqueo (LOTO).',
      'На площадке без каски ни шагу. Сначала правила: напряжение, высота и тяжёлые грузы.': 'Sin casco no se entra. Primero las normas: tensión, altura y cargas pesadas.',
      'Кто заказывает вычисления': 'Quién compra cómputo', 'Клиенты, их задачи и сроки.': 'Clientes, sus cargas y plazos.',
      'Мощности для AI покупают гиперскейлеры, AI-лаборатории, неооблака и крупные компании. Им важны срок запуска, цена GPU-часа и надёжность.': 'La capacidad de IA la compran hiperescaladores, laboratorios de IA, neonubes y grandes empresas. Les importan el plazo de puesta en marcha, el precio por hora de GPU y la fiabilidad.',
      'Зачем всё это? Клиентам нужны тысячи GPU. Разберёмся, кто они и что им важно.': '¿Para qué todo esto? Los clientes necesitan miles de GPU. Veamos quiénes son y qué les importa.',
      'Поиск площадки': 'Búsqueda del terreno', 'Карта участков: мощность, оптика, вода.': 'Mapa de terrenos: energía, fibra, agua.',
      'Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату, воде и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.': 'El terreno se elige primero por la potencia disponible y cuándo puede conectarse a la red, luego por fibra, clima, agua y riesgo de inundación. Para los centros de IA, la energía es hoy lo más escaso.',
      'Ищем землю. Главный вопрос: сколько мегаватт можно получить и как скоро.': 'Buscamos terreno. La pregunta clave: cuántos megavatios y cuándo.',
      'Заявка на мощность': 'Solicitud de potencia', 'Запрос в энергокомпанию на мегаватты.': 'Pedir megavatios a la eléctrica.',
      'Энергокомпания выдаёт технические условия: сколько МВт, на каком напряжении и к какому сроку. Для крупных AI-кампусов очередь на подключение может занять годы.': 'La eléctrica emite las condiciones de conexión: cuántos MW, a qué tensión y para cuándo. Para grandes campus de IA la cola de conexión puede durar años.',
      'Пишем заявку в энергокомпанию: сначала 20 МВт, потом больше.': 'Presentamos la solicitud a la eléctrica: primero 20 MW, luego más.',
      'Переговоры с энергетиками': 'Negociación con la eléctrica', 'Сроки, тариф и очереди подключения.': 'Plazos, tarifa y fases de conexión.',
      'Договариваются о графике ввода мощности по очередям, тарифе и о том, кто платит за подстанцию и линию. Часто мощность дают поэтапно: сначала часть, потом остальное.': 'Se acuerda un calendario de potencia por fases, la tarifa y quién paga la subestación y la línea. La potencia suele llegar por fases: una parte primero, el resto después.',
      'Садимся за стол с энергетиками. Договариваемся о сроках, цене и очередях подключения.': 'Nos sentamos con la eléctrica y acordamos plazos, precio y fases de conexión.',
      'Разрешения': 'Permisos', 'Назначение земли, экология, стройка.': 'Uso del suelo, medio ambiente, obra.',
      'Нужны разрешённое использование земли, экологическая оценка (шум генераторов, вода, выбросы) и разрешение на строительство по проекту.': 'Hacen falta el uso de suelo adecuado, una evaluación ambiental (ruido de generadores, agua, emisiones) y la licencia de obra del proyecto.',
      'Без разрешений стройку не начать. Собираем документы и печати.': 'Sin permisos no hay obra. Reunimos papeles y sellos.',
      'Покупка земли': 'Compra del terreno', 'Договор подписан, участок наш.': 'Contrato firmado, el terreno es nuestro.',
      'Перед сделкой проверяют права на землю, обременения, грунт и подъезды. Часто берут опцион: землю выкупают, только когда есть мощность и разрешения.': 'Antes de cerrar se revisan la titularidad, las cargas, el suelo y los accesos. Es habitual una opción: el terreno se compra solo cuando hay potencia y permisos.',
      'Мощность и разрешения есть. Подписываем договор, участок наш!': 'Hay potencia y permisos. Firmamos: ¡el terreno es nuestro!',
      'Проект и бюджет': 'Proyecto y presupuesto', 'Чертежи ЦОД и смета.': 'Planos del centro de datos y presupuesto.',
      'Проект задаёт мощность IT, плотность на стойку, резервирование (N+1 или 2N) и охлаждение. По нему считают CapEx и срок стройки.': 'El proyecto fija la potencia IT, la densidad por rack, la redundancia (N+1 o 2N) y la refrigeración. Con él se calculan el CapEx y el plazo de obra.',
      'Инженеры чертят ЦОД и считают бюджет. Завтра выходим на площадку.': 'Los ingenieros dibujan el centro de datos y lo presupuestan. Mañana salimos a obra.',
      'Онбординг': 'Incorporación', 'Девелопмент': 'Desarrollo', 'Площадка и энергия': 'Terreno y energía', 'Здание': 'Edificio', 'Резерв и охлаждение': 'Respaldo y refrigeración', 'Монтаж IT': 'Montaje IT', 'Софт и запуск': 'Software y arranque', 'Масштаб и клиенты': 'Escala y clientes',
      'Стажёр': 'Becario', 'Аналитик проекта': 'Analista de proyecto', 'Руководитель проекта': 'Jefe de proyecto', 'Инженер-строитель': 'Ingeniero de obra', 'Инженер инфраструктуры': 'Ingeniero de infraestructura', 'Инженер ЦОД': 'Ingeniero de centro de datos', 'Инженер эксплуатации': 'Ingeniero de operaciones', 'Директор AI-фабрики': 'Director de la fábrica de IA',
      'Ты приходишь в ASG Compute стажёром. Впереди весь путь: документы, мощность, земля, стройка, GPU и первые клиенты.': 'Llegas a ASG Compute como becario. Tienes todo el camino por delante: papeles, energía, terreno, obra, GPU y los primeros clientes.',
      'Каждый урок двигает проект вперёд. Строишь фабрику — осваиваешь профессию.': 'Cada lección hace avanzar el proyecto. Construyes la fábrica, aprendes la profesión.',
      'Начать карьеру': 'Empezar la carrera', 'Глава {0} · {1}': 'Capítulo {0} · {1}', 'Этап {0} из {1}': 'Etapa {0} de {1}', 'Построить': 'Construir', 'Готово': 'Hecho', 'Новая роль': 'Nuevo rol',
      'Следующий этап': 'Siguiente etapa', 'Откроется через ≈ {0}': 'Se abre en ≈ {0}', 'Готов к постройке': 'Lista para construir', 'Смотреть ЦОД': 'Ver el centro de datos', 'Карьера пройдена: фабрика построена и растёт.': 'Carrera completa: la fábrica está construida y crece.',
      'Каждый урок двигает стройку. Этапы открываются по порядку.': 'Cada lección hace avanzar la obra. Las etapas se abren en orden.', 'ГВт': 'GW', 'Твоя карьера': 'Tu carrera', 'Пройдено этапов': 'Etapas hechas', 'Дальше: новые роли': 'Después: nuevos roles', 'Возвращайся завтра, чтобы огонь не погас.': 'Vuelve mañana para que el fuego no se apague.', 'Один урок сегодня продлит серию.': 'Una lección hoy mantiene tu racha.',
    },
    vi: {
  "Начать день": "Bắt đầu một ngày",
  "Надеть каску": "Đội mũ bảo hộ",
  "Изучить клиентов": "Nghiên cứu khách hàng",
  "Поставить сервер": "Cài đặt máy chủ",
  "Открыть продажи": "Bắt đầu bán hàng",
  "Арендовать клетку": "Thuê lồng",
  "Подписать офтейк": "Ký hợp đồng tiêu thụ sản phẩm",
  "Выбрать площадку": "Chọn địa điểm",
  "Подать заявку": "Gửi yêu cầu",
  "Договориться": "Đóng giao dịch",
  "Получить разрешения": "Xin giấy phép",
  "Купить землю": "Mua đất",
  "Утвердить проект": "Phê duyệt thiết kế",
  "Начать кампус": "Bắt đầu campus",
  "Стойка в колокейшне": "Một tủ rack trong dịch vụ cho thuê chỗ đặt máy chủ",
  "Свой GPU-сервер в чужом ЦОД.": "Máy chủ GPU của chính chúng ta trong trung tâm dữ liệu của người khác.",
  "Колокейшн: ты арендуешь место, питание и охлаждение в чужом ЦОД и ставишь туда свои серверы. Платишь за киловатты и стойки. Так стартуют быстро и без своей стройки.": "Thuê chỗ đặt máy chủ: bạn thuê không gian, điện và hệ thống làm mát trong trung tâm dữ liệu của người khác và lắp đặt máy chủ của riêng bạn. Bạn trả tiền cho số kilowatt và tủ rack. Đây là cách khởi đầu nhanh chóng mà không cần tự xây dựng.",
  "Начнём с малого: ставим наш первый GPU-сервер в колокейшн. 8 GPU, около 10 кВт.": "Chúng tôi bắt đầu từ quy mô nhỏ: máy chủ GPU đầu tiên của chúng tôi được đặt tại một địa điểm cho thuê chỗ đặt máy chủ. 8 GPU, khoảng 10 kW.",
  "Первые клиенты": "Khách hàng đầu tiên",
  "Продаём GPU-часы.": "Bán giờ sử dụng GPU.",
  "Клиенты арендуют GPU по часам или на месяцы. Считают цену GPU-часа, загрузку и окупаемость: простаивающий GPU приносит только расходы.": "Khách hàng thuê GPU theo giờ hoặc theo tháng. Điều quan trọng là giá cho mỗi giờ sử dụng GPU, mức độ sử dụng và thời gian hoàn vốn: GPU không hoạt động chỉ gây tốn kém.",
  "Сервер работает, пора искать клиентов. Продаём GPU-часы.": "Máy chủ đang chạy, đã đến lúc tìm kiếm khách hàng. Chúng tôi bán giờ sử dụng GPU.",
  "Клетка в колокейшне": "Một buồng trong khu vực cho thuê chỗ đặt máy chủ",
  "Своя огороженная зона на 4 стойки.": "Khu vực có rào chắn riêng của chúng tôi dành cho 4 tủ rack.",
  "Когда стоек больше, арендуют клетку (cage): огороженную зону со своим доступом. Но в колокейшне быстро упираешься в лимит киловатт на стойку и чужие правила.": "Khi cần nhiều tủ rack hơn, bạn sẽ thuê một khu vực riêng: một khu vực có hàng rào và lối vào riêng. Nhưng khi thuê chỗ đặt máy chủ, bạn sẽ sớm chạm đến giới hạn kilowatt trên mỗi tủ rack và phải tuân theo các quy tắc của người khác.",
  "Клиентов больше, места мало. Берём клетку на 4 стойки, около 50 кВт.": "Nhiều khách hàng hơn, không đủ chỗ. Chúng tôi lấy một buồng chứa 4 tủ rack, công suất khoảng 50 kW.",
  "Офтейк-контракт": "Hợp đồng bao tiêu",
  "Клиент берёт мощность на годы вперёд.": "Khách hàng cam kết sử dụng công suất trong nhiều năm.",
  "Офтейк — долгосрочный контракт: клиент заранее обязуется покупать мощность несколько лет. Под такой контракт проще найти финансирование на свой ЦОД.": "Hợp đồng bao tiêu là một hợp đồng dài hạn: khách hàng cam kết trước sẽ mua công suất trong nhiều năm. Với một hợp đồng như vậy, việc huy động vốn để xây dựng trung tâm dữ liệu của riêng bạn sẽ dễ dàng hơn.",
  "Крупный клиент хочет тысячи GPU на несколько лет. В колокейшн столько не влезет: строим свой ЦОД.": "Một khách hàng lớn muốn sử dụng hàng nghìn GPU trong nhiều năm. Điều đó sẽ không phù hợp với mô hình thuê chỗ đặt máy chủ: chúng tôi xây dựng trung tâm dữ liệu của riêng mình.",
  "Гигаваттный кампус": "Khu phức hợp Gigawatt",
  "Новые залы и подстанции, до 1 ГВт.": "Các nhà máy và trạm biến áp mới, công suất lên đến 1 GW.",
  "Крупнейшие AI-кампусы проектируют на сотни мегаватт и гигаватты. Их строят очередями и под каждую очередь заранее договариваются о мощности.": "Các khu học xá AI lớn nhất được thiết kế để tiêu thụ hàng trăm megawatt và gigawatt. Các khuôn viên này được xây dựng theo từng giai đoạn, với công suất được thỏa thuận trước cho mỗi giai đoạn.",
  "Клиенты хотят ещё больше. Планируем кампус на гигаватт: новые залы, подстанции и линии.": "Khách hàng muốn nhiều hơn nữa. Chúng tôi đang lên kế hoạch xây dựng một khu phức hợp gigawatt: các nhà máy mới, trạm biến áp và đường dây mới.",
  "Колокейшн": "Thuê chỗ đặt máy chủ",
  "Младший инженер": "Kỹ sư Phó",
  "кВт": "kW",
  "тема ждёт повтора": "chủ đề cần được xem xét",
  "темы ждут повтора": "chủ đề cần xem lại",
  "тем ждут повтора": "chủ đề cần xem lại",
  "Ты приходишь в ASG Compute стажёром. Путь как на рынке: сначала стойка в чужом ЦОД, потом свои мегаватты, своя земля, стройка, тысячи GPU и гигаватт.": "Bạn gia nhập ASG Compute với tư cách thực tập sinh. Con đường phát triển đi theo thị trường: đầu tiên là một tủ rack trong trung tâm dữ liệu của người khác, sau đó là các megawatt, đất đai, công trình xây dựng, hàng nghìn GPU và một gigawatt của riêng bạn.",
  "Держи мощность: повторяй темы, иначе стойки перегреваются.": "Duy trì ở công suất tối đa: xem lại các chủ đề, nếu không các giá đỡ sẽ bị quá nhiệt.",
  "У каждого курса свой прогресс и серия, а карьера и фабрика общие: XP из любого курса двигает одну стройку.": "Mỗi khóa học có tiến độ và chuỗi ngày học riêng, trong khi sự nghiệp và nhà máy được chia sẻ: XP từ bất kỳ khóa học nào đều được tính vào cùng một công trình.",
  "+1 заморозка серии": "+1 lượt đóng băng chuỗi",
  "Забытые карточки вернутся завтра.": "Những lá bài bị quên sẽ quay lại vào ngày mai.",
  "Если пропустишь день, заморозка сработает сама и серия не сгорит. Новая даётся на вехах серии: 7, 14, 30 дней и дальше.": "Nếu bạn bỏ lỡ một ngày, tính năng tạm dừng sẽ tự động kích hoạt và chuỗi ngày liên tiếp vẫn được duy trì. Bạn sẽ nhận được một lượt đóng băng mới khi đạt các cột mốc chuỗi: 7, 14, 30 ngày trở lên.",
  "Повторить сейчас": "Đánh giá ngay",
  "Часть B · фабрика запущена": "Phần B · đã ra mắt tại nhà máy",
  "Итог = 60% лучшего теста + 40% части B. Нужно {0}%, сданный тест и запущенная фабрика.": "Tổng = 60% bài kiểm tra tốt nhất của bạn + 40% phần B. Bạn cần {0}%, một bài kiểm tra đạt yêu cầu và một nhà máy đã ra mắt.",
  "Первый день в ASG Compute": "Ngày đầu tiên tại ASG Compute",
  "Пропуск, ноутбук и знакомство с командой.": "Thẻ nhân viên, máy tính xách tay và gặp gỡ nhóm.",
  "AI-фабрика — это ЦОД, который производит токены: обучает модели и отвечает на запросы. Её строят под заказчика и его нагрузку, а не «на всякий случай».": "Nhà máy AI là một trung tâm dữ liệu tạo ra các token: nó huấn luyện các mô hình và trả lời các yêu cầu. Nó được xây dựng cho một khách hàng và khối lượng công việc của họ, chứ không phải \"để phòng khi cần\".",
  "Добро пожаловать в ASG Compute! Сегодня ты стажёр. Вот пропуск, ноутбук и команда, с которой мы построим AI-фабрику.": "Chào mừng bạn đến với ASG Compute! Hôm nay, bạn là một thực tập sinh. Đây là thẻ tên, máy tính xách tay của bạn và nhóm mà chúng ta sẽ cùng nhau xây dựng một nhà máy AI.",
  "Техника безопасности": "An toàn tại công trường",
  "Каска, жилет и правила площадки.": "Mũ bảo hộ, áo bảo hộ và nội quy công trường.",
  "Главные риски на стройке и в ЦОД — высокое напряжение, работа на высоте и тяжёлые грузы. Работы на оборудовании под напряжением идут только по допуску и с блокировкой (LOTO).": "Các rủi ro chính tại công trường và trong trung tâm dữ liệu là điện áp cao, làm việc trên cao và tải trọng lớn. Làm việc trên thiết bị đang mang điện cần có giấy phép và thực hiện quy trình khóa cô lập/gắn thẻ cảnh báo (LOTO).",
  "На площадке без каски ни шагу. Сначала правила: напряжение, высота и тяжёлые грузы.": "Không đội mũ bảo hộ, không được vào công trường. Ưu tiên các quy tắc: điện áp, độ cao và tải trọng lớn.",
  "Кто заказывает вычисления": "Ai mua dịch vụ điện toán",
  "Клиенты, их задачи и сроки.": "Khách hàng, khối lượng công việc và thời hạn của họ.",
  "Мощности для AI покупают гиперскейлеры, AI-лаборатории, неооблака и крупные компании. Им важны срок запуска, цена GPU-часа и надёжность.": "Công suất AI được mua bởi các công ty siêu quy mô, phòng thí nghiệm AI, neocloud và các doanh nghiệp lớn. Họ quan tâm đến thời gian ra mắt, giá cho mỗi giờ sử dụng GPU và độ tin cậy.",
  "Зачем всё это? Клиентам нужны тысячи GPU. Разберёмся, кто они и что им важно.": "Tại sao lại như vậy? Khách hàng cần hàng nghìn GPU. Hãy cùng xem họ là ai và quan tâm đến điều gì.",
  "Поиск площадки": "Tìm trang",
  "Карта участков: мощность, оптика, вода.": "Bản đồ các địa điểm: điện, cáp quang, nước.",
  "Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату, воде и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.": "Một địa điểm được lựa chọn trước tiên dựa trên nguồn điện sẵn có và thời gian lưới điện có thể kết nối với địa điểm đó, sau đó là dựa trên cáp quang, khí hậu, nước và nguy cơ lũ lụt. Đối với các trung tâm dữ liệu AI, điện năng là nguồn lực khan hiếm nhất hiện nay.",
  "Ищем землю. Главный вопрос: сколько мегаватт можно получить и как скоро.": "Chúng tôi tìm kiếm đất. Câu hỏi then chốt: bao nhiêu megawatt và trong bao lâu.",
  "Заявка на мощность": "Yêu cầu cung cấp điện",
  "Запрос в энергокомпанию на мегаватты.": "Yêu cầu công ty điện lực cung cấp megawatt.",
  "Энергокомпания выдаёт технические условия: сколько МВт, на каком напряжении и к какому сроку. Для крупных AI-кампусов очередь на подключение может занять годы.": "Công ty điện lực đưa ra các điều khoản đấu nối: công suất bao nhiêu MW, điện áp bao nhiêu và thời hạn đấu nối là khi nào. Đối với các khu phức hợp AI quy mô lớn, thời gian chờ kết nối có thể kéo dài nhiều năm.",
  "Пишем заявку в энергокомпанию: сначала 20 МВт, потом больше.": "Chúng tôi gửi yêu cầu cho công ty điện lực: trước tiên là 20 MW, sau đó sẽ tăng lên.",
  "Переговоры с энергетиками": "Trao đổi với công ty điện lực",
  "Сроки, тариф и очереди подключения.": "Ngày, biểu giá và các giai đoạn đấu nối.",
  "Договариваются о графике ввода мощности по очередям, тарифе и о том, кто платит за подстанцию и линию. Часто мощность дают поэтапно: сначала часть, потом остальное.": "Các bên thống nhất về lịch trình cung cấp điện theo giai đoạn, mức giá và bên chịu chi phí cho trạm biến áp và đường dây. Điện thường được cung cấp theo các giai đoạn: một phần trước, phần còn lại sau.",
  "Садимся за стол с энергетиками. Договариваемся о сроках, цене и очередях подключения.": "Chúng tôi ngồi lại với công ty điện lực và thống nhất về ngày, giá và các giai đoạn đấu nối.",
  "Разрешения": "Giấy phép",
  "Назначение земли, экология, стройка.": "Sử dụng đất, môi trường, xây dựng.",
  "Нужны разрешённое использование земли, экологическая оценка (шум генераторов, вода, выбросы) и разрешение на строительство по проекту.": "Bạn cần có mục đích sử dụng đất phù hợp, đánh giá môi trường (tiếng ồn từ máy phát điện, nước, khí thải) và giấy phép xây dựng cho thiết kế.",
  "Без разрешений стройку не начать. Собираем документы и печати.": "Không có giấy phép, không được xây dựng. Chúng tôi thu thập các giấy tờ và con dấu.",
  "Покупка земли": "Mua đất",
  "Договор подписан, участок наш.": "Hợp đồng đã ký, mảnh đất là của chúng ta.",
  "Перед сделкой проверяют права на землю, обременения, грунт и подъезды. Часто берут опцион: землю выкупают, только когда есть мощность и разрешения.": "Trước khi chốt giao dịch, quyền sở hữu, các khoản cầm cố, đất và đường vào được kiểm tra. Một lựa chọn phổ biến là: chỉ mua đất sau khi đã đảm bảo có điện và giấy phép.",
  "Мощность и разрешения есть. Подписываем договор, участок наш!": "Điện và các giấy phép đã sẵn sàng. Chúng ta ký kết: mảnh đất là của chúng ta!",
  "Проект и бюджет": "Thiết kế và ngân sách",
  "Чертежи ЦОД и смета.": "Bản vẽ trung tâm dữ liệu và kế hoạch chi phí.",
  "Проект задаёт мощность IT, плотность на стойку, резервирование (N+1 или 2N) и охлаждение. По нему считают CapEx и срок стройки.": "Thiết kế xác định công suất CNTT, mật độ trên mỗi tủ rack, mức dự phòng (N+1 hoặc 2N) và hệ thống làm mát. Chi phí đầu tư (CapEx) và tiến độ xây dựng được tính toán dựa trên thiết kế này.",
  "Инженеры чертят ЦОД и считают бюджет. Завтра выходим на площадку.": "Các kỹ sư vẽ bản vẽ trung tâm dữ liệu và định giá. Ngày mai chúng ta sẽ đến công trường.",
  "Онбординг": "Hướng dẫn hòa nhập",
  "Девелопмент": "Phát triển",
  "Площадка и энергия": "Địa điểm và nguồn điện",
  "Здание": "Tòa nhà",
  "Резерв и охлаждение": "Dự phòng và làm mát",
  "Монтаж IT": "Thiết bị CNTT",
  "Софт и запуск": "Phần mềm và ra mắt",
  "Масштаб и клиенты": "Quy mô và khách hàng",
  "Стажёр": "Thực tập sinh",
  "Аналитик проекта": "Cán bộ phân tích dự án",
  "Руководитель проекта": "Nhà quản lý dự án",
  "Инженер-строитель": "Kỹ sư xây dựng",
  "Инженер инфраструктуры": "Kỹ sư cơ sở hạ tầng",
  "Инженер ЦОД": "Kỹ sư trung tâm dữ liệu",
  "Инженер эксплуатации": "Kỹ sư vận hành",
  "Директор AI-фабрики": "Giám đốc nhà máy AI",
  "Ты приходишь в ASG Compute стажёром. Впереди весь путь: документы, мощность, земля, стройка, GPU и первые клиенты.": "Bạn gia nhập ASG Compute với tư cách là thực tập sinh. Cả một chặng đường dài đang chờ phía trước: giấy tờ, điện, đất đai, xây dựng, GPU và những khách hàng đầu tiên.",
  "Каждый урок двигает проект вперёд. Строишь фабрику — осваиваешь профессию.": "Mỗi bài học đều giúp dự án tiến triển. Xây dựng nhà máy, học nghề.",
  "Начать карьеру": "Bắt đầu sự nghiệp",
  "Глава {0} · {1}": "Chương {0} · {1}",
  "Этап {0} из {1}": "Giai đoạn {0}/{1}",
  "Построить": "Xây dựng",
  "Готово": "Hoàn thành",
  "Новая роль": "phân quyền mới",
  "Следующий этап": "GIAI ĐOẠN TIẾP THEO",
  "Откроется через ≈ {0}": "Opens in ≈ {0}",
  "Готов к постройке": "Sẵn sàng xây dựng",
  "Смотреть ЦОД": "Trung tâm Dữ liệu",
  "Карьера пройдена: фабрика построена и растёт.": "Hoàn thành sự nghiệp: nhà máy đã được xây dựng và đang phát triển.",
  "Каждый урок двигает стройку. Этапы открываются по порядку.": "Mỗi bài học đều giúp tiến trình xây dựng tiến triển. Các giai đoạn mở theo thứ tự.",
  "ГВт": "GW",
  "Твоя карьера": "Nghề nghiệp của bạn",
  "Пройдено этапов": "Các giai đoạn đã hoàn thành",
  "Дальше: новые роли": "Tiếp theo: các vai trò mới",
  "Возвращайся завтра, чтобы огонь не погас.": "Hãy quay lại vào ngày mai để duy trì ngọn lửa.",
  "Один урок сегодня продлит серию.": "Một bài học hôm nay sẽ giúp bạn duy trì chuỗi học."
},
  };
  if (T[LANG]) Object.assign(DICT, T[LANG]);
})();
