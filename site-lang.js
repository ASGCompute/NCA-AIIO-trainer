// Marketing-site language: EN / RU / ES / VI / PT / AR / ID. Shares aiio-lang with the trainer.
(() => {
  'use strict';

  const LANGS = { en: 'English', ru: 'Русский', es: 'Español', vi: 'Tiếng Việt', pt: 'Português', ar: 'العربية', id: 'Bahasa Indonesia' };
  const SHORT = { en: 'EN', ru: 'RU', es: 'ES', vi: 'VI', pt: 'PT', ar: 'AR', id: 'ID' };
  const STORE = 'aiio-lang';
  const LEGAL = /\/legal\/(privacy|terms|refunds)\.html$/;

  const flagSvg = (vb, body, slice) =>
    `<span class="flag" aria-hidden="true"><svg viewBox="${vb}"${slice ? ' preserveAspectRatio="xMidYMid slice"' : ''}>${body}</svg></span>`;
  const FLAG = {
    en: flagSvg('0 0 60 30', '<clipPath id="site-flag-uk"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#site-flag-uk)" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/>', true),
    ru: flagSvg('0 0 9 6', '<path fill="#fff" d="M0 0h9v2H0z"/><path fill="#0039A6" d="M0 2h9v2H0z"/><path fill="#D52B1E" d="M0 4h9v2H0z"/>'),
    es: flagSvg('0 0 3 2', '<path fill="#AA151B" d="M0 0h3v2H0z"/><path fill="#F1BF00" d="M0 .5h3v1H0z"/>'),
    vi: flagSvg('0 0 30 20', '<path fill="#DA251D" d="M0 0h30v20H0z"/><path fill="#FF0" d="M15 3.2l1.76 5.42h5.7l-4.61 3.35 1.76 5.42L15 14.04l-4.61 3.35 1.76-5.42-4.61-3.35h5.7z"/>'),
    pt: flagSvg('0 0 30 20', '<path fill="#009C3B" d="M0 0h30v20H0z"/><path fill="#FFDF00" d="M15 1.7 28.2 10 15 18.3 1.8 10z"/><circle cx="15" cy="10" r="4.15" fill="#002776"/>'),
    ar: flagSvg('0 0 30 20', '<path fill="#0E6B4F" d="M0 0h30v20H0z"/><text x="15" y="14.2" text-anchor="middle" font-size="12" fill="#F4F0E8">ع</text>'),
    id: flagSvg('0 0 30 20', '<path fill="#FF0000" d="M0 0h30v10H0z"/><path fill="#fff" d="M0 10h30v10H0z"/>'),
  };

  const UI = {
    ru: {
      'Skip to content': 'Перейти к содержимому',
      'ASG Academy home': 'Главная ASG Academy',
      Tracks: 'Треки',
      Reference: 'Справочник',
      Guides: 'Гайды',
      Articles: 'Статьи',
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
      'Open Web App': 'Открыть приложение',
      Close: 'Закрыть',
      'Learn AI infrastructure and data centers.': 'Изучайте ИИ-инфраструктуру и дата-центры.',
      'Short daily lessons on GPUs, cluster networks, power, cooling, and AI factory operations. Practice with live exams, flashcards, and architecture diagrams.':
        'Короткие ежедневные уроки про GPU, сети кластеров, питание, охлаждение и работу ИИ-фабрик. Практика: живые экзамены, карточки и схемы архитектуры.',
      'Open the app': 'Открыть приложение',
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
      'Associate path: software stack, DGX systems, networking, and day-2 operations, with a 50-question practice exam.':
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
      '30-question practice exam': 'Пробный экзамен на 30 вопросов',
      Prep: 'Подготовка',
      'Multi-GPU RCCL, inference serving, multi-node networking, and fleet operations. Exam format is still being published.':
        'Мульти-GPU RCCL, сервинг инференса, многоузловые сети и эксплуатация парка. Формат экзамена ещё публикуется.',
      '20 modules': '20 модулей',
      'Prep track': 'Подготовительный трек',
      'FOR DATA CENTER & AI INFRASTRUCTURE TEAMS': 'ДЛЯ КОМАНД ЦОД И ИИ-ИНФРАСТРУКТУРЫ',
      'Train your engineering team on real AI infrastructure':
        'Обучите инженерную команду на реальной ИИ-инфраструктуре',
      'Prepare operations, SRE, and systems engineers for NVIDIA and AMD certification exams with structured tracks, interactive hardware diagrams, and timed practice exams. Available in English, Spanish, and Russian.':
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
      'Inside the trainer': 'Внутри тренажёра',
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
      'Timed practice exams, FSRS flashcards, and explanations after every miss. Questions stay in English, matching the real associate exams.':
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
      'Reference notes for racks, fabrics, and cooling.':
        'Справочные заметки про стойки, сети и охлаждение.',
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
      'Mission': 'Миссия',
      'AI factories need people who can size power, cool dense racks, run cluster fabrics, and keep training and inference online. ASG Academy exists to teach those systems with daily practice, diagrams, and exam-aligned tracks.':
        'ИИ-фабрикам нужны люди, которые умеют считать питание, охлаждать плотные стойки, вести сети кластера и держать обучение и инференс в работе. ASG Academy учит этим системам через ежедневную практику, схемы и треки под экзамены.',
      'The long-term aim is a common technical language for operators, cloud teams, universities, and public workforce programs. Learners should leave able to read a hall drawing, question a vendor claim, and sit a professional exam with a clear study record.':
        'Долгосрочная цель: общий технический язык для операторов, облачных команд, вузов и государственных программ. Выпускник должен читать чертёж зала, проверять заявления вендора и выходить на профессиональный экзамен с понятной историей учёбы.',
      'Founder and operator': 'Основатель и оператор',
      'Aidar Sabirov is Founder and CEO of ASG Compute Inc., a Delaware C-Corp. He operates ASG Academy as the education arm of that company. The academy publishes the courses, reference pages, and trainer used on this site.':
        'Aidar Sabirov: основатель и CEO ASG Compute Inc., корпорации штата Делавэр. Он ведёт ASG Academy как образовательное направление компании. Академия публикует курсы, справочные страницы и тренажёр этого сайта.',
      'Questions about institutional programs go to': 'Вопросы по институциональным программам:',
      'Editorial and curriculum methodology': 'Редакционная и учебная методология',
      'NVIDIA, AMD, and AI Factory tracks are written against public exam blueprints, vendor datasheets, and facility practice. Each track has a syllabus, lesson notes, diagrams, a question bank, and a final or practice exam.':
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
      'A lab companion for AI infrastructure courses, with diagrams, flashcards, and practice exams in English.':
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
    Articles: 'Artículos',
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
    'Open Web App': 'Abrir la app',
    Close: 'Cerrar',
    'Learn AI infrastructure and data centers.': 'Aprende infraestructura de IA y centros de datos.',
    'Short daily lessons on GPUs, cluster networks, power, cooling, and AI factory operations. Practice with live exams, flashcards, and architecture diagrams.':
      'Lecciones diarias cortas sobre GPU, redes de clúster, energía, refrigeración y operación de fábricas de IA. Practica con exámenes, tarjetas y diagramas.',
    'Open the app': 'Abrir la app',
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
    'Prepare operations, SRE, and systems engineers for NVIDIA and AMD certification exams with structured tracks, interactive hardware diagrams, and timed practice exams. Available in English, Spanish, and Russian.':
      'Prepara a ingenieros de operaciones, SRE y sistemas para los exámenes NVIDIA y AMD con rutas estructuradas, diagramas interactivos y exámenes de práctica cronometrados. Disponible en inglés, español, ruso y vietnamita.',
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
    'Inside the trainer': 'Dentro del entrenador',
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
    'Reference notes for racks, fabrics, and cooling.':
      'Notas de referencia sobre racks, redes y refrigeración.',
    Power: 'Energía',
    Networks: 'Redes',
    Cooling: 'Refrigeración',
    'Read guide': 'Leer guía',
    'Browse the reference hub': 'Abrir el centro de referencia',
    'PARTNERSHIPS & ECOSYSTEM': 'ALIANZAS Y ECOSISTEMA',
    'Partner with ASG Academy': 'Colabora con ASG Academy',
    'Discuss a partnership': 'Hablar de una alianza',
    'Independent education for AI infrastructure.': 'Educación independiente en infraestructura de IA.',
    'Mission': 'Misión',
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
    Articles: 'Bài viết',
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
    'Open Web App': 'Mở ứng dụng',
    Close: 'Đóng',
    'Learn AI infrastructure and data centers.': 'Học hạ tầng AI và trung tâm dữ liệu.',
    'Open the app': 'Mở ứng dụng',
    'Open in Telegram': 'Mở trong Telegram',
    'Learning tracks': 'Lộ trình học',
    'Start Track': 'Bắt đầu lộ trình',
    'FOR DATA CENTER & AI INFRASTRUCTURE TEAMS': 'DÀNH CHO NHÓM TRUNG TÂM DỮ LIỆU VÀ HẠ TẦNG AI',
    'Train your engineering team on real AI infrastructure':
      'Đào tạo đội ngũ kỹ sư trên hạ tầng AI thực tế',
    'Request team training': 'Yêu cầu đào tạo nhóm',
    'Explore team programs': 'Xem chương trình nhóm',
    Roadmap: 'Lộ trình sắp tới',
    'Inside the trainer': 'Trong ứng dụng luyện tập',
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
    'Mission': 'Sứ mệnh',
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

  UI.pt = {
      "Skip to content": "Ir para o conteúdo",
      "ASG Academy home": "Início da ASG Academy",
      "Tracks": "Trilhas",
      "Reference": "Referência",
      "Guides": "Guias",
      "Articles": "Artigos",
      "About": "Sobre",
      "Teams": "Equipes",
      "Open menu": "Abrir menu",
      "Close menu": "Fechar menu",
      "Switch to light theme": "Mudar para o tema claro",
      "Switch to dark theme": "Mudar para o tema escuro",
      "Language": "Idioma",
      "Start learning anywhere": "Comece a aprender em qualquer lugar",
      "Web App, Telegram, iOS.": "Web App, Telegram, iOS.",
      "Web App": "Aplicativo Web",
      "Telegram Mini App": "Telegram Mini App",
      "iOS App": "iOS App",
      "ASG Academy": "ASG Academy",
      "Reference hub": "Centro de referência",
      "Rack calculator": "Calculadora de rack",
      "MCP & agents": "MCP & agentes",
      "MCP and agents": "MCP e agentes",
      "Privacy": "Privacidade",
      "Terms": "Termos",
      "Refunds": "Reembolsos",
      "NVIDIA, AMD, and related trademarks are the property of their respective owners. Independent educational platform.": "NVIDIA, AMD e marcas relacionadas são propriedade de seus respectivos proprietários. Plataforma educacional independente.",
      "Team training, university pilots, and vendor partnerships:": "Treinamento em equipe, pilotos universitários e parcerias com fornecedores:",
      "iPhone and iPad study app": "iPhone e iPad aplicativo de estudo",
      "ASG Academy has a native iOS app with the same courses and progress as the web trainer. A public App Store listing is not linked from this site yet.": "ASG Academy tem um aplicativo nativo de iOS com os mesmos cursos e progresso que o web trainer. Um anúncio público de App Store ainda não está linkado a partir deste site.",
      "Use the Web App or Telegram Mini App now. For TestFlight access or a device rollout, write to": "Use o Web App ou Telegram Mini App agora. Para acesso TestFlight ou implantação de dispositivo, escreva em",
      "Open Web App": "Abrir o aplicativo",
      "Close": "Fechar",
      "Learn AI infrastructure and data centers.": "Aprenda infraestrutura de IA e data centers.",
      "Short daily lessons on GPUs, cluster networks, power, cooling, and AI factory operations. Practice with live exams, flashcards, and architecture diagrams.": "Breves lições diárias sobre GPUs, redes de cluster, energia, resfriamento e operações AI factory. Pratique com exames ao vivo, flashcards e diagramas de arquitetura.",
      "Open the app": "Abrir o aplicativo",
      "Open in Telegram": "Abrir no Telegram",
      "iOS app for iPhone and iPad. Public App Store listing is not linked yet.": "App iOS para iPhone e iPad. A página pública na App Store ainda não está vinculada.",
      "Learning tracks": "Trilhas de aprendizagem",
      "Eight tracks across ASG Compute, NVIDIA, AMD, and AI factories.": "Oito trilhos em ASG Compute, NVIDIA, AMD e AI factories.",
      "Start with foundations, then take the certification or facility path that matches the role.": "Comece com as fundações e depois siga o caminho de certificação ou instalação que combine com o papel.",
      "AI compute, accelerators, cluster networks, data center power and cooling, and how an AI factory is stood up.": "Computação de IA, aceleradores, redes de cluster, energia e resfriamento de data centers, e como um AI factory é montado.",
      "32 modules": "32 módulos",
      "~16 hours": "~16 horas",
      "Internal final test": "Teste final interno",
      "Start Track": "Começar trilha",
      "AI agents, MCP, Agent Cloud, machine payments, and the operating model around agent workloads.": "Agentes de IA, MCP, Agent Cloud, pagamentos por máquina e o modelo operacional em torno das cargas de trabalho dos agentes.",
      "35 modules": "35 módulos",
      "Site, building, power chain, cooling plant, cabling, fire protection, commissioning, and operations.": "Site, prédio, cadeia de energia, planta de resfriamento, cabeamento, proteção contra incêndio, comissionamento e operações.",
      "25 modules": "25 módulos",
      "~14 hours": "~14 horas",
      "Final test": "Teste final",
      "GPU rack density, 800 VDC and busway, liquid loops, AI hall layout, and day-2 factory operations.": "GPU densidade de rack, 800 VDC e rodadura de ônibus, loops de líquido, layout de salão de IA e operações de fábrica no segundo dia.",
      "16 modules": "16 módulos",
      "~10 hours": "~10 horas",
      "Factory practicum": "Estágio prático de fábrica",
      "Associate path: software stack, DGX systems, networking, and day-2 operations, with a 50-question practice exam.": "Caminho de associado: pilha de software, sistemas DGX, redes e operações do segundo dia, com um exame de prática de 50 questões.",
      "22 modules": "22 módulos",
      "~12 hours": "~12 horas",
      "50-question exam": "Exame de 50 questões",
      "Associate path: agents, data flywheels, inference, fine-tuning, NVIDIA AI Enterprise, and physical AI.": "Caminho associado: agentes, volantes de dados, inferência, fine-tuning, NVIDIA AI Enterprise e IA física.",
      "33 modules": "33 módulos",
      "60-question exam": "Exame de 60 questões",
      "ROCm stack, Instinct architecture, libraries, HIP porting, and profiling for AMD GPU work.": "ROCm stack, arquitetura Instinct, bibliotecas, portabilidade HIP e perfilamento para AMD GPU trabalho.",
      "23 modules": "23 módulos",
      "30-question practice exam": "Exame de prática com 30 questões",
      "Prep": "Preparação",
      "Multi-GPU RCCL, inference serving, multi-node networking, and fleet operations. Exam format is still being published.": "RCCL multi-GPU, serviço de inferência, rede multi-nó e operações de frota. O formato do exame ainda está sendo publicado.",
      "20 modules": "20 módulos",
      "Prep track": "Pista preparatória",
      "FOR DATA CENTER & AI INFRASTRUCTURE TEAMS": "PARA EQUIPES DE DATA CENTER E INFRAESTRUTURA DE IA",
      "Train your engineering team on real AI infrastructure": "Treine sua equipe de engenharia em infraestrutura real de IA",
      "Prepare operations, SRE, and systems engineers for NVIDIA and AMD certification exams with structured tracks, interactive hardware diagrams, and timed practice exams. Available in English, Spanish, and Russian.": "Prepare engenheiros de operações, SRE e sistemas para exames de certificação NVIDIA e AMD com trajetórias estruturadas, diagramas interativos de hardware e exames de prática cronometrados. Disponível em inglês, espanhol e russo.",
      "Request team training": "Solicitar treinamento em equipe",
      "Explore team programs": "Explore programas de equipe",
      "Team licenses for 10 to 100+ engineers": "Licenças de equipe para 10 a 100+ engenheiros",
      "Domain-level readiness visibility for engineering leads": "Visibilidade de prontidão em nível de domínio para leads de engenharia",
      "Optional custom modules aligned to your rack, power, cooling, and networking stack": "Módulos personalizados opcionais alinhados ao seu rack, alimentação, resfriamento e pilha de rede",
      "Roadmap": "Roteiro",
      "Upcoming certifications and modules.": "Certificações e módulos em breve.",
      "Associate tracks are live. Professional NVIDIA and AMD exams are the next published steps.": "As faixas associadas estão ao vivo. Exames NVIDIA e AMD são os próximos passos publicados.",
      "NVIDIA Professional": "NVIDIA Profissional",
      "AI Infrastructure, Operations, Networking, and Rack and Interconnect professional exams after NCA-AIIO.": "Exames profissionais de Infraestrutura de IA, Operações, Rede e Rack e Interconexão após NCA-AIIO.",
      "AMD 2027": "AMD 2027",
      "ROCm Certified Professional and Expert": "ROCm Profissional e Especialista Certificado",
      "Professional exam targeted for Q1 2027. Expert remains a later capstone. The prep track is already in the trainer.": "Exame profissional previsto para o primeiro trimestre de 2027. Expert continua sendo um projeto final posterior. A faixa de preparação já está no treinador.",
      "Generative AI": "IA generativa",
      "LLM, multimodal, and agentic professional paths that sit beside the current AMAD associate track.": "Caminhos profissionais de LLM, multimodais e agentes que ficam ao lado da atual trajetória de associado da AMAD.",
      "Inside the trainer": "Dentro do treinador",
      "See the factory, the exam, and the diagrams.": "Veja a fábrica, o exame e os diagramas.",
      "The web app is a working trainer: build the site, sit a timed exam, and inspect the architecture.": "O aplicativo web funciona como um treinador: construa o site, faça uma prova cronometrada e inspecione a arquitetura.",
      "Product preview": "Prévia do produto",
      "AI Factory Simulator": "Simulador de Fábrica de IA",
      "Live Exam & Flashcards": "Exame ao Vivo e Flashcards",
      "Architecture Diagrams": "Diagramas de arquitetura",
      "IT load": "Carga de TI",
      "Design PUE": "Design PUE",
      "NVL72 racks": "NVL72 prateleiras",
      "Online": "Online",
      "CDU loop A": "CDU loop A",
      "Place substations, halls, CDUs, and GPU rows. Lessons install equipment; missed reviews overheat the floor.": "Coloque subestações, salões, CDUs e GPU fileiras. As aulas instalam equipamentos; As avaliações não recebidas esquentam o chão.",
      "Open the simulator": "Abra o simulador",
      "Which NVIDIA library handles multi-GPU collective communication such as all-reduce?": "Qual NVIDIA biblioteca lida com comunicação coletiva multi-GPU, como a redução total?",
      "Timed practice exams, FSRS flashcards, and explanations after every miss. Questions stay in English, matching the real associate exams.": "Exames de prática cronometrados, flashcards FSRS e explicações após cada falha. As perguntas ficam em inglês, correspondendo aos exames reais de associado.",
      "Practice now": "Pratique agora",
      "Interactive drawings for NVL72 racks, leaf-spine fabrics, liquid loops, and power chains. Step through the process, then quiz yourself on each part.": "Desenhos interativos para racks de NVL72, tecidos com lomba de folhas, laças líquidas e correntes de energia. Passe pelo processo e depois faça um teste sobre cada parte.",
      "Browse diagrams": "Navegar por diagramas",
      "For teams & universities": "Para equipes e universidades",
      "Train operators, cloud teams, and the next cohort of engineers.": "Treine operadores, equipes de nuvem e a próxima turma de engenheiros.",
      "Use the same tracks for onboarding data center staff, cloud GPU teams, and technical university labs. Progress stays on the learner’s device or syncs through an ASG Academy account.": "Use as mesmas trilhas para integração de funcionários de data center, equipes de GPU em nuvem e laboratórios técnicos universitários. O progresso permanece no dispositivo do aprendiz ou sincroniza por meio de uma conta ASG Academy.",
      "Request Team Access": "Solicitar Acesso à Equipe",
      "Data center operators": "Operadores de data center",
      "Power, cooling, commissioning, and AI hall operations.": "Energia, resfriamento, comissionamento e operações de IA no salão.",
      "Cloud and GPU teams": "Equipes de nuvem e GPU",
      "Clusters, fabrics, schedulers, and inference platforms.": "Clusters, tecidos, escalonadores e plataformas de inferência.",
      "Technical universities": "Universidades técnicas",
      "A free lab companion for AI infrastructure courses.": "Um complemento de laboratório gratuito para cursos de infraestrutura de IA.",
      "Workforce and public programs": "Força de trabalho e programas públicos",
      "Shared tracks for career-switchers, agencies, and contractor cohorts.": "Trilhas compartilhadas para pessoas que estão mudando de carreira, agências e grupos de contratados.",
      "Reference notes for racks, fabrics, and cooling.": "Notas de referência sobre racks, redes e refrigeração.",
      "Public reference pages on GPUs, fabrics, and hall cooling. Each note leads into the interactive lessons.": "Páginas de referência públicas sobre GPUs, tecidos e resfriamento de salas. Cada nota conduz às lições interativas.",
      "Power": "Poder",
      "What a 120 kW GPU rack asks of the hall": "O que um rack de GPU de 120 kW exige do salão",
      "Density, busway, CDU sizing, and why air cooling stops being enough.": "Densidade, roda, dimensionamento CDU e por que o resfriamento a ar deixa de ser suficiente.",
      "Read guide": "Leia o guia",
      "Networks": "Redes",
      "NVLink, InfiniBand, and RoCE in one cluster": "NVLink, InfiniBand e RoCE em um único cluster",
      "Scale-up versus scale-out, rail mapping, and where NCCL traffic should run.": "Escala versus escala externa, mapeamento ferroviário e onde o tráfego da NCCL deve passar.",
      "Cooling": "Resfriamento",
      "Direct-to-chip loops and CDU design": "Loops diretos para chip e design CDU",
      "How heat leaves the GPU and returns through the facility water.": "Como o calor sai da GPU e retorna através da água da instalação.",
      "Browse the reference hub": "Navegue pelo hub de referência",
      "PARTNERSHIPS & ECOSYSTEM": "PARCERIAS & ECESISTEMA",
      "Partner with ASG Academy": "Faça parceria com ASG Academy",
      "We collaborate with hardware vendors, data center operators, universities, and workforce development programs to expand practical AI infrastructure training.": "Colaboramos com fornecedores de hardware, operadores de data centers, universidades e programas de desenvolvimento de força de trabalho para expandir o treinamento prático em infraestrutura de IA.",
      "Vendors & Cloud Providers": "Fornecedores e Provedores de Nuvem",
      "Co-branded certification tracks, technical curriculum alignment, and multilingual cohorts across LATAM and global markets.": "Trilhas de certificação co-branded, alinhamento de currículos técnicos e turmas multilíngues em mercados LATAM e global.",
      "Universities & Faculties": "Universidades e Faculdades",
      "One-semester pilots for CS and Data Center Engineering departments, plus joint educational grant applications.": "Pilotos de um semestre para os departamentos de CS e Engenharia de Data Center, além de solicitações conjuntas de bolsas educacionais.",
      "Data Center Operators": "Operadores de Data Center",
      "Structured onboarding and certification readiness for new-site operations and field engineering teams.": "Prontidão estruturada de integração e certificação para equipes de operações de novo local e engenharia de campo.",
      "Discuss a partnership": "Discutir uma parceria",
      "Independent education for AI infrastructure.": "Educação independente para infraestrutura de IA.",
      "ASG Academy trains the global workforce of AI infrastructure and GPU data center engineers, from students and career-switchers to working data center architects.": "ASG Academy treina a força de trabalho global de engenheiros de infraestrutura de IA e GPU de data centers, desde estudantes e pessoas que mudam de carreira até arquitetos de data center em atividade.",
      "Mission": "Missão",
      "AI factories need people who can size power, cool dense racks, run cluster fabrics, and keep training and inference online. ASG Academy exists to teach those systems with daily practice, diagrams, and exam-aligned tracks.": "AI factories preciso de pessoas que saibam dimensionar potência, resfriar racks densos, usar tecidos de cluster e manter treinamento e inferência online. ASG Academy existe para ensinar esses sistemas com prática diária, diagramas e trilhas alinhadas a exames.",
      "The long-term aim is a common technical language for operators, cloud teams, universities, and public workforce programs. Learners should leave able to read a hall drawing, question a vendor claim, and sit a professional exam with a clear study record.": "O objetivo de longo prazo é uma linguagem técnica comum para operadores, equipes de nuvem, universidades e programas públicos de força de trabalho. Os alunos devem sair de lá capazes de ler um desenho do salão, questionar uma reclamação de vendedor e fazer um exame profissional com um histórico de estudo limpo.",
      "Founder and operator": "Fundador e operador",
      "Aidar Sabirov is Founder and CEO of ASG Compute Inc., a Delaware C-Corp. He operates ASG Academy as the education arm of that company. The academy publishes the courses, reference pages, and trainer used on this site.": "Aidar Sabirov é fundador e CEO da ASG Compute Inc., uma C-Corp. de Delaware. Ele opera ASG Academy como o braço educacional dessa empresa. A academia publica os cursos, páginas de referência e o instrutor utilizados neste site.",
      "Questions about institutional programs go to": "As perguntas sobre programas institucionais vão para",
      "Editorial and curriculum methodology": "Metodologia editorial e curricular",
      "NVIDIA, AMD, and AI Factory tracks are written against public exam blueprints, vendor datasheets, and facility practice. Each track has a syllabus, lesson notes, diagrams, a question bank, and a final or practice exam.": "NVIDIA, AMD e as trilhas de AI Factory são escritas com base em projetos públicos de exames, fichas técnicas de fornecedores e práticas de instalações. Cada faixa possui um programa de curso, notas de aula, diagramas, banco de perguntas e um exame final ou exame de prática.",
      "Draft lessons are reviewed for technical accuracy, exam alignment, and operational realism before they ship. Specs that change with GPU generations are dated in the course notes and checked against current public documents. Independent data center courses use a final test rather than a vendor certificate.": "As lições preliminares são revisadas quanto à precisão técnica, alinhamento ao exame e realismo operacional antes de serem enviadas. Especificações que mudam com GPU geração são datadas nas notas do curso e verificadas com base em documentos públicos atuais. Cursos independentes de data center utilizam um teste final em vez de um certificado de fornecedor.",
      "When hardware, exam weights, or facility guidance change, the affected lessons, diagrams, and reference pages are updated together. Public reference pages sit beside the trainer so a claim can be checked without opening the app.": "Quando hardware, pesos de exame ou orientações da instalação mudam, as lições afetadas, diagramas e páginas de referência são atualizados em conjunto. Páginas de referência públicas ficam ao lado do treinador para que uma reclamação possa ser verificada sem abrir o aplicativo.",
      "Operator": "Operador",
      "Delaware C-Corp. Education platform: ASG Academy. Parent site: asgcompute.com.": "C-Corp. de Delaware. Plataforma educacional: ASG Academy. Site-mãe: asgcompute.com.",
      "Founder and CEO": "Fundador e CEO",
      "Team and campus programs": "Programas de equipe e campus",
      "LOW-FRICTION EVALUATION": "AVALIAÇÃO DE BAIXA FRICÇÃO",
      "Start with a 30-day team readiness pilot": "Comece com um piloto de prontidão de equipe de 30 dias",
      "Benchmark your engineers across core AI infrastructure domains (GPU architecture, high-speed networking, power, cooling, and cluster operations) before committing to an annual license. Your leads receive a baseline readiness summary by domain.": "Compare seus engenheiros em domínios centrais de infraestrutura de IA (arquitetura GPU, redes de alta velocidade, energia, resfriamento e operações de cluster) antes de se comprometer com uma licença anual. Seus leads recebem um resumo básico de prontidão por domínio.",
      "Request a 30-day pilot": "Solicite um piloto de 30 dias",
      "Operators": "Operadores",
      "Power, cooling, commissioning, and AI hall operations for technicians moving from enterprise halls to GPU density.": "Energia, resfriamento, comissionamento e operações de salão de IA para técnicos que se deslocam dos pavilhões empresariais para GPU densidade.",
      "Cloud": "Cloud",
      "Hyperscalers and neoclouds": "Hiperescaladores e neoclouds",
      "Clusters, fabrics, schedulers, and inference platforms for teams that run NVIDIA and AMD fleets.": "Clusters, fabrics, escalonadores e plataformas de inferência para equipes que operam frotas NVIDIA e AMD.",
      "Campus": "Campus",
      "Universities": "Universidades",
      "A lab companion for AI infrastructure courses, with diagrams, flashcards, and practice exams in English.": "Um complemento de laboratório para cursos de infraestrutura de IA, com diagramas, flashcards e exames de prática em inglês.",
      "Workforce": "Força de trabalho",
      "Workforce programs": "Programas para a força de trabalho",
      "Structured paths for career-switchers and public training cohorts entering data center and GPU operations roles.": "Caminhos estruturados para pessoas que mudam de carreira e coortes de treinamento público entrando em funções de data center e operações GPU.",
      "Government": "Governo",
      "Public sector cohorts": "Coortes do setor público",
      "The same curriculum for agencies and contractors that need a shared baseline on AI factory systems.": "O mesmo currículo para agências e contratantes que precisam de uma linha de referência compartilhada sobre AI factory sistemas.",
      "Partner onboarding": "Integração de parceiros",
      "ASG Compute Foundations and Agentic Foundations for partners, interns, and internal technical staff.": "ASG Compute Fundações e Fundações Agenticas para parceiros, estagiários e equipe técnica interna.",
      "Team inquiry": "Consulta da equipe",
      "Request team access": "Solicitar acesso à equipe",
      "Organization": "Organização",
      "Role": "Função",
      "Team size": "Tamanho da equipe",
      "Select": "Selecionar",
      "2 to 10": "2 a 10",
      "11 to 50": "11 a 50",
      "51 to 200": "51 a 200",
      "201 to 500": "201 a 500",
      "More than 500": "Mais de 500",
      "Work email": "Email de trabalho",
      "Target tracks": "Trilhas alvo",
      "Notes": "Notas",
      "Cohort start date, language, or procurement notes": "Data de início da turma, idioma ou notas de aquisição",
      "Send inquiry": "Enviar consulta",
      "Inquiry ready": "Consulta pronta",
      "Your team request is prepared.": "Sua solicitação de equipe está preparada.",
      "If your mail client did not open, send the summary below to": "Se seu cliente de e-mail não abriu, envie o resumo abaixo para",
      "Open email to ASG Academy": "Abra o e-mail para ASG Academy",
      "Direct contact": "Contato direto",
      "Founder and CEO, ASG Compute Inc. Write to": "Fundador e CEO, ASG Compute Inc. Escreva para",
      "for seats, campus labs, or a cohort start date.": "Para vagas, laboratórios do campus ou data de início da turma.",
      "Enter organization, role, team size, at least one track, and a work email.": "Insira organização, função, tamanho da equipe, pelo menos uma faixa e um e-mail de trabalho.",
      "Prepare operations, SRE, and systems engineers for NVIDIA and AMD certification exams with structured tracks, interactive hardware diagrams, and timed practice exams. Available in English, Spanish, Russian, Vietnamese, Portuguese, Arabic, and Indonesian.": "Prepare engenheiros de operações, SRE e sistemas para exames de certificação NVIDIA e AMD com trajetórias estruturadas, diagramas interativos de hardware e exames de prática cronometrados. Disponível em inglês, espanhol, russo, vietnamita, português, árabe e indonésio.",
  };

  UI.ar = {
      "Skip to content": "تخطي إلى المحتوى",
      "ASG Academy home": "الصفحة الرئيسية لـ ASG Academy",
      "Tracks": "المسارات",
      "Reference": "المرجع",
      "Guides": "الأدلة",
      "Articles": "المقالات",
      "About": "حول",
      "Teams": "الفرق",
      "Open menu": "افتح القائمة",
      "Close menu": "إغلاق القائمة",
      "Switch to light theme": "التبديل إلى ثيم الضوء",
      "Switch to dark theme": "التبديل إلى الثيم الداكن",
      "Language": "اللغة",
      "Start learning anywhere": "ابدأ التعلم من أي مكان",
      "Web App, Telegram, iOS.": "تطبيق الويب، Telegram، iOS.",
      "Web App": "تطبيق ويب",
      "Telegram Mini App": "Telegram Mini App",
      "iOS App": "تطبيق iOS",
      "ASG Academy": "ASG Academy",
      "Reference hub": "مركز المرجع",
      "Rack calculator": "حاسبة الرف",
      "MCP & agents": "MCP والوكلاء",
      "MCP and agents": "MCP والوكلاء",
      "Privacy": "الخصوصية",
      "Terms": "الشروط",
      "Refunds": "الاستردادات",
      "NVIDIA, AMD, and related trademarks are the property of their respective owners. Independent educational platform.": "العلامات التجارية NVIDIA و AMD والعلامات التجارية ذات الصلة هي ملك لأصحابها. منصة تعليمية مستقلة.",
      "Team training, university pilots, and vendor partnerships:": "تدريب الفرق، الطيارين الجامعيين، وشراكات الموردين:",
      "iPhone and iPad study app": "iPhone وتطبيق iPad الدراسة",
      "ASG Academy has a native iOS app with the same courses and progress as the web trainer. A public App Store listing is not linked from this site yet.": "ASG Academy لديه تطبيق iOS أصلي بنفس الدورات والتقدم مثل مدرب الويب. لم يتم ربط قائمة App Store عامة من هذا الموقع بعد.",
      "Use the Web App or Telegram Mini App now. For TestFlight access or a device rollout, write to": "استخدم تطبيق الويب أو Telegram Mini App الآن. للوصول إلى TestFlight أو نشر جهاز، اكتب إلى",
      "Open Web App": "افتح التطبيق",
      "Close": "إغلاق",
      "Learn AI infrastructure and data centers.": "تعلّم بنية الذكاء الاصطناعي ومراكز البيانات.",
      "Short daily lessons on GPUs, cluster networks, power, cooling, and AI factory operations. Practice with live exams, flashcards, and architecture diagrams.": "دروس يومية قصيرة عن GPUs، شبكات العنقود، الطاقة، التبريد، وعمليات AI factory. تدرب مع الامتحانات الحية، والبطاقات التعليمية، ومخططات البنية.",
      "Open the app": "افتح التطبيق",
      "Open in Telegram": "افتح في Telegram",
      "iOS app for iPhone and iPad. Public App Store listing is not linked yet.": "تطبيق iOS لأجهزة iPhone وiPad. قائمة App Store العامة غير مرتبطة بعد.",
      "Learning tracks": "مسارات التعلم",
      "Eight tracks across ASG Compute, NVIDIA, AMD, and AI factories.": "ثمانية مسارات عبر ASG Compute NVIDIA و AMD و AI factories.",
      "Start with foundations, then take the certification or facility path that matches the role.": "ابدأ بالأساس، ثم اختر مسار الشهادة أو المنشأة الذي يتناسب مع الدور.",
      "AI compute, accelerators, cluster networks, data center power and cooling, and how an AI factory is stood up.": "الحوسبة بالذكاء الاصطناعي، والمسرعات، وشبكات العنقود، وطاقة وتبريد مراكز البيانات، وكيفية تثبيت AI factory.",
      "32 modules": "32 وحدة",
      "~16 hours": "~16 ساعة",
      "Internal final test": "الاختبار النهائي الداخلي",
      "Start Track": "ابدأ المسار",
      "AI agents, MCP, Agent Cloud, machine payments, and the operating model around agent workloads.": "وكلاء الذكاء الاصطناعي، MCP، سحابة الوكلاء، مدفوعات الماكينة، ونموذج التشغيل حول أعباء عمل الوكلاء.",
      "35 modules": "35 وحدة",
      "Site, building, power chain, cooling plant, cabling, fire protection, commissioning, and operations.": "الموقع، المبنى، سلسلة الطاقة، محطة التبريد، الكابلات، الحماية من الحرائق، التشغيل والتشغيل.",
      "25 modules": "25 وحدة",
      "~14 hours": "~14 ساعة",
      "Final test": "الاختبار النهائي",
      "GPU rack density, 800 VDC and busway, liquid loops, AI hall layout, and day-2 factory operations.": "GPU كثافة الرفوف، 800 فولت تيار مستمر ومسار الحافلات، حلقات سائلة، تخطيط قاعات AI، وعمليات المصنع في اليوم الثاني.",
      "16 modules": "16 وحدة",
      "~10 hours": "~10 ساعات",
      "Factory practicum": "التدريب العملي في المصنع",
      "Associate path: software stack, DGX systems, networking, and day-2 operations, with a 50-question practice exam.": "مسار المشاركة: مجموعة البرمجيات، أنظمة DGX، الشبكات، وعمليات اليوم الثاني، مع اختبار تدريبي من 50 سؤالا.",
      "22 modules": "22 وحدة",
      "~12 hours": "~12 ساعة",
      "50-question exam": "امتحان مكون من 50 سؤالا",
      "Associate path: agents, data flywheels, inference, fine-tuning, NVIDIA AI Enterprise, and physical AI.": "مسار الارتباط: الوكلاء، دوامات البيانات، الاستنتاج، الضبط الدقيق، NVIDIA الذكاء الاصطناعي المؤسسي، والذكاء الاصطناعي الفيزيائي.",
      "33 modules": "33 وحدة",
      "60-question exam": "امتحان مكون من 60 سؤالا",
      "ROCm stack, Instinct architecture, libraries, HIP porting, and profiling for AMD GPU work.": "ROCm المكدس، وهندسة Instinct، والمكتبات، ونقل HIP، والتوصيف لأعمال AMD GPU.",
      "23 modules": "23 وحدة",
      "30-question practice exam": "اختبار تدريبي من 30 سؤالا",
      "Prep": "التحضير",
      "Multi-GPU RCCL, inference serving, multi-node networking, and fleet operations. Exam format is still being published.": "خدمات RCCL متعددة GPU، خدمة الاستدلال، شبكات متعددة العقد، وعمليات الأسطول. لا يزال تنسيق الامتحان قيد النشر.",
      "20 modules": "20 وحدة",
      "Prep track": "مسار التحضير",
      "FOR DATA CENTER & AI INFRASTRUCTURE TEAMS": "لفرق مراكز البيانات وبنية الذكاء الاصطناعي",
      "Train your engineering team on real AI infrastructure": "درب فريق الهندسة الخاص بك على بنية تحتية حقيقية للذكاء الاصطناعي",
      "Prepare operations, SRE, and systems engineers for NVIDIA and AMD certification exams with structured tracks, interactive hardware diagrams, and timed practice exams. Available in English, Spanish, and Russian.": "جهز مهندسي العمليات وSRE والأنظمة لامتحانات الشهادات NVIDIA و AMD باستخدام مسارات منظمة، ومخططات أجهزة تفاعلية، واختبارات تدريبية محددة بالوقت. متوفر باللغات الإنجليزية والإسبانية والروسية.",
      "Request team training": "طلب تدريب الفريق",
      "Explore team programs": "استكشف برامج الفريق",
      "Team licenses for 10 to 100+ engineers": "تراخيص الفرق ل 10 إلى 100+ مهندس",
      "Domain-level readiness visibility for engineering leads": "رؤية جاهزية على مستوى المجال لقادة الهندسة",
      "Optional custom modules aligned to your rack, power, cooling, and networking stack": "وحدات مخصصة اختيارية محاذاة مع الرف، الطاقة، التبريد، وحزمة الشبكة",
      "Roadmap": "خارطة الطريق",
      "Upcoming certifications and modules.": "الشهادات والوحدات القادمة.",
      "Associate tracks are live. Professional NVIDIA and AMD exams are the next published steps.": "المسارات الموسيقية المشتركة موجودة مباشرة. امتحانات NVIDIA المهنية وامتحانات AMD هي الخطوات التالية المنشورة.",
      "NVIDIA Professional": "NVIDIA محترف",
      "AI Infrastructure, Operations, Networking, and Rack and Interconnect professional exams after NCA-AIIO.": "الامتحانات المهنية في البنية التحتية والعمليات والشبكات في الذكاء الاصطناعي بعد NCA-AIIO.",
      "AMD 2027": "AMD 2027",
      "ROCm Certified Professional and Expert": "ROCm محترف معتمد وخبير",
      "Professional exam targeted for Q1 2027. Expert remains a later capstone. The prep track is already in the trainer.": "الامتحان المهني موجه للربع الأول من عام 2027. لا يزال خبير من المراحل النهائية لاحقا. مسار التحضير موجود بالفعل في جهاز التدريب.",
      "Generative AI": "الذكاء الاصطناعي التوليدي",
      "LLM, multimodal, and agentic professional paths that sit beside the current AMAD associate track.": "مسارات مهنية في ماجستير القانون (LLM)، متعددة الوسائط، والمسارات المهنية الوكلاء التي تقع بجانب مسار الزمالة الحالية في AMAD.",
      "Inside the trainer": "داخل المدرب",
      "See the factory, the exam, and the diagrams.": "انظر إلى المصنع، والامتحان، والمخططات.",
      "The web app is a working trainer: build the site, sit a timed exam, and inspect the architecture.": "تطبيق الويب هو مدرب عمل: ابن الموقع، اجتاز اختبارا محددا بالوقت، وفحص البنية المعمارية.",
      "Product preview": "معاينة المنتج",
      "AI Factory Simulator": "محاكي مصنع الذكاء الاصطناعي",
      "Live Exam & Flashcards": "الفحص المباشر والبطاقات التعليمية",
      "Architecture Diagrams": "مخططات العمارة",
      "IT load": "حمل IT",
      "Design PUE": "PUE التصميم",
      "NVL72 racks": "NVL72 رفوف",
      "Online": "عبر الإنترنت",
      "CDU loop A": "CDU الحلقة A",
      "Place substations, halls, CDUs, and GPU rows. Lessons install equipment; missed reviews overheat the floor.": "ضع المحطات الفرعية، القاعات، CDUs، والصفوف GPU. الدروس تركيب المعدات; التقييمات الفائتة تسبب ارتفاع حرارة الأرض.",
      "Open the simulator": "افتح المحاكي",
      "Which NVIDIA library handles multi-GPU collective communication such as all-reduce?": "أي مكتبة NVIDIA تتعامل مع التواصل الجماعي متعدد GPU مثل تقليل الجميع؟",
      "Timed practice exams, FSRS flashcards, and explanations after every miss. Questions stay in English, matching the real associate exams.": "اختبارات تدريبية محددة الوقت، بطاقات FSRS، وشرح بعد كل خطأ. الأسئلة تبقى باللغة الإنجليزية، وتتوافق مع امتحانات المساعدين الحقيقيين.",
      "Practice now": "مارس الآن",
      "Interactive drawings for NVL72 racks, leaf-spine fabrics, liquid loops, and power chains. Step through the process, then quiz yourself on each part.": "رسومات تفاعلية لرفوف NVL72، أقمشة ذات العمود الفقري الورق، حلقات السائل، وسلاسل الطاقة. اتبع العملية خطوة بخرة، ثم اختبر نفسك على كل جزء.",
      "Browse diagrams": "تصفح المخططات",
      "For teams & universities": "للفرق والجامعات",
      "Train operators, cloud teams, and the next cohort of engineers.": "درب المشغلين، وفرق السحابة، والدفعة التالية من المهندسين.",
      "Use the same tracks for onboarding data center staff, cloud GPU teams, and technical university labs. Progress stays on the learner’s device or syncs through an ASG Academy account.": "استخدم نفس المسارات لانضمام موظفي مراكز البيانات، وفرق GPU السحابة، ومختبرات الجامعات التقنية. يبقى التقدم على جهاز المتعلم أو يزامن عبر حساب ASG Academy.",
      "Request Team Access": "طلب وصول الفريق",
      "Data center operators": "مشغلو مراكز البيانات",
      "Power, cooling, commissioning, and AI hall operations.": "تشغيل قاعات الطاقة، والتبريد، والتشغيل، والذكاء الاصطناعي.",
      "Cloud and GPU teams": "فرق السحابة و GPU",
      "Clusters, fabrics, schedulers, and inference platforms.": "العناقيد والأقمشة والجدولة ومنصات الاستدلال.",
      "Technical universities": "الجامعات التقنية",
      "A free lab companion for AI infrastructure courses.": "مختبر مرافق مجاني لدورات البنية التحتية للذكاء الاصطناعي.",
      "Workforce and public programs": "القوى العاملة والبرامج العامة",
      "Shared tracks for career-switchers, agencies, and contractor cohorts.": "مسارات مشتركة لمن يغيرون وظائفهم، والوكالات، ومجموعات المقاولين.",
      "Reference notes for racks, fabrics, and cooling.": "ملاحظات مرجعية عن الخزائن والشبكات والتبريد.",
      "Public reference pages on GPUs, fabrics, and hall cooling. Each note leads into the interactive lessons.": "صفحات مرجعية عامة حول GPUs والأقمشة وتبريد القاعات. كل ملاحظة تقود إلى الدروس التفاعلية.",
      "Power": "الطاقة",
      "What a 120 kW GPU rack asks of the hall": "ما الذي يطلبه رف GPU بقوة 120 كيلوواط من القاعة",
      "Density, busway, CDU sizing, and why air cooling stops being enough.": "الكثافة، ممر الحافلات، CDU الحجم، ولماذا توقف التبريد عن كفاية.",
      "Read guide": "اقرأ الدليل",
      "Networks": "الشبكات",
      "NVLink, InfiniBand, and RoCE in one cluster": "NVLink، InfiniBand، وRoCE في مجموعة واحدة",
      "Scale-up versus scale-out, rail mapping, and where NCCL traffic should run.": "التوسع مقابل التوسع، رسم خرائط السكك الحديدية، وأين يجب أن تسير حركة NCCL.",
      "Cooling": "التبريد",
      "Direct-to-chip loops and CDU design": "حلقات مباشرة إلى الشريحة وتصميم CDU",
      "How heat leaves the GPU and returns through the facility water.": "كيف تخرج الحرارة من GPU وتعود عبر مياه المنشأة.",
      "Browse the reference hub": "تصفح مركز المراجع",
      "PARTNERSHIPS & ECOSYSTEM": "الشراكات والنظام البيئي",
      "Partner with ASG Academy": "الشراكة مع ASG Academy",
      "We collaborate with hardware vendors, data center operators, universities, and workforce development programs to expand practical AI infrastructure training.": "نتعاون مع بائعي الأجهزة، ومشغلي مراكز البيانات، والجامعات، وبرامج تطوير القوى العاملة لتوسيع التدريب العملي على البنية التحتية للذكاء الاصطناعي.",
      "Vendors & Cloud Providers": "البائعون ومزودو السحابة",
      "Co-branded certification tracks, technical curriculum alignment, and multilingual cohorts across LATAM and global markets.": "مسارات شهادات مشتركة العلامة التجارية، وتوافق المناهج التقنية، ومجموعات متعددة اللغات عبر LATAM والأسواق العالمية.",
      "Universities & Faculties": "الجامعات والكليات",
      "One-semester pilots for CS and Data Center Engineering departments, plus joint educational grant applications.": "تجارب فصل دراسي واحد لأقسام هندسة علوم الحاسوب ومراكز البيانات، بالإضافة إلى طلبات منح تعليمية مشتركة.",
      "Data Center Operators": "مشغلو مراكز البيانات",
      "Structured onboarding and certification readiness for new-site operations and field engineering teams.": "تجهيز منظم للانضمام والاعتماد لفرق العمليات والهندسة الميدانية في الموقع الجديد.",
      "Discuss a partnership": "ناقش شراكة",
      "Independent education for AI infrastructure.": "تعليم مستقل للبنية التحتية للذكاء الاصطناعي.",
      "ASG Academy trains the global workforce of AI infrastructure and GPU data center engineers, from students and career-switchers to working data center architects.": "ASG Academy يدرب القوى العاملة العالمية لمهندسي البنية التحتية للذكاء الاصطناعي ومراكز البيانات GPU، من الطلاب والمتغيرين للوظائف إلى مهندسي مراكز البيانات العاملين.",
      "Mission": "المهمة",
      "AI factories need people who can size power, cool dense racks, run cluster fabrics, and keep training and inference online. ASG Academy exists to teach those systems with daily practice, diagrams, and exam-aligned tracks.": "AI factories بحاجة إلى أشخاص يمكنهم قياس حجم الطاقة، وتبريد الرفوف الكثيفة، وتشغيل أقمشة العندود، والحفاظ على التدريب والاستدلال عبر الإنترنت. ASG Academy موجود لتعليم تلك الأنظمة من خلال التدريب اليومي، والرسوم البيانية، ومسارات متوافقة مع الامتحانات.",
      "The long-term aim is a common technical language for operators, cloud teams, universities, and public workforce programs. Learners should leave able to read a hall drawing, question a vendor claim, and sit a professional exam with a clear study record.": "الهدف طويل الأمد هو استخدام لغة تقنية مشتركة للمشغلين، وفرق السحابة، والجامعات، وبرامج القوى العاملة العامة. يجب على المتعلمين أن يكونوا قادرين على قراءة رسم القاعة، وطرح مطالبة البائع، وأداء اختبار مهني بسجل دراسي واضح.",
      "Founder and operator": "المؤسس والمشغل",
      "Aidar Sabirov is Founder and CEO of ASG Compute Inc., a Delaware C-Corp. He operates ASG Academy as the education arm of that company. The academy publishes the courses, reference pages, and trainer used on this site.": "عايدار صبيروف هو مؤسس ومدير تنفيذي لشركة ASG Compute Inc.، وهي شركة C-Corp في ديلاوير. يدير ASG Academy كذراع تعليمية لتلك الشركة. تنشر الأكاديمية الدورات وصفحات المراجع والمدربين المستخدمين على هذا الموقع.",
      "Questions about institutional programs go to": "الأسئلة حول البرامج المؤسسية تذهب إلى",
      "Editorial and curriculum methodology": "منهجية التحرير والمناهج",
      "NVIDIA, AMD, and AI Factory tracks are written against public exam blueprints, vendor datasheets, and facility practice. Each track has a syllabus, lesson notes, diagrams, a question bank, and a final or practice exam.": "تكتب مسارات NVIDIA و AMD وAI Factory بناء على مخططات الامتحانات العامة، وأوراق بيانات الموردين، وممارسات المنشأة. كل مسار يحتوي على منهج، وملاحظات دروس، ومخططات، وبنك أسئلة، وامتحان نهائي أو اختبار تدريبي.",
      "Draft lessons are reviewed for technical accuracy, exam alignment, and operational realism before they ship. Specs that change with GPU generations are dated in the course notes and checked against current public documents. Independent data center courses use a final test rather than a vendor certificate.": "تراجع دروس المسودة من حيث الدقة التقنية، ومحاذاة الامتحانات، والواقعية التشغيلية قبل الشحن. المواصفات التي تتغير مع GPU الأجيال يتم تأريخها في ملاحظات الدورة ويتم التحقق منها مقابل الوثائق العامة الحالية. دورات مراكز البيانات المستقلة تستخدم اختبارا نهائيا بدلا من شهادة المورد.",
      "When hardware, exam weights, or facility guidance change, the affected lessons, diagrams, and reference pages are updated together. Public reference pages sit beside the trainer so a claim can be checked without opening the app.": "عندما تتغير الأجهزة أو أوزان الامتحانات أو إرشادات المنشأة، يتم تحديث الدروس المتأثرة والمخططات وصفحات المراجع معا. صفحات المراجع العامة بجانب المدرب حتى يمكن التحقق من المطالبة دون فتح التطبيق.",
      "Operator": "المشغل",
      "Delaware C-Corp. Education platform: ASG Academy. Parent site: asgcompute.com.": "شركة ديلاوير سي-كورب. منصة التعليم: ASG Academy. الموقع الأم: asgcompute.com.",
      "Founder and CEO": "المؤسس والرئيس التنفيذي",
      "Team and campus programs": "برامج الفرق والحرم الجامعي",
      "LOW-FRICTION EVALUATION": "تقييم الاحتكاك المنخفض",
      "Start with a 30-day team readiness pilot": "ابدأ بطيار جاهزية الفريق لمدة 30 يوما",
      "Benchmark your engineers across core AI infrastructure domains (GPU architecture, high-speed networking, power, cooling, and cluster operations) before committing to an annual license. Your leads receive a baseline readiness summary by domain.": "قم بمقارنة المقارنة بين مهندسيك عبر مجالات البنية التحتية الأساسية للذكاء الاصطناعي (بنية GPU، الشبكات عالية السرعة، الطاقة، التبريد، وعمليات العنقود) قبل الالتزام بترخيص سنوي. يحصل العملاء المحتملين على ملخص جاهزية أساسي حسب النطاق.",
      "Request a 30-day pilot": "اطلب تجربة تجريبية لمدة 30 يوما",
      "Operators": "المشغلون",
      "Power, cooling, commissioning, and AI hall operations for technicians moving from enterprise halls to GPU density.": "تشغيل قاعات الطاقة والتبريد والتكليف والذكاء الاصطناعي للفنيين الذين ينتقلون من قاعات المؤسسة إلى GPU الكثافة.",
      "Cloud": "سحابة",
      "Hyperscalers and neoclouds": "الهيبرسكالرز والنيوكلاود",
      "Clusters, fabrics, schedulers, and inference platforms for teams that run NVIDIA and AMD fleets.": "العناقيد والأقمشة والجدولة ومنصات الاستنتاج للفرق التي تدير أساطيل NVIDIA و AMD.",
      "Campus": "الحرم الجامعي",
      "Universities": "الجامعات",
      "A lab companion for AI infrastructure courses, with diagrams, flashcards, and practice exams in English.": "مرافق مختبر لدورات البنية التحتية للذكاء الاصطناعي، مع مخططات وبطاقات تعليمية واختبارات تدريبية باللغة الإنجليزية.",
      "Workforce": "القوى العاملة",
      "Workforce programs": "برامج القوى العاملة",
      "Structured paths for career-switchers and public training cohorts entering data center and GPU operations roles.": "مسارات منظمة لمن يبدلون الوظائف ومجموعات التدريب العامة التي تدخل أدوار مراكز البيانات وعمليات GPU.",
      "Government": "الحكومة",
      "Public sector cohorts": "فئات القطاع العام",
      "The same curriculum for agencies and contractors that need a shared baseline on AI factory systems.": "نفس المنهج للوكالات والمقاولين الذين يحتاجون إلى أساس مشترك لأنظمة AI factory.",
      "Partner onboarding": "انضمام الشركاء",
      "ASG Compute Foundations and Agentic Foundations for partners, interns, and internal technical staff.": "ASG Compute الأسس والوكلاء للشركاء، والمتدربين، والطاقم الفني الداخلي.",
      "Team inquiry": "استفسار الفريق",
      "Request team access": "طلب وصول الفريق",
      "Organization": "التنظيم",
      "Role": "الدور",
      "Team size": "حجم الفريق",
      "Select": "اختر",
      "2 to 10": "من 2 إلى 10",
      "11 to 50": "من 11 إلى 50",
      "51 to 200": "من 51 إلى 200",
      "201 to 500": "من 201 إلى 500",
      "More than 500": "أكثر من 500",
      "Work email": "البريد الإلكتروني للعمل",
      "Target tracks": "مسارات الهدف",
      "Notes": "ملاحظات",
      "Cohort start date, language, or procurement notes": "تاريخ بدء الدفعة، اللغة، أو ملاحظات الشراء",
      "Send inquiry": "أرسل استفسارا",
      "Inquiry ready": "جاهز للاستفسار",
      "Your team request is prepared.": "طلب فريقك جاهز.",
      "If your mail client did not open, send the summary below to": "إذا لم يفتح عميل البريد الخاص بك، أرسل الملخص أدناه إلى",
      "Open email to ASG Academy": "فتح البريد الإلكتروني إلى ASG Academy",
      "Direct contact": "الاتصال المباشر",
      "Founder and CEO, ASG Compute Inc. Write to": "المؤسس والرئيس التنفيذي، ASG Compute Inc. الكتابة إلى",
      "for seats, campus labs, or a cohort start date.": "للمقاعد، أو مختبرات الحرم الجامعي، أو تاريخ بدء الدفعة.",
      "Enter organization, role, team size, at least one track, and a work email.": "أدخل المنظمة، الدور، حجم الفريق، مسارا واحدا على الأقل، ورسالة بريد إلكتروني للعمل.",
      "Prepare operations, SRE, and systems engineers for NVIDIA and AMD certification exams with structured tracks, interactive hardware diagrams, and timed practice exams. Available in English, Spanish, Russian, Vietnamese, Portuguese, Arabic, and Indonesian.": "جهز مهندسي العمليات وSRE والأنظمة لامتحانات الشهادات NVIDIA و AMD باستخدام مسارات منظمة، ومخططات أجهزة تفاعلية، واختبارات تدريبية محددة بالوقت. متوفر باللغات الإنجليزية، الإسبانية، الروسية، الفيتنامية، البرتغالية، العربية، والإندونيسية.",
  };

  UI.id = {
      "Skip to content": "Lewati ke konten",
      "ASG Academy home": "Beranda ASG Academy",
      "Tracks": "Jalur",
      "Reference": "Referensi",
      "Guides": "Panduan",
      "Articles": "Artikel",
      "About": "Tentang",
      "Teams": "Tim",
      "Open menu": "Buka menu",
      "Close menu": "Tutup menu",
      "Switch to light theme": "Beralih ke tema cahaya",
      "Switch to dark theme": "Beralih ke tema gelap",
      "Language": "Bahasa",
      "Start learning anywhere": "Mulailah belajar di mana saja",
      "Web App, Telegram, iOS.": "Aplikasi web, Telegram, iOS.",
      "Web App": "Aplikasi Web",
      "Telegram Mini App": "Telegram Mini App",
      "iOS App": "iOS Aplikasi",
      "ASG Academy": "ASG Academy",
      "Reference hub": "Pusat referensi",
      "Rack calculator": "Kalkulator rak",
      "MCP & agents": "MCP & agen",
      "MCP and agents": "MCP dan agen",
      "Privacy": "Privasi",
      "Terms": "Ketentuan",
      "Refunds": "Pengembalian dana",
      "NVIDIA, AMD, and related trademarks are the property of their respective owners. Independent educational platform.": "NVIDIA, AMD, dan merek dagang terkait adalah milik pemiliknya masing-masing. Platform pendidikan independen.",
      "Team training, university pilots, and vendor partnerships:": "Pelatihan tim, pilot universitas, dan kemitraan vendor:",
      "iPhone and iPad study app": "Aplikasi belajar iPhone dan iPad",
      "ASG Academy has a native iOS app with the same courses and progress as the web trainer. A public App Store listing is not linked from this site yet.": "ASG Academy memiliki aplikasi iOS asli dengan kursus dan kemajuan yang sama seperti pelatih web. Daftar App Store publik belum ditautkan dari situs ini.",
      "Use the Web App or Telegram Mini App now. For TestFlight access or a device rollout, write to": "Gunakan Web App atau Telegram Mini App sekarang. Untuk akses TestFlight atau peluncuran perangkat, tulis ke",
      "Open Web App": "Buka aplikasi",
      "Close": "Tutup",
      "Learn AI infrastructure and data centers.": "Pelajari infrastruktur AI dan pusat data.",
      "Short daily lessons on GPUs, cluster networks, power, cooling, and AI factory operations. Practice with live exams, flashcards, and architecture diagrams.": "Pelajaran singkat harian tentang GPUs, jaringan klaster, daya, pendinginan, dan operasi AI factory. Latihlah dengan ujian langsung, kartu flash, dan diagram arsitektur.",
      "Open the app": "Buka aplikasi",
      "Open in Telegram": "Buka di Telegram",
      "iOS app for iPhone and iPad. Public App Store listing is not linked yet.": "Aplikasi iOS untuk iPhone dan iPad. Daftar publik App Store belum terhubung.",
      "Learning tracks": "Jalur pembelajaran",
      "Eight tracks across ASG Compute, NVIDIA, AMD, and AI factories.": "Delapan jalur di ASG Compute, NVIDIA, AMD, dan AI factories.",
      "Start with foundations, then take the certification or facility path that matches the role.": "Mulailah dengan foundations, lalu ambil jalur sertifikasi atau fasilitas yang sesuai dengan peran tersebut.",
      "AI compute, accelerators, cluster networks, data center power and cooling, and how an AI factory is stood up.": "Komputasi AI, akselerator, jaringan klaster, daya dan pendinginan pusat data, serta bagaimana sebuah AI factory didirikan.",
      "32 modules": "32 modul",
      "~16 hours": "~16 jam",
      "Internal final test": "Tes akhir internal",
      "Start Track": "Mulai jalur",
      "AI agents, MCP, Agent Cloud, machine payments, and the operating model around agent workloads.": "Agen AI, MCP, Agent Cloud, pembayaran mesin, dan model operasional seputar beban kerja agen.",
      "35 modules": "35 modul",
      "Site, building, power chain, cooling plant, cabling, fire protection, commissioning, and operations.": "Lokasi, bangunan, rantai daya, pabrik pendingin, kabel, perlindungan kebakaran, commissioning, dan operasional.",
      "25 modules": "25 modul",
      "~14 hours": "~14 jam",
      "Final test": "Tes akhir",
      "GPU rack density, 800 VDC and busway, liquid loops, AI hall layout, and day-2 factory operations.": "GPU kepadatan rak, 800 VDC dan busway, loop cairan, tata letak aula AI, dan operasi pabrik hari ke-2.",
      "16 modules": "16 modul",
      "~10 hours": "~10 jam",
      "Factory practicum": "Praktikum pabrik",
      "Associate path: software stack, DGX systems, networking, and day-2 operations, with a 50-question practice exam.": "Jalur asosiasi: tumpukan perangkat lunak, sistem DGX, jaringan, dan operasi hari-2, dengan ujian latihan 50 pertanyaan.",
      "22 modules": "22 modul",
      "~12 hours": "~12 jam",
      "50-question exam": "Ujian 50 soal",
      "Associate path: agents, data flywheels, inference, fine-tuning, NVIDIA AI Enterprise, and physical AI.": "Jalur asosiasi: agen, roda gila data, inferensi, penyempurnaan, NVIDIA AI Enterprise, dan AI fisik.",
      "33 modules": "33 modul",
      "60-question exam": "Ujian 60 soal",
      "ROCm stack, Instinct architecture, libraries, HIP porting, and profiling for AMD GPU work.": "ROCm stack, arsitektur Instinct, pustaka, porting HIP, dan profiling untuk pekerjaan AMD GPU.",
      "23 modules": "23 modul",
      "30-question practice exam": "Ujian latihan 30 soal",
      "Prep": "Persiapan",
      "Multi-GPU RCCL, inference serving, multi-node networking, and fleet operations. Exam format is still being published.": "RCCL multi-GPU, layanan inferensi, jaringan multi-node, dan operasi armada. Format ujian masih dipublikasikan.",
      "20 modules": "20 modul",
      "Prep track": "Jalur persiapan",
      "FOR DATA CENTER & AI INFRASTRUCTURE TEAMS": "UNTUK TIM INFRASTRUKTUR PUSAT DATA & AI",
      "Train your engineering team on real AI infrastructure": "Latih tim engineering Anda tentang infrastruktur AI yang nyata",
      "Prepare operations, SRE, and systems engineers for NVIDIA and AMD certification exams with structured tracks, interactive hardware diagrams, and timed practice exams. Available in English, Spanish, and Russian.": "Persiapkan insinyur operasi, SRE, dan sistem untuk ujian sertifikasi NVIDIA dan AMD dengan jalur terstruktur, diagram perangkat keras interaktif, dan ujian latihan dengan waktu terbatas. Tersedia dalam bahasa Inggris, Spanyol, dan Rusia.",
      "Request team training": "Minta pelatihan tim",
      "Explore team programs": "Jelajahi program tim",
      "Team licenses for 10 to 100+ engineers": "Lisensi tim untuk 10 hingga 100+ insinyur",
      "Domain-level readiness visibility for engineering leads": "Visibilitas kesiapan tingkat domain untuk prospek engineering",
      "Optional custom modules aligned to your rack, power, cooling, and networking stack": "Modul kustom opsional yang diselaraskan dengan rak, daya, pendinginan, dan tumpukan jaringan Anda",
      "Roadmap": "Peta Jalan",
      "Upcoming certifications and modules.": "Sertifikasi dan modul yang akan datang.",
      "Associate tracks are live. Professional NVIDIA and AMD exams are the next published steps.": "Track asosiasi sedang aktif. Ujian NVIDIA dan AMD profesional adalah langkah berikutnya yang dipublikasikan.",
      "NVIDIA Professional": "NVIDIA Profesional",
      "AI Infrastructure, Operations, Networking, and Rack and Interconnect professional exams after NCA-AIIO.": "Ujian profesional AI Infrastruktur, Operasi, Jaringan, dan Rak dan Interkoneksi setelah NCA-AIIO.",
      "AMD 2027": "AMD 2027",
      "ROCm Certified Professional and Expert": "ROCm Profesional dan Ahli Bersertifikat",
      "Professional exam targeted for Q1 2027. Expert remains a later capstone. The prep track is already in the trainer.": "Ujian profesional ditargetkan untuk kuartal pertama tahun 2027. Expert tetap menjadi puncak yang lebih baru. Jalur persiapan sudah ada di trainer.",
      "Generative AI": "AI Generatif",
      "LLM, multimodal, and agentic professional paths that sit beside the current AMAD associate track.": "Jalur profesional LLM, multimodal, dan agen yang berada di samping jalur associate AMAD saat ini.",
      "Inside the trainer": "Di dalam pelatih",
      "See the factory, the exam, and the diagrams.": "Lihat pabrik, ujian, dan diagramnya.",
      "The web app is a working trainer: build the site, sit a timed exam, and inspect the architecture.": "Aplikasi web adalah pelatih yang berfungsi: membangun situs, mengikuti ujian dengan waktu tertentu, dan memeriksa arsitekturnya.",
      "Product preview": "Pratinjau produk",
      "AI Factory Simulator": "Simulator Pabrik AI",
      "Live Exam & Flashcards": "Ujian Langsung & Kartu Flash",
      "Architecture Diagrams": "Diagram Arsitektur",
      "IT load": "Beban IT",
      "Design PUE": "Desain PUE",
      "NVL72 racks": "NVL72 rak",
      "Online": "Online",
      "CDU loop A": "CDU loop A",
      "Place substations, halls, CDUs, and GPU rows. Lessons install equipment; missed reviews overheat the floor.": "Tempatkan gardu induk, aula, CDU, dan baris GPU. Pelajaran memasang peralatan; Ulasan yang terlewat membuat lantai terlalu panas.",
      "Open the simulator": "Buka simulator",
      "Which NVIDIA library handles multi-GPU collective communication such as all-reduce?": "Perpustakaan NVIDIA mana yang menangani komunikasi kolektif multi-GPU seperti all-reduce?",
      "Timed practice exams, FSRS flashcards, and explanations after every miss. Questions stay in English, matching the real associate exams.": "Ujian latihan yang teratur, kartu flash FSRS, dan penjelasan setelah setiap kali gagal. Soal tetap dalam bahasa Inggris, sesuai dengan ujian associate yang sebenarnya.",
      "Practice now": "Latihan sekarang",
      "Interactive drawings for NVL72 racks, leaf-spine fabrics, liquid loops, and power chains. Step through the process, then quiz yourself on each part.": "Gambar interaktif untuk rak NVL72, kain tulang daun, loop cairan, dan rantai daya. Langkahi prosesnya, lalu uji diri sendiri di setiap bagian.",
      "Browse diagrams": "Jelajahi diagram",
      "For teams & universities": "Untuk tim & universitas",
      "Train operators, cloud teams, and the next cohort of engineers.": "Melatih operator, tim cloud, dan angkatan insinyur berikutnya.",
      "Use the same tracks for onboarding data center staff, cloud GPU teams, and technical university labs. Progress stays on the learner’s device or syncs through an ASG Academy account.": "Gunakan jalur yang sama untuk onboarding staf pusat data, tim GPU cloud, dan laboratorium universitas teknis. Kemajuan tetap berada di perangkat peserta atau disinkronkan melalui akun ASG Academy.",
      "Request Team Access": "Minta Akses Tim",
      "Data center operators": "Operator pusat data",
      "Power, cooling, commissioning, and AI hall operations.": "Operasinya di ruang daya, pendinginan, komisioning, dan AI.",
      "Cloud and GPU teams": "Tim cloud dan GPU",
      "Clusters, fabrics, schedulers, and inference platforms.": "Klaster, fabrik, penjadwal, dan platform inferensi.",
      "Technical universities": "Universitas teknik",
      "A free lab companion for AI infrastructure courses.": "Pendamping lab gratis untuk kursus infrastruktur AI.",
      "Workforce and public programs": "Program tenaga kerja dan publik",
      "Shared tracks for career-switchers, agencies, and contractor cohorts.": "Jalur bersama untuk pengalih karier, agensi, dan kelompok kontraktor.",
      "Reference notes for racks, fabrics, and cooling.": "Catatan referensi untuk rak, fabric, dan pendinginan.",
      "Public reference pages on GPUs, fabrics, and hall cooling. Each note leads into the interactive lessons.": "Halaman referensi publik tentang GPUs, kain, dan pendinginan aula. Setiap nada mengarah ke pelajaran interaktif.",
      "Power": "Kekuatan",
      "What a 120 kW GPU rack asks of the hall": "Rak GPU 120 kW yang diminta dari aula",
      "Density, busway, CDU sizing, and why air cooling stops being enough.": "Kepadatan, busway, ukuran CDU, dan mengapa pendinginan udara tidak lagi cukup.",
      "Read guide": "Baca panduan",
      "Networks": "Jaringan",
      "NVLink, InfiniBand, and RoCE in one cluster": "NVLink, InfiniBand, dan RoCE dalam satu klaster",
      "Scale-up versus scale-out, rail mapping, and where NCCL traffic should run.": "Skala besar versus skala keluar, pemetaan kereta, dan lokasi lalu lintas NCCL harus berjalan.",
      "Cooling": "Pendinginan",
      "Direct-to-chip loops and CDU design": "Loop langsung ke chip dan desain CDU",
      "How heat leaves the GPU and returns through the facility water.": "Bagaimana panas meninggalkan GPU dan kembali melalui air fasilitas.",
      "Browse the reference hub": "Jelajahi hub referensi",
      "PARTNERSHIPS & ECOSYSTEM": "KEMITRAAN & EKOSISTEM",
      "Partner with ASG Academy": "Bermitra dengan ASG Academy",
      "We collaborate with hardware vendors, data center operators, universities, and workforce development programs to expand practical AI infrastructure training.": "Kami berkolaborasi dengan vendor perangkat keras, operator pusat data, universitas, dan program pengembangan tenaga kerja untuk memperluas pelatihan infrastruktur AI yang praktis.",
      "Vendors & Cloud Providers": "Vendor & Penyedia Cloud",
      "Co-branded certification tracks, technical curriculum alignment, and multilingual cohorts across LATAM and global markets.": "Jalur sertifikasi co-branded, penyesuaian kurikulum teknis, dan kohort multibahasa di LATAM dan pasar global.",
      "Universities & Faculties": "Universitas & Fakultas",
      "One-semester pilots for CS and Data Center Engineering departments, plus joint educational grant applications.": "Pilot satu semester untuk departemen CS dan Teknik Data Center, ditambah aplikasi hibah pendidikan bersama.",
      "Data Center Operators": "Operator Pusat Data",
      "Structured onboarding and certification readiness for new-site operations and field engineering teams.": "Orientasi terstruktur dan kesiapan sertifikasi untuk tim operasi dan teknik lapangan di lokasi baru.",
      "Discuss a partnership": "Diskusikan kemitraan",
      "Independent education for AI infrastructure.": "Pendidikan mandiri untuk infrastruktur AI.",
      "ASG Academy trains the global workforce of AI infrastructure and GPU data center engineers, from students and career-switchers to working data center architects.": "ASG Academy melatih tenaga kerja global insinyur infrastruktur AI dan GPU pusat data, mulai dari mahasiswa dan pengalih karier hingga arsitek pusat data yang bekerja.",
      "Mission": "Misi",
      "AI factories need people who can size power, cool dense racks, run cluster fabrics, and keep training and inference online. ASG Academy exists to teach those systems with daily practice, diagrams, and exam-aligned tracks.": "AI factories membutuhkan orang yang bisa mengukur daya, mendinginkan rak padat, menjalankan kain klaster, serta menjaga pelatihan dan inferensi tetap online. ASG Academy ada untuk mengajarkan sistem-sistem tersebut dengan latihan harian, diagram, dan jalur yang selaras dengan ujian.",
      "The long-term aim is a common technical language for operators, cloud teams, universities, and public workforce programs. Learners should leave able to read a hall drawing, question a vendor claim, and sit a professional exam with a clear study record.": "Tujuan jangka panjangnya adalah bahasa teknis umum untuk operator, tim cloud, universitas, dan program tenaga kerja publik. Peserta diminta untuk membaca gambar aula, mempertanyakan klaim vendor, dan mengikuti ujian profesional dengan catatan belajar yang jelas.",
      "Founder and operator": "Pendiri dan operator",
      "Aidar Sabirov is Founder and CEO of ASG Compute Inc., a Delaware C-Corp. He operates ASG Academy as the education arm of that company. The academy publishes the courses, reference pages, and trainer used on this site.": "Aidar Sabirov adalah Pendiri dan CEO ASG Compute Inc., sebuah perusahaan C-Corp di Delaware. Ia mengoperasikan ASG Academy sebagai cabang pendidikan dari perusahaan tersebut. Akademi mempublikasikan kursus, halaman referensi, dan pelatih yang digunakan di situs ini.",
      "Questions about institutional programs go to": "Pertanyaan tentang program institusional dapat diakses ke",
      "Editorial and curriculum methodology": "Metodologi editorial dan kurikulum",
      "NVIDIA, AMD, and AI Factory tracks are written against public exam blueprints, vendor datasheets, and facility practice. Each track has a syllabus, lesson notes, diagrams, a question bank, and a final or practice exam.": "Jalur NVIDIA, AMD, dan AI Factory ditulis berdasarkan cetak biru ujian publik, lembar data vendor, dan praktik fasilitas. Setiap jalur memiliki silabus, catatan pelajaran, diagram, bank soal, dan ujian akhir atau ujian latihan.",
      "Draft lessons are reviewed for technical accuracy, exam alignment, and operational realism before they ship. Specs that change with GPU generations are dated in the course notes and checked against current public documents. Independent data center courses use a final test rather than a vendor certificate.": "Pelajaran draf ditinjau untuk akurasi teknis, penyelarasan ujian, dan realisme operasional sebelum dikirimkan. Spesifikasi yang berubah seiring GPU generasi akan bertanggal di catatan kursus dan diperiksa terhadap dokumen publik terkini. Kursus data center independen menggunakan ujian akhir, bukan sertifikat vendor.",
      "When hardware, exam weights, or facility guidance change, the affected lessons, diagrams, and reference pages are updated together. Public reference pages sit beside the trainer so a claim can be checked without opening the app.": "Ketika perangkat keras, berat ujian, atau panduan fasilitas berubah, pelajaran, diagram, dan halaman referensi yang terdampak diperbarui bersamaan. Halaman referensi publik berada di samping pelatih sehingga klaim dapat diperiksa tanpa membuka aplikasi.",
      "Operator": "Operator",
      "Delaware C-Corp. Education platform: ASG Academy. Parent site: asgcompute.com.": "Delaware C-Corp. Platform pendidikan: ASG Academy. Situs induk: asgcompute.com.",
      "Founder and CEO": "Pendiri dan CEO",
      "Team and campus programs": "Program tim dan kampus",
      "LOW-FRICTION EVALUATION": "EVALUASI DENGAN GESEKAN RENDAH",
      "Start with a 30-day team readiness pilot": "Mulailah dengan pilot kesiapan tim selama 30 hari",
      "Benchmark your engineers across core AI infrastructure domains (GPU architecture, high-speed networking, power, cooling, and cluster operations) before committing to an annual license. Your leads receive a baseline readiness summary by domain.": "Bandingkan insinyur Anda di seluruh domain infrastruktur AI inti (arsitektur GPU, jaringan berkecepatan tinggi, daya, pendinginan, dan operasi klaster) sebelum berkomitmen pada lisensi tahunan. Prospek Anda menerima ringkasan kesiapan dasar berdasarkan domain.",
      "Request a 30-day pilot": "Minta pilot 30 hari",
      "Operators": "Operator",
      "Power, cooling, commissioning, and AI hall operations for technicians moving from enterprise halls to GPU density.": "Operasian daya, pendinginan, commissioning, dan AI hall untuk teknisi yang berpindah dari enterprise hall ke GPU density.",
      "Cloud": "Cloud",
      "Hyperscalers and neoclouds": "Hyperscaler dan neocloud",
      "Clusters, fabrics, schedulers, and inference platforms for teams that run NVIDIA and AMD fleets.": "Klaster, fabrik, penjadwal, dan platform inferensi untuk tim yang menjalankan armada NVIDIA dan AMD.",
      "Campus": "Kampus",
      "Universities": "Universitas",
      "A lab companion for AI infrastructure courses, with diagrams, flashcards, and practice exams in English.": "Sebuah pendamping laboratorium untuk mata kuliah infrastruktur AI, dengan diagram, kartu flash, dan ujian latihan dalam bahasa Inggris.",
      "Workforce": "Tenaga kerja",
      "Workforce programs": "Program tenaga kerja",
      "Structured paths for career-switchers and public training cohorts entering data center and GPU operations roles.": "Jalur terstruktur untuk pengalih karier dan kelompok pelatihan publik yang memasuki peran pusat data dan operasi GPU.",
      "Government": "Pemerintahan",
      "Public sector cohorts": "Kohort sektor publik",
      "The same curriculum for agencies and contractors that need a shared baseline on AI factory systems.": "Kurikulum yang sama untuk lembaga dan kontraktor yang membutuhkan dasar bersama tentang sistem AI factory.",
      "Partner onboarding": "Onboarding Mitra",
      "ASG Compute Foundations and Agentic Foundations for partners, interns, and internal technical staff.": "ASG Compute Foundations dan Yayasan Agentic untuk mitra, magang, dan staf teknis internal.",
      "Team inquiry": "Penyelidikan tim",
      "Request team access": "Minta akses tim",
      "Organization": "Organisasi",
      "Role": "Peran",
      "Team size": "Ukuran tim",
      "Select": "Pilih",
      "2 to 10": "2 sampai 10",
      "11 to 50": "11 sampai 50",
      "51 to 200": "51 sampai 200",
      "201 to 500": "201 sampai 500",
      "More than 500": "Lebih dari 500",
      "Work email": "Email kerja",
      "Target tracks": "Jejak target",
      "Notes": "Catatan",
      "Cohort start date, language, or procurement notes": "Tanggal mulai kohort, bahasa, atau catatan pengadaan",
      "Send inquiry": "Kirim permintaan",
      "Inquiry ready": "Siap untuk permintaan",
      "Your team request is prepared.": "Permintaan tim Anda sudah disiapkan.",
      "If your mail client did not open, send the summary below to": "Jika klien email Anda tidak terbuka, kirimkan ringkasan di bawah ini ke",
      "Open email to ASG Academy": "Buka email ke ASG Academy",
      "Direct contact": "Kontak langsung",
      "Founder and CEO, ASG Compute Inc. Write to": "Pendiri dan CEO, ASG Compute Inc. Tulis kepada",
      "for seats, campus labs, or a cohort start date.": "untuk kursi, lab kampus, atau tanggal mulai kohort.",
      "Enter organization, role, team size, at least one track, and a work email.": "Masukkan organisasi, peran, ukuran tim, setidaknya satu jalur, dan email kerja.",
      "Prepare operations, SRE, and systems engineers for NVIDIA and AMD certification exams with structured tracks, interactive hardware diagrams, and timed practice exams. Available in English, Spanish, Russian, Vietnamese, Portuguese, Arabic, and Indonesian.": "Persiapkan insinyur operasi, SRE, dan sistem untuk ujian sertifikasi NVIDIA dan AMD dengan jalur terstruktur, diagram perangkat keras interaktif, dan ujian latihan dengan waktu terbatas. Tersedia dalam bahasa Inggris, Spanyol, Rusia, Vietnam, Portugis, Arab, dan Indonesia.",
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
  const academyCopy = [
  [
    "How AI infrastructure works",
    "Как устроена инфраструктура ИИ",
    "Cómo funciona la infraestructura de IA",
    "Cách hạ tầng AI hoạt động",
    "Como funciona a infraestrutura de IA",
    "كيف تعمل بنية الذكاء الاصطناعي",
    "Cara kerja infrastruktur AI"
  ],
  [
    "Learn to run GPU clusters, size cooling systems and deploy AI models.",
    "Научитесь управлять GPU-кластерами, рассчитывать охлаждение и развёртывать модели ИИ.",
    "Aprende a operar clústeres de GPU, dimensionar la refrigeración y desplegar modelos de IA.",
    "Học cách vận hành cụm GPU, tính công suất làm mát và triển khai mô hình AI.",
    "Aprenda a operar clusters de GPU, dimensionar a refrigeração e implantar modelos de IA.",
    "تعلّم تشغيل مجموعات معالجات الرسومات وحساب سعة التبريد ونشر نماذج الذكاء الاصطناعي.",
    "Pelajari cara mengelola klaster GPU, menghitung kapasitas pendingin, dan menerapkan model AI."
  ],
  [
    "Explore courses",
    "Выбрать курс",
    "Ver cursos",
    "Xem khóa học",
    "Ver cursos",
    "تصفّح الدورات",
    "Lihat kursus"
  ],
  [
    "Try a lesson",
    "Попробовать урок",
    "Probar una lección",
    "Học thử",
    "Experimentar uma aula",
    "جرّب درسًا",
    "Coba pelajaran"
  ],
  [
    "Learning paths",
    "Направления обучения",
    "Rutas de aprendizaje",
    "Lộ trình học",
    "Trilhas de aprendizagem",
    "مسارات التعلم",
    "Jalur belajar"
  ],
  [
    "GPU systems and operations",
    "GPU и эксплуатация кластеров",
    "Sistemas y operaciones de GPU",
    "Hệ thống và vận hành GPU",
    "Sistemas e operações de GPU",
    "أنظمة معالجات الرسومات وتشغيلها",
    "Sistem dan operasi GPU"
  ],
  [
    "Data center engineering",
    "Проектирование ЦОД",
    "Ingeniería de centros de datos",
    "Kỹ thuật trung tâm dữ liệu",
    "Engenharia de data centers",
    "هندسة مراكز البيانات",
    "Teknik pusat data"
  ],
  [
    "AI models and agents",
    "Модели и агенты ИИ",
    "Modelos y agentes de IA",
    "Mô hình và tác nhân AI",
    "Modelos e agentes de IA",
    "نماذج الذكاء الاصطناعي ووكلاؤه",
    "Model dan agen AI"
  ],
  [
    "GPU programming",
    "Программирование GPU",
    "Programación de GPU",
    "Lập trình GPU",
    "Programação de GPU",
    "برمجة معالجات الرسومات",
    "Pemrograman GPU"
  ],
  [
    "Open course",
    "К курсу",
    "Abrir curso",
    "Mở khóa học",
    "Abrir curso",
    "افتح الدورة",
    "Buka kursus"
  ],
  [
    "Lessons and quizzes are free. Full practice exams require a paid plan.",
    "Уроки и тесты бесплатны. Полные пробные экзамены доступны на платном тарифе.",
    "Las lecciones y los cuestionarios son gratis. Los exámenes de práctica completos requieren un plan de pago.",
    "Bài học và câu đố miễn phí. Các đề thi thử đầy đủ cần gói trả phí.",
    "Aulas e testes são gratuitos. Exames de prática completos exigem um plano pago.",
    "الدروس والاختبارات القصيرة مجانية. تتطلب الاختبارات التدريبية الكاملة خطة مدفوعة.",
    "Pelajaran dan kuis gratis. Ujian latihan lengkap memerlukan paket berbayar."
  ],
  [
    "ASG Academy provides independent exam preparation. NVIDIA and AMD do not endorse these courses.",
    "ASG Academy самостоятельно готовит к экзаменам. У курсов нет официального одобрения NVIDIA или AMD.",
    "ASG Academy ofrece preparación independiente sin el aval de NVIDIA ni AMD.",
    "ASG Academy luyện thi độc lập. Các khóa học không được NVIDIA hoặc AMD bảo trợ.",
    "A ASG Academy oferece preparação independente sem o endosso da NVIDIA ou AMD.",
    "تقدّم ASG Academy تدريبًا مستقلًا للامتحانات دون اعتماد من NVIDIA أو AMD.",
    "ASG Academy menyediakan persiapan ujian independen tanpa dukungan resmi NVIDIA atau AMD."
  ],
  [
    "Where does the heat go?",
    "Куда уходит тепло?",
    "¿Adónde va el calor?",
    "Nhiệt đi đâu?",
    "Para onde vai o calor?",
    "أين تذهب الحرارة؟",
    "Ke mana panas mengalir?"
  ],
  [
    "A rack releases 120 kW of heat. Change the share removed by liquid cooling.",
    "Стойка выделяет 120 кВт тепла. Измените долю, которую отводит жидкость.",
    "Un rack genera 120 kW de calor. Cambia el porcentaje que extrae el líquido.",
    "Một tủ máy tỏa nhiệt 120 kW. Thay đổi tỷ lệ nhiệt do chất lỏng mang đi.",
    "Um rack libera 120 kW de calor. Altere a parcela removida pelo líquido.",
    "يولّد الرف 120 كيلوواط من الحرارة. غيّر النسبة التي يزيلها السائل.",
    "Rak menghasilkan panas 120 kW. Ubah bagian yang diserap cairan."
  ],
  [
    "Liquid cooling",
    "Жидкостное охлаждение",
    "Refrigeración líquida",
    "Làm mát bằng chất lỏng",
    "Refrigeração líquida",
    "التبريد بالسائل",
    "Pendinginan cair"
  ],
  [
    "Air cooling",
    "Воздушное охлаждение",
    "Refrigeración por aire",
    "Làm mát bằng không khí",
    "Refrigeração a ar",
    "التبريد بالهواء",
    "Pendinginan udara"
  ],
  [
    "Rack calculator",
    "Расчёт стойки",
    "Calculadora de racks",
    "Máy tính công suất tủ máy",
    "Calculadora de racks",
    "حاسبة الرفوف",
    "Kalkulator rak"
  ],
  [
    "Team training",
    "Обучение команд",
    "Formación de equipos",
    "Đào tạo đội ngũ",
    "Treinamento de equipes",
    "تدريب الفرق",
    "Pelatihan tim"
  ],
  [
    "Run a 30-day pilot to identify gaps in your team’s skills and plan the next training cycle.",
    "За 30 дней оцените навыки команды и составьте план обучения.",
    "En 30 días, identifica las habilidades que faltan y planifica la formación.",
    "Đánh giá kỹ năng của nhóm và lập kế hoạch đào tạo trong 30 ngày.",
    "Em 30 dias, identifique lacunas na equipe e planeje o treinamento.",
    "قيّم مهارات فريقك وخطط للتدريب خلال 30 يومًا.",
    "Nilai keterampilan tim dan susun rencana pelatihan dalam 30 hari."
  ],
  [
    "Universities and research institutes",
    "Университеты и научные институты",
    "Universidades e institutos de investigación",
    "Đại học và viện nghiên cứu",
    "Universidades e institutos de pesquisa",
    "الجامعات ومعاهد البحث",
    "Universitas dan lembaga riset"
  ],
  [
    "Plan a semester project with a lab brief and grading criteria.",
    "Подготовьте семестровый проект с лабораторным заданием и критериями оценки.",
    "Diseña un proyecto semestral con práctica y criterios de evaluación.",
    "Lên kế hoạch dự án học kỳ với bài thực hành và tiêu chí chấm điểm.",
    "Planeje um projeto semestral com prática e critérios de avaliação.",
    "خطط لمشروع فصلي مع تجربة عملية ومعايير للتقييم.",
    "Susun proyek semester dengan tugas praktik dan kriteria penilaian."
  ],
  [
    "Technology partners",
    "Технологические партнёры",
    "Socios tecnológicos",
    "Đối tác công nghệ",
    "Parceiros de tecnologia",
    "شركاء التقنية",
    "Mitra teknologi"
  ],
  [
    "Propose a lab based on your public documentation and review the results with our team.",
    "Предложите лабораторную работу по вашей открытой документации и проверьте результаты вместе с нами.",
    "Propón una práctica basada en tu documentación pública y revisa los resultados con nosotros.",
    "Đề xuất bài thực hành dựa trên tài liệu công khai và cùng đánh giá kết quả.",
    "Proponha uma prática com sua documentação pública e avalie os resultados conosco.",
    "اقترح تجربة تستند إلى وثائقك العامة وراجع النتائج معنا.",
    "Usulkan praktik berdasarkan dokumentasi publik Anda dan tinjau hasilnya bersama kami."
  ],
  [
    "Instructor guide (English)",
    "Задание для преподавателя (EN)",
    "Guía docente (inglés)",
    "Hướng dẫn giảng viên (tiếng Anh)",
    "Guia docente (inglês)",
    "دليل المدرّس (بالإنجليزية)",
    "Panduan pengajar (Inggris)"
  ],
  [
    "Engineering resources",
    "Инженерные материалы",
    "Recursos de ingeniería",
    "Tài liệu kỹ thuật",
    "Recursos de engenharia",
    "مراجع هندسية",
    "Sumber teknik"
  ],
  [
    "Rack power and cooling",
    "Питание и охлаждение стойки",
    "Energía y refrigeración",
    "Điện và làm mát tủ máy",
    "Energia e refrigeração",
    "طاقة الرف وتبريده",
    "Daya dan pendinginan rak"
  ],
  [
    "Team licenses cover 2 to 500 seats.",
    "Лицензия для команд рассчитана на количество от 2 до 500 мест.",
    "Licencias para equipos de 2 a 500 personas.",
    "Giấy phép cho nhóm từ 2 đến 500 người.",
    "Licenças para equipes de 2 a 500 pessoas.",
    "تراخيص للفرق من شخصين إلى 500 شخص.",
    "Lisensi tim untuk 2 hingga 500 pengguna."
  ],
  [
    "Coming soon",
    "Скоро",
    "Próximamente",
    "Sắp ra mắt",
    "Em breve",
    "قريبًا",
    "Segera hadir"
  ],
  [
    "Choose a topic to see calculations, diagrams and design notes.",
    "Выберите тему, чтобы посмотреть расчёты, схемы и примеры проектирования.",
    "Elige un tema para ver cálculos, diagramas y notas.",
    "Chọn chủ đề để xem phép tính, sơ đồ và ghi chú.",
    "Escolha um tema para ver cálculos, diagramas e notas.",
    "اختر موضوعًا لعرض الحسابات والمخططات والملاحظات.",
    "Pilih topik untuk melihat perhitungan, diagram, dan catatan."
  ],
  [
    "Select a language to read the articles.",
    "Выберите язык статей.",
    "Elige el idioma de los artículos.",
    "Chọn ngôn ngữ bài viết.",
    "Escolha o idioma dos artigos.",
    "اختر لغة المقالات.",
    "Pilih bahasa artikel."
  ],
  [
    "Contact us",
    "Связаться с нами",
    "Contáctanos",
    "Liên hệ",
    "Fale conosco",
    "تواصل معنا",
    "Hubungi kami"
  ],
  [
    "Course duration includes independent practice.",
    "Время обучения включает самостоятельную практику.",
    "La duración incluye práctica autónoma.",
    "Thời lượng gồm cả tự luyện tập.",
    "A duração inclui a prática individual.",
    "تشمل المدة التدريب الفردي.",
    "Durasi termasuk latihan mandiri."
  ],
  [
    "Exam guide",
    "Требования экзамена",
    "Guía del examen",
    "Hướng dẫn thi",
    "Guia do exame",
    "دليل الامتحان",
    "Panduan ujian"
  ],
  [
    "Teaching model",
    "Учебная модель",
    "Modelo didáctico",
    "Mô hình minh họa",
    "Modelo didático",
    "نموذج تعليمي",
    "Model pembelajaran"
  ]
];
  // Who's behind the Academy: [en, ru, es, vi, pt, ar, id]. CEO comment supplied by the copywriter.
  const academyCeoCopy = [
      [
          "Who's behind the Academy",
          "Кто стоит за Академией",
          "Quién está detrás de la Academia",
          "Ai đứng sau ASG Academy",
          "Quem está por trás da Academia",
          "من يقف وراء الأكاديمية",
          "Siapa di balik Akademi"
      ],
      [
          "ASG Academy is authored and published by ASG Compute.",
          "Академию создаёт и публикует компания ASG Compute.",
          "ASG Academy es creada y publicada por ASG Compute.",
          "ASG Compute là đơn vị biên soạn và xuất bản ASG Academy.",
          "A ASG Academy é criada e publicada pela ASG Compute.",
          "تتولى ASG Compute إعداد محتوى ASG Academy ونشره.",
          "ASG Academy disusun dan diterbitkan oleh ASG Compute."
      ],
      [
          "AI today is held back less by chips than by a shortage of people who can build and run the data centers behind them. We made ASG Academy so anyone can start learning that work today, in their own language.",
          "Сегодня AI сдерживают не столько чипы, сколько нехватка людей, которые умеют строить и обслуживать дата-центры для них. Мы сделали ASG Academy, чтобы любой мог начать учиться этому уже сейчас, на своём языке.",
          "Hoy la IA está limitada menos por los chips que por la falta de personas que sepan construir y operar los centros de datos que hay detrás. Creamos ASG Academy para que cualquiera pueda empezar a aprender ese trabajo hoy, en su propio idioma.",
          "AI ngày nay bị kìm hãm bởi sự thiếu hụt người biết xây dựng và vận hành trung tâm dữ liệu, nhiều hơn là bởi chip. Chúng tôi tạo ra ASG Academy để bất kỳ ai cũng có thể bắt đầu học công việc này ngay hôm nay, bằng chính ngôn ngữ của mình.",
          "Hoje, a IA é limitada menos pelos chips e mais pela falta de pessoas que saibam construir e operar os data centers por trás dela. Criamos a ASG Academy para que qualquer pessoa possa começar a aprender esse trabalho hoje, no seu próprio idioma.",
          "اليوم، لا يحدّ من الذكاء الاصطناعي نقصُ الرقائق بقدر ما يحدّ منه نقصُ الأشخاص القادرين على بناء مراكز البيانات وتشغيلها. أنشأنا ASG Academy ليتمكن أي شخص من البدء في تعلّم هذا العمل اليوم، وبلغته.",
          "Saat ini, AI lebih terhambat oleh kurangnya orang yang mampu membangun dan mengoperasikan pusat data daripada oleh chip. Kami membuat ASG Academy agar siapa pun bisa mulai mempelajari pekerjaan ini hari ini, dalam bahasanya sendiri."
      ],
      [
          "Aidar Sabirov on LinkedIn",
          "Айдар Сабиров в LinkedIn",
          "Aidar Sabirov en LinkedIn",
          "Aidar Sabirov trên LinkedIn",
          "Aidar Sabirov no LinkedIn",
          "Aidar Sabirov على LinkedIn",
          "Aidar Sabirov di LinkedIn"
      ]
  ];
  academyCopy.push(...academyCeoCopy);
  for (const [en, ...values] of academyCopy) {
    ['ru','es','vi','pt','ar','id'].forEach((code, i) => { UI[code][en] = values[i]; });
  }
  Object.assign(UI.vi, {
    'Request a 30-day pilot':'Đăng ký thử nghiệm 30 ngày',
    'Internal final test':'Bài thi nội bộ cuối khóa',
    'Final test':'Bài thi cuối khóa',
    'Factory practicum':'Thực hành tại cơ sở',
    'Team training':'Đào tạo đội ngũ'
  });
  for (const [code,unit,hour,exam] of [['vi','mô-đun','giờ','câu hỏi'],['es','módulos','horas','preguntas']]) {
    for(const n of [32,35,25,16,22,33,23]) UI[code][n+' modules']=n+' '+unit;
    for(const n of [10,12,14,16]) UI[code]['~'+n+' hours']='~'+n+' '+hour;
    for(const n of [30,50,60]) UI[code][n+'-question exam']=n+' '+exam;
    UI.vi['30-question practice exam']='Đề thi thử 30 câu hỏi';
    UI.es['30-question practice exam']='Examen de práctica de 30 preguntas';
  }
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
    if (node.hasAttribute && node.hasAttribute('data-no-i18n')) return;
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
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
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
    const nav = document.getElementById('primary-nav');
    if (nav && !nav.querySelector('a[href="/ai/"]')) {
      const link = document.createElement('a');
      link.href = '/ai/';
      link.textContent = 'Academy AI';
      const slot = nav.querySelector('a[href="/guides/"]');
      if (slot) slot.replaceWith(link); else nav.append(link);
    }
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

  function pinPageLang() {
    const pinnedLang = document.documentElement.getAttribute('data-page-lang');
    const pinnedDir = document.documentElement.getAttribute('data-page-dir');
    if (!pinnedLang) {
      document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      return;
    }
    document.documentElement.lang = pinnedLang;
    document.documentElement.dir = pinnedDir || 'ltr';
  }

  function apply() {
    pinPageLang();
    translateNode(document.body);
    applyLegal();
    pinPageLang();
    mount();
    window.dispatchEvent(new CustomEvent('academy-language', {detail: lang}));
  }

  function setLang(next) {
    if (!has(next)) return;
    lang = next;
    try { localStorage.setItem(STORE, next); } catch (e) {}
    const article = location.pathname.match(/^\/articles\/(?:(wave-[23]|new-year-2027)\/)?(en|ru|es|vi|pt-br|ar|id)\/?$/);
    if (article) {
      const slug = next === 'pt' ? 'pt-br' : next;
      if (slug !== article[2]) {
        location.href = article[1] ? '/articles/' + article[1] + '/' + slug + '/' : '/articles/' + slug + '/';
        return;
      }
    }
    if (LEGAL.test(location.pathname)) {
      history.replaceState(null, '', location.pathname + location.search + '#' + next);
    }
    apply();
  }

  window.ASG_SITE_LANG = { get: () => lang, set: setLang, t };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
