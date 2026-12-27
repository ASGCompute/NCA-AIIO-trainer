// AI Factory: the learner builds a data center from an empty plot up to GPUs, software and a live inference service.
// Every stage costs XP from the learner's budget (XP earned minus XP already spent on stages), so each lesson pays for the next build.
// Shared by every course; the GPU and software stages adapt to the course vendor (NVIDIA, AMD or vendor-neutral).
// The scene is one isometric SVG drawn from flat ASG brand colours (no gradients), no vendor logos.

// Translations live here so this file stays self-contained (keys are the Russian originals, as everywhere in the app).
(function facDict() {
  const T = {
    en: {
      'Площадка': 'Site', 'Энергия': 'Power', 'Здание': 'Building', 'Охлаждение': 'Cooling', 'Стойки и сеть': 'Racks & network', 'GPU и данные': 'GPU & data', 'Софт': 'Software', 'Запуск': 'Launch', 'Масштаб': 'Scale',
      'Участок и разметка': 'Plot and survey', 'Забор, дорога, бытовка и колышки под фундамент.': 'Fence, road, site cabin and stakes for the foundation.',
      'Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.': 'A site is chosen first by available power and how soon the grid can connect it, then by fibre, climate and flood risk. For AI data centers, power is the scarcest resource today.',
      'Подстанция и ЛЭП': 'Substation and power line', 'Линия высокого напряжения и трансформаторы.': 'High-voltage line and transformers.',
      'Энергия приходит по линии высокого или среднего напряжения, трансформаторы понижают её до 0,4 кВ. AI-кампусы заказывают десятки и сотни МВт, а подключение может занять годы.': 'Power arrives on a high- or medium-voltage line and transformers step it down to 0.4 kV. AI campuses order tens to hundreds of MW, and a grid connection can take years.',
      'Каркас здания': 'Building shell', 'Фундамент, колонны, стены и кровля.': 'Foundation, columns, walls and roof.',
      'Перекрытия рассчитывают на тяжёлые стойки: AI-стойка с жидкостным охлаждением весит 1,3–1,5 т. Нужны высокий потолок и широкий путь доставки оборудования.': 'Floors are designed for heavy racks: a liquid-cooled AI rack weighs 1.3–1.5 t. You also need a high ceiling and a wide delivery path for equipment.',
      'Машинный зал': 'Data hall', 'Фальшпол и разметка холодных и горячих коридоров.': 'Raised floor and the layout of cold and hot aisles.',
      'White space — зал для IT, grey space — инженерные помещения. Холодный и горячий коридоры изолируют, чтобы потоки воздуха не смешивались.': 'White space is the room for IT, grey space holds the plant. Cold and hot aisles are contained so the air streams never mix.',
      'ИБП и батареи': 'UPS and batteries', 'Два пути питания A и B без единой точки отказа.': 'Two power paths, A and B, with no single point of failure.',
      'ИБП с двойным преобразованием держит нагрузку 5–10 минут, пока запускаются генераторы. Два независимых пути A и B (2N) убирают единую точку отказа.': 'A double-conversion UPS carries the load for 5–10 minutes while the generators start. Two independent paths, A and B (2N), remove the single point of failure.',
      'Дизель-генераторы': 'Diesel generators', 'Резерв на случай отключения сети.': 'Backup for when the grid goes down.',
      'Генераторы выходят на нагрузку за 10–15 секунд после сбоя, переключает их ATS. Топлива держат на 12–48 часов и регулярно тестируют под нагрузкой.': 'Generators take the load 10–15 seconds after an outage, switched in by an ATS. Sites keep 12–48 hours of fuel and test them under load regularly.',
      'Чиллеры и градирни': 'Chillers and dry coolers', 'Выносят тепло из зала наружу.': 'Carry the heat from the hall outside.',
      'Каждый киловатт IT превращается в киловатт тепла. Чиллеры и драйкулеры выносят его наружу, в холод работает free cooling. PUE = вся энергия ЦОД / энергия IT.': 'Every kilowatt of IT becomes a kilowatt of heat. Chillers and dry coolers move it outside, and free cooling helps in cold weather. PUE = total facility power / IT power.',
      'Жидкостное охлаждение': 'Liquid cooling', 'CDU и трубы прямо к чипам.': 'CDUs and pipes straight to the chips.',
      'AI-стойки выделяют 40–130+ кВт, воздух столько не унесёт. CDU подаёт жидкость к холодным пластинам на GPU и CPU (direct-to-chip).': 'AI racks give off 40–130+ kW, more than air can carry. A CDU feeds coolant to cold plates on the GPUs and CPUs (direct-to-chip).',
      'Стойки и PDU': 'Racks and PDUs', 'Ряды стоек, в каждую два питания A и B.': 'Rows of racks, each fed from both A and B.',
      'В каждую стойку приходят два питания A и B через PDU. Стойки ставят рядами, лицом в холодный коридор.': 'Each rack gets two feeds, A and B, through its PDUs. Racks stand in rows, facing the cold aisle.',
      'Сеть spine-leaf': 'Spine-leaf network', 'Оптика и коммутаторы между стойками.': 'Fibre and switches between the racks.',
      'Узлы GPU соединяют неблокирующей сетью spine-leaf на InfiniBand или Ethernet с RoCE, 400–800 Гб/с на порт. Отдельно идут сети хранения, управления и OOB.': 'GPU nodes are joined by a non-blocking spine-leaf fabric on InfiniBand or Ethernet with RoCE, 400–800 Gb/s per port. Storage, management and out-of-band networks run separately.',
      'Первые GPU-серверы': 'First GPU servers', '8 серверов по 8 GPU.': '8 servers with 8 GPUs each.',
      '8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны NVLink и NVSwitch, между серверами у каждого GPU свой порт 400G.': '8 servers × 8 GPUs = 64 GPUs. Inside a server the GPUs talk over NVLink and NVSwitch; between servers each GPU has its own 400G port.',
      '8 серверов по 8 GPU AMD Instinct = 64 GPU. Внутри сервера GPU связаны Infinity Fabric, между серверами у каждого GPU свой сетевой порт 400G.': '8 servers × 8 AMD Instinct GPUs = 64 GPUs. Inside a server the GPUs talk over Infinity Fabric; between servers each GPU has its own 400G port.',
      '8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны быстрой шиной, между серверами у каждого GPU свой сетевой порт 400G.': '8 servers × 8 GPUs = 64 GPUs. Inside a server the GPUs share a fast interconnect; between servers each GPU has its own 400G port.',
      'Хранилище': 'Storage', 'All-flash для датасетов и чекпоинтов.': 'All-flash for datasets and checkpoints.',
      'Обучение читает датасеты и регулярно пишет чекпоинты. Медленное хранилище — и дорогие GPU простаивают, поэтому ставят параллельные all-flash системы.': 'Training reads datasets and writes checkpoints often. Slow storage leaves expensive GPUs idle, so clusters use parallel all-flash systems.',
      'Драйверы и CUDA': 'Drivers and CUDA', 'Драйверы и ROCm': 'Drivers and ROCm', 'Драйверы и стек ПО': 'Drivers and software stack', 'Без софта GPU — просто дорогое железо.': 'Without software a GPU is just expensive metal.',
      'Драйвер, CUDA, библиотеки CUDA-X (cuDNN, NCCL) и готовые контейнеры из NGC. Фреймворки вроде PyTorch работают поверх этого стека.': 'Driver, CUDA, the CUDA-X libraries (cuDNN, NCCL) and ready containers from NGC. Frameworks like PyTorch run on top of this stack.',
      'Драйвер amdgpu, ROCm, библиотеки MIOpen и RCCL, код на HIP. Фреймворки вроде PyTorch работают поверх этого стека.': 'The amdgpu driver, ROCm, the MIOpen and RCCL libraries and code in HIP. Frameworks like PyTorch run on top of this stack.',
      'Драйверы, CUDA или ROCm, библиотеки коллективной связи (NCCL или RCCL) и контейнеры. Фреймворки вроде PyTorch работают поверх этого стека.': 'Drivers, CUDA or ROCm, collective communication libraries (NCCL or RCCL) and containers. Frameworks like PyTorch run on top of this stack.',
      'Планировщик задач': 'Job scheduler', 'Slurm или Kubernetes делят GPU.': 'Slurm or Kubernetes share out the GPUs.',
      'Slurm или Kubernetes делят GPU между командами: очередь, квоты, приоритеты. В Slurm задача просит GPU через --gres=gpu:8.': 'Slurm or Kubernetes share the GPUs between teams with queues, quotas and priorities. In Slurm a job asks for GPUs with --gres=gpu:8.',
      'Центр мониторинга': 'Operations center', 'NOC с телеметрией GPU и инженерии.': 'A NOC with GPU and facility telemetry.',
      'Телеметрия GPU, BMC по Redfish, Prometheus и Grafana. Дежурные видят перегрев, ошибки памяти и сбои раньше пользователей.': 'GPU telemetry, BMCs over Redfish, Prometheus and Grafana. The on-call team sees overheating, memory errors and failures before users do.',
      'Первая модель обучается': 'First model in training', 'AI Factory выходит в онлайн.': 'The AI Factory goes online.',
      'Обучение — это прямой и обратный проход на многих GPU сразу. Градиенты между GPU синхронизирует all-reduce по сети, поэтому сеть так важна.': 'Training runs forward and backward passes on many GPUs at once. An all-reduce over the network syncs gradients between GPUs, which is why the network matters so much.',
      'Scalable Unit · 256 GPU': 'Scalable Unit · 256 GPUs', 'Ещё два ряда серверов по готовому шаблону.': 'Two more rows of servers from a proven template.',
      'Кластер растёт одинаковыми блоками. Scalable Unit — 32 сервера по 8 GPU = 256 GPU с заранее рассчитанной сетью, питанием и охлаждением.': 'Clusters grow in identical blocks. A Scalable Unit is 32 servers × 8 GPUs = 256 GPUs with network, power and cooling designed up front.',
      'Второй зал · 1 024 GPU': 'Second hall · 1,024 GPUs', 'Новый машинный зал рядом с первым.': 'A new data hall next to the first.',
      'Расширение закладывают заранее: если подстанция и охлаждение рассчитаны впритык, новый зал упрётся в мегаватты, а не в деньги.': 'Expansion is planned from day one: if the substation and cooling were sized tight, a new hall hits a megawatt limit, not a budget limit.',
      'SuperPOD · 2 048 GPU': 'SuperPOD · 2,048 GPUs', 'Второй трансформатор и ещё охлаждение.': 'A second transformer and more cooling.',
      '2 048 GPU работают как один суперкомпьютер: неблокирующая сеть, жидкостное охлаждение на всех стойках и автоматический мониторинг каждого узла.': '2,048 GPUs work as one supercomputer: a non-blocking fabric, liquid cooling on every rack and automated monitoring of every node.',
      'Инференс для клиентов': 'Inference for customers', 'Фабрика производит токены.': 'The factory produces tokens.',
      'AI Factory производит токены. Инференс-сервис отвечает клиентам: важны задержка, пропускная способность и цена за миллион токенов.': 'An AI Factory produces tokens. The inference service answers customers: latency, throughput and cost per million tokens are what matter.',
      'Твоя AI-фабрика': 'Your AI Factory', 'Пустой участок': 'Empty plot', 'Стройплощадка': 'Construction site', 'Стройка ЦОД': 'Data center build', 'Монтаж IT': 'IT fit-out', 'Пусконаладка': 'Commissioning', 'AI Factory онлайн': 'AI Factory online',
      'МВт': 'MW', 'GPU': 'GPU', 'PFLOPS': 'PFLOPS', 'этап': 'stage', 'Этап {0} из {1}': 'Stage {0} of {1}',
      'Бюджет стройки': 'Build budget', 'Следующий этап': 'Next stage', 'Построить · {0} XP': 'Build · {0} XP', 'Не хватает {0} XP': '{0} XP short', 'Заработать уроком': 'Earn it with a lesson',
      '≈ {0} урок': '≈ {0} lesson', '≈ {0} урока': '≈ {0} lessons', '≈ {0} уроков': '≈ {0} lessons',
      'Каждый урок, тренировка и экзамен дают XP. XP — это бюджет стройки: построй фабрику от пустого участка до GPU, софта и клиентов.': 'Every lesson, practice and exam earns XP. XP is your build budget: grow the factory from an empty plot to GPUs, software and customers.',
      'Фабрика построена полностью': 'The factory is fully built', 'Все 20 этапов готовы. Держи мощность: повторяй темы, иначе стойки перегреваются.': 'All 20 stages are done. Keep it at full power: review topics, or the racks overheat.',
      'План стройки': 'Build plan', 'Построено!': 'Built!', 'Что это и зачем': 'What it is and why', 'Закрыть': 'Close', 'Построить': 'Build',
      'Перегрев: мощность −50%': 'Overheating: −50% power', 'Оборудование по темам': 'Equipment by topic', 'Уроки по темам ставят и прокачивают оборудование в залах. Повторяй темы вовремя, иначе оборудование перегревается.': 'Topic lessons install and upgrade equipment in the halls. Review topics on time, or the equipment overheats.',
      'Хватает бюджета на этап «{0}». Загляни на вкладку ЦОД.': 'Enough budget for “{0}”. Open the Factory tab.', 'Скоро': 'Next', 'Готово': 'Done', 'В планах': 'Planned',
      'Сначала построй этап «{0}»': 'Build “{0}” first', 'Этап {0}': 'Stage {0}', 'клиенты': 'customers', 'онлайн': 'online', 'стройка': 'building',
    },
    pt: {
      "Площадка": "Site",
      "Энергия": "Poder",
      "Здание": "Edifício",
      "Охлаждение": "Resfriamento",
      "Стойки и сеть": "Racks e rede",
      "GPU и данные": "GPU & dados",
      "Софт": "Software",
      "Запуск": "Lançamento",
      "Масштаб": "Escala",
      "Участок и разметка": "Parcela e levantamento topográfico",
      "Забор, дорога, бытовка и колышки под фундамент.": "Cerca, estrada, cabana do local e estacas para a fundação.",
      "Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.": "Um local é escolhido primeiro pela energia disponível e por quão cedo a rede pode conectá-lo, depois por fibra, clima e risco de enchentes. Para os data centers de IA, a energia é o recurso mais escasso hoje.",
      "Подстанция и ЛЭП": "Subestação e linha de energia",
      "Линия высокого напряжения и трансформаторы.": "Linha de alta tensão e transformadores.",
      "Энергия приходит по линии высокого или среднего напряжения, трансформаторы понижают её до 0,4 кВ. AI-кампусы заказывают десятки и сотни МВт, а подключение может занять годы.": "A energia chega por uma linha de alta ou média tensão e os transformadores a reduzem para 0,4 kV. Campi de IA encomendam dezenas a centenas de MW, e uma conexão à rede elétrica pode levar anos.",
      "Каркас здания": "Estrutura do edifício",
      "Фундамент, колонны, стены и кровля.": "Fundação, colunas, paredes e telhado.",
      "Перекрытия рассчитывают на тяжёлые стойки: AI-стойка с жидкостным охлаждением весит 1,3–1,5 т. Нужны высокий потолок и широкий путь доставки оборудования.": "Os pisos são projetados para racks pesados: um rack AI refrigerado por líquido pesa de 1,3 a 1,5 t. Você também precisa de um teto alto e um caminho de entrega amplo para os equipamentos.",
      "Машинный зал": "Data hall",
      "Фальшпол и разметка холодных и горячих коридоров.": "Piso elevado e disposição de corredores frios e quentes.",
      "White space — зал для IT, grey space — инженерные помещения. Холодный и горячий коридоры изолируют, чтобы потоки воздуха не смешивались.": "Espaço branco é o espaço para TI, espaço cinza abriga a planta. Corredores frios e quentes são contidos, de modo que os fluxos de ar nunca se misturem.",
      "ИБП и батареи": "UPS e baterias",
      "Два пути питания A и B без единой точки отказа.": "Dois caminhos de poder, A e B, sem um único ponto de falha.",
      "ИБП с двойным преобразованием держит нагрузку 5–10 минут, пока запускаются генераторы. Два независимых пути A и B (2N) убирают единую точку отказа.": "Um UPS de conversão dupla carrega a carga por 5–10 minutos enquanto os geradores ligam. Dois caminhos independentes, A e B (2N), removem o ponto único de falha.",
      "Дизель-генераторы": "Geradores a diesel",
      "Резерв на случай отключения сети.": "Backup para quando a rede cair.",
      "Генераторы выходят на нагрузку за 10–15 секунд после сбоя, переключает их ATS. Топлива держат на 12–48 часов и регулярно тестируют под нагрузкой.": "Geradores suportam a carga de 10 a 15 segundos após uma interrupção, acionados por um ATS. Os locais mantêm de 12 a 48 horas de combustível e os testam regularmente sob carga.",
      "Чиллеры и градирни": "Resfriadores e resfriadores secos",
      "Выносят тепло из зала наружу.": "Leve o calor do salão lá fora.",
      "Каждый киловатт IT превращается в киловатт тепла. Чиллеры и драйкулеры выносят его наружу, в холод работает free cooling. PUE = вся энергия ЦОД / энергия IT.": "Cada quilowâter de TI vira um quilowatt de calor. Arrefeceradores e resfriadores secos o movem para fora, e o resfriamento gratuito ajuda em clima frio. PUE = potência total da instalação / potência de TI.",
      "Жидкостное охлаждение": "Resfriamento líquido",
      "CDU и трубы прямо к чипам.": "CDUs e tubos direto para os chips.",
      "AI-стойки выделяют 40–130+ кВт, воздух столько не унесёт. CDU подаёт жидкость к холодным пластинам на GPU и CPU (direct-to-chip).": "Racks de IA emitem 40–130+ kW, mais do que o ar pode carregar. Uma CDU fornece fluido de arrefecimento para placas frias nos GPU e CPUs (direto para o chip).",
      "Стойки и PDU": "Racks e PDUs",
      "Ряды стоек, в каждую два питания A и B.": "Fileiras de racks, cada um alimentado tanto por A quanto por B.",
      "В каждую стойку приходят два питания A и B через PDU. Стойки ставят рядами, лицом в холодный коридор.": "Cada rack recebe dois feeds, A e B, através de seus PDUs. As prateleiras ficam em fileiras, voltadas para o corredor frio.",
      "Сеть spine-leaf": "Rede espinho-folha",
      "Оптика и коммутаторы между стойками.": "Fibra e switches entre as estantes.",
      "Узлы GPU соединяют неблокирующей сетью spine-leaf на InfiniBand или Ethernet с RoCE, 400–800 Гб/с на порт. Отдельно идут сети хранения, управления и OOB.": "Os nós GPU são unidos por uma estrutura de folha de espinha não bloqueadora em InfiniBand ou Ethernet com RoCE, 400–800 Gb/s por porta. Armazenamento, gerenciamento e redes fora de banda funcionam separadamente.",
      "Первые GPU-серверы": "Primeiros servidores GPU",
      "8 серверов по 8 GPU.": "8 servidores com 8 GPUs cada.",
      "8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны NVLink и NVSwitch, между серверами у каждого GPU свой порт 400G.": "8 servidores × 8 GPUs = 64 GPUs. Dentro de um servidor, os GPUs comunicam via NVLink e NVSwitch; entre servidores, cada GPU possui sua própria porta 400G.",
      "8 серверов по 8 GPU AMD Instinct = 64 GPU. Внутри сервера GPU связаны Infinity Fabric, между серверами у каждого GPU свой сетевой порт 400G.": "8 servidores × 8 AMD Instinct GPUs = 64 GPUs. Dentro de um servidor, os GPUs comunicam via Infinity Fabric; entre servidores, cada GPU possui sua própria porta 400G.",
      "8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны быстрой шиной, между серверами у каждого GPU свой сетевой порт 400G.": "8 servidores × 8 GPUs = 64 GPUs. Dentro de um servidor, os GPUs compartilham uma interconexão rápida; entre servidores, cada GPU possui sua própria porta 400G.",
      "Хранилище": "Armazenamento",
      "All-flash для датасетов и чекпоинтов.": "All-flash para conjuntos de dados e checkpoints.",
      "Обучение читает датасеты и регулярно пишет чекпоинты. Медленное хранилище — и дорогие GPU простаивают, поэтому ставят параллельные all-flash системы.": "O treinamento lê conjuntos de dados e escreve checkpoints com frequência. Armazenamento lento deixa GPUs caros ociosos, então clusters usam sistemas paralelos totalmente flash.",
      "Драйверы и CUDA": "Drivers e CUDA",
      "Драйверы и ROCm": "Drivers e ROCm",
      "Драйверы и стек ПО": "Drivers e pilha de software",
      "Без софта GPU — просто дорогое железо.": "Sem software, um GPU é só metal caro.",
      "Драйвер, CUDA, библиотеки CUDA-X (cuDNN, NCCL) и готовые контейнеры из NGC. Фреймворки вроде PyTorch работают поверх этого стека.": "Driver, CUDA, as bibliotecas CUDA-X (cuDNN, NCCL) e contêineres prontos da NGC. Frameworks como o PyTorch rodam sobre essa pilha.",
      "Драйвер amdgpu, ROCm, библиотеки MIOpen и RCCL, код на HIP. Фреймворки вроде PyTorch работают поверх этого стека.": "O driver amdgpu, ROCm, as bibliotecas MIOpen e RCCL e o código no HIP. Frameworks como o PyTorch rodam sobre essa pilha.",
      "Драйверы, CUDA или ROCm, библиотеки коллективной связи (NCCL или RCCL) и контейнеры. Фреймворки вроде PyTorch работают поверх этого стека.": "Drivers, CUDA ou ROCm, bibliotecas de comunicação coletiva (NCCL ou RCCL) e contêineres. Frameworks como o PyTorch rodam sobre essa pilha.",
      "Планировщик задач": "Agendador de tarefas",
      "Slurm или Kubernetes делят GPU.": "Slurm ou Kubernetes compartilham os GPUs.",
      "Slurm или Kubernetes делят GPU между командами: очередь, квоты, приоритеты. В Slurm задача просит GPU через --gres=gpu:8.": "Slurm ou Kubernetes compartilham os GPUs entre equipes com filas, cotas e prioridades. Em Slurm, um trabalho solicita GPUs com --gres=gpu:8.",
      "Центр мониторинга": "Centro de operações",
      "NOC с телеметрией GPU и инженерии.": "Um NOC com GPU e telemetria da instalação.",
      "Телеметрия GPU, BMC по Redfish, Prometheus и Grafana. Дежурные видят перегрев, ошибки памяти и сбои раньше пользователей.": "Telemetria GPU, BMCs sobre Redfish, Prometheus e Grafana. A equipe de plantão percebe superaquecimento, erros de memória e falhas antes dos usuários.",
      "Первая модель обучается": "Primeiro modelo em treinamento",
      "AI Factory выходит в онлайн.": "A AI Factory entra online.",
      "Обучение — это прямой и обратный проход на многих GPU сразу. Градиенты между GPU синхронизирует all-reduce по сети, поэтому сеть так важна.": "O treinamento é feito passos para frente e para trás em muitos GPUs ao mesmo tempo. Um all-reduce sobre a rede sincroniza gradientes entre GPUs, e é por isso que a rede importa tanto.",
      "Scalable Unit · 256 GPU": "Unidade escalável · 256 GPUs",
      "Ещё два ряда серверов по готовому шаблону.": "Mais duas fileiras de servidores de um modelo comprovado.",
      "Кластер растёт одинаковыми блоками. Scalable Unit — 32 сервера по 8 GPU = 256 GPU с заранее рассчитанной сетью, питанием и охлаждением.": "Os aglomerados crescem em blocos idênticos. Uma Unidade Escalável é composta por 32 servidores × 8 GPUs = 256 GPUs, com rede, energia e refrigeração projetados inicialmente.",
      "Второй зал · 1 024 GPU": "Segundo salão · 1.024 GPUs",
      "Новый машинный зал рядом с первым.": "Um novo atrio de dados ao lado do primeiro.",
      "Расширение закладывают заранее: если подстанция и охлаждение рассчитаны впритык, новый зал упрётся в мегаватты, а не в деньги.": "A expansão está planejada desde o primeiro dia: se a subestação e o resfriamento fossem ajustados, um novo salão atinge um limite de megawatts, não um limite orçamentário.",
      "SuperPOD · 2 048 GPU": "SuperPOD · 2.048 GPUs",
      "Второй трансформатор и ещё охлаждение.": "Um segundo transformador e mais resfriamento.",
      "2 048 GPU работают как один суперкомпьютер: неблокирующая сеть, жидкостное охлаждение на всех стойках и автоматический мониторинг каждого узла.": "2.048 GPUs funcionam como um único supercomputador: um tecido não bloqueador, resfriamento líquido em cada rack e monitoramento automatizado de cada nó.",
      "Инференс для клиентов": "Inferência para clientes",
      "Фабрика производит токены.": "A fábrica produz fichas.",
      "AI Factory производит токены. Инференс-сервис отвечает клиентам: важны задержка, пропускная способность и цена за миллион токенов.": "Uma fábrica de IA produz tokens. O serviço de inferência responde aos clientes: latência, taxa de transferência e custo por milhão de tokens são o que importa.",
      "Твоя AI-фабрика": "Sua Fábrica de IA",
      "Пустой участок": "Terreno vazio",
      "Стройплощадка": "Canteiro de obras",
      "Стройка ЦОД": "Construção do data center",
      "Монтаж IT": "Equipamento de TI",
      "Пусконаладка": "Incorporação ao serviço",
      "AI Factory онлайн": "AI Factory online",
      "МВт": "MW",
      "GPU": "GPU",
      "PFLOPS": "PFLOPS",
      "этап": "Stage",
      "Этап {0} из {1}": "Estágio {0} de {1}",
      "Бюджет стройки": "Orçamento de construção",
      "Следующий этап": "Próxima etapa",
      "Построить · {0} XP": "Construir · {0} XP",
      "Не хватает {0} XP": "Curta {0} XP",
      "Заработать уроком": "Conquiste isso com uma lição",
      "≈ {0} урок": "≈ Lição {0}",
      "≈ {0} урока": "≈ lições {0}",
      "≈ {0} уроков": "≈ lições {0}",
      "Каждый урок, тренировка и экзамен дают XP. XP — это бюджет стройки: построй фабрику от пустого участка до GPU, софта и клиентов.": "Cada aula, prática e exame rendem XP. XP é o seu orçamento de construção: faça a fábrica crescer de um terreno vazio para GPUs, software e clientes.",
      "Фабрика построена полностью": "A fábrica está totalmente construída",
      "Все 20 этапов готовы. Держи мощность: повторяй темы, иначе стойки перегреваются.": "Todas as 20 etapas estão concluídas. Mantenha a potência máxima: revise os tópicos, ou os racks vão superaquecer.",
      "План стройки": "Plano de construção",
      "Построено!": "Construído!",
      "Что это и зачем": "O que é e por quê",
      "Закрыть": "Fechar",
      "Построить": "Construir",
      "Перегрев: мощность −50%": "Superaquecimento: −50% de potência",
      "Оборудование по темам": "Equipamento por tema",
      "Уроки по темам ставят и прокачивают оборудование в залах. Повторяй темы вовремя, иначе оборудование перегревается.": "Aulas temáticas: instalação e atualização de equipamentos nos corredores. Revise os tópicos no prazo, ou o equipamento superaquece.",
      "Хватает бюджета на этап «{0}». Загляни на вкладку ЦОД.": "Orçamento suficiente para o \"{0}\". Abra a aba Fábrica.",
      "Скоро": "Próximo",
      "Готово": "Feito",
      "В планах": "Planejado",
      "Сначала построй этап «{0}»": "Construa \"{0}\" primeiro",
      "Этап {0}": "Estágio {0}",
      "клиенты": "Clientes",
      "онлайн": "online",
      "стройка": "Edifício"
    },
    ar: {
      "Площадка": "الموقع",
      "Энергия": "الطاقة",
      "Здание": "المبنى",
      "Охлаждение": "التبريد",
      "Стойки и сеть": "الرفوف والشبكة",
      "GPU и данные": "GPU والبيانات",
      "Софт": "البرمجيات",
      "Запуск": "الإطلاق",
      "Масштаб": "المقياس",
      "Участок и разметка": "الحبكة والمسح",
      "Забор, дорога, бытовка и колышки под фундамент.": "سياج، طريق، كوخ موقع وأساط للأساس.",
      "Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.": "يتم اختيار الموقع أولا بناء على الطاقة المتاحة وسرعة توصيل الشبكة، ثم حسب الألياف والمناخ ومخاطر الفيضانات. بالنسبة لمراكز بيانات الذكاء الاصطناعي، الطاقة هي المورد الأكثر ندرة اليوم.",
      "Подстанция и ЛЭП": "محطة فرعية وخط كهرباء",
      "Линия высокого напряжения и трансформаторы.": "خط ومحولات عالية الجهد.",
      "Энергия приходит по линии высокого или среднего напряжения, трансформаторы понижают её до 0,4 кВ. AI-кампусы заказывают десятки и сотни МВт, а подключение может занять годы.": "تصل الطاقة إلى خط جهد عالي أو متوسط وتقوم المحولات بخفض الجهد إلى 0.4 كيلو فولت. تطلب الجامعات المعتمدة على الذكاء الاصطناعي عشرات إلى مئات الميغاواط، وقد يستغرق الاتصال بالشبكة سنوات.",
      "Каркас здания": "هيكل المبنى",
      "Фундамент, колонны, стены и кровля.": "الأساس، الأعمدة، الجدران والسقف.",
      "Перекрытия рассчитывают на тяжёлые стойки: AI-стойка с жидкостным охлаждением весит 1,3–1,5 т. Нужны высокий потолок и широкий путь доставки оборудования.": "تم تصميم الأرضيات للرفوف الثقيلة: حيث يزن حامل AI المبرد بالسائل بين 1.3–1.5 طن. تحتاج أيضا إلى سقف مرتفع ومسار توصيل واسع للمعدات.",
      "Машинный зал": "قاعة البيانات",
      "Фальшпол и разметка холодных и горячих коридоров.": "أرضية مرتفعة وتصميم الممرات الباردة والساخنة.",
      "White space — зал для IT, grey space — инженерные помещения. Холодный и горячий коридоры изолируют, чтобы потоки воздуха не смешивались.": "المساحة البيضاء هي المساحة لتقنية المعلومات، والمساحة الرمادية تحتجز النبات. الممرات الباردة والحارة محصورة بحيث لا تختلط تيارات الهواء أبدا.",
      "ИБП и батареи": "UPS والبطاريات",
      "Два пути питания A и B без единой точки отказа.": "مساران للطاقة، A و B، بدون نقطة فشل واحدة.",
      "ИБП с двойным преобразованием держит нагрузку 5–10 минут, пока запускаются генераторы. Два независимых пути A и B (2N) убирают единую точку отказа.": "يحمل جهاز UPS مزدوج التحويل الحمل لمدة 5–10 دقائق أثناء بدء تشغيل المولدات. مساران مستقلان، A و B (2N)، يزيلان نقطة الفشل الواحدة.",
      "Дизель-генераторы": "مولدات الديزل",
      "Резерв на случай отключения сети.": "احتياطي عندما تتعطل الشبكة.",
      "Генераторы выходят на нагрузку за 10–15 секунд после сбоя, переключает их ATS. Топлива держат на 12–48 часов и регулярно тестируют под нагрузкой.": "تتحمل المولدات الحمل بعد 10–15 ثانية من الانقطاع، يتم تشغيلها بواسطة ATS. تحتفظ المواقع بالوقود من 12 إلى 48 ساعة وتختبرها تحت الحمل بانتظام.",
      "Чиллеры и градирни": "المبردات والمبردات الجافة",
      "Выносят тепло из зала наружу.": "احمل الحرارة من الممر بالخارج.",
      "Каждый киловатт IT превращается в киловатт тепла. Чиллеры и драйкулеры выносят его наружу, в холод работает free cooling. PUE = вся энергия ЦОД / энергия IT.": "كل كيلوواط من تكنولوجيا المعلومات يصبح كيلوواط حرارة. المبردات والمبردات الجافة تنقلها إلى الخارج، والتبريد الحر يساعد في الطقس البارد. PUE = إجمالي طاقة المنشأة / طاقة تكنولوجيا المعلومات.",
      "Жидкостное охлаждение": "التبريد السائل",
      "CDU и трубы прямо к чипам.": "وحدات CDU والأنابيب مباشرة إلى الشرائح.",
      "AI-стойки выделяют 40–130+ кВт, воздух столько не унесёт. CDU подаёт жидкость к холодным пластинам на GPU и CPU (direct-to-chip).": "توفر رفوف الذكاء الاصطناعي 40–130+ كيلوواط، وهو أكثر مما يمكن للهواء حمله. يقوم وحدة تغذي CDU بتغذية سائل التبريد إلى الألواح الباردة في وحدات GPU والمعالجات (مباشرة إلى الشريحة).",
      "Стойки и PDU": "الرفوف ووحدات توزيع الطاقة",
      "Ряды стоек, в каждую два питания A и B.": "صفوف من الرفوف، كل منها يغذيها من كل من A وB.",
      "В каждую стойку приходят два питания A и B через PDU. Стойки ставят рядами, лицом в холодный коридор.": "كل رف يحصل على تغذيتين، A وB، من خلال وحدات PDU. الرفوف تقف في صفوف، تواجه الممر البارد.",
      "Сеть spine-leaf": "شبكة الأوراق العمودية",
      "Оптика и коммутаторы между стойками.": "الألياف والمفاتيح بين الرفوف.",
      "Узлы GPU соединяют неблокирующей сетью spine-leaf на InfiniBand или Ethernet с RoCE, 400–800 Гб/с на порт. Отдельно идут сети хранения, управления и OOB.": "تتصل عقد GPU بنسيج ورقي غير محجب على InfiniBand أو إيثرنت مع RoCE، بسرعة 400–800 جيجابت/ثانية لكل منفذ. تعمل شبكات التخزين والإدارة وخارج النطاق بشكل منفصل.",
      "Первые GPU-серверы": "خوادم GPU الأولى",
      "8 серверов по 8 GPU.": "8 خوادم مع 8 GPU لكل منها.",
      "8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны NVLink и NVSwitch, между серверами у каждого GPU свой порт 400G.": "8 خوادم × 8 GPUs = 64 GPUs. داخل الخادم، تتحدث GPUs عبر NVLink وNVSwitch; بين الخوادم، لكل GPU منفذ خاص ب 400G.",
      "8 серверов по 8 GPU AMD Instinct = 64 GPU. Внутри сервера GPU связаны Infinity Fabric, между серверами у каждого GPU свой сетевой порт 400G.": "8 خوادم × 8 AMD Instinct GPUs = 64 GPUs. داخل الخادم، يتحدث GPUs عبر Infinity Fabric; بين الخوادم، لكل GPU منفذ خاص ب 400G.",
      "8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны быстрой шиной, между серверами у каждого GPU свой сетевой порт 400G.": "8 خوادم × 8 GPUs = 64 GPUs. داخل الخادم، تشارك GPUs اتصالا سريعا؛ بين الخوادم، لكل GPU منفذ خاص ب 400G.",
      "Хранилище": "التخزين",
      "All-flash для датасетов и чекпоинтов.": "كل الفلاش لمجموعات البيانات ونقاط التفتيش.",
      "Обучение читает датасеты и регулярно пишет чекпоинты. Медленное хранилище — и дорогие GPU простаивают, поэтому ставят параллельные all-flash системы.": "يقرأ التدريب مجموعات البيانات ويكتب نقاط التحقق بشكل متكرر. التخزين البطيء يترك GPUs المكلفة في حالة خمول، لذا تستخدم المجموعات أنظمة فلاش متوازية.",
      "Драйверы и CUDA": "التعريفات وCUDA",
      "Драйверы и ROCm": "التعريفات وROCm",
      "Драйверы и стек ПО": "برامج التشغيل وحزمة البرمجيات",
      "Без софта GPU — просто дорогое железо.": "بدون برمجيات، GPU مجرد معدن غالي الثمن.",
      "Драйвер, CUDA, библиотеки CUDA-X (cuDNN, NCCL) и готовые контейнеры из NGC. Фреймворки вроде PyTorch работают поверх этого стека.": "برنامج التشغيل، CUDA، مكتبات CUDA-X (cuDNN، NCCL) والحاويات الجاهزة من NGC. الأطر مثل PyTorch تعمل فوق هذه المجموعة.",
      "Драйвер amdgpu, ROCm, библиотеки MIOpen и RCCL, код на HIP. Фреймворки вроде PyTorch работают поверх этого стека.": "برنامج تشغيل amdgpu، ROCm، مكتبات MIOpen وRCCL والكود في HIP. الأطر مثل PyTorch تعمل فوق هذه المجموعة.",
      "Драйверы, CUDA или ROCm, библиотеки коллективной связи (NCCL или RCCL) и контейнеры. Фреймворки вроде PyTorch работают поверх этого стека.": "التعريفات، CUDA أو ROCm، مكتبات الاتصال الجماعي (NCCL أو RCCL) والحاويات. الأطر مثل PyTorch تعمل فوق هذه المجموعة.",
      "Планировщик задач": "جدولة المهام",
      "Slurm или Kubernetes делят GPU.": "Slurm أو Kubernetes يشاركان GPUs.",
      "Slurm или Kubernetes делят GPU между командами: очередь, квоты, приоритеты. В Slurm задача просит GPU через --gres=gpu:8.": "تشارك Slurm أو Kubernetes وحدات GPU بين الفرق مع طوابير الانتظار والحصص والأولويات. في Slurm، تطلب الوظيفة GPUs ب --gres=gpu:8.",
      "Центр мониторинга": "مركز العمليات",
      "NOC с телеметрией GPU и инженерии.": "NOC مع GPU وتتبع المنشأة.",
      "Телеметрия GPU, BMC по Redfish, Prometheus и Grafana. Дежурные видят перегрев, ошибки памяти и сбои раньше пользователей.": "قياس GPU، BMCs عبر Redfish، Prometheus وGrafana. يرى فريق المناوبة ارتفاع الحرارة، وأخطاء الذاكرة، والأعطال قبل أن يلاحظ المستخدمون.",
      "Первая модель обучается": "أول نموذج قيد التدريب",
      "AI Factory выходит в онлайн.": "مصنع الذكاء الاصطناعي يعمل على الإنترنت.",
      "Обучение — это прямой и обратный проход на многих GPU сразу. Градиенты между GPU синхронизирует all-reduce по сети, поэтому сеть так важна.": "التدريب يركز على عدة GPU في نفس الوقت. التقليل الشامل عبر الشبكة يزامن التدرجات بين GPUs، ولهذا السبب الشبكة مهمة جدا.",
      "Scalable Unit · 256 GPU": "وحدة قابلة للتوسع · 256 GPU",
      "Ещё два ряда серверов по готовому шаблону.": "صفان إضافيان من الخوادم من قالب مثبت.",
      "Кластер растёт одинаковыми блоками. Scalable Unit — 32 сервера по 8 GPU = 256 GPU с заранее рассчитанной сетью, питанием и охлаждением.": "تنمو المجموعات في كتل متطابقة. الوحدة القابلة للتوسع تتكون من 32 خادما × 8 GPUs = 256 GPU مع تصميم الشبكة والطاقة والتبريد في المقدمة.",
      "Второй зал · 1 024 GPU": "القاعة الثانية · 1,024 GPU",
      "Новый машинный зал рядом с первым.": "قاعة بيانات جديدة بجانب الأولى.",
      "Расширение закладывают заранее: если подстанция и охлаждение рассчитаны впритык, новый зал упрётся в мегаватты, а не в деньги.": "التوسع مخطط له من اليوم الأول: إذا تم تعديل حجم المحطة الفرعية والتبريد بشكل ضيق، فإن القاعة الجديدة تصل إلى حد ميغاواط، وليس حد ميزانية.",
      "SuperPOD · 2 048 GPU": "سوبر بود · 2,048 GPU",
      "Второй трансформатор и ещё охлаждение.": "محول ثان ومزيد من التبريد.",
      "2 048 GPU работают как один суперкомпьютер: неблокирующая сеть, жидкостное охлаждение на всех стойках и автоматический мониторинг каждого узла.": "يعمل 2,048 GPU كحاسوب فائق واحد: قماش غير قابل للانسداد، تبريد سائل على كل رف، ومراقبة آلية لكل عقدة.",
      "Инференс для клиентов": "الاستدلال للعملاء",
      "Фабрика производит токены.": "المصنع ينتج الرموز.",
      "AI Factory производит токены. Инференс-сервис отвечает клиентам: важны задержка, пропускная способность и цена за миллион токенов.": "ينتج مصنع الذكاء الاصطناعي الرموز. خدمة الاستدلال تجيب العملاء: التأخير، معدل الإنتاجية، وتكلفة المليون رمز هي ما يهم.",
      "Твоя AI-фабрика": "مصنع الذكاء الاصطناعي الخاص بك",
      "Пустой участок": "قطعة أرض فارغة",
      "Стройплощадка": "موقع البناء",
      "Стройка ЦОД": "بناء مركز البيانات",
      "Монтаж IT": "تجهيز تكنولوجيا المعلومات",
      "Пусконаладка": "التكليف",
      "AI Factory онлайн": "مصنع الذكاء الاصطناعي عبر الإنترنت",
      "МВт": "ميجاوات",
      "GPU": "GPU",
      "PFLOPS": "PFLOPS",
      "этап": "المسرح",
      "Этап {0} из {1}": "المرحلة {0} من {1}",
      "Бюджет стройки": "ميزانية البناء",
      "Следующий этап": "المرحلة التالية",
      "Построить · {0} XP": "البناء · {0} XP",
      "Не хватает {0} XP": "قصير {0} XP",
      "Заработать уроком": "اكتسبها من خلال درس",
      "≈ {0} урок": "درس ≈ {0}",
      "≈ {0} урока": "≈ دروس {0}",
      "≈ {0} уроков": "≈ دروس {0}",
      "Каждый урок, тренировка и экзамен дают XP. XP — это бюджет стройки: построй фабрику от пустого участка до GPU, софта и клиентов.": "كل درس وتدريب وامتحان يحصل على نقاط خبرة. XP هو ميزانية البناء الخاصة بك: قم بتوسيع المصنع من قطعة أرض فارغة إلى GPUs والبرمجيات والعملاء.",
      "Фабрика построена полностью": "المصنع مكتمل البناء",
      "Все 20 этапов готовы. Держи мощность: повторяй темы, иначе стойки перегреваются.": "تم الانتهاء من جميع المراحل العشرين. حافظ على الطاقة الكاملة: راجع المواضيع، وإلا ستسخونت الرفوف.",
      "План стройки": "خطة البناء",
      "Построено!": "تم البناء!",
      "Что это и зачем": "ما هو ولماذا",
      "Закрыть": "إغلاق",
      "Построить": "البناء",
      "Перегрев: мощность −50%": "ارتفاع درجة الحرارة: −50٪ من الطاقة",
      "Оборудование по темам": "المعدات حسب الموضوع",
      "Уроки по темам ставят и прокачивают оборудование в залах. Повторяй темы вовремя, иначе оборудование перегревается.": "دروس موضوعية تركيب وترقية المعدات في الممرات. راجع المواضيع في الوقت المحدد، أو تسخن المعدات بشكل زائد.",
      "Хватает бюджета на этап «{0}». Загляни на вкладку ЦОД.": "ميزانية كافية ل \"{0}\". افتح علامة تبويب المصنع.",
      "Скоро": "التالي",
      "Готово": "تم",
      "В планах": "مخطط له",
      "Сначала построй этап «{0}»": "ابن \"{0}\" أولا",
      "Этап {0}": "المرحلة {0}",
      "клиенты": "العملاء",
      "онлайн": "عبر الإنترنت",
      "стройка": "المبنى"
    },
    id: {
      "Площадка": "Lokasi",
      "Энергия": "Kekuatan",
      "Здание": "Bangunan",
      "Охлаждение": "Pendinginan",
      "Стойки и сеть": "Rak & jaringan",
      "GPU и данные": "GPU & data",
      "Софт": "Perangkat Lunak",
      "Запуск": "Peluncuran",
      "Масштаб": "Skala",
      "Участок и разметка": "Plot dan survei",
      "Забор, дорога, бытовка и колышки под фундамент.": "Pagar, jalan, kabin situs, dan tiang untuk fondasi.",
      "Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.": "Lokasi dipilih terlebih dahulu berdasarkan daya yang tersedia dan seberapa cepat jaringan dapat menghubungkannya, kemudian berdasarkan serat optik, iklim, dan risiko banjir. Bagi pusat data AI, listrik adalah sumber daya yang paling langka saat ini.",
      "Подстанция и ЛЭП": "Gardu induk dan jalur listrik",
      "Линия высокого напряжения и трансформаторы.": "Jalur tegangan tinggi dan trafo.",
      "Энергия приходит по линии высокого или среднего напряжения, трансформаторы понижают её до 0,4 кВ. AI-кампусы заказывают десятки и сотни МВт, а подключение может занять годы.": "Daya masuk melalui jalur tegangan tinggi atau menengah dan transformator menurunkannya ke 0,4 kV. Kampus AI memesan puluhan hingga ratusan MW, dan koneksi jaringan bisa memakan waktu bertahun-tahun.",
      "Каркас здания": "Cangkang bangunan",
      "Фундамент, колонны, стены и кровля.": "Fondasi, kolom, dinding, dan atap.",
      "Перекрытия рассчитывают на тяжёлые стойки: AI-стойка с жидкостным охлаждением весит 1,3–1,5 т. Нужны высокий потолок и широкий путь доставки оборудования.": "Lantai dirancang untuk rak berat: rak AI berpendingin cairan memiliki berat 1,3–1,5 t. Anda juga membutuhkan langit-langit tinggi dan jalur pengiriman yang luas untuk peralatan.",
      "Машинный зал": "Data hall",
      "Фальшпол и разметка холодных и горячих коридоров.": "Lantai yang dinaikkan dan tata letak lorong dingin dan panas.",
      "White space — зал для IT, grey space — инженерные помещения. Холодный и горячий коридоры изолируют, чтобы потоки воздуха не смешивались.": "Ruang putih adalah ruang untuk TI, ruang abu-abu menahan tanaman. Lorong dingin dan panas tertutup sehingga aliran udara tidak pernah bercampur.",
      "ИБП и батареи": "UPS dan baterai",
      "Два пути питания A и B без единой точки отказа.": "Dua jalur daya, A dan B, tanpa satu titik kegagalan pun.",
      "ИБП с двойным преобразованием держит нагрузку 5–10 минут, пока запускаются генераторы. Два независимых пути A и B (2N) убирают единую точку отказа.": "UPS konversi ganda membawa beban selama 5–10 menit saat generator menyala. Dua jalur independen, A dan B (2N), menghilangkan titik kegagalan tunggal.",
      "Дизель-генераторы": "Generator diesel",
      "Резерв на случай отключения сети.": "Cadangan untuk saat jaringan listrik mati.",
      "Генераторы выходят на нагрузку за 10–15 секунд после сбоя, переключает их ATS. Топлива держат на 12–48 часов и регулярно тестируют под нагрузкой.": "Generator menerima beban 10–15 detik setelah pemadaman, dialihkan oleh ATS. Lokasi menyimpan bahan bakar selama 12–48 jam dan mengujinya secara rutin di bawah beban.",
      "Чиллеры и градирни": "Pendingin dan pendingin kering",
      "Выносят тепло из зала наружу.": "Bawa panas dari lorong ke luar.",
      "Каждый киловатт IT превращается в киловатт тепла. Чиллеры и драйкулеры выносят его наружу, в холод работает free cooling. PUE = вся энергия ЦОД / энергия IT.": "Setiap kilowatt IT menjadi kilowatt panas. Chiller dan dry cooler memindahkannya ke luar, dan pendinginan gratis membantu saat cuaca dingin. PUE = total daya fasilitas / daya TI.",
      "Жидкостное охлаждение": "Pendinginan cairan",
      "CDU и трубы прямо к чипам.": "CDU dan pipa langsung ke chip.",
      "AI-стойки выделяют 40–130+ кВт, воздух столько не унесёт. CDU подаёт жидкость к холодным пластинам на GPU и CPU (direct-to-chip).": "Rak AI menghasilkan 40–130+ kW, lebih banyak daripada yang bisa dibawa udara. CDU memasok cairan pendingin ke pelat dingin pada GPU dan CPU (direct-to-chip).",
      "Стойки и PDU": "Rak dan PDU",
      "Ряды стоек, в каждую два питания A и B.": "Barisan rak, masing-masing diberi makan dari A dan B.",
      "В каждую стойку приходят два питания A и B через PDU. Стойки ставят рядами, лицом в холодный коридор.": "Setiap rak mendapatkan dua feed, A dan B, melalui PDU-nya. Rak-rak berdiri berbaris, menghadap lorong dingin.",
      "Сеть spine-leaf": "Jaringan daun duri",
      "Оптика и коммутаторы между стойками.": "Serat optik dan saklar antar rak.",
      "Узлы GPU соединяют неблокирующей сетью spine-leaf на InfiniBand или Ethernet с RoCE, 400–800 Гб/с на порт. Отдельно идут сети хранения, управления и OOB.": "Node GPU dihubungkan oleh fabric daun spine yang tidak terhalang pada InfiniBand atau Ethernet dengan RoCE, 400–800 Gb/s per port. Penyimpanan, manajemen, dan jaringan out-of-band berjalan secara terpisah.",
      "Первые GPU-серверы": "Server GPU pertama",
      "8 серверов по 8 GPU.": "8 server dengan 8 GPU masing-masing.",
      "8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны NVLink и NVSwitch, между серверами у каждого GPU свой порт 400G.": "8 server × 8 GPU = 64 GPU. Di dalam server, GPU berkomunikasi melalui NVLink dan NVSwitch; antar server, setiap GPU memiliki port 400G sendiri.",
      "8 серверов по 8 GPU AMD Instinct = 64 GPU. Внутри сервера GPU связаны Infinity Fabric, между серверами у каждого GPU свой сетевой порт 400G.": "8 server × 8 AMD Instinct GPU = 64 GPU. Di dalam server, GPU berbicara melalui Infinity Fabric; antara server, setiap GPU memiliki port 400G sendiri.",
      "8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны быстрой шиной, между серверами у каждого GPU свой сетевой порт 400G.": "8 server × 8 GPU = 64 GPU. Di dalam server, GPU berbagi interkoneksi cepat; antar server, setiap GPU memiliki port 400G sendiri.",
      "Хранилище": "Penyimpanan",
      "All-flash для датасетов и чекпоинтов.": "All-flash untuk dataset dan checkpoint.",
      "Обучение читает датасеты и регулярно пишет чекпоинты. Медленное хранилище — и дорогие GPU простаивают, поэтому ставят параллельные all-flash системы.": "Training sering membaca dataset dan menulis checkpoint. Penyimpanan lambat membuat GPU yang mahal tidak aktif, sehingga klaster menggunakan sistem all-flash paralel.",
      "Драйверы и CUDA": "Driver dan CUDA",
      "Драйверы и ROCm": "Driver dan ROCm",
      "Драйверы и стек ПО": "Driver dan tumpukan perangkat lunak",
      "Без софта GPU — просто дорогое железо.": "Tanpa perangkat lunak, GPU hanyalah logam mahal.",
      "Драйвер, CUDA, библиотеки CUDA-X (cuDNN, NCCL) и готовые контейнеры из NGC. Фреймворки вроде PyTorch работают поверх этого стека.": "Driver, CUDA, pustaka CUDA-X (cuDNN, NCCL) dan kontainer siap pakai dari NGC. Framework seperti PyTorch berjalan di atas tumpukan ini.",
      "Драйвер amdgpu, ROCm, библиотеки MIOpen и RCCL, код на HIP. Фреймворки вроде PyTorch работают поверх этого стека.": "Driver amdgpu, ROCm, pustaka dan kode MIOpen dan RCCL di HIP. Framework seperti PyTorch berjalan di atas tumpukan ini.",
      "Драйверы, CUDA или ROCm, библиотеки коллективной связи (NCCL или RCCL) и контейнеры. Фреймворки вроде PyTorch работают поверх этого стека.": "Driver, CUDA atau ROCm, pustaka komunikasi kolektif (NCCL atau RCCL) dan kontainer. Framework seperti PyTorch berjalan di atas tumpukan ini.",
      "Планировщик задач": "Penjadwal pekerjaan",
      "Slurm или Kubernetes делят GPU.": "Slurm atau Kubernetes membagikan GPU.",
      "Slurm или Kubernetes делят GPU между командами: очередь, квоты, приоритеты. В Slurm задача просит GPU через --gres=gpu:8.": "Slurm atau Kubernetes berbagi GPU antar tim dengan antrean, kuota, dan prioritas. Di Slurm, sebuah pekerjaan meminta GPU dengan --gres=gpu:8.",
      "Центр мониторинга": "Pusat operasi",
      "NOC с телеметрией GPU и инженерии.": "NOC dengan GPU dan telemetri fasilitas.",
      "Телеметрия GPU, BMC по Redfish, Prometheus и Grafana. Дежурные видят перегрев, ошибки памяти и сбои раньше пользователей.": "Telemetri GPU, BMC di atas Redfish, Prometheus, dan Grafana. Tim on-call melihat overheating, kesalahan memori, dan kegagalan sebelum pengguna.",
      "Первая модель обучается": "Model pertama dalam pelatihan",
      "AI Factory выходит в онлайн.": "AI Factory mulai online.",
      "Обучение — это прямой и обратный проход на многих GPU сразу. Градиенты между GPU синхронизирует all-reduce по сети, поэтому сеть так важна.": "Latihan berjalan maju dan mundur pada banyak GPU sekaligus. All-reduce over the network menyinkronkan gradien antar GPU, itulah sebabnya jaringan sangat penting.",
      "Scalable Unit · 256 GPU": "Unit Skalabel · 256 GPU",
      "Ещё два ряда серверов по готовому шаблону.": "Dua baris server lagi dari template yang sudah terbukti.",
      "Кластер растёт одинаковыми блоками. Scalable Unit — 32 сервера по 8 GPU = 256 GPU с заранее рассчитанной сетью, питанием и охлаждением.": "Kelompok tumbuh dalam blok yang identik. Unit Skalabel terdiri dari 32 server × 8 GPU = 256 GPU dengan jaringan, daya, dan pendinginan yang dirancang di depan.",
      "Второй зал · 1 024 GPU": "Aula kedua · 1.024 GPU",
      "Новый машинный зал рядом с первым.": "Sebuah aula data baru di sebelah yang pertama.",
      "Расширение закладывают заранее: если подстанция и охлаждение рассчитаны впритык, новый зал упрётся в мегаватты, а не в деньги.": "Perluasan direncanakan sejak hari pertama: jika gardu induk dan pendinginan ukurannya ketat, aula baru mencapai batas megawatt, bukan batas anggaran.",
      "SuperPOD · 2 048 GPU": "SuperPOD · 2.048 GPU",
      "Второй трансформатор и ещё охлаждение.": "Transformator kedua dan pendinginan tambahan.",
      "2 048 GPU работают как один суперкомпьютер: неблокирующая сеть, жидкостное охлаждение на всех стойках и автоматический мониторинг каждого узла.": "2.048 GPU bekerja sebagai satu superkomputer: kain yang tidak menyumbat, pendinginan cairan di setiap rak, dan pemantauan otomatis setiap node.",
      "Инференс для клиентов": "Inferensi untuk pelanggan",
      "Фабрика производит токены.": "Pabrik memproduksi token.",
      "AI Factory производит токены. Инференс-сервис отвечает клиентам: важны задержка, пропускная способность и цена за миллион токенов.": "Pabrik AI menghasilkan token. Layanan inferensi menjawab pelanggan: latensi, throughput, dan biaya per juta token adalah yang penting.",
      "Твоя AI-фабрика": "Pabrik AI Anda",
      "Пустой участок": "Lahan kosong",
      "Стройплощадка": "Lokasi konstruksi",
      "Стройка ЦОД": "Pembangunan pusat data",
      "Монтаж IT": "Pemasangan IT",
      "Пусконаладка": "Penugasan",
      "AI Factory онлайн": "Pabrik AI online",
      "МВт": "MW",
      "GPU": "GPU",
      "PFLOPS": "PFLOPS",
      "этап": "panggung",
      "Этап {0} из {1}": "Tahap {0} dari {1}",
      "Бюджет стройки": "Membangun anggaran",
      "Следующий этап": "Tahap berikutnya",
      "Построить · {0} XP": "Bangun · {0} XP",
      "Не хватает {0} XP": "{0} XP singkat",
      "Заработать уроком": "Dapatkan dengan pelajaran",
      "≈ {0} урок": "≈ pelajaran {0}",
      "≈ {0} урока": "≈ pelajaran {0}",
      "≈ {0} уроков": "≈ pelajaran {0}",
      "Каждый урок, тренировка и экзамен дают XP. XP — это бюджет стройки: построй фабрику от пустого участка до GPU, софта и клиентов.": "Setiap pelajaran, latihan, dan ujian menghasilkan XP. XP adalah anggaran pembangunan Anda: kembangkan pabrik dari lahan kosong menjadi GPU, perangkat lunak, dan pelanggan.",
      "Фабрика построена полностью": "Pabrik sudah sepenuhnya dibangun",
      "Все 20 этапов готовы. Держи мощность: повторяй темы, иначе стойки перегреваются.": "Semua 20 tahap telah selesai. Jaga daya penuh: tinjau topik, atau rak akan terlalu panas.",
      "План стройки": "Rencana pembangunan",
      "Построено!": "Sudah dibangun!",
      "Что это и зачем": "Apa itu dan mengapa",
      "Закрыть": "Tutup",
      "Построить": "Build",
      "Перегрев: мощность −50%": "Panas berlebih: −50% daya",
      "Оборудование по темам": "Peralatan berdasarkan topik",
      "Уроки по темам ставят и прокачивают оборудование в залах. Повторяй темы вовремя, иначе оборудование перегревается.": "Pelajaran topik memasang dan meningkatkan peralatan di lorong. Tinjau topik tepat waktu, atau peralatan akan terlalu panas.",
      "Хватает бюджета на этап «{0}». Загляни на вкладку ЦОД.": "Anggaran cukup untuk \"{0}\". Buka tab Pabrik.",
      "Скоро": "Selanjutnya",
      "Готово": "Selesai",
      "В планах": "Direncanakan",
      "Сначала построй этап «{0}»": "Bangun \"{0}\" dulu",
      "Этап {0}": "Tahap {0}",
      "клиенты": "pelanggan",
      "онлайн": "online",
      "стройка": "bangunan"
    },
    es: {
      'Площадка': 'Terreno', 'Энергия': 'Energía', 'Здание': 'Edificio', 'Охлаждение': 'Refrigeración', 'Стойки и сеть': 'Racks y red', 'GPU и данные': 'GPU y datos', 'Софт': 'Software', 'Запуск': 'Arranque', 'Масштаб': 'Escala',
      'Участок и разметка': 'Terreno y replanteo', 'Забор, дорога, бытовка и колышки под фундамент.': 'Valla, camino, caseta de obra y estacas para la cimentación.',
      'Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.': 'El terreno se elige primero por la potencia disponible y el plazo de conexión a la red, luego por fibra, clima y riesgo de inundación. Para los centros de datos de IA, la energía es hoy el recurso más escaso.',
      'Подстанция и ЛЭП': 'Subestación y línea eléctrica', 'Линия высокого напряжения и трансформаторы.': 'Línea de alta tensión y transformadores.',
      'Энергия приходит по линии высокого или среднего напряжения, трансформаторы понижают её до 0,4 кВ. AI-кампусы заказывают десятки и сотни МВт, а подключение может занять годы.': 'La energía llega por una línea de alta o media tensión y los transformadores la bajan a 0,4 kV. Los campus de IA piden decenas o cientos de MW, y la conexión puede tardar años.',
      'Каркас здания': 'Estructura del edificio', 'Фундамент, колонны, стены и кровля.': 'Cimentación, columnas, muros y cubierta.',
      'Перекрытия рассчитывают на тяжёлые стойки: AI-стойка с жидкостным охлаждением весит 1,3–1,5 т. Нужны высокий потолок и широкий путь доставки оборудования.': 'Los forjados se calculan para racks pesados: un rack de IA con refrigeración líquida pesa 1,3–1,5 t. Hacen falta techos altos y una ruta de entrega amplia.',
      'Машинный зал': 'Sala de datos', 'Фальшпол и разметка холодных и горячих коридоров.': 'Suelo técnico y trazado de pasillos fríos y calientes.',
      'White space — зал для IT, grey space — инженерные помещения. Холодный и горячий коридоры изолируют, чтобы потоки воздуха не смешивались.': 'El white space es la sala de TI y el grey space aloja las instalaciones. Los pasillos fríos y calientes se confinan para que el aire no se mezcle.',
      'ИБП и батареи': 'SAI y baterías', 'Два пути питания A и B без единой точки отказа.': 'Dos vías de energía, A y B, sin punto único de fallo.',
      'ИБП с двойным преобразованием держит нагрузку 5–10 минут, пока запускаются генераторы. Два независимых пути A и B (2N) убирают единую точку отказа.': 'Un SAI de doble conversión sostiene la carga 5–10 minutos mientras arrancan los generadores. Dos vías independientes, A y B (2N), eliminan el punto único de fallo.',
      'Дизель-генераторы': 'Generadores diésel', 'Резерв на случай отключения сети.': 'Respaldo para cuando cae la red.',
      'Генераторы выходят на нагрузку за 10–15 секунд после сбоя, переключает их ATS. Топлива держат на 12–48 часов и регулярно тестируют под нагрузкой.': 'Los generadores toman la carga 10–15 segundos tras un corte, conmutados por un ATS. Se guarda combustible para 12–48 horas y se prueban con carga con regularidad.',
      'Чиллеры и градирни': 'Enfriadoras y dry coolers', 'Выносят тепло из зала наружу.': 'Sacan el calor de la sala al exterior.',
      'Каждый киловатт IT превращается в киловатт тепла. Чиллеры и драйкулеры выносят его наружу, в холод работает free cooling. PUE = вся энергия ЦОД / энергия IT.': 'Cada kilovatio de TI se convierte en un kilovatio de calor. Las enfriadoras y los dry coolers lo sacan fuera, y con frío ayuda el free cooling. PUE = energía total / energía de TI.',
      'Жидкостное охлаждение': 'Refrigeración líquida', 'CDU и трубы прямо к чипам.': 'CDU y tuberías directas a los chips.',
      'AI-стойки выделяют 40–130+ кВт, воздух столько не унесёт. CDU подаёт жидкость к холодным пластинам на GPU и CPU (direct-to-chip).': 'Los racks de IA disipan 40–130+ kW, más de lo que el aire puede llevarse. Una CDU lleva líquido a placas frías sobre las GPU y CPU (direct-to-chip).',
      'Стойки и PDU': 'Racks y PDU', 'Ряды стоек, в каждую два питания A и B.': 'Filas de racks, cada uno con alimentación A y B.',
      'В каждую стойку приходят два питания A и B через PDU. Стойки ставят рядами, лицом в холодный коридор.': 'Cada rack recibe dos alimentaciones, A y B, por sus PDU. Los racks van en filas, de frente al pasillo frío.',
      'Сеть spine-leaf': 'Red spine-leaf', 'Оптика и коммутаторы между стойками.': 'Fibra y switches entre los racks.',
      'Узлы GPU соединяют неблокирующей сетью spine-leaf на InfiniBand или Ethernet с RoCE, 400–800 Гб/с на порт. Отдельно идут сети хранения, управления и OOB.': 'Los nodos GPU se unen con una red spine-leaf no bloqueante en InfiniBand o Ethernet con RoCE, 400–800 Gb/s por puerto. Almacenamiento, gestión y fuera de banda van en redes aparte.',
      'Первые GPU-серверы': 'Primeros servidores GPU', '8 серверов по 8 GPU.': '8 servidores con 8 GPU cada uno.',
      '8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны NVLink и NVSwitch, между серверами у каждого GPU свой порт 400G.': '8 servidores × 8 GPU = 64 GPU. Dentro del servidor las GPU se comunican por NVLink y NVSwitch; entre servidores cada GPU tiene su propio puerto de 400G.',
      '8 серверов по 8 GPU AMD Instinct = 64 GPU. Внутри сервера GPU связаны Infinity Fabric, между серверами у каждого GPU свой сетевой порт 400G.': '8 servidores × 8 GPU AMD Instinct = 64 GPU. Dentro del servidor se comunican por Infinity Fabric; entre servidores cada GPU tiene su propio puerto de 400G.',
      '8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны быстрой шиной, между серверами у каждого GPU свой сетевой порт 400G.': '8 servidores × 8 GPU = 64 GPU. Dentro del servidor las GPU comparten una interconexión rápida; entre servidores cada GPU tiene su propio puerto de 400G.',
      'Хранилище': 'Almacenamiento', 'All-flash для датасетов и чекпоинтов.': 'All-flash para datasets y checkpoints.',
      'Обучение читает датасеты и регулярно пишет чекпоинты. Медленное хранилище — и дорогие GPU простаивают, поэтому ставят параллельные all-flash системы.': 'El entrenamiento lee datasets y escribe checkpoints a menudo. Con un almacenamiento lento las GPU caras esperan, por eso se usan sistemas all-flash paralelos.',
      'Драйверы и CUDA': 'Drivers y CUDA', 'Драйверы и ROCm': 'Drivers y ROCm', 'Драйверы и стек ПО': 'Drivers y pila de software', 'Без софта GPU — просто дорогое железо.': 'Sin software, una GPU es solo hardware caro.',
      'Драйвер, CUDA, библиотеки CUDA-X (cuDNN, NCCL) и готовые контейнеры из NGC. Фреймворки вроде PyTorch работают поверх этого стека.': 'Driver, CUDA, las bibliotecas CUDA-X (cuDNN, NCCL) y contenedores listos de NGC. Frameworks como PyTorch funcionan sobre esta pila.',
      'Драйвер amdgpu, ROCm, библиотеки MIOpen и RCCL, код на HIP. Фреймворки вроде PyTorch работают поверх этого стека.': 'El driver amdgpu, ROCm, las bibliotecas MIOpen y RCCL y código en HIP. Frameworks como PyTorch funcionan sobre esta pila.',
      'Драйверы, CUDA или ROCm, библиотеки коллективной связи (NCCL или RCCL) и контейнеры. Фреймворки вроде PyTorch работают поверх этого стека.': 'Drivers, CUDA o ROCm, bibliotecas de comunicación colectiva (NCCL o RCCL) y contenedores. Frameworks como PyTorch funcionan sobre esta pila.',
      'Планировщик задач': 'Planificador de trabajos', 'Slurm или Kubernetes делят GPU.': 'Slurm o Kubernetes reparten las GPU.',
      'Slurm или Kubernetes делят GPU между командами: очередь, квоты, приоритеты. В Slurm задача просит GPU через --gres=gpu:8.': 'Slurm o Kubernetes reparten las GPU entre equipos con colas, cuotas y prioridades. En Slurm un trabajo pide GPU con --gres=gpu:8.',
      'Центр мониторинга': 'Centro de operaciones', 'NOC с телеметрией GPU и инженерии.': 'Un NOC con telemetría de GPU e instalaciones.',
      'Телеметрия GPU, BMC по Redfish, Prometheus и Grafana. Дежурные видят перегрев, ошибки памяти и сбои раньше пользователей.': 'Telemetría de GPU, BMC por Redfish, Prometheus y Grafana. La guardia ve sobrecalentamientos, errores de memoria y fallos antes que los usuarios.',
      'Первая модель обучается': 'Primer modelo entrenando', 'AI Factory выходит в онлайн.': 'La AI Factory entra en línea.',
      'Обучение — это прямой и обратный проход на многих GPU сразу. Градиенты между GPU синхронизирует all-reduce по сети, поэтому сеть так важна.': 'Entrenar es hacer pasadas hacia delante y hacia atrás en muchas GPU a la vez. Un all-reduce por la red sincroniza los gradientes, por eso la red importa tanto.',
      'Scalable Unit · 256 GPU': 'Scalable Unit · 256 GPU', 'Ещё два ряда серверов по готовому шаблону.': 'Dos filas más de servidores con una plantilla probada.',
      'Кластер растёт одинаковыми блоками. Scalable Unit — 32 сервера по 8 GPU = 256 GPU с заранее рассчитанной сетью, питанием и охлаждением.': 'Los clústeres crecen en bloques iguales. Una Scalable Unit son 32 servidores × 8 GPU = 256 GPU con red, energía y refrigeración diseñadas de antemano.',
      'Второй зал · 1 024 GPU': 'Segunda sala · 1024 GPU', 'Новый машинный зал рядом с первым.': 'Una nueva sala de datos junto a la primera.',
      'Расширение закладывают заранее: если подстанция и охлаждение рассчитаны впритык, новый зал упрётся в мегаватты, а не в деньги.': 'La ampliación se planifica desde el principio: si la subestación y la refrigeración se dimensionaron justas, la nueva sala choca con los megavatios, no con el presupuesto.',
      'SuperPOD · 2 048 GPU': 'SuperPOD · 2048 GPU', 'Второй трансформатор и ещё охлаждение.': 'Un segundo transformador y más refrigeración.',
      '2 048 GPU работают как один суперкомпьютер: неблокирующая сеть, жидкостное охлаждение на всех стойках и автоматический мониторинг каждого узла.': '2048 GPU funcionan como un solo superordenador: red no bloqueante, refrigeración líquida en todos los racks y monitorización automática de cada nodo.',
      'Инференс для клиентов': 'Inferencia para clientes', 'Фабрика производит токены.': 'La fábrica produce tokens.',
      'AI Factory производит токены. Инференс-сервис отвечает клиентам: важны задержка, пропускная способность и цена за миллион токенов.': 'Una AI Factory produce tokens. El servicio de inferencia responde a los clientes: importan la latencia, el rendimiento y el coste por millón de tokens.',
      'Твоя AI-фабрика': 'Tu AI Factory', 'Пустой участок': 'Terreno vacío', 'Стройплощадка': 'Obra', 'Стройка ЦОД': 'Construcción del centro de datos', 'Монтаж IT': 'Montaje de TI', 'Пусконаладка': 'Puesta en marcha', 'AI Factory онлайн': 'AI Factory en línea',
      'МВт': 'MW', 'GPU': 'GPU', 'PFLOPS': 'PFLOPS', 'этап': 'etapa', 'Этап {0} из {1}': 'Etapa {0} de {1}',
      'Бюджет стройки': 'Presupuesto de obra', 'Следующий этап': 'Siguiente etapa', 'Построить · {0} XP': 'Construir · {0} XP', 'Не хватает {0} XP': 'Faltan {0} XP', 'Заработать уроком': 'Gánalo con una lección',
      '≈ {0} урок': '≈ {0} lección', '≈ {0} урока': '≈ {0} lecciones', '≈ {0} уроков': '≈ {0} lecciones',
      'Каждый урок, тренировка и экзамен дают XP. XP — это бюджет стройки: построй фабрику от пустого участка до GPU, софта и клиентов.': 'Cada lección, práctica y examen da XP. El XP es tu presupuesto de obra: lleva la fábrica de un terreno vacío a GPU, software y clientes.',
      'Фабрика построена полностью': 'La fábrica está terminada', 'Все 20 этапов готовы. Держи мощность: повторяй темы, иначе стойки перегреваются.': 'Las 20 etapas están listas. Mantén la potencia: repasa los temas o los racks se sobrecalientan.',
      'План стройки': 'Plan de obra', 'Построено!': '¡Construido!', 'Что это и зачем': 'Qué es y para qué', 'Закрыть': 'Cerrar', 'Построить': 'Construir',
      'Перегрев: мощность −50%': 'Sobrecalentamiento: −50 % de potencia', 'Оборудование по темам': 'Equipos por tema', 'Уроки по темам ставят и прокачивают оборудование в залах. Повторяй темы вовремя, иначе оборудование перегревается.': 'Las lecciones de cada tema instalan y mejoran equipos en las salas. Repasa a tiempo o los equipos se sobrecalientan.',
      'Хватает бюджета на этап «{0}». Загляни на вкладку ЦОД.': 'Hay presupuesto para «{0}». Abre la pestaña Fábrica.', 'Скоро': 'Siguiente', 'Готово': 'Hecho', 'В планах': 'Previsto',
      'Сначала построй этап «{0}»': 'Primero construye «{0}»', 'Этап {0}': 'Etapa {0}', 'клиенты': 'clientes', 'онлайн': 'en línea', 'стройка': 'en obra',
    },
    vi: {
  "Площадка": "Địa điểm",
  "Энергия": "Nguồn điện",
  "Здание": "Xây dựng",
  "Охлаждение": "Làm mát",
  "Стойки и сеть": "Tủ rack & mạng",
  "GPU и данные": "GPU & dữ liệu",
  "Софт": "Phần mềm",
  "Запуск": "Phát hành",
  "Масштаб": "Tỉ lệ",
  "Участок и разметка": "Lô đất và khảo sát",
  "Забор, дорога, бытовка и колышки под фундамент.": "Hàng rào, đường, nhà tạm công trường và cọc mốc cho móng.",
  "Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.": "Một địa điểm được lựa chọn trước tiên dựa trên nguồn điện sẵn có và thời gian lưới điện có thể kết nối với địa điểm đó, sau đó là dựa trên cáp quang, khí hậu và nguy cơ lũ lụt. Đối với các trung tâm dữ liệu AI, điện năng hiện là nguồn lực khan hiếm nhất.",
  "Подстанция и ЛЭП": "Trạm biến áp và đường dây điện",
  "Линия высокого напряжения и трансформаторы.": "Đường dây cao thế và máy biến áp.",
  "Энергия приходит по линии высокого или среднего напряжения, трансформаторы понижают её до 0,4 кВ. AI-кампусы заказывают десятки и сотни МВт, а подключение может занять годы.": "Điện được truyền đến qua đường dây điện áp cao hoặc trung thế và các máy biến áp hạ áp xuống 0,4 kV. Các khu phức hợp AI đặt hàng từ hàng chục đến hàng trăm MW và việc đấu nối lưới điện có thể mất nhiều năm.",
  "Каркас здания": "Phần thô của tòa nhà",
  "Фундамент, колонны, стены и кровля.": "Móng, cột, tường và mái.",
  "Перекрытия рассчитывают на тяжёлые стойки: AI-стойка с жидкостным охлаждением весит 1,3–1,5 т. Нужны высокий потолок и широкий путь доставки оборудования.": "Sàn được thiết kế để chịu được tủ rack nặng: một tủ rack AI làm mát bằng chất lỏng nặng 1,3–1,5 tấn. Bạn cũng cần trần nhà cao và lối vận chuyển thiết bị rộng rãi.",
  "Машинный зал": "Phòng dữ liệu",
  "Фальшпол и разметка холодных и горячих коридоров.": "Sàn nâng và bố cục lối đi lạnh và lối đi nóng.",
  "White space — зал для IT, grey space — инженерные помещения. Холодный и горячий коридоры изолируют, чтобы потоки воздуха не смешивались.": "Không gian trắng là chỗ dành cho CNTT, không gian xám là chỗ dành cho nhà máy. Các lối đi lạnh và nóng được ngăn cách để các luồng không khí không bao giờ trộn lẫn.",
  "ИБП и батареи": "UPS và ắc quy",
  "Два пути питания A и B без единой точки отказа.": "Hai đường truyền điện, A và B, không có điểm hỏng hóc duy nhất.",
  "ИБП с двойным преобразованием держит нагрузку 5–10 минут, пока запускаются генераторы. Два независимых пути A и B (2N) убирают единую точку отказа.": "Một UPS chuyển đổi kép đảm nhận tải trong 5–10 phút trong khi các máy phát điện khởi động. Hai đường độc lập, A và B (2N), loại bỏ điểm lỗi đơn.",
  "Дизель-генераторы": "Máy phát điện động cơ diesel để",
  "Резерв на случай отключения сети.": "Nguồn dự phòng cho trường hợp mất điện lưới.",
  "Генераторы выходят на нагрузку за 10–15 секунд после сбоя, переключает их ATS. Топлива держат на 12–48 часов и регулярно тестируют под нагрузкой.": "Máy phát điện đảm nhận tải 10–15 giây sau khi mất điện, được bật bởi một ATS. Các địa điểm lưu trữ lượng nhiên liệu đủ dùng trong 12–48 giờ và thường xuyên kiểm tra máy phát điện khi đang chịu tải.",
  "Чиллеры и градирни": "Máy làm lạnh và máy làm mát khô",
  "Выносят тепло из зала наружу.": "Đưa hơi nóng từ hành lang ra ngoài.",
  "Каждый киловатт IT превращается в киловатт тепла. Чиллеры и драйкулеры выносят его наружу, в холод работает free cooling. PUE = вся энергия ЦОД / энергия IT.": "Mỗi kilowatt điện năng CNTT sẽ trở thành một kilowatt nhiệt. Các máy làm lạnh và máy làm mát khô đưa nhiệt ra bên ngoài, còn hệ thống làm mát tự nhiên giúp ích khi thời tiết lạnh. PUE = tổng công suất của cơ sở vật chất / công suất CNTT.",
  "Жидкостное охлаждение": "Chất làm mát",
  "CDU и трубы прямо к чипам.": "CDU và đường ống dẫn thẳng đến các chip.",
  "AI-стойки выделяют 40–130+ кВт, воздух столько не унесёт. CDU подаёт жидкость к холодным пластинам на GPU и CPU (direct-to-chip).": "Các tủ rack AI tỏa ra 40–130+ kW, nhiều hơn mức không khí có thể mang đi. CDU cung cấp chất làm mát cho các tấm làm mát trên GPU và CPU (trực tiếp đến chip).",
  "Стойки и PDU": "Tủ rack và PDU",
  "Ряды стоек, в каждую два питания A и B.": "Các dãy tủ rack, mỗi tủ được cấp nguồn từ cả A và B.",
  "В каждую стойку приходят два питания A и B через PDU. Стойки ставят рядами, лицом в холодный коридор.": "Mỗi tủ rack nhận hai nguồn cấp điện, A và B, thông qua các PDU của tủ. Các tủ rack được xếp thành hàng, hướng về lối đi lạnh.",
  "Сеть spine-leaf": "Mạng Spine-Leaf",
  "Оптика и коммутаторы между стойками.": "Cáp quang và các thiết bị chuyển mạch giữa các tủ rack.",
  "Узлы GPU соединяют неблокирующей сетью spine-leaf на InfiniBand или Ethernet с RoCE, 400–800 Гб/с на порт. Отдельно идут сети хранения, управления и OOB.": "Các nút GPU được kết nối bằng cấu trúc mạng spine-leaf không chặn trên InfiniBand hoặc Ethernet với RoCE, 400–800 Gb/s mỗi cổng. Các mạng lưu trữ, quản lý và ngoài băng tần hoạt động riêng biệt.",
  "Первые GPU-серверы": "Máy chủ GPU đầu tiên",
  "8 серверов по 8 GPU.": "8 máy chủ, mỗi máy chủ có 8 GPU.",
  "8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны NVLink и NVSwitch, между серверами у каждого GPU свой порт 400G.": "8 máy chủ × 8 GPU = 64 GPU. Bên trong một máy chủ, các GPU giao tiếp qua NVLink và NVSwitch; giữa các máy chủ, mỗi GPU có cổng 400G riêng.",
  "8 серверов по 8 GPU AMD Instinct = 64 GPU. Внутри сервера GPU связаны Infinity Fabric, между серверами у каждого GPU свой сетевой порт 400G.": "8 máy chủ × 8 GPU AMD Instinct = 64 GPU. Bên trong một máy chủ, các GPU giao tiếp qua Infinity Fabric; giữa các máy chủ, mỗi GPU có cổng 400G riêng.",
  "8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны быстрой шиной, между серверами у каждого GPU свой сетевой порт 400G.": "8 máy chủ × 8 GPU = 64 GPU. Bên trong một máy chủ, các GPU chia sẻ một kết nối liên kết tốc độ cao; giữa các máy chủ, mỗi GPU có cổng 400G riêng.",
  "Хранилище": "Lưu trữ",
  "All-flash для датасетов и чекпоинтов.": "Kiến trúc toàn bộ ổ flash cho các tập dữ liệu và điểm kiểm tra.",
  "Обучение читает датасеты и регулярно пишет чекпоинты. Медленное хранилище — и дорогие GPU простаивают, поэтому ставят параллельные all-flash системы.": "Quá trình đào tạo thường xuyên đọc các tập dữ liệu và ghi các điểm kiểm soát. Bộ nhớ chậm khiến các GPU đắt tiền bị nhàn rỗi, vì vậy các cụm sử dụng các hệ thống toàn bộ ổ flash song song.",
  "Драйверы и CUDA": "Trình điều khiển và CUDA",
  "Драйверы и ROCm": "Trình điều khiển và ROCm",
  "Драйверы и стек ПО": "Trình điều khiển và ngăn xếp phần mềm",
  "Без софта GPU — просто дорогое железо.": "Nếu không có phần mềm, GPU chỉ là một khối kim loại đắt tiền.",
  "Драйвер, CUDA, библиотеки CUDA-X (cuDNN, NCCL) и готовые контейнеры из NGC. Фреймворки вроде PyTorch работают поверх этого стека.": "Trình điều khiển, CUDA, các thư viện CUDA-X (cuDNN, NCCL) và các container sẵn sàng từ NGC. Các khung như PyTorch chạy trên ngăn xếp này.",
  "Драйвер amdgpu, ROCm, библиотеки MIOpen и RCCL, код на HIP. Фреймворки вроде PyTorch работают поверх этого стека.": "Trình điều khiển amdgpu, ROCm, các thư viện MIOpen và RCCL cũng như mã trong HIP. Các khung như PyTorch chạy trên ngăn xếp này.",
  "Драйверы, CUDA или ROCm, библиотеки коллективной связи (NCCL или RCCL) и контейнеры. Фреймворки вроде PyTorch работают поверх этого стека.": "Trình điều khiển, CUDA hoặc ROCm, các thư viện giao tiếp tập thể (NCCL hoặc RCCL) và các bộ chứa. Các khung như PyTorch chạy trên ngăn xếp này.",
  "Планировщик задач": "người sắp đặt chương trình công tác",
  "Slurm или Kubernetes делят GPU.": "Slurm hoặc Kubernetes chia sẻ các GPU.",
  "Slurm или Kubernetes делят GPU между командами: очередь, квоты, приоритеты. В Slurm задача просит GPU через --gres=gpu:8.": "Slurm hoặc Kubernetes chia sẻ GPU giữa các nhóm với hàng đợi, hạn mức và mức độ ưu tiên. Trong Slurm, một tác vụ yêu cầu GPU bằng lệnh --gres=gpu:8.",
  "Центр мониторинга": "\t· Trung tâm hoạt động",
  "NOC с телеметрией GPU и инженерии.": "Một NOC có GPU và hệ thống đo từ xa của cơ sở.",
  "Телеметрия GPU, BMC по Redfish, Prometheus и Grafana. Дежурные видят перегрев, ошибки памяти и сбои раньше пользователей.": "Dữ liệu đo từ xa GPU, BMC qua Redfish, Prometheus và Grafana. Nhóm trực nhận thấy tình trạng quá nhiệt, lỗi bộ nhớ và sự cố trước cả người dùng.",
  "Первая модель обучается": "Mô hình đầu tiên trong quá trình đào tạo",
  "AI Factory выходит в онлайн.": "AI Factory đi vào hoạt động trực tuyến.",
  "Обучение — это прямой и обратный проход на многих GPU сразу. Градиенты между GPU синхронизирует all-reduce по сети, поэтому сеть так важна.": "Quá trình đào tạo thực hiện các lượt chuyển tiếp và ngược trên nhiều GPU cùng một lúc. Một phép toán all-reduce trên mạng đồng bộ hóa các gradient giữa các GPU, đó là lý do tại sao mạng lại quan trọng đến vậy.",
  "Scalable Unit · 256 GPU": "Cụm có thể mở rộng · 256 GPU",
  "Ещё два ряда серверов по готовому шаблону.": "Thêm hai hàng máy chủ nữa từ một mẫu đã được kiểm chứng.",
  "Кластер растёт одинаковыми блоками. Scalable Unit — 32 сервера по 8 GPU = 256 GPU с заранее рассчитанной сетью, питанием и охлаждением.": "Các cụm phát triển theo các khối giống hệt nhau. Một Đơn vị có thể mở rộng gồm 32 máy chủ × 8 GPU = 256 GPU, với mạng, nguồn điện và hệ thống làm mát được thiết kế sẵn.",
  "Второй зал · 1 024 GPU": "Hội trường thứ hai · 1.024 GPU",
  "Новый машинный зал рядом с первым.": "Một phòng dữ liệu mới bên cạnh phòng dữ liệu đầu tiên.",
  "Расширение закладывают заранее: если подстанция и охлаждение рассчитаны впритык, новый зал упрётся в мегаватты, а не в деньги.": "Việc mở rộng được lên kế hoạch ngay từ ngày đầu tiên: nếu trạm biến áp và hệ thống làm mát được thiết kế với quy mô vừa khít, một nhà máy mới sẽ đạt đến giới hạn megawatt, chứ không phải giới hạn ngân sách.",
  "SuperPOD · 2 048 GPU": "SuperPOD · 2.048 GPU",
  "Второй трансформатор и ещё охлаждение.": "Một máy biến áp thứ hai và hệ thống làm mát lớn hơn.",
  "2 048 GPU работают как один суперкомпьютер: неблокирующая сеть, жидкостное охлаждение на всех стойках и автоматический мониторинг каждого узла.": "2.048 GPU hoạt động như một siêu máy tính: cấu trúc phi chặn, làm mát bằng chất lỏng ở mọi tủ rack và giám sát tự động mọi nút.",
  "Инференс для клиентов": "Suy luận cho khách hàng",
  "Фабрика производит токены.": "Nhà máy sản xuất token.",
  "AI Factory производит токены. Инференс-сервис отвечает клиентам: важны задержка, пропускная способность и цена за миллион токенов.": "Một Nhà máy AI tạo ra các token. Dịch vụ suy luận trả lời khách hàng: độ trễ, thông lượng và chi phí trên mỗi triệu token là những yếu tố quan trọng.",
  "Твоя AI-фабрика": "Nhà máy AI của bạn",
  "Пустой участок": "Biểu đồ trống",
  "Стройплощадка": "mặt bằng công trường",
  "Стройка ЦОД": "Xây dựng trung tâm dữ liệu",
  "Монтаж IT": "Thiết bị CNTT",
  "Пусконаладка": "Chạy thử nước",
  "AI Factory онлайн": "AI Factory trực tuyến",
  "МВт": "MW",
  "GPU": "GPU",
  "PFLOPS": "PFLOPS",
  "этап": "tầng, bệ",
  "Этап {0} из {1}": "Giai đoạn {0}/{1}",
  "Бюджет стройки": "Lập ngân sách",
  "Следующий этап": "GIAI ĐOẠN TIẾP THEO",
  "Построить · {0} XP": "Xây dựng · {0} XP",
  "Не хватает {0} XP": "Thiếu {0} XP",
  "Заработать уроком": "Kiếm tiền bằng một buổi học",
  "≈ {0} урок": "≈ {0} lesson",
  "≈ {0} урока": "≈ {0} lessons",
  "≈ {0} уроков": "≈ {0} lessons",
  "Каждый урок, тренировка и экзамен дают XP. XP — это бюджет стройки: построй фабрику от пустого участка до GPU, софта и клиентов.": "Mỗi bài học, bài thực hành và bài kiểm tra đều giúp bạn tích lũy XP. XP là ngân sách xây dựng của bạn: phát triển nhà máy từ một khu đất trống thành nơi có GPU, phần mềm và khách hàng.",
  "Фабрика построена полностью": "Nhà máy đã được xây dựng hoàn chỉnh",
  "Все 20 этапов готовы. Держи мощность: повторяй темы, иначе стойки перегреваются.": "Đã hoàn thành tất cả 20 giai đoạn. Duy trì ở công suất tối đa: xem lại các chủ đề, nếu không các giá đỡ sẽ bị quá nhiệt.",
  "План стройки": "Xây dựng kế hoạch",
  "Построено!": "Năm xây dựng",
  "Что это и зачем": "Đó là gì và tại sao",
  "Закрыть": "Đóng",
  "Построить": "Xây dựng",
  "Перегрев: мощность −50%": "Quá nhiệt: −50% công suất",
  "Оборудование по темам": "Thiết bị theo chủ đề",
  "Уроки по темам ставят и прокачивают оборудование в залах. Повторяй темы вовремя, иначе оборудование перегревается.": "Các bài học chủ đề lắp đặt và nâng cấp thiết bị trong các hội trường. Xem lại các chủ đề đúng hạn, nếu không thiết bị sẽ bị quá nhiệt.",
  "Хватает бюджета на этап «{0}». Загляни на вкладку ЦОД.": "Đủ ngân sách cho “{0}”. Mở tab Nhà máy.",
  "Скоро": "Tiếp theo",
  "Готово": "Hoàn thành",
  "В планах": "Dự kiến",
  "Сначала построй этап «{0}»": "Xây dựng “{0}” trước",
  "Этап {0}": "Giai Đoạn {0}",
  "клиенты": "khách hàng.",
  "онлайн": "Online",
  "стройка": "công trình xây dựng"
},
  };
  if (T[LANG]) Object.assign(DICT, T[LANG]);
})();

