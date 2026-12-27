// Marketing-site language: EN / RU / ES / VI. Shares aiio-lang with the trainer.
(() => {
  'use strict';

  const LANGS = { en: 'English', ru: 'Русский', es: 'Español', vi: 'Tiếng Việt' };
  const SHORT = { en: 'EN', ru: 'RU', es: 'ES', vi: 'VI' };
  const STORE = 'aiio-lang';
  const LEGAL = /\/legal\/(privacy|terms|refunds)\.html$/;

  const flagSvg = (vb, body, slice) =>
    `<span class="flag" aria-hidden="true"><svg viewBox="${vb}"${slice ? ' preserveAspectRatio="xMidYMid slice"' : ''}>${body}</svg></span>`;
  const FLAG = {
    en: flagSvg('0 0 60 30', '<clipPath id="site-flag-uk"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#site-flag-uk)" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/>', true),
    ru: flagSvg('0 0 9 6', '<path fill="#fff" d="M0 0h9v2H0z"/><path fill="#0039A6" d="M0 2h9v2H0z"/><path fill="#D52B1E" d="M0 4h9v2H0z"/>'),
    es: flagSvg('0 0 3 2', '<path fill="#AA151B" d="M0 0h3v2H0z"/><path fill="#F1BF00" d="M0 .5h3v1H0z"/>'),
    vi: flagSvg('0 0 30 20', '<path fill="#DA251D" d="M0 0h30v20H0z"/><path fill="#FF0" d="M15 3.2l1.76 5.42h5.7l-4.61 3.35 1.76 5.42L15 14.04l-4.61 3.35 1.76-5.42-4.61-3.35h5.7z"/>'),
  };

  const UI = {
    ru: {
      'Skip to content': 'Перейти к содержимому',
      'ASG Academy home': 'Главная ASG Academy',
      Tracks: 'Треки',
      Reference: 'Справочник',
      Guides: 'Гайды',
      About: 'О нас',
      Teams: 'Команды',
      'Open menu': 'Открыть меню',
      'Close menu': 'Закрыть меню',
      'Switch to light theme': 'Включить светлую тему',
      'Switch to dark theme': 'Включить тёмную тему',
      Language: 'Язык',
      'Start learning anywhere': 'Учитесь где удобно',
      'Web App, Telegram, iOS.': 'Веб-приложение, Telegram, iOS.',
      'Web App': 'Веб-приложение',
      'Telegram Mini App': 'Telegram Mini App',
      'iOS App': 'Приложение iOS',
      'ASG Academy': 'ASG Academy',
      'Reference hub': 'Справочный центр',
      'Rack calculator': 'Калькулятор стойки',
      'MCP & agents': 'MCP и агенты',
      'MCP and agents': 'MCP и агенты',
      Privacy: 'Конфиденциальность',
      Terms: 'Условия',
      Refunds: 'Возвраты',
      'NVIDIA, AMD, and related trademarks are the property of their respective owners. Independent educational platform.':
        'NVIDIA, AMD и связанные товарные знаки принадлежат их владельцам. Независимая образовательная платформа.',
      'Team training, university pilots, and vendor partnerships:':
        'Обучение команд, пилоты для вузов и партнёрства с вендорами:',
      'iPhone and iPad study app': 'Учебное приложение для iPhone и iPad',
      'ASG Academy has a native iOS app with the same courses and progress as the web trainer. A public App Store listing is not linked from this site yet.':
        'У ASG Academy есть нативное приложение iOS с теми же курсами и прогрессом, что и в веб-тренажёре. Публичная страница в App Store с этого сайта пока не связана.',
      'Use the Web App or Telegram Mini App now. For TestFlight access or a device rollout, write to':
        'Сейчас используйте веб-приложение или Telegram Mini App. Для доступа к TestFlight или развёртывания на устройствах напишите на',
      'Open Web App': 'Открыть веб-приложение',
      Close: 'Закрыть',
      'Master AI Infrastructure & Data Centers.': 'Освойте ИИ-инфраструктуру и дата-центры.',
      'ASG Academy trainer': 'Тренажёр ASG Academy',
      'Go from GPU basics to a certification exam.': 'От основ GPU до сертификационного экзамена.',
      'Short daily lessons, timed mock exams, flashcards, and architecture diagrams for NVIDIA, AMD, and data center tracks.':
        'Короткие ежедневные уроки, пробные экзамены на время, карточки и схемы архитектуры для треков NVIDIA, AMD и дата-центров.',
      'Start free': 'Начать',
      'See where to start': 'С чего начать',
      'Free to start': 'Можно начать бесплатно',
      'EN, ES, RU, VI': 'EN, ES, RU, VI',
      'Timed mock exams in English': 'Пробные экзамены на время на английском',
      '8 live tracks': '8 открытых треков',
      'Timed NCA-AIIO mock exam': 'Пробный экзамен NCA-AIIO на время',
      'Where to start': 'С чего начать',
      'Pick the path that matches your role.': 'Выберите путь под свою роль.',
      'New learners start with foundations. Certification and facility tracks come after that base.':
        'Новички начинают с основ. Сертификационные и инфраструктурные треки идут после этой базы.',
      'Step 1': 'Шаг 1',
      'Step 2': 'Шаг 2',
      'Step 3': 'Шаг 3',
      'New to AI infrastructure': 'Новичок в ИИ-инфраструктуре',
      'Start with ASG Compute Foundations: accelerators, cluster networks, power, cooling, and how an AI factory is stood up.':
        'Начните с ASG Compute Foundations: ускорители, сети кластеров, питание, охлаждение и запуск ИИ-фабрики.',
      'Open foundations': 'Открыть основы',
      'Preparing for a vendor exam': 'Готовлюсь к экзамену вендора',
      'Take NCA-AIIO, NCA-AMAD, or ROCm Certified Associate after the foundations, with a timed mock exam in the trainer.':
        'После основ берите NCA-AIIO, NCA-AMAD или ROCm Certified Associate с пробным экзаменом на время.',
      'See certification tracks': 'Смотреть сертификационные треки',
      'Building or running a hall': 'Строю или эксплуатирую зал',
      'Move to Data Center Design and Construction, then AI Factory Design and Build for power, cooling, and day-2 operations.':
        'Дальше: Data Center Design and Construction, затем AI Factory Design and Build: питание, охлаждение и эксплуатация.',
      'See facility tracks': 'Смотреть инфраструктурные треки',
      'Start with foundations, then choose a certification or facility track.':
        'Начните с основ, затем выберите сертификационный или инфраструктурный трек.',
      'Eight tracks across ASG Compute, NVIDIA, AMD, and AI factories. The recommended first track is marked below.':
        'Восемь треков: ASG Compute, NVIDIA, AMD и ИИ-фабрики. Рекомендуемый первый трек отмечен ниже.',
      'Recommended start · ASG-CF': 'Рекомендуемый старт · ASG-CF',
      'Trainer in use': 'Тренажёр в работе',
      'Build the factory, sit the exam, inspect the diagram.': 'Соберите фабрику, сдайте экзамен, разберите схему.',
      'These are live screens from the web trainer. Each tool stays visible on this page.':
        'Это живые экраны веб-тренажёра. Каждый инструмент виден на этой странице.',
      'Place halls, power, cooling, and GPU rows as you learn.': 'Ставьте залы, питание, охлаждение и ряды GPU по мере учёбы.',
      'Lessons install equipment on the Factory tab. Missed reviews leave the hall unfinished, so progress stays tied to the site.':
        'Уроки ставят оборудование на вкладке Factory. Пропущенные повторения оставляют зал недостроенным.',
      'Live Exam and Flashcards': 'Живой экзамен и карточки',
      'Sit a timed mock exam, then review every miss.': 'Сдайте пробный экзамен на время и разберите каждую ошибку.',
      'NCA-AIIO uses 50 questions in 60 minutes. Flashcards use FSRS. Exam questions stay in English, matching the associate exams.':
        'NCA-AIIO: 50 вопросов за 60 минут. Карточки на FSRS. Вопросы экзамена остаются на английском, как на Associate.',
      'Step through NVL72, fabrics, liquid loops, and the software stack.':
        'Пройдите NVL72, сети, жидкостные контуры и программный стек по шагам.',
      'Open a drawing, tap a part, and check yourself. The trainer currently includes 25 interactive diagrams on the NCA-AIIO path.':
        'Откройте чертёж, нажмите деталь и проверьте себя. В тренажёре сейчас 25 интерактивных схем пути NCA-AIIO.',
      'One program for operators, cloud GPU teams, universities, and vendor partners. Write to the academy desk for seats, a campus pilot, or a partnership.':
        'Одна программа для операторов, облачных GPU-команд, вузов и партнёров. Пишите в академию по местам, пилоту кампуса или партнёрству.',
      'University labs and workforce cohorts use the same tracks':
        'Лаборатории вузов и кадровые группы учатся по тем же трекам',
      'Vendor and operator partnerships start at the same academy desk':
        'Партнёрства с вендорами и операторами начинаются с той же почты академии',
      'Associate tracks are live. Professional exams come next.':
        'Треки Associate уже открыты. Дальше профессиональные экзамены.',
      'Professional NVIDIA and AMD exams are the next published steps after the current associate paths.':
        'Профессиональные экзамены NVIDIA и AMD: следующий опубликованный шаг после текущих путей Associate.',
      'Read the hall, fabric, and cooling notes before the lesson.':
        'Прочитайте заметки про зал, сеть и охлаждение до урока.',
      'Start the foundations track in the browser.': 'Начните трек основ в браузере.',
      'Open the trainer, take the first lesson, and keep progress on this device.':
        'Откройте тренажёр, пройдите первый урок и сохраните прогресс на этом устройстве.',
      'ASG Academy has a native iOS app with the same courses and progress as the web trainer.':
        'У ASG Academy есть нативное приложение iOS с теми же курсами и прогрессом, что и в веб-тренажёре.',
      'Short daily lessons on GPUs, cluster networks, power, cooling, and AI factory operations. Practice with live exams, flashcards, and architecture diagrams.':
        'Короткие ежедневные уроки про GPU, сети кластеров, питание, охлаждение и работу ИИ-фабрик. Практика: живые экзамены, карточки и схемы архитектуры.',
      'Launch Web App': 'Открыть веб-приложение',
      'Open in Telegram': 'Открыть в Telegram',
      'iOS app for iPhone and iPad. Public App Store listing is not linked yet.':
        'Приложение iOS для iPhone и iPad. Публичная страница в App Store пока не связана.',
      'Learning tracks': 'Учебные треки',
      'Eight tracks across ASG Compute, NVIDIA, AMD, and AI factories.':
        'Восемь треков: ASG Compute, NVIDIA, AMD и ИИ-фабрики.',
      'Start with foundations, then take the certification or facility path that matches the role.':
        'Начните с основ, затем выберите сертификационный или инфраструктурный путь под роль.',
      'AI compute, accelerators, cluster networks, data center power and cooling, and how an AI factory is stood up.':
        'ИИ-вычисления, ускорители, сети кластеров, питание и охлаждение ЦОД и запуск ИИ-фабрики.',
      '32 modules': '32 модуля',
      '~16 hours': '~16 часов',
      'Internal final test': 'Внутренний итоговый тест',
      'Start Track': 'Начать трек',
      'AI agents, MCP, Agent Cloud, machine payments, and the operating model around agent workloads.':
        'ИИ-агенты, MCP, Agent Cloud, машинные платежи и операционная модель агентных нагрузок.',
      '35 modules': '35 модулей',
      'Site, building, power chain, cooling plant, cabling, fire protection, commissioning, and operations.':
        'Площадка, здание, цепь питания, холодильная установка, кабели, пожарная защита, пусконаладка и эксплуатация.',
      '25 modules': '25 модулей',
      '~14 hours': '~14 часов',
      'Final test': 'Итоговый тест',
      'GPU rack density, 800 VDC and busway, liquid loops, AI hall layout, and day-2 factory operations.':
        'Плотность GPU-стоек, 800 VDC и шинопровод, жидкостные контуры, планировка ИИ-зала и эксплуатация фабрики.',
      '16 modules': '16 модулей',
      '~10 hours': '~10 часов',
      'Factory practicum': 'Практикум на фабрике',
      'Associate path: software stack, DGX systems, networking, and day-2 operations, with a 50-question mock exam.':
        'Путь Associate: программный стек, системы DGX, сети и эксплуатация, плюс пробный экзамен на 50 вопросов.',
      '22 modules': '22 модуля',
      '~12 hours': '~12 часов',
      '50-question exam': 'Экзамен на 50 вопросов',
      'Associate path: agents, data flywheels, inference, fine-tuning, NVIDIA AI Enterprise, and physical AI.':
        'Путь Associate: агенты, циклы данных, инференс, дообучение, NVIDIA AI Enterprise и физический ИИ.',
      '33 modules': '33 модуля',
      '60-question exam': 'Экзамен на 60 вопросов',
      'ROCm stack, Instinct architecture, libraries, HIP porting, and profiling for AMD GPU work.':
        'Стек ROCm, архитектура Instinct, библиотеки, перенос на HIP и профилирование для GPU AMD.',
      '23 modules': '23 модуля',
      '30-question exam': 'Экзамен на 30 вопросов',
      Prep: 'Подготовка',
      'Multi-GPU RCCL, inference serving, multi-node networking, and fleet operations. Exam format is still being published.':
        'Мульти-GPU RCCL, сервинг инференса, многоузловые сети и эксплуатация парка. Формат экзамена ещё публикуется.',
      '20 modules': '20 модулей',
      'Prep track': 'Подготовительный трек',
      'FOR DATA CENTER & AI INFRASTRUCTURE TEAMS': 'ДЛЯ КОМАНД ЦОД И ИИ-ИНФРАСТРУКТУРЫ',
      'Train your engineering team on real AI infrastructure':
        'Обучите инженерную команду на реальной ИИ-инфраструктуре',
      'Prepare operations, SRE, and systems engineers for NVIDIA and AMD certification exams with structured tracks, interactive hardware diagrams, and timed mock exams. Available in English, Spanish, and Russian.':
        'Готовьте инженеров эксплуатации, SRE и системных инженеров к экзаменам NVIDIA и AMD: структурированные треки, интерактивные схемы оборудования и пробные экзамены на время. Доступно на английском, испанском, русском и вьетнамском.',
      'Request team training': 'Запросить обучение команды',
      'Explore team programs': 'Смотреть программы для команд',
      'Team licenses for 10 to 100+ engineers': 'Командные лицензии на 10–100+ инженеров',
      'Domain-level readiness visibility for engineering leads':
        'Готовность по доменам для руководителей инженерии',
      'Optional custom modules aligned to your rack, power, cooling, and networking stack':
        'Опциональные модули под ваши стойки, питание, охлаждение и сеть',
      Roadmap: 'Дорожная карта',
      'Upcoming certifications and modules.': 'Ближайшие сертификации и модули.',
      'Associate tracks are live. Professional NVIDIA and AMD exams are the next published steps.':
        'Треки Associate уже доступны. Следующий шаг: профессиональные экзамены NVIDIA и AMD.',
      'NVIDIA Professional': 'NVIDIA Professional',
      'AI Infrastructure, Operations, Networking, and Rack and Interconnect professional exams after NCA-AIIO.':
        'Профессиональные экзамены по ИИ-инфраструктуре, эксплуатации, сетям и стойкам после NCA-AIIO.',
      'AMD 2027': 'AMD 2027',
      'ROCm Certified Professional and Expert': 'ROCm Certified Professional and Expert',
      'Professional exam targeted for Q1 2027. Expert remains a later capstone. The prep track is already in the trainer.':
        'Профессиональный экзамен намечен на I квартал 2027. Expert остаётся более поздней ступенью. Подготовительный трек уже есть в тренажёре.',
      'Generative AI': 'Генеративный ИИ',
      'LLM, multimodal, and agentic professional paths that sit beside the current AMAD associate track.':
        'Профессиональные пути LLM, мультимодальности и агентов рядом с текущим треком AMAD Associate.',
      'Interactive product': 'Интерактивный продукт',
      'See the factory, the exam, and the diagrams.': 'Фабрика, экзамен и схемы.',
      'The web app is a working trainer: build the site, sit a timed exam, and inspect the architecture.':
        'Веб-приложение: рабочий тренажёр. Соберите площадку, сдайте экзамен на время и разберите архитектуру.',
      'Product preview': 'Превью продукта',
      'AI Factory Simulator': 'Симулятор ИИ-фабрики',
      'Live Exam & Flashcards': 'Живой экзамен и карточки',
      'Architecture Diagrams': 'Схемы архитектуры',
      'IT load': 'ИТ-нагрузка',
      'Design PUE': 'Проектный PUE',
      'NVL72 racks': 'Стойки NVL72',
      Online: 'В работе',
      'CDU loop A': 'Контур CDU A',
      'Place substations, halls, CDUs, and GPU rows. Lessons install equipment; missed reviews overheat the floor.':
        'Расставьте подстанции, залы, CDU и ряды GPU. Уроки ставят оборудование; пропущенные повторения перегревают зал.',
      'Open the simulator': 'Открыть симулятор',
      'Which NVIDIA library handles multi-GPU collective communication such as all-reduce?':
        'Какая библиотека NVIDIA отвечает за коллективную связь нескольких GPU, например all-reduce?',
      'Timed mock exams, FSRS flashcards, and explanations after every miss. Questions stay in English, matching the real associate exams.':
        'Пробные экзамены на время, карточки FSRS и пояснения после каждой ошибки. Вопросы остаются на английском, как на настоящих экзаменах Associate.',
      'Practice now': 'Практиковаться',
      'Interactive drawings for NVL72 racks, leaf-spine fabrics, liquid loops, and power chains. Step through the process, then quiz yourself on each part.':
        'Интерактивные чертежи стоек NVL72, фабрик leaf-spine, жидкостных контуров и цепей питания. Пройдите процесс по шагам и проверьте себя.',
      'Browse diagrams': 'Смотреть схемы',
      'For teams & universities': 'Для команд и вузов',
      'Train operators, cloud teams, and the next cohort of engineers.':
        'Обучайте операторов, облачные команды и следующий набор инженеров.',
      'Use the same tracks for onboarding data center staff, cloud GPU teams, and technical university labs. Progress stays on the learner’s device or syncs through an ASG Academy account.':
        'Те же треки для онбординга персонала ЦОД, облачных GPU-команд и лабораторий вузов. Прогресс остаётся на устройстве или синхронизируется через аккаунт ASG Academy.',
      'Request Team Access': 'Запросить доступ для команды',
      'Data center operators': 'Операторы дата-центров',
      'Power, cooling, commissioning, and AI hall operations.':
        'Питание, охлаждение, пусконаладка и эксплуатация ИИ-зала.',
      'Cloud and GPU teams': 'Облачные и GPU-команды',
      'Clusters, fabrics, schedulers, and inference platforms.':
        'Кластеры, фабрики сети, планировщики и платформы инференса.',
      'Technical universities': 'Технические вузы',
      'A free lab companion for AI infrastructure courses.':
        'Бесплатный лабораторный компаньон для курсов по ИИ-инфраструктуре.',
      'Workforce and public programs': 'Кадровые и государственные программы',
      'Shared tracks for career-switchers, agencies, and contractor cohorts.':
        'Общие треки для смены профессии, агентств и подрядных групп.',
      'A knowledge base for the systems behind the models.':
        'База знаний о системах, которые стоят за моделями.',
      'Public reference pages on GPUs, fabrics, and hall cooling. Each note leads into the interactive lessons.':
        'Публичные справочные страницы про GPU, сети и охлаждение зала. Каждая заметка ведёт к интерактивным урокам.',
      Power: 'Питание',
      'What a 120 kW GPU rack asks of the hall': 'Что стойка GPU на 120 кВт требует от зала',
      'Density, busway, CDU sizing, and why air cooling stops being enough.':
        'Плотность, шинопровод, подбор CDU и почему воздушного охлаждения уже мало.',
      'Read guide': 'Читать гайд',
      Networks: 'Сети',
      'NVLink, InfiniBand, and RoCE in one cluster': 'NVLink, InfiniBand и RoCE в одном кластере',
      'Scale-up versus scale-out, rail mapping, and where NCCL traffic should run.':
        'Scale-up и scale-out, раскладка rail и где должен идти трафик NCCL.',
      Cooling: 'Охлаждение',
      'Direct-to-chip loops and CDU design': 'Контуры direct-to-chip и устройство CDU',
      'How heat leaves the GPU and returns through the facility water.':
        'Как тепло уходит с GPU и возвращается через воду объекта.',
      'Browse the reference hub': 'Открыть справочный центр',
      'PARTNERSHIPS & ECOSYSTEM': 'ПАРТНЁРСТВА И ЭКОСИСТЕМА',
      'Partner with ASG Academy': 'Партнёрство с ASG Academy',
      'We collaborate with hardware vendors, data center operators, universities, and workforce development programs to expand practical AI infrastructure training.':
        'Мы работаем с вендорами оборудования, операторами ЦОД, вузами и программами подготовки кадров, чтобы расширять практическое обучение ИИ-инфраструктуре.',
      'Vendors & Cloud Providers': 'Вендоры и облачные провайдеры',
      'Co-branded certification tracks, technical curriculum alignment, and multilingual cohorts across LATAM and global markets.':
        'Совместные сертификационные треки, согласование учебной программы и многоязычные группы в LATAM и на глобальных рынках.',
      'Universities & Faculties': 'Университеты и факультеты',
      'One-semester pilots for CS and Data Center Engineering departments, plus joint educational grant applications.':
        'Семестровые пилоты для кафедр CS и инженерии ЦОД, плюс совместные заявки на образовательные гранты.',
      'Data Center Operators': 'Операторы дата-центров',
      'Structured onboarding and certification readiness for new-site operations and field engineering teams.':
        'Структурированный онбординг и готовность к сертификации для эксплуатации новых площадок и полевых инженеров.',
      'Discuss a partnership': 'Обсудить партнёрство',
      'Independent education for AI infrastructure.': 'Независимое образование по ИИ-инфраструктуре.',
      'ASG Academy trains the global workforce of AI infrastructure and GPU data center engineers, from students and career-switchers to working data center architects.':
        'ASG Academy готовит инженеров ИИ-инфраструктуры и GPU дата-центров: от студентов и тех, кто меняет профессию, до практикующих архитекторов ЦОД.',
      'Mission and future vision': 'Миссия и видение',
      'AI factories need people who can size power, cool dense racks, run cluster fabrics, and keep training and inference online. ASG Academy exists to teach those systems with daily practice, diagrams, and exam-aligned tracks.':
        'ИИ-фабрикам нужны люди, которые умеют считать питание, охлаждать плотные стойки, вести сети кластера и держать обучение и инференс в работе. ASG Academy учит этим системам через ежедневную практику, схемы и треки под экзамены.',
      'The long-term aim is a common technical language for operators, cloud teams, universities, and public workforce programs. Learners should leave able to read a hall drawing, question a vendor claim, and sit a professional exam with a clear study record.':
        'Долгосрочная цель: общий технический язык для операторов, облачных команд, вузов и государственных программ. Выпускник должен читать чертёж зала, проверять заявления вендора и выходить на профессиональный экзамен с понятной историей учёбы.',
      'Founder and operator': 'Основатель и оператор',
      'Aidar Sabirov is Founder and CEO of ASG Compute Inc., a Delaware C-Corp. He operates ASG Academy as the education arm of that company. The academy publishes the courses, reference pages, and trainer used on this site.':
        'Aidar Sabirov: основатель и CEO ASG Compute Inc., корпорации штата Делавэр. Он ведёт ASG Academy как образовательное направление компании. Академия публикует курсы, справочные страницы и тренажёр этого сайта.',
      'Questions about institutional programs go to': 'Вопросы по институциональным программам:',
      'Editorial and curriculum methodology': 'Редакционная и учебная методология',
      'NVIDIA, AMD, and AI Factory tracks are written against public exam blueprints, vendor datasheets, and facility practice. Each track has a syllabus, lesson notes, diagrams, a question bank, and a final or mock exam.':
        'Треки NVIDIA, AMD и ИИ-фабрик пишутся по публичным программам экзаменов, даташитам вендоров и практике объектов. У каждого трека есть программа, конспекты, схемы, банк вопросов и итоговый или пробный экзамен.',
      'Draft lessons are reviewed for technical accuracy, exam alignment, and operational realism before they ship. Specs that change with GPU generations are dated in the course notes and checked against current public documents. Independent data center courses use a final test rather than a vendor certificate.':
        'Черновики уроков проверяют на техническую точность, соответствие экзамену и операционный реализм. Характеристики, которые меняются с поколениями GPU, датируются в заметках курса и сверяются с актуальными публичными документами. Независимые курсы по ЦОД заканчиваются итоговым тестом, а не сертификатом вендора.',
      'When hardware, exam weights, or facility guidance change, the affected lessons, diagrams, and reference pages are updated together. Public reference pages sit beside the trainer so a claim can be checked without opening the app.':
        'Когда меняются оборудование, веса экзамена или рекомендации по объектам, связанные уроки, схемы и справочные страницы обновляются вместе. Публичный справочник стоит рядом с тренажёром, чтобы утверждение можно было проверить без приложения.',
      Operator: 'Оператор',
      'Delaware C-Corp. Education platform: ASG Academy. Parent site: asgcompute.com.':
        'Корпорация штата Делавэр. Образовательная платформа: ASG Academy. Сайт компании: asgcompute.com.',
      'Founder and CEO': 'Основатель и CEO',
      'Team and campus programs': 'Программы для команд и кампусов',
      'Team licenses for 10 to 100+ engineers': 'Командные лицензии на 10–100+ инженеров',
      'LOW-FRICTION EVALUATION': 'ПРОСТАЯ ОЦЕНКА',
      'Start with a 30-day team readiness pilot': 'Начните с 30-дневного пилота готовности команды',
      'Benchmark your engineers across core AI infrastructure domains (GPU architecture, high-speed networking, power, cooling, and cluster operations) before committing to an annual license. Your leads receive a baseline readiness summary by domain.':
        'Оцените инженеров по ключевым доменам ИИ-инфраструктуры (архитектура GPU, высокоскоростные сети, питание, охлаждение и эксплуатация кластера) до годовой лицензии. Руководители получают сводку готовности по доменам.',
      'Request a 30-day pilot': 'Запросить 30-дневный пилот',
      Operators: 'Операторы',
      'Power, cooling, commissioning, and AI hall operations for technicians moving from enterprise halls to GPU density.':
        'Питание, охлаждение, пусконаладка и эксплуатация ИИ-зала для техников, которые переходят с корпоративных залов на плотность GPU.',
      Cloud: 'Облако',
      'Hyperscalers and neoclouds': 'Гиперскейлеры и необлака',
      'Clusters, fabrics, schedulers, and inference platforms for teams that run NVIDIA and AMD fleets.':
        'Кластеры, сети, планировщики и платформы инференса для команд, которые держат парки NVIDIA и AMD.',
      Campus: 'Кампус',
      Universities: 'Университеты',
      'A lab companion for AI infrastructure courses, with diagrams, flashcards, and mock exams in English.':
        'Лабораторный компаньон для курсов по ИИ-инфраструктуре: схемы, карточки и пробные экзамены на английском.',
      Workforce: 'Кадры',
      'Workforce programs': 'Кадровые программы',
      'Structured paths for career-switchers and public training cohorts entering data center and GPU operations roles.':
        'Структурированные пути для смены профессии и государственных групп, которые входят в роли ЦОД и эксплуатации GPU.',
      Government: 'Госсектор',
      'Public sector cohorts': 'Группы государственного сектора',
      'The same curriculum for agencies and contractors that need a shared baseline on AI factory systems.':
        'Та же программа для агентств и подрядчиков, которым нужна общая база по системам ИИ-фабрик.',
      'Partner onboarding': 'Онбординг партнёров',
      'ASG Compute Foundations and Agentic Foundations for partners, interns, and internal technical staff.':
        'ASG Compute Foundations и Agentic Foundations для партнёров, стажёров и внутренних технических сотрудников.',
      'Team inquiry': 'Запрос команды',
      'Request team access': 'Запросить доступ для команды',
      Organization: 'Организация',
      Role: 'Роль',
      'Team size': 'Размер команды',
      Select: 'Выберите',
      '2 to 10': '2–10',
      '11 to 50': '11–50',
      '51 to 200': '51–200',
      '201 to 500': '201–500',
      'More than 500': 'Больше 500',
      'Work email': 'Рабочая почта',
      'Target tracks': 'Целевые треки',
      Notes: 'Заметки',
      'Cohort start date, language, or procurement notes':
        'Дата старта группы, язык или заметки по закупке',
      'Send inquiry': 'Отправить запрос',
      'Inquiry ready': 'Запрос готов',
      'Your team request is prepared.': 'Запрос команды подготовлен.',
      'If your mail client did not open, send the summary below to':
        'Если почтовый клиент не открылся, отправьте сводку ниже на',
      'Open email to ASG Academy': 'Открыть письмо в ASG Academy',
      'Direct contact': 'Прямой контакт',
      'Founder and CEO, ASG Compute Inc. Write to':
        'Основатель и CEO, ASG Compute Inc. Пишите на',
      'for seats, campus labs, or a cohort start date.':
        'по местам, вузовским лабораториям или дате старта группы.',
      'Enter organization, role, team size, at least one track, and a work email.':
        'Укажите организацию, роль, размер команды, хотя бы один трек и рабочую почту.',
    },
  };

  UI.es = {
    'Skip to content': 'Saltar al contenido',
    'ASG Academy home': 'Inicio de ASG Academy',
    Tracks: 'Rutas',
    Reference: 'Referencia',
    Guides: 'Guías',
    About: 'Acerca de',
    Teams: 'Equipos',
    'Open menu': 'Abrir menú',
    'Close menu': 'Cerrar menú',
    'Switch to light theme': 'Cambiar al tema claro',
    'Switch to dark theme': 'Cambiar al tema oscuro',
    Language: 'Idioma',
    'Start learning anywhere': 'Empieza a aprender donde quieras',
    'Web App, Telegram, iOS.': 'App web, Telegram, iOS.',
    'Web App': 'App web',
    'Telegram Mini App': 'Mini App de Telegram',
    'iOS App': 'App iOS',
    'Reference hub': 'Centro de referencia',
    'Rack calculator': 'Calculadora de rack',
    'MCP & agents': 'MCP y agentes',
    'MCP and agents': 'MCP y agentes',
    Privacy: 'Privacidad',
    Terms: 'Términos',
    Refunds: 'Reembolsos',
    'NVIDIA, AMD, and related trademarks are the property of their respective owners. Independent educational platform.':
      'NVIDIA, AMD y las marcas relacionadas son propiedad de sus respectivos dueños. Plataforma educativa independiente.',
    'Team training, university pilots, and vendor partnerships:':
      'Formación de equipos, pilotos universitarios y alianzas con fabricantes:',
    'iPhone and iPad study app': 'App de estudio para iPhone y iPad',
    'ASG Academy has a native iOS app with the same courses and progress as the web trainer. A public App Store listing is not linked from this site yet.':
      'ASG Academy tiene una app nativa de iOS con los mismos cursos y progreso que el entrenador web. Aún no hay un enlace público de App Store desde este sitio.',
    'Use the Web App or Telegram Mini App now. For TestFlight access or a device rollout, write to':
      'Usa ahora la app web o la Mini App de Telegram. Para acceso a TestFlight o un despliegue en dispositivos, escribe a',
    'Open Web App': 'Abrir app web',
    Close: 'Cerrar',
    'Master AI Infrastructure & Data Centers.': 'Domina la infraestructura de IA y los centros de datos.',
    'ASG Academy trainer': 'Entrenador ASG Academy',
    'Go from GPU basics to a certification exam.': 'De los fundamentos de GPU al examen de certificación.',
    'Short daily lessons, timed mock exams, flashcards, and architecture diagrams for NVIDIA, AMD, and data center tracks.':
      'Lecciones diarias cortas, simulacros cronometrados, tarjetas y diagramas para las rutas NVIDIA, AMD y centros de datos.',
    'Start free': 'Empezar',
    'See where to start': 'Ver por dónde empezar',
    'Free to start': 'Puedes empezar gratis',
    'EN, ES, RU, VI': 'EN, ES, RU, VI',
    'Timed mock exams in English': 'Simulacros cronometrados en inglés',
    '8 live tracks': '8 rutas activas',
    'Timed NCA-AIIO mock exam': 'Simulacro NCA-AIIO cronometrado',
    'Where to start': 'Por dónde empezar',
    'Pick the path that matches your role.': 'Elige la ruta que corresponde a tu rol.',
    'New learners start with foundations. Certification and facility tracks come after that base.':
      'Quien empieza parte de los fundamentos. Las rutas de certificación e instalaciones vienen después.',
    'Step 1': 'Paso 1',
    'Step 2': 'Paso 2',
    'Step 3': 'Paso 3',
    'New to AI infrastructure': 'Nuevo en infraestructura de IA',
    'Start with ASG Compute Foundations: accelerators, cluster networks, power, cooling, and how an AI factory is stood up.':
      'Empieza con ASG Compute Foundations: aceleradores, redes de clúster, energía, refrigeración y puesta en marcha de una fábrica de IA.',
    'Open foundations': 'Abrir fundamentos',
    'Preparing for a vendor exam': 'Preparando un examen de fabricante',
    'Take NCA-AIIO, NCA-AMAD, or ROCm Certified Associate after the foundations, with a timed mock exam in the trainer.':
      'Después de los fundamentos, toma NCA-AIIO, NCA-AMAD o ROCm Certified Associate, con un simulacro cronometrado.',
    'See certification tracks': 'Ver rutas de certificación',
    'Building or running a hall': 'Construyendo u operando una sala',
    'Move to Data Center Design and Construction, then AI Factory Design and Build for power, cooling, and day-2 operations.':
      'Sigue con Data Center Design and Construction y luego AI Factory Design and Build: energía, refrigeración y operación.',
    'See facility tracks': 'Ver rutas de instalaciones',
    'Start with foundations, then choose a certification or facility track.':
      'Empieza por los fundamentos y luego elige una ruta de certificación o de instalaciones.',
    'Eight tracks across ASG Compute, NVIDIA, AMD, and AI factories. The recommended first track is marked below.':
      'Ocho rutas: ASG Compute, NVIDIA, AMD y fábricas de IA. La primera ruta recomendada está marcada abajo.',
    'Recommended start · ASG-CF': 'Inicio recomendado · ASG-CF',
    'Trainer in use': 'Entrenador en uso',
    'Build the factory, sit the exam, inspect the diagram.': 'Construye la fábrica, haz el examen e inspecciona el diagrama.',
    'These are live screens from the web trainer. Each tool stays visible on this page.':
      'Estas son pantallas reales del entrenador web. Cada herramienta queda visible en esta página.',
    'Place halls, power, cooling, and GPU rows as you learn.': 'Coloca salas, energía, refrigeración y filas de GPU mientras aprendes.',
    'Lessons install equipment on the Factory tab. Missed reviews leave the hall unfinished, so progress stays tied to the site.':
      'Las lecciones instalan equipo en la pestaña Factory. Las revisiones omitidas dejan la sala incompleta.',
    'Live Exam and Flashcards': 'Examen en vivo y tarjetas',
    'Sit a timed mock exam, then review every miss.': 'Haz un simulacro cronometrado y revisa cada error.',
    'NCA-AIIO uses 50 questions in 60 minutes. Flashcards use FSRS. Exam questions stay in English, matching the associate exams.':
      'NCA-AIIO usa 50 preguntas en 60 minutos. Las tarjetas usan FSRS. Las preguntas del examen siguen en inglés.',
    'Step through NVL72, fabrics, liquid loops, and the software stack.':
      'Recorre NVL72, redes, circuitos líquidos y la pila de software.',
    'Open a drawing, tap a part, and check yourself. The trainer currently includes 25 interactive diagrams on the NCA-AIIO path.':
      'Abre un plano, toca una pieza y comprueba. El entrenador incluye 25 diagramas interactivos en la ruta NCA-AIIO.',
    'One program for operators, cloud GPU teams, universities, and vendor partners. Write to the academy desk for seats, a campus pilot, or a partnership.':
      'Un solo programa para operadores, equipos GPU cloud, universidades y partners. Escribe a la academia por plazas, un piloto de campus o una alianza.',
    'University labs and workforce cohorts use the same tracks':
      'Los laboratorios universitarios y los grupos laborales usan las mismas rutas',
    'Vendor and operator partnerships start at the same academy desk':
      'Las alianzas con fabricantes y operadores empiezan en el mismo correo de la academia',
    'Associate tracks are live. Professional exams come next.':
      'Las rutas Associate ya están activas. Después vienen los exámenes profesionales.',
    'Professional NVIDIA and AMD exams are the next published steps after the current associate paths.':
      'Los exámenes profesionales de NVIDIA y AMD son el siguiente paso publicado tras las rutas Associate.',
    'Read the hall, fabric, and cooling notes before the lesson.':
      'Lee las notas de sala, red y refrigeración antes de la lección.',
    'Start the foundations track in the browser.': 'Empieza la ruta de fundamentos en el navegador.',
    'Open the trainer, take the first lesson, and keep progress on this device.':
      'Abre el entrenador, haz la primera lección y guarda el progreso en este dispositivo.',
    'ASG Academy has a native iOS app with the same courses and progress as the web trainer.':
      'ASG Academy tiene una app nativa de iOS con los mismos cursos y progreso que el entrenador web.',
    'Short daily lessons on GPUs, cluster networks, power, cooling, and AI factory operations. Practice with live exams, flashcards, and architecture diagrams.':
      'Lecciones diarias cortas sobre GPU, redes de clúster, energía, refrigeración y operación de fábricas de IA. Practica con exámenes, tarjetas y diagramas.',
    'Launch Web App': 'Abrir app web',
    'Open in Telegram': 'Abrir en Telegram',
    'iOS app for iPhone and iPad. Public App Store listing is not linked yet.':
      'App iOS para iPhone y iPad. Aún no hay un enlace público de App Store.',
    'Learning tracks': 'Rutas de aprendizaje',
    'Eight tracks across ASG Compute, NVIDIA, AMD, and AI factories.':
      'Ocho rutas: ASG Compute, NVIDIA, AMD y fábricas de IA.',
    'Start with foundations, then take the certification or facility path that matches the role.':
      'Empieza por los fundamentos y luego elige la ruta de certificación o de instalaciones según el rol.',
    'Start Track': 'Empezar ruta',
    'Internal final test': 'Prueba final interna',
    'Final test': 'Prueba final',
    'Factory practicum': 'Práctica de fábrica',
    Prep: 'Preparación',
    'Prep track': 'Ruta de preparación',
    'FOR DATA CENTER & AI INFRASTRUCTURE TEAMS': 'PARA EQUIPOS DE CENTROS DE DATOS E INFRAESTRUCTURA DE IA',
    'Train your engineering team on real AI infrastructure':
      'Forma a tu equipo de ingeniería en infraestructura de IA real',
    'Prepare operations, SRE, and systems engineers for NVIDIA and AMD certification exams with structured tracks, interactive hardware diagrams, and timed mock exams. Available in English, Spanish, and Russian.':
      'Prepara a ingenieros de operaciones, SRE y sistemas para los exámenes NVIDIA y AMD con rutas estructuradas, diagramas interactivos y simulacros cronometrados. Disponible en inglés, español, ruso y vietnamita.',
    'Request team training': 'Solicitar formación de equipo',
    'Explore team programs': 'Ver programas para equipos',
    'Team licenses for 10 to 100+ engineers': 'Licencias de equipo para 10 a 100+ ingenieros',
    'Domain-level readiness visibility for engineering leads':
      'Visibilidad de preparación por dominio para líderes de ingeniería',
    'Optional custom modules aligned to your rack, power, cooling, and networking stack':
      'Módulos opcionales alineados con tu rack, energía, refrigeración y red',
    Roadmap: 'Hoja de ruta',
    'Upcoming certifications and modules.': 'Próximas certificaciones y módulos.',
    'Associate tracks are live. Professional NVIDIA and AMD exams are the next published steps.':
      'Las rutas Associate ya están activas. El siguiente paso son los exámenes profesionales de NVIDIA y AMD.',
    'Interactive product': 'Producto interactivo',
    'See the factory, the exam, and the diagrams.': 'Mira la fábrica, el examen y los diagramas.',
    'The web app is a working trainer: build the site, sit a timed exam, and inspect the architecture.':
      'La app web es un entrenador real: construye el sitio, haz un examen cronometrado e inspecciona la arquitectura.',
    'Product preview': 'Vista previa del producto',
    'AI Factory Simulator': 'Simulador de fábrica de IA',
    'Live Exam & Flashcards': 'Examen en vivo y tarjetas',
    'Architecture Diagrams': 'Diagramas de arquitectura',
    'IT load': 'Carga de TI',
    'Design PUE': 'PUE de diseño',
    'NVL72 racks': 'Racks NVL72',
    Online: 'En línea',
    'CDU loop A': 'Circuito CDU A',
    'Open the simulator': 'Abrir el simulador',
    'Practice now': 'Practicar ahora',
    'Browse diagrams': 'Ver diagramas',
    'For teams & universities': 'Para equipos y universidades',
    'Train operators, cloud teams, and the next cohort of engineers.':
      'Forma operadores, equipos cloud y la siguiente generación de ingenieros.',
    'Request Team Access': 'Solicitar acceso de equipo',
    'Data center operators': 'Operadores de centros de datos',
    'Cloud and GPU teams': 'Equipos cloud y GPU',
    'Technical universities': 'Universidades técnicas',
    'Workforce and public programs': 'Programas laborales y públicos',
    'A knowledge base for the systems behind the models.':
      'Una base de conocimiento sobre los sistemas detrás de los modelos.',
    Power: 'Energía',
    Networks: 'Redes',
    Cooling: 'Refrigeración',
    'Read guide': 'Leer guía',
    'Browse the reference hub': 'Abrir el centro de referencia',
    'PARTNERSHIPS & ECOSYSTEM': 'ALIANZAS Y ECOSISTEMA',
    'Partner with ASG Academy': 'Colabora con ASG Academy',
    'Discuss a partnership': 'Hablar de una alianza',
    'Independent education for AI infrastructure.': 'Educación independiente en infraestructura de IA.',
    'Mission and future vision': 'Misión y visión',
    'Founder and operator': 'Fundador y operador',
    'Editorial and curriculum methodology': 'Metodología editorial y curricular',
    Operator: 'Operador',
    'Founder and CEO': 'Fundador y CEO',
    'Team and campus programs': 'Programas para equipos y campus',
    'LOW-FRICTION EVALUATION': 'EVALUACIÓN SENCILLA',
    'Start with a 30-day team readiness pilot': 'Empieza con un piloto de 30 días de preparación del equipo',
    'Request a 30-day pilot': 'Solicitar un piloto de 30 días',
    Operators: 'Operadores',
    Cloud: 'Cloud',
    Campus: 'Campus',
    Universities: 'Universidades',
    Workforce: 'Talento',
    'Workforce programs': 'Programas de talento',
    Government: 'Sector público',
    'Public sector cohorts': 'Grupos del sector público',
    'Partner onboarding': 'Onboarding de partners',
    'Team inquiry': 'Consulta de equipo',
    'Request team access': 'Solicitar acceso de equipo',
    Organization: 'Organización',
    Role: 'Rol',
    'Team size': 'Tamaño del equipo',
    Select: 'Seleccionar',
    'Work email': 'Correo de trabajo',
    'Target tracks': 'Rutas objetivo',
    Notes: 'Notas',
    'Send inquiry': 'Enviar consulta',
    'Inquiry ready': 'Consulta lista',
    'Your team request is prepared.': 'Tu solicitud de equipo está preparada.',
    'Open email to ASG Academy': 'Abrir correo a ASG Academy',
    'Direct contact': 'Contacto directo',
    Close: 'Cerrar',
  };

  UI.vi = {
    'Skip to content': 'Chuyển tới nội dung',
    'ASG Academy home': 'Trang chủ ASG Academy',
    Tracks: 'Lộ trình',
    Reference: 'Tài liệu',
    Guides: 'Hướng dẫn',
    About: 'Giới thiệu',
    Teams: 'Nhóm',
    'Open menu': 'Mở menu',
    'Close menu': 'Đóng menu',
    'Switch to light theme': 'Chuyển sang giao diện sáng',
    'Switch to dark theme': 'Chuyển sang giao diện tối',
    Language: 'Ngôn ngữ',
    'Start learning anywhere': 'Học mọi lúc mọi nơi',
    'Web App, Telegram, iOS.': 'Ứng dụng web, Telegram, iOS.',
    'Web App': 'Ứng dụng web',
    'Telegram Mini App': 'Telegram Mini App',
    'iOS App': 'Ứng dụng iOS',
    'Reference hub': 'Kho tài liệu',
    'Rack calculator': 'Máy tính rack',
    'MCP & agents': 'MCP và agent',
    'MCP and agents': 'MCP và agent',
    Privacy: 'Quyền riêng tư',
    Terms: 'Điều khoản',
    Refunds: 'Hoàn tiền',
    'NVIDIA, AMD, and related trademarks are the property of their respective owners. Independent educational platform.':
      'NVIDIA, AMD và các nhãn hiệu liên quan thuộc về chủ sở hữu tương ứng. Nền tảng giáo dục độc lập.',
    'Team training, university pilots, and vendor partnerships:':
      'Đào tạo nhóm, thí điểm đại học và hợp tác với nhà cung cấp:',
    'iPhone and iPad study app': 'Ứng dụng học trên iPhone và iPad',
    'Open Web App': 'Mở ứng dụng web',
    Close: 'Đóng',
    'Master AI Infrastructure & Data Centers.': 'Làm chủ hạ tầng AI và trung tâm dữ liệu.',
    'ASG Academy trainer': 'Trình luyện ASG Academy',
    'Go from GPU basics to a certification exam.': 'Từ nền tảng GPU đến kỳ thi chứng chỉ.',
    'Short daily lessons, timed mock exams, flashcards, and architecture diagrams for NVIDIA, AMD, and data center tracks.':
      'Bài học ngắn mỗi ngày, đề thi thử tính giờ, thẻ ghi nhớ và sơ đồ kiến trúc cho lộ trình NVIDIA, AMD và trung tâm dữ liệu.',
    'Start free': 'Bắt đầu',
    'See where to start': 'Xem nên bắt đầu từ đâu',
    'Free to start': 'Bắt đầu miễn phí',
    'EN, ES, RU, VI': 'EN, ES, RU, VI',
    'Timed mock exams in English': 'Đề thi thử tính giờ bằng tiếng Anh',
    '8 live tracks': '8 lộ trình đang mở',
    'Timed NCA-AIIO mock exam': 'Đề thi thử NCA-AIIO tính giờ',
    'Where to start': 'Bắt đầu từ đâu',
    'Pick the path that matches your role.': 'Chọn lộ trình khớp với vai trò của bạn.',
    'New learners start with foundations. Certification and facility tracks come after that base.':
      'Người mới bắt đầu từ nền tảng. Lộ trình chứng chỉ và hạ tầng đến sau phần nền đó.',
    'Step 1': 'Bước 1',
    'Step 2': 'Bước 2',
    'Step 3': 'Bước 3',
    'New to AI infrastructure': 'Mới với hạ tầng AI',
    'Start with ASG Compute Foundations: accelerators, cluster networks, power, cooling, and how an AI factory is stood up.':
      'Bắt đầu với ASG Compute Foundations: bộ tăng tốc, mạng cụm, điện, làm mát và cách dựng nhà máy AI.',
    'Open foundations': 'Mở phần nền tảng',
    'Preparing for a vendor exam': 'Đang luyện thi hãng',
    'Take NCA-AIIO, NCA-AMAD, or ROCm Certified Associate after the foundations, with a timed mock exam in the trainer.':
      'Sau phần nền tảng, học NCA-AIIO, NCA-AMAD hoặc ROCm Certified Associate, kèm đề thi thử tính giờ.',
    'See certification tracks': 'Xem lộ trình chứng chỉ',
    'Building or running a hall': 'Xây hoặc vận hành phòng máy',
    'Move to Data Center Design and Construction, then AI Factory Design and Build for power, cooling, and day-2 operations.':
      'Tiếp theo là Data Center Design and Construction, rồi AI Factory Design and Build: điện, làm mát và vận hành.',
    'See facility tracks': 'Xem lộ trình hạ tầng',
    'Start with foundations, then choose a certification or facility track.':
      'Bắt đầu từ nền tảng, rồi chọn lộ trình chứng chỉ hoặc hạ tầng.',
    'Eight tracks across ASG Compute, NVIDIA, AMD, and AI factories. The recommended first track is marked below.':
      'Tám lộ trình: ASG Compute, NVIDIA, AMD và nhà máy AI. Lộ trình đầu tiên được đề xuất nằm ngay bên dưới.',
    'Recommended start · ASG-CF': 'Nên bắt đầu · ASG-CF',
    'Trainer in use': 'Trình luyện đang chạy',
    'Build the factory, sit the exam, inspect the diagram.': 'Dựng nhà máy, làm bài thi, xem sơ đồ.',
    'These are live screens from the web trainer. Each tool stays visible on this page.':
      'Đây là màn hình thật của trình luyện web. Mỗi công cụ đều hiện trên trang này.',
    'Place halls, power, cooling, and GPU rows as you learn.': 'Đặt phòng máy, điện, làm mát và hàng GPU trong lúc học.',
    'Lessons install equipment on the Factory tab. Missed reviews leave the hall unfinished, so progress stays tied to the site.':
      'Bài học lắp thiết bị trên tab Factory. Bỏ ôn tập thì phòng máy còn dở.',
    'Live Exam and Flashcards': 'Đề thi và thẻ ghi nhớ',
    'Sit a timed mock exam, then review every miss.': 'Làm đề thi thử tính giờ, rồi xem lại từng câu sai.',
    'NCA-AIIO uses 50 questions in 60 minutes. Flashcards use FSRS. Exam questions stay in English, matching the associate exams.':
      'NCA-AIIO gồm 50 câu trong 60 phút. Thẻ ghi nhớ dùng FSRS. Câu hỏi thi giữ tiếng Anh như kỳ thi Associate.',
    'Step through NVL72, fabrics, liquid loops, and the software stack.':
      'Đi từng bước qua NVL72, mạng, vòng làm mát chất lỏng và ngăn xếp phần mềm.',
    'Open a drawing, tap a part, and check yourself. The trainer currently includes 25 interactive diagrams on the NCA-AIIO path.':
      'Mở bản vẽ, chạm vào chi tiết và tự kiểm tra. Trình luyện hiện có 25 sơ đồ tương tác trên lộ trình NCA-AIIO.',
    'One program for operators, cloud GPU teams, universities, and vendor partners. Write to the academy desk for seats, a campus pilot, or a partnership.':
      'Một chương trình cho vận hành, nhóm GPU cloud, đại học và đối tác. Viết cho học viện để xin chỗ, thí điểm campus hoặc hợp tác.',
    'University labs and workforce cohorts use the same tracks':
      'Phòng lab đại học và nhóm lao động dùng cùng lộ trình',
    'Vendor and operator partnerships start at the same academy desk':
      'Hợp tác với hãng và nhà vận hành bắt đầu từ cùng hộp thư học viện',
    'Associate tracks are live. Professional exams come next.':
      'Lộ trình Associate đã mở. Tiếp theo là kỳ thi chuyên nghiệp.',
    'Professional NVIDIA and AMD exams are the next published steps after the current associate paths.':
      'Kỳ thi chuyên nghiệp NVIDIA và AMD là bước công bố tiếp theo sau các lộ trình Associate hiện tại.',
    'Read the hall, fabric, and cooling notes before the lesson.':
      'Đọc ghi chú về phòng máy, mạng và làm mát trước bài học.',
    'Start the foundations track in the browser.': 'Bắt đầu lộ trình nền tảng trên trình duyệt.',
    'Open the trainer, take the first lesson, and keep progress on this device.':
      'Mở trình luyện, học bài đầu và giữ tiến độ trên thiết bị này.',
    'ASG Academy has a native iOS app with the same courses and progress as the web trainer.':
      'ASG Academy có ứng dụng iOS gốc với cùng khóa học và tiến độ như trình luyện web.',
    'Launch Web App': 'Mở ứng dụng web',
    'Open in Telegram': 'Mở trong Telegram',
    'Learning tracks': 'Lộ trình học',
    'Start Track': 'Bắt đầu lộ trình',
    'FOR DATA CENTER & AI INFRASTRUCTURE TEAMS': 'DÀNH CHO NHÓM TRUNG TÂM DỮ LIỆU VÀ HẠ TẦNG AI',
    'Train your engineering team on real AI infrastructure':
      'Đào tạo đội ngũ kỹ sư trên hạ tầng AI thực tế',
    'Request team training': 'Yêu cầu đào tạo nhóm',
    'Explore team programs': 'Xem chương trình nhóm',
    Roadmap: 'Lộ trình sắp tới',
    'Interactive product': 'Sản phẩm tương tác',
    'AI Factory Simulator': 'Mô phỏng nhà máy AI',
    'Live Exam & Flashcards': 'Đề thi và thẻ ghi nhớ',
    'Architecture Diagrams': 'Sơ đồ kiến trúc',
    'Open the simulator': 'Mở mô phỏng',
    'Practice now': 'Luyện ngay',
    'Browse diagrams': 'Xem sơ đồ',
    'For teams & universities': 'Dành cho nhóm và đại học',
    'Request Team Access': 'Yêu cầu quyền truy cập nhóm',
    'Read guide': 'Đọc hướng dẫn',
    'Browse the reference hub': 'Mở kho tài liệu',
    'PARTNERSHIPS & ECOSYSTEM': 'ĐỐI TÁC VÀ HỆ SINH THÁI',
    'Partner with ASG Academy': 'Hợp tác với ASG Academy',
    'Discuss a partnership': 'Trao đổi hợp tác',
    'Independent education for AI infrastructure.': 'Giáo dục độc lập về hạ tầng AI.',
    'Mission and future vision': 'Sứ mệnh và tầm nhìn',
    'Founder and operator': 'Nhà sáng lập và đơn vị vận hành',
    Operator: 'Đơn vị vận hành',
    'Founder and CEO': 'Nhà sáng lập và CEO',
    'Team inquiry': 'Yêu cầu nhóm',
    'Request team access': 'Yêu cầu quyền truy cập nhóm',
    Organization: 'Tổ chức',
    Role: 'Vai trò',
    'Team size': 'Quy mô nhóm',
    Select: 'Chọn',
    'Work email': 'Email công việc',
    Notes: 'Ghi chú',
    'Send inquiry': 'Gửi yêu cầu',
    'Direct contact': 'Liên hệ trực tiếp',
    Close: 'Đóng',
  };

  function has(l) {
    return typeof l === 'string' && Object.prototype.hasOwnProperty.call(LANGS, l);
  }

  function detect() {
    const hash = (location.hash || '').replace(/^#/, '').slice(0, 2).toLowerCase();
    if (LEGAL.test(location.pathname) && has(hash)) return hash;
    try {
      const saved = localStorage.getItem(STORE);
      if (has(saved)) return saved;
    } catch (e) {}
    const nav = ((navigator.languages && navigator.languages[0]) || navigator.language || '').slice(0, 2).toLowerCase();
    return has(nav) ? nav : 'en';
  }

  let lang = detect();
  const originals = new WeakMap();

  function t(en) {
    if (lang === 'en' || !en) return en;
    const dict = UI[lang] || {};
    return Object.prototype.hasOwnProperty.call(dict, en) ? dict[en] : en;
  }

  function translateNode(node) {
    if (node.nodeType === 3) {
      const raw = originals.has(node) ? originals.get(node) : node.nodeValue;
      if (!originals.has(node)) originals.set(node, raw);
      const trimmed = raw.trim();
      if (!trimmed) return;
      const next = t(trimmed);
      node.nodeValue = next === trimmed ? raw : raw.replace(trimmed, next);
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || tag === 'TEXTAREA') return;
    if (node.matches && node.matches('[data-lang-switch]')) return;
    if (node.hasAttribute('aria-label')) {
      const key = 'aria:' + (node.getAttribute('data-i18n-aria') || node.getAttribute('aria-label'));
      if (!node.hasAttribute('data-i18n-aria')) node.setAttribute('data-i18n-aria', node.getAttribute('aria-label'));
      node.setAttribute('aria-label', t(node.getAttribute('data-i18n-aria')));
    }
    if (node.hasAttribute('placeholder')) {
      if (!node.hasAttribute('data-i18n-ph')) node.setAttribute('data-i18n-ph', node.getAttribute('placeholder'));
      node.setAttribute('placeholder', t(node.getAttribute('data-i18n-ph')));
    }
    [...node.childNodes].forEach(translateNode);
  }

  function applyLegal() {
    if (!LEGAL.test(location.pathname)) return;
    document.querySelectorAll('main > section[id]').forEach((section) => {
      if (!has(section.id)) return;
      section.hidden = section.id !== lang;
      section.setAttribute('lang', section.id);
    });
    const jump = document.querySelector('main > nav');
    if (jump) {
      jump.querySelectorAll('a[href^="#"]').forEach((a) => { a.hidden = true; });
    }
    document.documentElement.lang = lang;
  }

  function switcherHtml() {
    const items = Object.keys(LANGS).map((code) => {
      const on = code === lang;
      return `<button type="button" role="menuitemradio" aria-checked="${on ? 'true' : 'false'}" class="${on ? 'on' : ''}" data-set-lang="${code}">${FLAG[code]}<span>${LANGS[code]}</span></button>`;
    }).join('');
    return `<details class="lsel" data-lang-switch>
      <summary aria-label="${t('Language')}: ${LANGS[lang]}">${FLAG[lang]}<b>${SHORT[lang]}</b><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
      <div class="lmenu" role="menu">${items}</div>
    </details>`;
  }

  function mount() {
    const cta = document.querySelector('.nav-cta');
    if (!cta) return;
    const existing = cta.querySelector('[data-lang-switch]');
    if (existing) existing.remove();
    const wrap = document.createElement('div');
    wrap.innerHTML = switcherHtml();
    const el = wrap.firstElementChild;
    const theme = cta.querySelector('[data-theme-toggle]');
    if (theme) cta.insertBefore(el, theme);
    else cta.insertBefore(el, cta.firstChild);
    el.addEventListener('toggle', () => {
      if (!el.open) return;
      const close = (ev) => {
        if (!el.contains(ev.target)) {
          el.open = false;
          document.removeEventListener('click', close);
        }
      };
      setTimeout(() => document.addEventListener('click', close), 0);
    });
    el.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => setLang(btn.getAttribute('data-set-lang')));
    });
  }

  function apply() {
    document.documentElement.lang = lang;
    translateNode(document.body);
    applyLegal();
    mount();
  }

  function setLang(next) {
    if (!has(next)) return;
    lang = next;
    try { localStorage.setItem(STORE, next); } catch (e) {}
    if (LEGAL.test(location.pathname)) {
      history.replaceState(null, '', location.pathname + location.search + '#' + next);
    }
    apply();
  }

  window.ASG_SITE_LANG = { get: () => lang, set: setLang, t };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