// Same rule as VENDOR in app.js (which lives inside its own closure): no vendor field means NVIDIA, null means vendor-neutral.
const FAC_V = () => { const c = typeof COURSES !== 'undefined' && COURSES[COURSE]; return !c || c.vendor === undefined ? 'NVIDIA' : c.vendor; };
// Stage list. c = XP cost, ph = phase index, gpu/mw = totals once built.
const FAC_PH = ['Площадка', 'Энергия', 'Здание', 'Охлаждение', 'Стойки и сеть', 'GPU и данные', 'Софт', 'Запуск', 'Масштаб'];
const FAC = [
  { ph: 0, c: 10, n: 'Участок и разметка', s: 'Забор, дорога, бытовка и колышки под фундамент.', f: 'Площадку выбирают по доступной мощности и сроку подключения к сети, затем по оптике, климату и рискам наводнений. Для AI-ЦОД мощность сегодня главный дефицит.' },
  { ph: 1, c: 25, n: 'Подстанция и ЛЭП', s: 'Линия высокого напряжения и трансформаторы.', f: 'Энергия приходит по линии высокого или среднего напряжения, трансформаторы понижают её до 0,4 кВ. AI-кампусы заказывают десятки и сотни МВт, а подключение может занять годы.', mw: 20 },
  { ph: 2, c: 40, n: 'Каркас здания', s: 'Фундамент, колонны, стены и кровля.', f: 'Перекрытия рассчитывают на тяжёлые стойки: AI-стойка с жидкостным охлаждением весит 1,3–1,5 т. Нужны высокий потолок и широкий путь доставки оборудования.' },
  { ph: 2, c: 50, n: 'Машинный зал', s: 'Фальшпол и разметка холодных и горячих коридоров.', f: 'White space — зал для IT, grey space — инженерные помещения. Холодный и горячий коридоры изолируют, чтобы потоки воздуха не смешивались.' },
  { ph: 1, c: 55, n: 'ИБП и батареи', s: 'Два пути питания A и B без единой точки отказа.', f: 'ИБП с двойным преобразованием держит нагрузку 5–10 минут, пока запускаются генераторы. Два независимых пути A и B (2N) убирают единую точку отказа.' },
  { ph: 1, c: 60, n: 'Дизель-генераторы', s: 'Резерв на случай отключения сети.', f: 'Генераторы выходят на нагрузку за 10–15 секунд после сбоя, переключает их ATS. Топлива держат на 12–48 часов и регулярно тестируют под нагрузкой.' },
  { ph: 3, c: 65, n: 'Чиллеры и градирни', s: 'Выносят тепло из зала наружу.', f: 'Каждый киловатт IT превращается в киловатт тепла. Чиллеры и драйкулеры выносят его наружу, в холод работает free cooling. PUE = вся энергия ЦОД / энергия IT.' },
  { ph: 3, c: 70, n: 'Жидкостное охлаждение', s: 'CDU и трубы прямо к чипам.', f: 'AI-стойки выделяют 40–130+ кВт, воздух столько не унесёт. CDU подаёт жидкость к холодным пластинам на GPU и CPU (direct-to-chip).' },
  { ph: 4, c: 75, n: 'Стойки и PDU', s: 'Ряды стоек, в каждую два питания A и B.', f: 'В каждую стойку приходят два питания A и B через PDU. Стойки ставят рядами, лицом в холодный коридор.' },
  { ph: 4, c: 85, n: 'Сеть spine-leaf', s: 'Оптика и коммутаторы между стойками.', f: 'Узлы GPU соединяют неблокирующей сетью spine-leaf на InfiniBand или Ethernet с RoCE, 400–800 Гб/с на порт. Отдельно идут сети хранения, управления и OOB.' },
  { ph: 5, c: 100, n: 'Первые GPU-серверы', s: '8 серверов по 8 GPU.', f: v => v === 'NVIDIA' ? '8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны NVLink и NVSwitch, между серверами у каждого GPU свой порт 400G.' : v === 'AMD' ? '8 серверов по 8 GPU AMD Instinct = 64 GPU. Внутри сервера GPU связаны Infinity Fabric, между серверами у каждого GPU свой сетевой порт 400G.' : '8 серверов по 8 GPU = 64 GPU. Внутри сервера GPU связаны быстрой шиной, между серверами у каждого GPU свой сетевой порт 400G.', gpu: 64 },
  { ph: 5, c: 85, n: 'Хранилище', s: 'All-flash для датасетов и чекпоинтов.', f: 'Обучение читает датасеты и регулярно пишет чекпоинты. Медленное хранилище — и дорогие GPU простаивают, поэтому ставят параллельные all-flash системы.' },
  { ph: 6, c: 85, n: v => v === 'NVIDIA' ? 'Драйверы и CUDA' : v === 'AMD' ? 'Драйверы и ROCm' : 'Драйверы и стек ПО', s: 'Без софта GPU — просто дорогое железо.', f: v => v === 'NVIDIA' ? 'Драйвер, CUDA, библиотеки CUDA-X (cuDNN, NCCL) и готовые контейнеры из NGC. Фреймворки вроде PyTorch работают поверх этого стека.' : v === 'AMD' ? 'Драйвер amdgpu, ROCm, библиотеки MIOpen и RCCL, код на HIP. Фреймворки вроде PyTorch работают поверх этого стека.' : 'Драйверы, CUDA или ROCm, библиотеки коллективной связи (NCCL или RCCL) и контейнеры. Фреймворки вроде PyTorch работают поверх этого стека.' },
  { ph: 6, c: 85, n: 'Планировщик задач', s: 'Slurm или Kubernetes делят GPU.', f: 'Slurm или Kubernetes делят GPU между командами: очередь, квоты, приоритеты. В Slurm задача просит GPU через --gres=gpu:8.' },
  { ph: 6, c: 90, n: 'Центр мониторинга', s: 'NOC с телеметрией GPU и инженерии.', f: 'Телеметрия GPU, BMC по Redfish, Prometheus и Grafana. Дежурные видят перегрев, ошибки памяти и сбои раньше пользователей.' },
  { ph: 7, c: 100, n: 'Первая модель обучается', s: 'AI Factory выходит в онлайн.', f: 'Обучение — это прямой и обратный проход на многих GPU сразу. Градиенты между GPU синхронизирует all-reduce по сети, поэтому сеть так важна.' },
  { ph: 8, c: 250, n: 'Scalable Unit · 256 GPU', s: 'Ещё два ряда серверов по готовому шаблону.', f: 'Кластер растёт одинаковыми блоками. Scalable Unit — 32 сервера по 8 GPU = 256 GPU с заранее рассчитанной сетью, питанием и охлаждением.', gpu: 256 },
  { ph: 8, c: 300, n: 'Второй зал · 1 024 GPU', s: 'Новый машинный зал рядом с первым.', f: 'Расширение закладывают заранее: если подстанция и охлаждение рассчитаны впритык, новый зал упрётся в мегаватты, а не в деньги.', gpu: 1024 },
  { ph: 8, c: 350, n: 'SuperPOD · 2 048 GPU', s: 'Второй трансформатор и ещё охлаждение.', f: '2 048 GPU работают как один суперкомпьютер: неблокирующая сеть, жидкостное охлаждение на всех стойках и автоматический мониторинг каждого узла.', gpu: 2048, mw: 60 },
  { ph: 8, c: 400, n: 'Инференс для клиентов', s: 'Фабрика производит токены.', f: 'AI Factory производит токены. Инференс-сервис отвечает клиентам: важны задержка, пропускная способность и цена за миллион токенов.' },
];
const facTxt = (x, k) => tr(typeof x[k] === 'function' ? x[k](FAC_V()) : x[k]);
const facCost = n => FAC.slice(0, n).reduce((a, x) => a + x.c, 0);   // XP spent on the first n stages
const facStat = (n, k) => FAC.slice(0, n).reduce((a, x) => (x[k] ? x[k] : a), 0);
// Highest stage count a given XP total can have paid for (used to clamp saved or imported state).
const facMaxFor = xp => { let n = 0; while (n < FAC.length && facCost(n + 1) <= xp) n++; return n; };
const facRank = n => tr(n === 0 ? 'Пустой участок' : n < 3 ? 'Стройплощадка' : n < 9 ? 'Стройка ЦОД' : n < 13 ? 'Монтаж IT' : n < 16 ? 'Пусконаладка' : 'AI Factory онлайн');

// ── isometric scene ──
// Ground grid 24×16 units. Screen x = (gx − gy)·cos30·K, y = (gx + gy)·sin30·K − gz·K.
const FK = 11, FC = 0.866, FS = 0.5, FOX = 16.6 * FC * FK + 12, FOY = 80;
const fp = (x, y, z = 0) => [+(FOX + (x - y) * FC * FK).toFixed(1), +(FOY + (x + y) * FS * FK - z * FK).toFixed(1)];
const fpts = a => a.map(p => fp(...p).join(',')).join(' ');
function fshade(hex, f) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f))));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}
// Axis-aligned box: top, front-left (+y) and front-right (+x) faces.
function fbox(x, y, z, w, d, h, col, extra = '') {
  const t = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]];
  const l = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]];
  const r = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]];
  return `<polygon points="${fpts(l)}" fill="${fshade(col, 0.78)}"/><polygon points="${fpts(r)}" fill="${fshade(col, 0.58)}"/><polygon points="${fpts(t)}" fill="${col}"/>${extra}`;
}
const fline = (a, b, st, w = 1, cls = '') => `<line ${cls ? `class="${cls}" ` : ''}x1="${fp(...a)[0]}" y1="${fp(...a)[1]}" x2="${fp(...b)[0]}" y2="${fp(...b)[1]}" stroke="${st}" stroke-width="${w}" stroke-linecap="round"/>`;
const fpath = (pts, st, w = 1, cls = '', fill = 'none') => `<path ${cls ? `class="${cls}" ` : ''}d="M${pts.map(p => fp(...p).join(' ')).join(' L')}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const FCOL = { ground: '#25221d', grid: '#36322b', concrete: '#5E5850', stone: '#B5ADA5', ivory: '#F4F0E8', orange: '#FF6A13', ember: '#B84400', rack: '#24221f', dark: '#1a1816', ice: '#5ec8ff', steel: '#7d766d' };

// Racks along a row: front face (+y) carries the server bands and LEDs.
function frackRow(items, st, y, x0, n, mode, led, z0 = 0.3) {
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 0.92, w = 0.8, d = 0.95, h = 2.1;
    let face = '';
    if (mode === 'gpu' || mode === 'idle') {
      for (let k = 0; k < 6; k++) {
        const z = z0 + 0.25 + k * 0.3;
        face += fline([x + 0.08, y + d, z], [x + w - 0.08, y + d, z], mode === 'gpu' ? fshade(led, 0.55) : '#3a3732', mode === 'gpu' ? 1.6 : 1);
        if (k % 2 === 0 || mode === 'gpu') { const p = fp(x + w - 0.16, y + d, z + 0.05); face += `<circle class="led" style="animation-delay:-${((i * 7 + k * 3) % 11) / 5}s" cx="${p[0]}" cy="${p[1]}" r="${mode === 'gpu' ? 0.9 : 0.6}" fill="${led}"/>`; }
      }
    }
    items.push([st, x + y + 1.2, fbox(x, y, z0, w, d, h, mode === 'gpu' ? '#2b2926' : FCOL.rack, face)]);
  }
}
// One data hall: floor slab, two back walls (cutaway so the inside is visible) and the front frame.
function fhall(items, st, x, y, w, d, floor) {
  items.push([st, x + y - 1, fbox(x, y, 0, w, d, 0.3, FCOL.concrete)]);
  items.push([st, x + y - 0.6, fbox(x, y, 0.3, w, 0.22, 3, '#3a3631') + fbox(x, y, 0.3, 0.22, d, 3, '#34302b')]);
  if (floor) {
    let g = `<polygon points="${fpts([[x + 0.3, y + 0.3, 0.32], [x + w, y + 0.3, 0.32], [x + w, y + d, 0.32], [x + 0.3, y + d, 0.32]])}" fill="#2c2925"/>`;
    for (let i = 1; i < w; i++) g += fline([x + 0.3 + i, y + 0.3, 0.32], [x + 0.3 + i, y + d, 0.32], '#3a3631', 0.6);
    for (let j = 1; j < d; j++) g += fline([x + 0.3, y + 0.3 + j, 0.32], [x + w, y + 0.3 + j, 0.32], '#3a3631', 0.6);
    items.push([floor, x + y - 0.5, g]);
  }
  // Front columns and roof edge beams (drawn last so they sit in front of everything inside).
  const top = 3.3, cols = [[x + w - 0.2, y + d - 0.2], [x + w - 0.2, y], [x, y + d - 0.2]];
  let fr = cols.map(([cx, cy]) => fbox(cx, cy, 0.3, 0.2, 0.2, 3, FCOL.steel)).join('');
  fr += fline([x, y + d, top], [x + w, y + d, top], FCOL.stone, 1.4) + fline([x + w, y, top], [x + w, y + d, top], FCOL.stone, 1.4);
  items.push([st, x + w + y + d + 2, fr]);
}

// Draws the factory after n stages. ghost = show the next stage faintly; fresh = index of the stage just built (animated in); hot = overheated.
function facScene(n, { ghost = true, fresh = -1, hot = false } = {}) {
  const V = FAC_V(), LED = V === 'AMD' ? '#ff4b52' : V === 'NVIDIA' ? '#8fd400' : '#FF8A45';
  const items = []; // [stageIndex, depth, svg]
  const has = i => i < n || (ghost && i === n);
  // 0 · plot: fence, road, cabin, survey stakes
  if (has(0)) {
    let s = fpath([[0, 0], [24, 0], [24, 15.2], [0, 15.2], [0, 0]], FCOL.stone, 0.9, 'fence');
    items.push([0, -5, s]);
    items.push([0, 30, `<polygon points="${fpts([[0, 15.4, 0], [24, 15.4, 0], [24, 16.6, 0], [0, 16.6, 0]])}" fill="#0f0e0c"/>` + fline([0.5, 16, 0], [23.5, 16, 0], FCOL.stone, 0.7, 'dash')]);
    items.push([0, 33, fbox(19.5, 12.6, 0, 2.2, 1.1, 1, FCOL.ember, fline([19.9, 13.7, 0.55], [20.5, 13.7, 0.55], FCOL.ivory, 1.2))]);
    if (n < 4) items.push([0, 4, [[3, 4], [13, 4], [13, 12], [3, 12]].map(([x, y]) => fline([x, y, 0], [x, y, 0.7], FCOL.orange, 1.4)).join('') + fpath([[3, 4], [13, 4], [13, 12], [3, 12], [3, 4]], FCOL.orange, 0.8, 'dash')]);
  }
  // 1 · substation, pylon and line
  if (has(1)) {
    items.push([1, 18, `<polygon points="${fpts([[16, 0.4, 0], [22.6, 0.4, 0], [22.6, 3.6, 0], [16, 3.6, 0]])}" fill="#24211d"/>` + fpath([[16, 0.4], [22.6, 0.4], [22.6, 3.6], [16, 3.6], [16, 0.4]], FCOL.steel, 0.7)]);
    [[16.6, 1.2], [18.8, 1.2]].forEach(([x, y]) => items.push([1, x + y + 1.5, fbox(x, y, 0, 1.5, 1.3, 1.3, '#6b645c', [0, 1, 2, 3].map(k => fline([x + 1.5, y + 0.2 + k * 0.3, 0.2], [x + 1.5, y + 0.2 + k * 0.3, 1.1], '#4a453f', 0.8)).join('') + fline([x + 0.4, y + 0.4, 1.3], [x + 0.4, y + 0.4, 1.9], FCOL.ivory, 0.9) + fline([x + 1.0, y + 0.4, 1.3], [x + 1.0, y + 0.4, 1.9], FCOL.ivory, 0.9))]));
    // Lattice pylon
    const px = 21.6, py = 1.8, H = 6.5, legs = [[-0.4, -0.4], [0.4, -0.4], [0.4, 0.4], [-0.4, 0.4]];
    let pl = legs.map(([a, b]) => fline([px + a, py + b, 0], [px, py, H], FCOL.stone, 0.9)).join('');
    [2.2, 4, 5.4].forEach(z => { const w = z === 5.4 ? 1.6 : z === 4 ? 1.2 : 0.3; pl += fline([px - w, py, z], [px + w, py, z], FCOL.stone, 1); });
    pl += fpath([[px - 1.6, py, 5.4], [26, -3, 7.5]], FCOL.ivory, 0.6) + fpath([[px + 1.6, py, 5.4], [28, -2, 7.5]], FCOL.ivory, 0.6) + fpath([[px - 1.2, py, 4], [19.5, 1.8, 1.9]], FCOL.ivory, 0.6);
    items.push([1, 21, pl]);
  }
  // 2 · building shell, 3 · data hall floor
  if (has(2)) fhall(items, 2, 3, 4, 10, 8, has(3) ? 3 : null);
  // Power and cooling feeds on the ground once both ends exist
  if (n > 2 && n >= 2) items.push([2, 6, fpath([[17.4, 3.6, 0.02], [17.4, 4.2, 0.02], [13, 4.2, 0.02]], FCOL.orange, 1.1, 'flow')]);
  // 4 · UPS cabinets along the back wall
  if (has(4)) for (let i = 0; i < 5; i++) { const x = 3.6 + i * 0.82; items.push([4, x + 4.4 + 0.5, fbox(x, 4.4, 0.32, 0.7, 0.7, 1.5, '#8a8178', fline([x + 0.15, 5.1, 1.4], [x + 0.55, 5.1, 1.4], i % 2 ? '#3DD68C' : FCOL.orange, 1.4))]); }
  // 5 · generators on the left side, with exhaust stacks
  if (has(5)) [5.2, 7.7, 10.2].forEach(y => items.push([5, 0.5 + y + 1, fbox(0.4, y, 0, 1.9, 2, 1.25, '#6f685f', fbox(1.0, y + 0.8, 1.25, 0.25, 0.25, 0.7, '#2a2724') + fline([2.3, y + 0.5, 0.4], [2.3, y + 1.5, 0.4], '#4a453f', 1.2))]));
  // 6 · chillers / dry coolers with spinning fans
  if (has(6)) [16.6, 18.6, 20.6].forEach(x => {
    const y = 4.6, top = 1.0; let fans = '';
    [0.55, 1.6].forEach(dy => { const c = fp(x + 0.8, y + dy, top); fans += `<g transform="translate(${c[0]} ${c[1]}) scale(1 .58)"><circle r="4.6" fill="#141210" stroke="#4a453f" stroke-width=".6"/><g class="spin">${[0, 120, 240].map(a => `<path d="M0 0 L4 -1.2 L4 1.2 Z" fill="${FCOL.stone}" transform="rotate(${a})"/>`).join('')}</g></g>`; });
    items.push([6, x + y + 1.5, fbox(x, y, 0, 1.6, 2.2, top, '#3a3631', fans)]);
  });
  // 7 · CDUs at the row ends and coolant pipes into the hall
  if (has(7)) {
    [5.1, 7.5, 9.9].forEach(y => items.push([7, 12.1 + y + 0.8, fbox(12.05, y, 0.32, 0.7, 0.95, 1.6, '#2f3f48', fline([12.75, y + 0.2, 0.8], [12.75, y + 0.8, 0.8], FCOL.ice, 1.4))]));
    items.push([7, 7, fpath([[16.6, 6.8, 0.05], [13.4, 6.8, 0.05], [13.4, 11, 0.05]], FCOL.ice, 1.2, 'flow') + fpath([[16.6, 7.1, 0.05], [13.7, 7.1, 0.05], [13.7, 11, 0.05]], FCOL.orange, 1.2, 'flow rev')]);
  }
  // 8 · racks (empty), 10 · first GPU row, 16 · two more GPU rows
  // GPU rows switch on only once built (no ghost), so the empty racks never fade out.
  if (has(8)) [5.1, 7.5, 9.9].forEach((y, r) => {
    const on = r === 0 ? n > 10 : n > 16;
    frackRow(items, on ? (r === 0 ? 10 : 16) : 8, y, 4.2, 8, on ? 'gpu' : 'empty', LED);
    if (has(7)) items.push([7, 4 + y + 1.15, fline([4.2, y + 1.05, 0.36], [12.05, y + 1.05, 0.36], FCOL.ice, 0.9)]);
  });
  // 9 · network trays over the rows and a spine run
  if (has(9)) {
    let s = '';
    [5.1, 7.5, 9.9].forEach(y => { s += fline([4.2, y + 0.5, 2.75], [11.6, y + 0.5, 2.75], FCOL.ember, 2.2) + fline([4.2, y + 0.5, 2.75], [11.6, y + 0.5, 2.75], FCOL.orange, 1, 'flow'); });
    s += fline([3.8, 5.6, 2.75], [3.8, 10.4, 2.75], FCOL.ember, 2.2) + fline([3.8, 5.6, 2.75], [3.8, 10.4, 2.75], FCOL.orange, 1, 'flow');
    items.push([9, 40, s]);
  }
  // 11 · storage racks (short row at the back)
  if (has(11)) for (let i = 0; i < 4; i++) { const x = 8.2 + i * 0.85; let f = ''; for (let k = 0; k < 5; k++) { const p = fp(x + 0.15 + (k % 2) * 0.35, 5.1, 0.6 + k * 0.32); f += `<rect class="led" style="animation-delay:-${(i + k) / 3}s" x="${p[0] - 1.4}" y="${p[1] - 0.5}" width="2.8" height="1" fill="${FCOL.ivory}"/>`; } items.push([11, x + 4.4 + 0.5, fbox(x, 4.4, 0.32, 0.72, 0.7, 1.9, '#2e2b27', f)]); }
  // 12–13 · floating software stack over the hall; 15 · beam when online
  const tags = [], MONO = 'font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-weight="700"';
  const tag = (x, y, label, col, anchor, st) => { const w = label.length * 5.1 + 10, x0 = anchor === 'end' ? x - w + 5 : x - 5;
    return `<g${st >= n ? ' opacity=".4"' : ''}><rect x="${x0}" y="${y - 9}" width="${w}" height="12" rx="3" fill="#080808" fill-opacity=".82"/><text x="${x}" y="${y}" class="ftag" ${MONO} font-size="8" ${anchor ? `text-anchor="${anchor}"` : ''} fill="${col}">${label}</text></g>`; };
  const plate = (z, label, i, col) => {
    const P = [[5.6, 6.2, z], [10.6, 6.2, z], [10.6, 10.2, z], [5.6, 10.2, z]], lp = fp(10.6, 10.2, z);
    // Labels go on a top layer with a dark backing, so plates, the beam and hall B never cross them.
    tags.push(tag(lp[0] + 6, lp[1] + 3, label, col, '', i < 2 ? 12 : 13));
    return `<g class="plate" style="animation-delay:-${i * 0.7}s"><polygon points="${fpts(P)}" fill="${col}" fill-opacity=".12" stroke="${col}" stroke-width="1"/></g>`;
  };
  if (has(12)) items.push([12, 60, plate(5.8, V === 'AMD' ? 'amdgpu · ROCm' : V === 'NVIDIA' ? 'Driver · CUDA' : 'Driver · CUDA / ROCm', 0, FCOL.orange) + plate(7.5, V === 'AMD' ? 'HIP · RCCL · PyTorch' : V === 'NVIDIA' ? 'CUDA-X · NCCL · PyTorch' : 'NCCL / RCCL · PyTorch', 1, FCOL.stone)]);
  if (has(13)) {
    let jobs = ''; for (let i = 0; i < 4; i++) { const p = fp(6.2 + i * 1.1, 8.2, 9.2); jobs += `<rect class="job" style="animation-delay:-${i * 0.6}s" x="${p[0] - 4}" y="${p[1] - 2}" width="8" height="4" rx="1" fill="${FCOL.orange}"/>`; }
    items.push([13, 61, plate(9.2, 'Slurm · Kubernetes', 2, FCOL.ivory) + jobs]);
  }
  if (has(15)) { const a = fp(8, 8, 3.4), b = fp(8, 8, 10.2); items.push([15, 59, `<line class="beam" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${FCOL.orange}" stroke-width="3"/>` + [0, 1, 2, 3, 4].map(i => `<circle class="spark" style="animation-delay:-${i * 0.5}s" cx="${a[0]}" cy="${a[1]}" r="1.5" fill="${FCOL.ivory}"/>`).join('')]); }
  // 14 · operations center in front, screens glowing
  if (has(14)) {
    let scr = ''; for (let i = 0; i < 4; i++) { const a = [3.6 + i * 0.85, 15, 0.5], b = [4.2 + i * 0.85, 15, 1.0]; scr += `<polygon points="${fpts([a, [b[0], 15, 0.5], b, [a[0], 15, 1.0]])}" fill="${i % 2 ? FCOL.orange : '#3DD68C'}" class="led" style="animation-delay:-${i / 2}s"/>`; }
    items.push([14, 7.5 + 15 + 1, fbox(3.2, 13.2, 0, 4.4, 1.8, 1.4, '#3a3631', scr + fline([6.8, 14, 1.4], [6.8, 14, 2.4], FCOL.stone, 0.8) + `<circle cx="${fp(6.8, 14, 2.5)[0]}" cy="${fp(6.8, 14, 2.5)[1]}" r="1.6" fill="${FCOL.orange}" class="led"/>`)]);
  }
  // 17 · second hall with two GPU rows; 18 · third row + second transformer + more coolers
  if (has(17)) {
    fhall(items, 17, 15.6, 9, 7.6, 6, 17);
    frackRow(items, 17, 10.1, 16.4, 7, 'gpu', LED);
    frackRow(items, n > 18 ? 18 : 17, 12.4, 16.4, 7, n > 18 ? 'gpu' : 'empty', LED);
  }
  if (has(18)) {
    items.push([18, 22.6, fbox(21.0, 1.2, 0, 1.4, 1.3, 1.3, '#6b645c')]);
    [16.6, 18.6, 20.6].forEach(x => items.push([18, x + 7.4 + 1, fbox(x, 7.2, 0, 1.6, 1.4, 0.8, '#3a3631', (() => { const c = fp(x + 0.8, 7.9, 0.8); return `<g transform="translate(${c[0]} ${c[1]}) scale(1 .58)"><circle r="4" fill="#141210"/><g class="spin">${[0, 120, 240].map(a => `<path d="M0 0 L3.5 -1 L3.5 1 Z" fill="${FCOL.stone}" transform="rotate(${a})"/>`).join('')}</g></g>`; })())]));
  }
  // 19 · fibre to customers with tokens streaming out
  if (has(19)) {
    const s = fp(13, 8, 0.2), e = fp(30, 8, 0.2), e2 = fp(30, 12, 0.2);
    let t = `<path d="M${s[0]} ${s[1]} L${e[0]} ${e[1]}" stroke="${FCOL.orange}" stroke-width="1.2" class="token" fill="none"/><path d="M${fp(23.2, 12, 0.2).join(' ')} L${e2[0]} ${e2[1]}" stroke="${FCOL.orange}" stroke-width="1.2" class="token" fill="none"/>`;
    tags.push(tag(e[0] - 4, e[1] - 6, tr('клиенты') + ' →', FCOL.orange, 'end', 19));
    items.push([19, 70, t]);
  }
  // Tower crane while the building and plant go up
  if (n >= 1 && n <= 9) {
    const b = [14.4, 2.6], H = 8.2, top = fp(b[0], b[1], H), base = fp(b[0], b[1], 0), jib = fp(5, 6.5, H), back = fp(17.4, 1.4, H), hook = fp(8.4, 7.6, H);
    items.push([-1, 3.5, `<g class="crane"><line x1="${base[0]}" y1="${base[1]}" x2="${top[0]}" y2="${top[1]}" stroke="${FCOL.orange}" stroke-width="1.6"/><line x1="${back[0]}" y1="${back[1]}" x2="${jib[0]}" y2="${jib[1]}" stroke="${FCOL.orange}" stroke-width="1.2"/><rect x="${back[0] - 3}" y="${back[1] - 1}" width="6" height="4" fill="${FCOL.concrete}"/><g class="hook" style="transform-origin:${hook[0]}px ${hook[1]}px"><line x1="${hook[0]}" y1="${hook[1]}" x2="${hook[0]}" y2="${hook[1] + 40}" stroke="${FCOL.stone}" stroke-width=".7"/><rect x="${hook[0] - 4}" y="${hook[1] + 40}" width="8" height="4" fill="${FCOL.ember}"/></g></g>`]);
  }
  if (hot && n > 10) { const c = fp(8, 8, 1.5); items.push([-1, 80, `<ellipse class="heat" cx="${c[0]}" cy="${c[1]}" rx="62" ry="30" fill="#ff5a4f"/>`]); }
  // Trees around the plot and a sign on the empty site, so the scene never looks dead.
  const tree = (x, y, h = 1.4) => { const b = fp(x, y, 0), t = fp(x, y, h + 0.6); return `<ellipse cx="${b[0]}" cy="${b[1]}" rx="4" ry="2" fill="#000" opacity=".35"/><path d="M${b[0] - 4} ${b[1] - 2} L${t[0]} ${t[1]} L${b[0] + 4} ${b[1] - 2} Z" fill="#2f3b2a"/><path d="M${t[0]} ${t[1]} L${b[0] + 4} ${b[1] - 2} L${b[0]} ${b[1]} Z" fill="#24301f"/>`; };
  [[-1.2, 2], [-1.4, 6], [-1, 10.5], [-1.3, 14], [3, -1.2], [8, -1.4], [12.5, -1.1], [25.2, 5], [25.4, 9.5], [25, 13.5]].forEach(([x, y], i) => items.push([-1, x + y, tree(x, y, 1.1 + (i % 3) * 0.35)]));
  if (n === 0) { const a = fp(11, 14.6, 0), b = fp(11, 14.6, 1.6); items.push([-1, 26, `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${FCOL.stone}" stroke-width="1.2"/><rect x="${b[0] - 30}" y="${b[1] - 12}" width="60" height="13" rx="2" fill="${FCOL.orange}"/><text x="${b[0]}" y="${b[1] - 3}" text-anchor="middle" class="fsign" ${MONO} font-size="7" fill="#080808">AI FACTORY</text>`]); }
  items.sort((a, b) => a[1] - b[1]);
  const body = items.map(([st, , s]) => {
    if (st < 0) return s;
    const isGhost = st >= n, cls = `fst${isGhost ? ' ghost' : ''}${st === fresh ? ' nb' : ''}`;
    return `<g class="${cls}" data-fstage="${st}">${s}</g>`;
  }).join('');
  // Ground plate with a light grid
  let grid = `<polygon points="${fpts([[0, 0, 0], [24, 0, 0], [24, 16.6, 0], [0, 16.6, 0]])}" fill="${FCOL.ground}"/>`;
  for (let i = 2; i < 24; i += 2) grid += fline([i, 0, 0], [i, 16.6, 0], FCOL.grid, 0.5);
  for (let j = 2; j < 16.6; j += 2) grid += fline([0, j, 0], [24, j, 0], FCOL.grid, 0.5);
  const online = n >= 16;
  return `<svg class="fac-svg ${online ? 'online' : ''}" viewBox="0 0 412 316" role="img" aria-label="${tr('Твоя AI-фабрика')}: ${facRank(n)}">${grid}${body}${tags.join('')}${online ? `<text x="206" y="18" text-anchor="middle" class="fbig" ${MONO} font-size="10" fill="#FF6A13" letter-spacing="2">AI FACTORY · ${tr('онлайн').toUpperCase()}</text>` : ''}</svg>`;
}

// ── Story: the learner is a newcomer trusted with an empty plot, and grows into an AI Factory architect ──
// Intro screens shown once per device; one line from the foreman for every stage; a job title that rises with the build.
const FAC_INTRO = [
  'Мир строит AI-фабрики быстрее, чем находит людей, которые умеют это делать. Инженеры AI-инфраструктуры сейчас одни из самых нужных специалистов.',
  'Тебе доверили пустой участок. Здесь вырастет твоя AI-фабрика: от забора и подстанции до тысяч GPU и первых клиентов.',
  'Бюджет стройки — твои знания. Каждый урок приносит XP, а XP превращается в новые этапы. Строишь фабрику — осваиваешь профессию.',
];
const FAC_STORY = [
  'Сначала земля. Размечаем участок, ставим забор и бытовку — здесь будет штаб стройки.',
  'Без энергии нет AI. Тянем линию высокого напряжения и ставим подстанцию на 20 МВт.',
  'Заливаем фундамент и поднимаем каркас. Перекрытия должны выдержать тонны железа.',
  'Внутри появляется машинный зал: фальшпол, холодные и горячие коридоры.',
  'Сеть может моргнуть в любую секунду. ИБП подхватят нагрузку мгновенно.',
  'Если свет пропадёт надолго, запустятся дизель-генераторы.',
  'Каждый ватт станет теплом. Ставим чиллеры, чтобы вывести его наружу.',
  'GPU греются сильнее, чем воздух может унести. Подводим жидкость прямо к чипам.',
  'Зал готов принять железо. Ставим ряды стоек с двумя линиями питания.',
  'GPU сильны только вместе. Прокладываем оптику и строим сеть spine-leaf.',
  'Главный момент: привозят первые GPU-серверы. Зал оживает.',
  'Моделям нужны данные. Ставим быстрое хранилище, чтобы GPU не простаивали.',
  'Железо готово, теперь софт. Без драйверов и стека GPU молчат.',
  'Команды встают в очередь за GPU. Планировщик раздаст ресурсы честно.',
  'Фабрике нужны глаза. Открываем центр мониторинга.',
  'Всё готово. Один шаг — и первая модель начнёт обучаться.',
  'Заказчики довольны и хотят больше. Добавляем ещё 192 GPU по готовому шаблону.',
  'Места не хватает. Строим второй машинный зал рядом.',
  'Это уже суперкомпьютер. Нужен второй трансформатор и ещё охлаждение.',
  'Последний шаг: открываем фабрику для клиентов. Она начинает производить токены.',
];
// [first stage count with this title, title]
const FAC_ROLES = [[0, 'Стажёр проекта'], [2, 'Инженер-энергетик'], [4, 'Инженер-строитель'], [7, 'Инженер по охлаждению'], [9, 'Инженер ЦОД'], [11, 'Инженер AI-инфраструктуры'], [13, 'Платформенный инженер'], [16, 'Руководитель запуска'], [20, 'Архитектор AI Factory']];
const facRole = n => tr(FAC_ROLES.filter(([k]) => n >= k).pop()[1]);
const facStorySeen = () => { try { return localStorage.getItem('aiio-fac-story') === '1'; } catch (e) { return true; } };
const facStoryDone = () => { try { localStorage.setItem('aiio-fac-story', '1'); } catch (e) {} };
(function facDict2() {
  const T = {
    en: {
      'Мир строит AI-фабрики быстрее, чем находит людей, которые умеют это делать. Инженеры AI-инфраструктуры сейчас одни из самых нужных специалистов.': 'The world is building AI factories faster than it can find people who know how. AI infrastructure engineers are among the most wanted specialists today.',
      'Тебе доверили пустой участок. Здесь вырастет твоя AI-фабрика: от забора и подстанции до тысяч GPU и первых клиентов.': 'You have been trusted with an empty plot. Your AI Factory will grow here: from a fence and a substation to thousands of GPUs and your first customers.',
      'Бюджет стройки — твои знания. Каждый урок приносит XP, а XP превращается в новые этапы. Строишь фабрику — осваиваешь профессию.': 'Your knowledge is the build budget. Every lesson earns XP, and XP turns into new stages. Build the factory, learn the profession.',
      'Сначала земля. Размечаем участок, ставим забор и бытовку — здесь будет штаб стройки.': 'Land first. We survey the plot, put up a fence and a site cabin: this is the build HQ.',
      'Без энергии нет AI. Тянем линию высокого напряжения и ставим подстанцию на 20 МВт.': 'No power, no AI. We bring in a high-voltage line and a 20 MW substation.',
      'Заливаем фундамент и поднимаем каркас. Перекрытия должны выдержать тонны железа.': 'We pour the foundation and raise the frame. The floors must carry tonnes of hardware.',
      'Внутри появляется машинный зал: фальшпол, холодные и горячие коридоры.': 'The data hall takes shape inside: raised floor, cold and hot aisles.',
      'Сеть может моргнуть в любую секунду. ИБП подхватят нагрузку мгновенно.': 'The grid can flicker any second. The UPS picks up the load instantly.',
      'Если свет пропадёт надолго, запустятся дизель-генераторы.': 'If the power is out for long, the diesel generators start.',
      'Каждый ватт станет теплом. Ставим чиллеры, чтобы вывести его наружу.': 'Every watt turns into heat. Chillers carry it outside.',
      'GPU греются сильнее, чем воздух может унести. Подводим жидкость прямо к чипам.': 'GPUs run hotter than air can handle. We pipe liquid straight to the chips.',
      'Зал готов принять железо. Ставим ряды стоек с двумя линиями питания.': 'The hall is ready for hardware. Rows of racks go in, each with two power feeds.',
      'GPU сильны только вместе. Прокладываем оптику и строим сеть spine-leaf.': 'GPUs are strong only together. We lay fibre and build a spine-leaf network.',
      'Главный момент: привозят первые GPU-серверы. Зал оживает.': 'The big moment: the first GPU servers arrive. The hall comes alive.',
      'Моделям нужны данные. Ставим быстрое хранилище, чтобы GPU не простаивали.': 'Models need data. Fast storage keeps the GPUs busy.',
      'Железо готово, теперь софт. Без драйверов и стека GPU молчат.': 'Hardware is in, now software. Without drivers and the stack, GPUs stay silent.',
      'Команды встают в очередь за GPU. Планировщик раздаст ресурсы честно.': 'Teams queue up for GPUs. The scheduler shares them out fairly.',
      'Фабрике нужны глаза. Открываем центр мониторинга.': 'The factory needs eyes. We open the operations center.',
      'Всё готово. Один шаг — и первая модель начнёт обучаться.': 'Everything is ready. One step, and the first model starts training.',
      'Заказчики довольны и хотят больше. Добавляем ещё 192 GPU по готовому шаблону.': 'Customers are happy and want more. We add 192 GPUs from a proven template.',
      'Места не хватает. Строим второй машинный зал рядом.': 'We are out of space. A second data hall goes up next door.',
      'Это уже суперкомпьютер. Нужен второй трансформатор и ещё охлаждение.': 'This is a supercomputer now. It needs a second transformer and more cooling.',
      'Последний шаг: открываем фабрику для клиентов. Она начинает производить токены.': 'Final step: we open the factory to customers. It starts producing tokens.',
      'Стажёр проекта': 'Project trainee', 'Инженер-энергетик': 'Power engineer', 'Инженер-строитель': 'Construction engineer', 'Инженер по охлаждению': 'Cooling engineer', 'Инженер ЦОД': 'Data center engineer', 'Инженер AI-инфраструктуры': 'AI infrastructure engineer', 'Платформенный инженер': 'Platform engineer', 'Руководитель запуска': 'Launch lead', 'Архитектор AI Factory': 'AI Factory architect',
      'Твоя роль': 'Your role', 'Глава {0}': 'Chapter {0}', 'Дальше': 'Next', 'Начать стройку': 'Start building', 'Тензор, прораб': 'Tensor, site foreman',
      'Есть {0} XP · нужно {1}': 'You have {0} XP · need {1}', 'Новая роль: {0}': 'New role: {0}', 'Впереди ещё {0}': '{0} ahead', 'глава': 'chapter', 'главы': 'chapters', 'глав': 'chapters',
      'Ещё {0} откроются по мере уроков.': '{0} more will open as you learn.', 'зал': 'hall', 'зала': 'halls', 'залов': 'halls', 'Пропустить': 'Skip',
    },
    pt: {
      "Мир строит AI-фабрики быстрее, чем находит людей, которые умеют это делать. Инженеры AI-инфраструктуры сейчас одни из самых нужных специалистов.": "O mundo está construindo fábricas de IA mais rápido do que consegue encontrar pessoas que saibam como. Engenheiros de infraestrutura de IA estão entre os especialistas mais procurados atualmente.",
      "Тебе доверили пустой участок. Здесь вырастет твоя AI-фабрика: от забора и подстанции до тысяч GPU и первых клиентов.": "Confiaram a você um terreno vazio. Sua Fábrica de IA vai crescer aqui: de uma cerca e uma subestação para milhares de GPUs e seus primeiros clientes.",
      "Бюджет стройки — твои знания. Каждый урок приносит XP, а XP превращается в новые этапы. Строишь фабрику — осваиваешь профессию.": "Seu conhecimento é o orçamento de construção. Cada lição rende XP, e a XP se transforma em novas fases. Construa a fábrica, aprenda a profissão.",
      "Сначала земля. Размечаем участок, ставим забор и бытовку — здесь будет штаб стройки.": "Aterrissar primeiro. Fazemos um levantamento do terreno, montamos uma cerca e uma cabana no local: esta é a sede da construção.",
      "Без энергии нет AI. Тянем линию высокого напряжения и ставим подстанцию на 20 МВт.": "Sem energia, sem IA. Trazemos uma linha de alta tensão e uma subestação de 20 MW.",
      "Заливаем фундамент и поднимаем каркас. Перекрытия должны выдержать тонны железа.": "Nós vertimos a fundação e levantamos a moldura. Os pisos devem carregar toneladas de ferragens.",
      "Внутри появляется машинный зал: фальшпол, холодные и горячие коридоры.": "O data hall toma forma internamente: piso elevado, corredores frios e quentes.",
      "Сеть может моргнуть в любую секунду. ИБП подхватят нагрузку мгновенно.": "A grade pode piscar a qualquer segundo. O UPS pega a carga instantaneamente.",
      "Если свет пропадёт надолго, запустятся дизель-генераторы.": "Se a energia ficar cortada por muito tempo, os geradores a diesel ligam.",
      "Каждый ватт станет теплом. Ставим чиллеры, чтобы вывести его наружу.": "Cada watt se transforma em calor. Os chillers a transportam para fora.",
      "GPU греются сильнее, чем воздух может унести. Подводим жидкость прямо к чипам.": "GPUs ficam mais quentes do que o ar pode suportar. Nós enfundamos líquido direto nas batatas fritas.",
      "Зал готов принять железо. Ставим ряды стоек с двумя линиями питания.": "O salão está pronto para a construção. Fileiras de racks entram, cada uma com dois alimentadores de energia.",
      "GPU сильны только вместе. Прокладываем оптику и строим сеть spine-leaf.": "GPUs são fortes apenas em conjunto. Colocamos fibra e construímos uma rede de folha espinha.",
      "Главный момент: привозят первые GPU-серверы. Зал оживает.": "O grande momento: chegam os primeiros servidores GPU. O salão ganha vida.",
      "Моделям нужны данные. Ставим быстрое хранилище, чтобы GPU не простаивали.": "Modelos precisam de dados. O armazenamento rápido mantém os GPU ocupados.",
      "Железо готово, теперь софт. Без драйверов и стека GPU молчат.": "Hardware está em jogo, agora software. Sem drivers e a pilha, os GPUs permanecem silenciosos.",
      "Команды встают в очередь за GPU. Планировщик раздаст ресурсы честно.": "As equipes entram na fila para GPUs. O agendador os distribui de forma justa.",
      "Фабрике нужны глаза. Открываем центр мониторинга.": "A fábrica precisa de olhos. Abrimos o centro de operações.",
      "Всё готово. Один шаг — и первая модель начнёт обучаться.": "Está tudo pronto. Um passo, e o primeiro modelo começa o treinamento.",
      "Заказчики довольны и хотят больше. Добавляем ещё 192 GPU по готовому шаблону.": "Os clientes ficam satisfeitos e querem mais. Adicionamos 192 GPUs a partir de um modelo comprovado.",
      "Места не хватает. Строим второй машинный зал рядом.": "Estamos sem espaço. Um segundo salão de dados fica ao lado.",
      "Это уже суперкомпьютер. Нужен второй трансформатор и ещё охлаждение.": "Agora é um supercomputador. Precisa de um segundo transformador e mais resfriamento.",
      "Последний шаг: открываем фабрику для клиентов. Она начинает производить токены.": "Etapa final: abrimos a fábrica para os clientes. Começa a produzir tokens.",
      "Стажёр проекта": "Estagiário de projeto",
      "Инженер-энергетик": "Engenheiro de energia",
      "Инженер-строитель": "Engenheiro de construção",
      "Инженер по охлаждению": "Engenheiro de resfriamento",
      "Инженер ЦОД": "Engenheiro de data center",
      "Инженер AI-инфраструктуры": "Engenheiro de infraestrutura de IA",
      "Платформенный инженер": "Engenheiro de plataforma",
      "Руководитель запуска": "Líder de lançamento",
      "Архитектор AI Factory": "Arquiteto da AI Factory",
      "Твоя роль": "Seu papel",
      "Глава {0}": "Capítulo {0}",
      "Дальше": "Próximo",
      "Начать стройку": "Comece a construir",
      "Тензор, прораб": "Tensor, capataz de local",
      "Есть {0} XP · нужно {1}": "Você tem {0} XP · preciso de {1}",
      "Новая роль: {0}": "Nova função: {0}",
      "Впереди ещё {0}": "{0} à frente",
      "глава": "Capítulo",
      "главы": "Capítulos",
      "глав": "Capítulos",
      "Ещё {0} откроются по мере уроков.": "{0} mais abrirá conforme você aprende.",
      "зал": "Salão",
      "зала": "Salões",
      "залов": "Salões",
      "Пропустить": "Pular"
    },
    ar: {
      "Мир строит AI-фабрики быстрее, чем находит людей, которые умеют это делать. Инженеры AI-инфраструктуры сейчас одни из самых нужных специалистов.": "العالم يبني مصانع الذكاء الاصطناعي أسرع مما يستطيع إيجاد أشخاص يعرفون كيف يعرفون. مهندسو البنية التحتية للذكاء الاصطناعي هم من بين أكثر المتخصصين طلبا اليوم.",
      "Тебе доверили пустой участок. Здесь вырастет твоя AI-фабрика: от забора и подстанции до тысяч GPU и первых клиентов.": "لقد تم الوثوق بك بقطعة أرض فارغة. سينمو مصنع الذكاء الاصطناعي الخاص بك هنا: من سياج ومحطة فرعية إلى آلاف GPU وأول عملائك.",
      "Бюджет стройки — твои знания. Каждый урок приносит XP, а XP превращается в новые этапы. Строишь фабрику — осваиваешь профессию.": "معرفتك هي ميزانية البناء. كل درس يحصل على نقاط خبرة، وتتحول الخبرة إلى مراحل جديدة. ابن المصنع، تعلم المهنة.",
      "Сначала земля. Размечаем участок, ставим забор и бытовку — здесь будет штаб стройки.": "اهبط أولا. نقوم بمسح الأرض، ونضع سياجا وكوخا في الموقع: هذا هو مقر البناء.",
      "Без энергии нет AI. Тянем линию высокого напряжения и ставим подстанцию на 20 МВт.": "لا طاقة، لا ذكاء اصطناعي. نجلب خط جهد عالي ومحطة فرعية بقدرة 20 ميغاواط.",
      "Заливаем фундамент и поднимаем каркас. Перекрытия должны выдержать тонны железа.": "نصب الأساس ونرفع الإطار. يجب أن تحمل الأرضيات أطنانا من المعدات.",
      "Внутри появляется машинный зал: фальшпол, холодные и горячие коридоры.": "تتشكل قاعة البيانات من الداخل: أرضية مرتفعة، ممرات باردة وحارة.",
      "Сеть может моргнуть в любую секунду. ИБП подхватят нагрузку мгновенно.": "يمكن أن تومض الشبكة في أي لحظة. يقوم جهاز UPS بالتقاط الحمل فورا.",
      "Если свет пропадёт надолго, запустятся дизель-генераторы.": "إذا انقطعت الكهرباء لفترة طويلة، تبدأ مولدات الديزل بالتشغيل.",
      "Каждый ватт станет теплом. Ставим чиллеры, чтобы вывести его наружу.": "كل واط يتحول إلى حرارة. المبردات تحملها إلى الخارج.",
      "GPU греются сильнее, чем воздух может унести. Подводим жидкость прямо к чипам.": "تعمل GPUs بدرجة حرارة أعلى مما يمكن للهواء تحمله. ننقل السائل مباشرة إلى الشرائح.",
      "Зал готов принять железо. Ставим ряды стоек с двумя линиями питания.": "القاعة جاهزة للأجهزة. صفوف من الرفوف، كل منها يحتوي على تغذيتين كهربائيتين.",
      "GPU сильны только вместе. Прокладываем оптику и строим сеть spine-leaf.": "GPU قوية فقط معا. نقوم بوضع الألياف البصرية ونبني شبكة من أوراق العمود الفقري.",
      "Главный момент: привозят первые GPU-серверы. Зал оживает.": "اللحظة الكبرى: وصول أول خوادم GPU. القاعة تنبض بالحياة.",
      "Моделям нужны данные. Ставим быстрое хранилище, чтобы GPU не простаивали.": "النماذج تحتاج إلى بيانات. التخزين السريع يبقي GPUs مشغولة.",
      "Железо готово, теперь софт. Без драйверов и стека GPU молчат.": "الأجهزة موجودة، والآن البرمجيات. بدون برامج التشغيل ونظام التكدس، تبقى GPUs صامتة.",
      "Команды встают в очередь за GPU. Планировщик раздаст ресурсы честно.": "الفرق تصطف في الطابور لاختبارات GPU. يقوم المجدول بتوزيع هذه النقاط بشكل عادل.",
      "Фабрике нужны глаза. Открываем центр мониторинга.": "المصنع يحتاج إلى عيون. نفتح مركز العمليات.",
      "Всё готово. Один шаг — и первая модель начнёт обучаться.": "كل شيء جاهز. خطوة واحدة، ويبدأ النموذج الأول بالتدريب.",
      "Заказчики довольны и хотят больше. Добавляем ещё 192 GPU по готовому шаблону.": "العملاء سعداء ويريدون المزيد. نضيف 192 GPU من قالب مثبت.",
      "Места не хватает. Строим второй машинный зал рядом.": "نفد لدينا المساحة. قاعة بيانات ثانية تقام بجوارها.",
      "Это уже суперкомпьютер. Нужен второй трансформатор и ещё охлаждение.": "هذا الآن حاسوب فائق. يحتاج إلى محول ثان وتبريد أكثر.",
      "Последний шаг: открываем фабрику для клиентов. Она начинает производить токены.": "الخطوة النهائية: نفتح المصنع للعملاء. يبدأ في إنتاج الرموز.",
      "Стажёр проекта": "متدرب مشروع",
      "Инженер-энергетик": "مهندس الطاقة",
      "Инженер-строитель": "مهندس إنشاءات",
      "Инженер по охлаждению": "مهندس تبريد",
      "Инженер ЦОД": "مهندس مركز البيانات",
      "Инженер AI-инфраструктуры": "مهندس بنية تحتية ذكاء اصطناعي",
      "Платформенный инженер": "مهندس المنصة",
      "Руководитель запуска": "القائد الطلق",
      "Архитектор AI Factory": "مهندس مصنع الذكاء الاصطناعي",
      "Твоя роль": "دورك",
      "Глава {0}": "الفصل {0}",
      "Дальше": "التالي",
      "Начать стройку": "ابدأ البناء",
      "Тензор, прораб": "تينسور، مشرف الموقع",
      "Есть {0} XP · нужно {1}": "لديك {0} XP · يحتاج {1}",
      "Новая роль: {0}": "الدور الجديد: {0}",
      "Впереди ещё {0}": "{0} أمام",
      "глава": "الفصل",
      "главы": "الفصول",
      "глав": "الفصول",
      "Ещё {0} откроются по мере уроков.": "{0} سيفتح المزيد كلما تعلمت.",
      "зал": "قاعة",
      "зала": "قاعات",
      "залов": "قاعات",
      "Пропустить": "تخطي"
    },
    id: {
      "Мир строит AI-фабрики быстрее, чем находит людей, которые умеют это делать. Инженеры AI-инфраструктуры сейчас одни из самых нужных специалистов.": "Dunia membangun pabrik AI lebih cepat daripada menemukan orang yang tahu caranya. Insinyur infrastruktur AI adalah salah satu spesialis yang paling dicari saat ini.",
      "Тебе доверили пустой участок. Здесь вырастет твоя AI-фабрика: от забора и подстанции до тысяч GPU и первых клиентов.": "Anda dipercaya dengan lahan kosong. Pabrik AI Anda akan tumbuh di sini: dari pagar dan gardu induk hingga ribuan GPU dan pelanggan pertama Anda.",
      "Бюджет стройки — твои знания. Каждый урок приносит XP, а XP превращается в новые этапы. Строишь фабрику — осваиваешь профессию.": "Pengetahuan Anda adalah anggaran pembangunan. Setiap pelajaran mendapatkan XP, dan XP berubah menjadi tahap baru. Bangun pabrik, pelajari profesinya.",
      "Сначала земля. Размечаем участок, ставим забор и бытовку — здесь будет штаб стройки.": "Mendarat dulu. Kami survei lahan, memasang pagar dan kabin situs: inilah markas bangunan.",
      "Без энергии нет AI. Тянем линию высокого напряжения и ставим подстанцию на 20 МВт.": "Tidak ada daya, tidak ada AI. Kami membawa saluran tegangan tinggi dan gardu induk 20 MW.",
      "Заливаем фундамент и поднимаем каркас. Перекрытия должны выдержать тонны железа.": "Kami menuangkan fondasi dan mengangkat rangka. Lantai harus menampung ton-ton perangkat keras.",
      "Внутри появляется машинный зал: фальшпол, холодные и горячие коридоры.": "Ruang data terbentuk di dalamnya: lantai yang ditinggikan, lorong dingin dan panas.",
      "Сеть может моргнуть в любую секунду. ИБП подхватят нагрузку мгновенно.": "Grid bisa berkedip kapan saja. UPS langsung mengambil beban tersebut.",
      "Если свет пропадёт надолго, запустятся дизель-генераторы.": "Jika listrik lama mati, generator diesel akan menyala.",
      "Каждый ватт станет теплом. Ставим чиллеры, чтобы вывести его наружу.": "Setiap watt berubah menjadi panas. Chiller membawanya ke luar.",
      "GPU греются сильнее, чем воздух может унести. Подводим жидкость прямо к чипам.": "GPU berjalan lebih panas daripada yang bisa ditangani udara. Kami menyalurkan cairan langsung ke serpihan.",
      "Зал готов принять железо. Ставим ряды стоек с двумя линиями питания.": "Aula sudah siap untuk perangkat keras. Barisan rak dipasang, masing-masing dengan dua power feed.",
      "GPU сильны только вместе. Прокладываем оптику и строим сеть spine-leaf.": "GPU hanya kuat jika digabungkan. Kami memasang serat optik dan membangun jaringan daun tulang belakang.",
      "Главный момент: привозят первые GPU-серверы. Зал оживает.": "Momen besar: server GPU pertama tiba. Aula itu hidup.",
      "Моделям нужны данные. Ставим быстрое хранилище, чтобы GPU не простаивали.": "Model membutuhkan data. Penyimpanan cepat membuat GPU tetap sibuk.",
      "Железо готово, теперь софт. Без драйверов и стека GPU молчат.": "Perangkat keras sudah ada, sekarang perangkat lunak. Tanpa driver dan stack, GPU tetap senyap.",
      "Команды встают в очередь за GPU. Планировщик раздаст ресурсы честно.": "Tim mengantri untuk GPU. Penjadwal membagikannya dengan adil.",
      "Фабрике нужны глаза. Открываем центр мониторинга.": "Pabrik butuh mata. Kita buka pusat operasi.",
      "Всё готово. Один шаг — и первая модель начнёт обучаться.": "Semuanya sudah siap. Satu langkah, dan model pertama mulai melatih.",
      "Заказчики довольны и хотят больше. Добавляем ещё 192 GPU по готовому шаблону.": "Pelanggan senang dan menginginkan lebih. Kami menambahkan 192 GPU dari template yang sudah terbukti.",
      "Места не хватает. Строим второй машинный зал рядом.": "Kita kehabisan ruang. Sebuah aula data kedua dibangun di sebelah.",
      "Это уже суперкомпьютер. Нужен второй трансформатор и ещё охлаждение.": "Ini sekarang adalah superkomputer. Butuh trafo kedua dan pendinginan tambahan.",
      "Последний шаг: открываем фабрику для клиентов. Она начинает производить токены.": "Langkah terakhir: kami membuka pabrik untuk pelanggan. Ia mulai memproduksi token.",
      "Стажёр проекта": "Peserta magang proyek",
      "Инженер-энергетик": "Insinyur tenaga",
      "Инженер-строитель": "Insinyur konstruksi",
      "Инженер по охлаждению": "Insinyur pendingin",
      "Инженер ЦОД": "Insinyur pusat data",
      "Инженер AI-инфраструктуры": "Insinyur infrastruktur AI",
      "Платформенный инженер": "Insinyur platform",
      "Руководитель запуска": "Lead peluncuran",
      "Архитектор AI Factory": "Arsitek AI Factory",
      "Твоя роль": "Peran Anda",
      "Глава {0}": "Bab {0}",
      "Дальше": "Selanjutnya",
      "Начать стройку": "Mulai membangun",
      "Тензор, прораб": "Tensor, mandor lokasi",
      "Есть {0} XP · нужно {1}": "Anda memiliki {0} XP · membutuhkan {1}",
      "Новая роль: {0}": "Peran baru: {0}",
      "Впереди ещё {0}": "{0} ke depan",
      "глава": "Bab",
      "главы": "Bab",
      "глав": "Bab",
      "Ещё {0} откроются по мере уроков.": "{0} akan lebih banyak terbuka seiring kamu belajar.",
      "зал": "aula",
      "зала": "aula",
      "залов": "aula",
      "Пропустить": "Lewati"
    },
    es: {
      'Мир строит AI-фабрики быстрее, чем находит людей, которые умеют это делать. Инженеры AI-инфраструктуры сейчас одни из самых нужных специалистов.': 'El mundo construye fábricas de IA más rápido de lo que encuentra gente que sepa hacerlo. Los ingenieros de infraestructura de IA están entre los perfiles más buscados.',
      'Тебе доверили пустой участок. Здесь вырастет твоя AI-фабрика: от забора и подстанции до тысяч GPU и первых клиентов.': 'Te han confiado un terreno vacío. Aquí crecerá tu AI Factory: de una valla y una subestación a miles de GPU y tus primeros clientes.',
      'Бюджет стройки — твои знания. Каждый урок приносит XP, а XP превращается в новые этапы. Строишь фабрику — осваиваешь профессию.': 'Tu conocimiento es el presupuesto de obra. Cada lección da XP, y el XP se convierte en nuevas etapas. Construyes la fábrica, aprendes la profesión.',
      'Сначала земля. Размечаем участок, ставим забор и бытовку — здесь будет штаб стройки.': 'Primero el terreno. Replanteamos, ponemos la valla y la caseta: aquí estará el cuartel de obra.',
      'Без энергии нет AI. Тянем линию высокого напряжения и ставим подстанцию на 20 МВт.': 'Sin energía no hay IA. Traemos una línea de alta tensión y una subestación de 20 MW.',
      'Заливаем фундамент и поднимаем каркас. Перекрытия должны выдержать тонны железа.': 'Vertimos la cimentación y levantamos la estructura. Los forjados deben aguantar toneladas de hardware.',
      'Внутри появляется машинный зал: фальшпол, холодные и горячие коридоры.': 'Dentro aparece la sala de datos: suelo técnico, pasillos fríos y calientes.',
      'Сеть может моргнуть в любую секунду. ИБП подхватят нагрузку мгновенно.': 'La red puede fallar en cualquier segundo. El SAI toma la carga al instante.',
      'Если свет пропадёт надолго, запустятся дизель-генераторы.': 'Si la luz se va por mucho tiempo, arrancan los generadores diésel.',
      'Каждый ватт станет теплом. Ставим чиллеры, чтобы вывести его наружу.': 'Cada vatio se convierte en calor. Las enfriadoras lo sacan fuera.',
      'GPU греются сильнее, чем воздух может унести. Подводим жидкость прямо к чипам.': 'Las GPU calientan más de lo que el aire puede llevarse. Llevamos líquido directo a los chips.',
      'Зал готов принять железо. Ставим ряды стоек с двумя линиями питания.': 'La sala está lista para el hardware. Filas de racks, cada uno con dos alimentaciones.',
      'GPU сильны только вместе. Прокладываем оптику и строим сеть spine-leaf.': 'Las GPU solo son fuertes juntas. Tendemos fibra y montamos una red spine-leaf.',
      'Главный момент: привозят первые GPU-серверы. Зал оживает.': 'El gran momento: llegan los primeros servidores GPU. La sala cobra vida.',
      'Моделям нужны данные. Ставим быстрое хранилище, чтобы GPU не простаивали.': 'Los modelos necesitan datos. Un almacenamiento rápido mantiene ocupadas las GPU.',
      'Железо готово, теперь софт. Без драйверов и стека GPU молчат.': 'El hardware está listo, ahora el software. Sin drivers ni pila, las GPU callan.',
      'Команды встают в очередь за GPU. Планировщик раздаст ресурсы честно.': 'Los equipos hacen cola por las GPU. El planificador las reparte con justicia.',
      'Фабрике нужны глаза. Открываем центр мониторинга.': 'La fábrica necesita ojos. Abrimos el centro de operaciones.',
      'Всё готово. Один шаг — и первая модель начнёт обучаться.': 'Todo listo. Un paso más y el primer modelo empieza a entrenar.',
      'Заказчики довольны и хотят больше. Добавляем ещё 192 GPU по готовому шаблону.': 'Los clientes están contentos y quieren más. Añadimos 192 GPU con una plantilla probada.',
      'Места не хватает. Строим второй машинный зал рядом.': 'Falta espacio. Construimos una segunda sala al lado.',
      'Это уже суперкомпьютер. Нужен второй трансформатор и ещё охлаждение.': 'Esto ya es un superordenador. Necesita un segundo transformador y más refrigeración.',
      'Последний шаг: открываем фабрику для клиентов. Она начинает производить токены.': 'Último paso: abrimos la fábrica a los clientes. Empieza a producir tokens.',
      'Стажёр проекта': 'Becario del proyecto', 'Инженер-энергетик': 'Ingeniero eléctrico', 'Инженер-строитель': 'Ingeniero de obra', 'Инженер по охлаждению': 'Ingeniero de refrigeración', 'Инженер ЦОД': 'Ingeniero de centro de datos', 'Инженер AI-инфраструктуры': 'Ingeniero de infraestructura de IA', 'Платформенный инженер': 'Ingeniero de plataforma', 'Руководитель запуска': 'Jefe de puesta en marcha', 'Архитектор AI Factory': 'Arquitecto de AI Factory',
      'Твоя роль': 'Tu rol', 'Глава {0}': 'Capítulo {0}', 'Дальше': 'Siguiente', 'Начать стройку': 'Empezar la obra', 'Тензор, прораб': 'Tensor, jefe de obra',
      'Есть {0} XP · нужно {1}': 'Tienes {0} XP · necesitas {1}', 'Новая роль: {0}': 'Nuevo rol: {0}', 'Впереди ещё {0}': 'Quedan {0}', 'глава': 'capítulo', 'главы': 'capítulos', 'глав': 'capítulos',
      'Ещё {0} откроются по мере уроков.': 'Se abrirán {0} más a medida que aprendas.', 'зал': 'sala', 'зала': 'salas', 'залов': 'salas', 'Пропустить': 'Saltar',
    },
    vi: {
      "Мир строит AI-фабрики быстрее, чем находит людей, которые умеют это делать. Инженеры AI-инфраструктуры сейчас одни из самых нужных специалистов.": "Thế giới đang xây dựng các nhà máy AI nhanh hơn tốc độ tìm được những người biết cách làm. Các kỹ sư cơ sở hạ tầng AI là một trong những chuyên gia được săn đón nhiều nhất hiện nay.",
      "Тебе доверили пустой участок. Здесь вырастет твоя AI-фабрика: от забора и подстанции до тысяч GPU и первых клиентов.": "Bạn đã được giao phó một khu đất trống. Nhà máy AI của bạn sẽ phát triển ở đây: từ một hàng rào và một trạm biến áp đến hàng nghìn GPU và những khách hàng đầu tiên của bạn.",
      "Бюджет стройки — твои знания. Каждый урок приносит XP, а XP превращается в новые этапы. Строишь фабрику — осваиваешь профессию.": "Kiến thức của bạn chính là ngân sách xây dựng. Mỗi bài học đều giúp bạn tích lũy điểm XP, và điểm XP sẽ giúp bạn mở khóa các giai đoạn mới. Xây dựng nhà máy, học nghề.",
      "Сначала земля. Размечаем участок, ставим забор и бытовку — здесь будет штаб стройки.": "Trước tiên là khu đất. Chúng tôi khảo sát lô đất, dựng hàng rào và một cabin công trường: đây là trụ sở chính của công trình.",
      "Без энергии нет AI. Тянем линию высокого напряжения и ставим подстанцию на 20 МВт.": "Không có điện, không có AI. Chúng tôi đưa vào một đường dây cao thế và một trạm biến áp 20 MW.",
      "Заливаем фундамент и поднимаем каркас. Перекрытия должны выдержать тонны железа.": "Chúng tôi đổ móng và dựng khung. Các tầng phải chịu được trọng lượng của hàng tấn thiết bị.",
      "Внутри появляется машинный зал: фальшпол, холодные и горячие коридоры.": "Phòng dữ liệu đang dần thành hình bên trong: sàn nâng, lối đi nóng và lạnh.",
      "Сеть может моргнуть в любую секунду. ИБП подхватят нагрузку мгновенно.": "Lưới điện có thể bị nhấp nháy bất cứ lúc nào. UPS sẽ tiếp nhận tải ngay lập tức.",
      "Если свет пропадёт надолго, запустятся дизель-генераторы.": "Nếu mất điện trong thời gian dài, máy phát điện diesel sẽ khởi động.",
      "Каждый ватт станет теплом. Ставим чиллеры, чтобы вывести его наружу.": "Mỗi watt điện đều chuyển thành nhiệt. Máy làm lạnh đưa nhiệt ra bên ngoài.",
      "GPU греются сильнее, чем воздух может унести. Подводим жидкость прямо к чипам.": "GPU hoạt động ở nhiệt độ cao hơn mức mà không khí có thể chịu được. Chúng tôi dẫn chất lỏng thẳng đến các chip.",
      "Зал готов принять железо. Ставим ряды стоек с двумя линиями питания.": "Hội trường đã sẵn sàng để lắp đặt phần cứng. Các dãy tủ rack được lắp vào, mỗi tủ có hai nguồn cấp điện.",
      "GPU сильны только вместе. Прокладываем оптику и строим сеть spine-leaf.": "GPU chỉ mạnh khi kết hợp với nhau. Chúng tôi lắp đặt cáp quang và xây dựng mạng lưới spine-leaf.",
      "Главный момент: привозят первые GPU-серверы. Зал оживает.": "Khoảnh khắc trọng đại: những máy chủ GPU đầu tiên được chuyển đến. Cả hội trường trở nên sôi động.",
      "Моделям нужны данные. Ставим быстрое хранилище, чтобы GPU не простаивали.": "Các mô hình cần dữ liệu. Bộ nhớ nhanh giúp các GPU luôn bận rộn.",
      "Железо готово, теперь софт. Без драйверов и стека GPU молчат.": "Phần cứng đã có, giờ đến phần mềm. Nếu không có trình điều khiển và ngăn xếp, GPU sẽ không hoạt động.",
      "Команды встают в очередь за GPU. Планировщик раздаст ресурсы честно.": "Các nhóm xếp hàng chờ GPU. Trình lập lịch phân bổ chúng một cách công bằng.",
      "Фабрике нужны глаза. Открываем центр мониторинга.": "Nhà máy cần có mắt. Chúng tôi mở trung tâm điều hành.",
      "Всё готово. Один шаг — и первая модель начнёт обучаться.": "Mọi thứ đã sẵn sàng. Chỉ cần một bước nữa là mô hình đầu tiên sẽ bắt đầu đào tạo.",
      "Заказчики довольны и хотят больше. Добавляем ещё 192 GPU по готовому шаблону.": "Khách hàng hài lòng và muốn nhiều hơn nữa. Chúng tôi thêm 192 GPU từ một mẫu đã được kiểm chứng.",
      "Места не хватает. Строим второй машинный зал рядом.": "Chúng ta hết chỗ rồi. Một phòng dữ liệu thứ hai được xây dựng ngay bên cạnh.",
      "Это уже суперкомпьютер. Нужен второй трансформатор и ещё охлаждение.": "Bây giờ đây là một siêu máy tính. Nó cần một máy biến áp thứ hai và hệ thống làm mát tốt hơn.",
      "Последний шаг: открываем фабрику для клиентов. Она начинает производить токены.": "Bước cuối cùng: chúng tôi mở cửa nhà máy cho khách hàng. Nó bắt đầu sản xuất token.",
      "Стажёр проекта": "Thực tập sinh dự án",
      "Инженер-энергетик": "Kỹ sư điện lực",
      "Инженер-строитель": "Kỹ sư xây dựng",
      "Инженер по охлаждению": "Kỹ sư hệ thống làm mát",
      "Инженер ЦОД": "Kỹ sư trung tâm dữ liệu",
      "Инженер AI-инфраструктуры": "Kỹ sư cơ sở hạ tầng AI",
      "Платформенный инженер": "Kỹ sư nền tảng",
      "Руководитель запуска": "Khởi động quy trình tìm kiếm khách hàng tiềm năng",
      "Архитектор AI Factory": "Kiến trúc sư AI Factory",
      "Твоя роль": "Vai trò của bạn",
      "Глава {0}": "Chapter {0}",
      "Дальше": "Tiếp theo",
      "Начать стройку": "Bắt đầu xây dựng",
      "Тензор, прораб": "Tensor, quản đốc công trường",
      "Есть {0} XP · нужно {1}": "Bạn có {0} XP · cần {1}",
      "Новая роль: {0}": "New role: {0}",
      "Впереди ещё {0}": "{0} ahead",
      "глава": "chương (sách)",
      "главы": "CÁC CHƢƠNG",
      "глав": "CÁC CHƢƠNG",
      "Ещё {0} откроются по мере уроков.": "{0} mục khác sẽ mở ra khi bạn học.",
      "зал": "đại sảnh, tòa , hội trường",
      "зала": "sảnh",
      "залов": "sảnh",
      "Пропустить": "Bỏ qua"
    },
  };
  if (T[LANG]) Object.assign(DICT, T[LANG]);
})();
