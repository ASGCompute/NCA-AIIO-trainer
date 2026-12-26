# Course metadata for ASG Compute Foundations (ASG-CF): every user-visible string as (ru, en, es).
# Public course: module 7 stays general (who ASG Compute is and the field it works in), no deal details.
def b(ru, en, es): return (ru, en, es)

DOMAINS = [
  ('d1', 'What AI Compute Is', ('Что такое AI-вычисления', 'What AI compute is', 'Qué es el cómputo de IA'), 10, 4),
  ('d2', 'GPUs and Servers', ('GPU и серверы', 'GPUs and servers', 'GPU y servidores'), 16, 5),
  ('d3', 'Networks and Clusters', ('Сети и кластеры', 'Networks and clusters', 'Redes y clústeres'), 14, 5),
  ('d4', 'Data Center Power', ('Питание ЦОД', 'Data center power', 'Energía del centro de datos'), 14, 5),
  ('d5', 'Cooling and the Data Hall', ('Охлаждение и зал', 'Cooling and the hall', 'Refrigeración y sala'), 12, 4),
  ('d6', 'Compute Economics', ('Экономика вычислений', 'Compute economics', 'Economía del cómputo'), 14, 5),
  ('d7', 'How ASG Compute Works', ('Как работает ASG Compute', 'How ASG Compute works', 'Cómo trabaja ASG Compute'), 10, 3),
  ('d8', 'Practice: Build an AI Factory', ('Практика: AI-фабрика', 'Practice: an AI factory', 'Práctica: una fábrica de IA'), 10, 4),
]
DOMAIN_NAME_RU = {'What AI Compute Is': 'Основы AI-вычислений', 'GPUs and Servers': 'Ускорители и серверы', 'Networks and Clusters': 'Сети и GPU-кластеры',
  'Data Center Power': 'Электропитание ЦОД', 'Cooling and the Data Hall': 'Охлаждение и машинный зал', 'Compute Economics': 'Экономика AI-вычислений',
  'How ASG Compute Works': 'Как устроена работа ASG Compute', 'Practice: Build an AI Factory': 'Практика: собери AI-фабрику'}
DOMAIN_NAME_ES = {'What AI Compute Is': 'Qué es el cómputo de IA', 'GPUs and Servers': 'GPU y servidores', 'Networks and Clusters': 'Redes y clústeres',
  'Data Center Power': 'Energía del centro de datos', 'Cooling and the Data Hall': 'Refrigeración y sala de datos', 'Compute Economics': 'Economía del cómputo',
  'How ASG Compute Works': 'Cómo trabaja ASG Compute', 'Practice: Build an AI Factory': 'Práctica: arma una fábrica de IA'}

TOPICS = {
  '1.1': b('AI, ML, LLM и токены', 'AI, ML, LLMs and tokens', 'IA, ML, LLM y tokens'),
  '1.2': b('Обучение, инференс, агенты', 'Training, inference, agents', 'Entrenamiento, inferencia, agentes'),
  '1.3': b('Почему GPU и сколько энергии', 'Why GPUs, and how much energy', 'Por qué GPU y cuánta energía'),
  '1.4': b('Кто покупает вычисления', 'Who buys compute', 'Quién compra cómputo'),
  '2.1': b('CPU и GPU, точность', 'CPU vs GPU, precision', 'CPU frente a GPU, precisión'),
  '2.2': b('Линейка NVIDIA', 'The NVIDIA line', 'La línea de NVIDIA'),
  '2.3': b('AMD Instinct и ROCm', 'AMD Instinct and ROCm', 'AMD Instinct y ROCm'),
  '2.4': b('Память HBM и NVLink', 'HBM memory and NVLink', 'Memoria HBM y NVLink'),
  '2.5': b('Сравнение узлов и nvidia-smi', 'Comparing nodes and nvidia-smi', 'Comparar nodos y nvidia-smi'),
  '2.6': b('Кто делает и продаёт серверы', 'Who makes and sells servers', 'Quién fabrica y vende servidores'),
  '2.7': b('Экспортный контроль США', 'US export control', 'Control de exportaciones de EE. UU.'),
  '3.1': b('Scale-up, scale-out и сети', 'Scale-up, scale-out and networks', 'Scale-up, scale-out y redes'),
  '3.2': b('InfiniBand, RoCE, leaf/spine', 'InfiniBand, RoCE, leaf/spine', 'InfiniBand, RoCE, leaf/spine'),
  '3.3': b('Хранилище и чекпоинты', 'Storage and checkpoints', 'Almacenamiento y checkpoints'),
  '3.4': b('Slurm, Kubernetes, MIG, DCGM', 'Slurm, Kubernetes, MIG, DCGM', 'Slurm, Kubernetes, MIG, DCGM'),
  '4.1': b('кВт, МВт и плотность стоек', 'kW, MW and rack density', 'kW, MW y densidad de racks'),
  '4.2': b('Цепочка питания', 'The power chain', 'La cadena eléctrica'),
  '4.3': b('Резерв: N+1, 2N, Tier', 'Redundancy: N+1, 2N, Tier', 'Redundancia: N+1, 2N, Tier'),
  '4.4': b('От колокации к своему ЦОД', 'From colocation to your own data center', 'De la colocation a un centro propio'),
  '5.1': b('Воздух и жидкость', 'Air and liquid', 'Aire y líquido'),
  '5.2': b('Расчёт PUE', 'Calculating PUE', 'Calcular el PUE'),
  '5.3': b('Зал под новые GPU', 'A hall for new GPUs', 'Una sala para GPU nuevas'),
  '6.1': b('CapEx, OpEx и GPU-час', 'CapEx, OpEx and the GPU-hour', 'CapEx, OpEx y la hora-GPU'),
  '6.2': b('Купить, арендовать, offtake', 'Buy, rent, offtake', 'Comprar, alquilar, offtake'),
  '6.3': b('Сроки, TCO, остаточная цена', 'Lead times, TCO, residual value', 'Plazos, TCO, valor residual'),
  '7.1': b('Кто такие ASG Compute', 'Who ASG Compute is', 'Quién es ASG Compute'),
  '7.2': b('Продукты и как они связаны', 'Products and how they connect', 'Productos y cómo se conectan'),
  '7.3': b('Как говорить о компании', 'How to talk about the company', 'Cómo hablar de la empresa'),
  '7.4': b('Первая встреча и старт', 'First meeting and getting started', 'Primera reunión y arranque'),
  '8.1': b('Подбор конфигурации', 'Sizing a configuration', 'Dimensionar una configuración'),
  '8.2': b('Мощность и стойки', 'Power and racks', 'Potencia y racks'),
  '8.3': b('Модель оплаты и итог', 'Payment model and the result', 'Modelo de pago y resultado'),
}

NOTES = {
 'd1': [
  (b('Понятия', 'Terms', 'Conceptos'), [
    b('AI — общее поле, ML — обучение на примерах, LLM — модель, которая предсказывает следующий токен', 'AI is the field, ML is learning from examples, an LLM predicts the next token', 'IA es el campo, ML es aprender de ejemplos, un LLM predice el siguiente token'),
    b('Токен — кусочек текста, примерно 3/4 слова; цену и скорость моделей считают в токенах', 'A token is a piece of text, about 3/4 of a word; model price and speed are counted in tokens', 'Un token es un trozo de texto, unas 3/4 de palabra; el precio y la velocidad se cuentan en tokens'),
    b('Обучение создаёт модель, инференс отвечает на запросы, агент сам вызывает инструменты', 'Training builds the model, inference answers requests, an agent calls tools by itself', 'El entrenamiento crea el modelo, la inferencia responde, un agente llama herramientas solo'),
  ]),
  (b('Рынок', 'Market', 'Mercado'), [
    b('GPU считают тысячи операций параллельно, поэтому AI идёт на них', 'GPUs run thousands of operations in parallel, so AI runs on them', 'Las GPU hacen miles de operaciones en paralelo, por eso la IA corre en ellas'),
    b('Один современный GPU тянет около 1 кВт и больше', 'One modern GPU draws about 1 kW or more', 'Una GPU moderna consume 1 kW o más'),
    b('Покупатели: гиперскейлеры, лаборатории моделей, неоклауды, корпорации и стартапы', 'Buyers: hyperscalers, model labs, neoclouds, enterprises and startups', 'Compradores: hiperescaladores, laboratorios de modelos, neoclouds, empresas y startups'),
  ]),
 ],
 'd2': [
  (b('Чипы', 'Chips', 'Chips'), [
    b('CPU — немного сильных ядер, GPU — тысячи простых и тензорные ядра для матриц', 'A CPU has a few strong cores, a GPU thousands of simple ones plus tensor cores for matrices', 'Una CPU tiene pocos núcleos fuertes; una GPU, miles simples y núcleos tensoriales'),
    b('Меньше бит (FP8, FP4) — быстрее и меньше памяти, но нужна проверка качества', 'Fewer bits (FP8, FP4) mean more speed and less memory, but quality must be checked', 'Menos bits (FP8, FP4) dan más velocidad y menos memoria, pero hay que revisar la calidad'),
    b('Память весов ≈ параметры × байты: 70B в FP8 ≈ 70 ГБ', 'Weight memory ≈ parameters × bytes: 70B in FP8 ≈ 70 GB', 'Memoria de pesos ≈ parámetros × bytes: 70B en FP8 ≈ 70 GB'),
  ]),
  (b('Линейки', 'Product lines', 'Líneas'), [
    b('H100 80 ГБ → H200 141 ГБ → B200 ~180 ГБ → B300 288 ГБ; NVL72 — 72 GPU в одной стойке', 'H100 80 GB → H200 141 GB → B200 ~180 GB → B300 288 GB; NVL72 puts 72 GPUs in one rack', 'H100 80 GB → H200 141 GB → B200 ~180 GB → B300 288 GB; NVL72 junta 72 GPU en un rack'),
    b('AMD Instinct даёт много памяти; программный стек — ROCm', 'AMD Instinct offers lots of memory; its software stack is ROCm', 'AMD Instinct ofrece mucha memoria; su pila de software es ROCm'),
    b('Узлы сравнивают по модели GPU, памяти, NVLink, сети, хранилищу и сроку поставки', 'Compare nodes by GPU model, memory, NVLink, network, storage and delivery date', 'Los nodos se comparan por GPU, memoria, NVLink, red, almacenamiento y plazo'),
  ]),
 ],
 'd3': [
  (b('Сети', 'Networks', 'Redes'), [
    b('Scale-up объединяет GPU в домен NVLink, scale-out — узлы по сети', 'Scale-up joins GPUs in one NVLink domain, scale-out joins nodes over a network', 'Scale-up une GPU en un dominio NVLink; scale-out, nodos por la red'),
    b('Отдельные сети: вычисления, хранилище, управление, BMC', 'Separate networks: compute, storage, management, BMC', 'Redes separadas: cómputo, almacenamiento, gestión, BMC'),
    b('InfiniBand и RoCE дают RDMA; rail-optimized leaf/spine — стандарт для обучения', 'InfiniBand and RoCE give RDMA; a rail-optimized leaf/spine is standard for training', 'InfiniBand y RoCE dan RDMA; un leaf/spine rail-optimized es el estándar para entrenar'),
  ]),
  (b('Кластер', 'Cluster', 'Clúster'), [
    b('Параллельная файловая система на NVMe и частые чекпоинты', 'A parallel file system on NVMe and frequent checkpoints', 'Un sistema de archivos paralelo en NVMe y checkpoints frecuentes'),
    b('Slurm — очереди задач обучения, Kubernetes — сервисы и инференс', 'Slurm queues training jobs, Kubernetes runs services and inference', 'Slurm encola trabajos de entrenamiento; Kubernetes corre servicios e inferencia'),
    b('MIG делит одну GPU на части, DCGM следит за здоровьем GPU', 'MIG splits one GPU into parts, DCGM watches GPU health', 'MIG divide una GPU en partes; DCGM vigila su salud'),
  ]),
 ],
 'd4': [
  (b('Мощность', 'Power', 'Potencia'), [
    b('кВт — мощность, кВт·ч — энергия; ток = мощность / напряжение', 'kW is power, kWh is energy; current = power / voltage', 'kW es potencia, kWh energía; corriente = potencia / tensión'),
    b('Обычная стойка 5–10 кВт, HGX-узел ~10–15 кВт, NVL72 ~120–140 кВт', 'An ordinary rack is 5–10 kW, an HGX node ~10–15 kW, an NVL72 ~120–140 kW', 'Un rack normal 5–10 kW, un nodo HGX ~10–15 kW, un NVL72 ~120–140 kW'),
    b('Срок проекта чаще всего задаёт подключение к сети', 'The grid connection usually sets the project timeline', 'La conexión a la red suele marcar el plazo del proyecto'),
  ]),
  (b('Надёжность', 'Reliability', 'Confiabilidad'), [
    b('Цепочка: сеть → трансформатор → ИБП и генераторы → шинопровод/PDU → стойка', 'The chain: grid → transformer → UPS and gensets → busway/PDU → rack', 'La cadena: red → transformador → UPS y generadores → barras/PDU → rack'),
    b('N+1 — один запасной элемент, 2N — два независимых пути', 'N+1 adds one spare unit, 2N gives two independent paths', 'N+1 suma una unidad de reserva; 2N da dos rutas independientes'),
    b('Tier III/IV — только по сертификату Uptime Institute', 'Tier III/IV only with an Uptime Institute certificate', 'Tier III/IV solo con certificado de Uptime Institute'),
  ]),
  (b('Рост', 'Growth', 'Crecimiento'), [
    b('Колокация: свои серверы в чужом ЦОД, платят за киловатты в месяц', 'Colocation: your servers in someone else\'s data center, paid per kilowatt per month', 'Colocation: tus servidores en un centro ajeno, pagados por kilovatio al mes'),
    b('Путь рынка: кВт в колокации → МВт в своём зале → кампус на сотни МВт → гигаватт', 'The market path: kW in colocation → MW in your own hall → a campus of hundreds of MW → a gigawatt', 'El camino del mercado: kW en colocation → MW en sala propia → campus de cientos de MW → un gigavatio'),
    b('Долгий контракт с якорным клиентом (offtake) открывает финансирование следующей ступени', 'A long contract with an anchor client (offtake) unlocks financing for the next step', 'Un contrato largo con un cliente ancla (offtake) abre la financiación del siguiente escalón'),
  ]),
 ],
 'd5': [
  (b('Охлаждение', 'Cooling', 'Refrigeración'), [
    b('Воздух хорош до ~30–40 кВт на стойку, дальше нужна жидкость (DLC)', 'Air works up to ~30–40 kW per rack; beyond that you need liquid (DLC)', 'El aire sirve hasta ~30–40 kW por rack; más allá hace falta líquido (DLC)'),
    b('CDU отделяет контур стоек от воды здания', 'A CDU separates the rack loop from the building water', 'La CDU separa el circuito de racks del agua del edificio'),
    b('Тёплая вода до 45 °C позволяет обойтись без чиллеров', 'Warm water up to 45 °C lets you skip chillers', 'El agua templada hasta 45 °C permite prescindir de enfriadoras'),
  ]),
  (b('Зал', 'Hall', 'Sala'), [
    b('PUE = вся мощность площадки / мощность IT', 'PUE = total facility power / IT power', 'PUE = potencia total del sitio / potencia de TI'),
    b('Мощность от сети = IT × PUE', 'Grid power = IT × PUE', 'Potencia de red = TI × PUE'),
    b('NVL72 весит ~1,4 т: проверяют перекрытие, двери и путь доставки', 'An NVL72 weighs ~1.4 t: check the floor, doors and delivery path', 'Un NVL72 pesa ~1,4 t: revisar el piso, puertas y ruta de entrega'),
  ]),
 ],
 'd6': [
  (b('Деньги', 'Money', 'Dinero'), [
    b('CapEx — покупка железа и стройка, OpEx — электричество, люди, аренда', 'CapEx is buying hardware and building; OpEx is power, people and rent', 'CapEx es comprar equipos y construir; OpEx es energía, personal y alquiler'),
    b('Цена GPU-часа = амортизация + электричество + площадка + люди + маржа', 'GPU-hour price = amortization + power + site + people + margin', 'Precio de la hora-GPU = amortización + energía + sitio + personal + margen'),
    b('Главная статья — амортизация железа, а не электричество', 'The biggest item is hardware amortization, not electricity', 'El rubro mayor es la amortización del hardware, no la energía'),
  ]),
  (b('Контракты', 'Contracts', 'Contratos'), [
    b('Аренда по часам — гибко и дороже; долгий контракт — дешевле за час', 'Hourly rent is flexible and pricier; a long contract is cheaper per hour', 'El alquiler por hora es flexible y más caro; un contrato largo sale más barato por hora'),
    b('Offtake и take-or-pay: клиент платит за объём, даже если не использует', 'Offtake and take-or-pay: the client pays for the volume even if unused', 'Offtake y take-or-pay: el cliente paga el volumen aunque no lo use'),
    b('TCO включает персонал, запчасти, сеть и простой до запуска', 'TCO includes staff, spares, network and idle time before launch', 'El TCO incluye personal, repuestos, red y tiempo hasta el arranque'),
  ]),
 ],
 'd7': [
  (b('Компания', 'Company', 'Empresa'), [
    b('ASG Compute — AI-инфраструктура: от развёртывания до эксплуатации', 'ASG Compute is AI infrastructure, from deployment to operations', 'ASG Compute es infraestructura de IA, del despliegue a la operación'),
    b('Работаем с AI-командами, компаниями и владельцами GPU', 'We work with AI teams, companies and GPU owners', 'Trabajamos con equipos de IA, empresas y dueños de GPU'),
    b('Продукты: GPU-инфраструктура, Optify, Agent Cloud, ASG Pay', 'Products: GPU infrastructure, Optify, Agent Cloud, ASG Pay', 'Productos: infraestructura de GPU, Optify, Agent Cloud, ASG Pay'),
  ]),
  (b('Правила', 'Rules', 'Reglas'), [
    b('Говорим точно: planned, contracted, deploying, operating', 'Be exact: planned, contracted, deploying, operating', 'Hablar con precisión: planned, contracted, deploying, operating'),
    b('Не обещаем цену, сроки, SLA и сертификаты без письменного подтверждения команды', 'Never promise price, dates, SLA or certificates without the team confirming in writing', 'No prometer precio, plazos, SLA ni certificados sin confirmación escrita del equipo'),
    b('Детали чужих сделок не рассказываем; старт — короткий звонок через asgcompute.com', 'Never share other deals; the start is a short call via asgcompute.com', 'No contar otros acuerdos; el arranque es una llamada corta por asgcompute.com'),
  ]),
 ],
 'd8': [
  (b('Подбор', 'Sizing', 'Dimensionado'), [
    b('Сначала задача: модель, размер, обучение или инференс, срок, бюджет', 'Start from the job: model, size, training or inference, deadline, budget', 'Primero la tarea: modelo, tamaño, entrenamiento o inferencia, plazo, presupuesto'),
    b('Память → число GPU → узлы → сеть → хранилище', 'Memory → GPU count → nodes → network → storage', 'Memoria → número de GPU → nodos → red → almacenamiento'),
    b('Мощность: узлы × кВт, затем × PUE; проверь кВт на стойку площадки', 'Power: nodes × kW, then × PUE; check the site kW per rack', 'Potencia: nodos × kW, luego × PUE; revisa los kW por rack del sitio'),
  ]),
  (b('Итог', 'Result', 'Resultado'), [
    b('Короткий эксперимент — аренда по часам, стабильная загрузка — контракт', 'A short experiment means hourly rent, steady load means a contract', 'Un experimento corto pide alquiler por hora; una carga estable, un contrato'),
    b('Одна страница: нагрузка, конфигурация, мощность, модель оплаты, риски', 'One page: workload, configuration, power, payment model, risks', 'Una página: carga, configuración, potencia, modelo de pago, riesgos'),
    b('Цифры для клиента подтверждает команда в письменном предложении', 'The team confirms the numbers for the client in a written proposal', 'El equipo confirma las cifras al cliente en una propuesta escrita'),
  ]),
 ],
}

BASICS = [
  ('CPU', b('Центральный процессор: десятки сложных ядер, управляет сервером.', 'Central processor: dozens of complex cores, runs the server.', 'Procesador central: decenas de núcleos complejos, dirige el servidor.')),
  ('GPU', b('Графический ускоритель: тысячи простых ядер, главный вычислитель AI.', 'The graphics accelerator: thousands of simple cores, the main AI compute engine.', 'El acelerador gráfico: miles de núcleos simples, el motor principal de la IA.')),
  ('Узел (сервер)', b('Один сервер, обычно с 8 GPU. Из узлов собирают кластер.', 'One server, usually with 8 GPUs. Clusters are built from nodes.', 'Un servidor, normalmente con 8 GPU. Los clústeres se arman con nodos.')),
  ('Стойка', b('Шкаф, в который монтируют узлы, сеть и питание. Мощность считают на стойку.', 'A cabinet holding nodes, network and power. Power is counted per rack.', 'Un armario con nodos, red y energía. La potencia se cuenta por rack.')),
  ('Кластер', b('Много узлов, связанных быстрой сетью в одну вычислительную систему.', 'Many nodes joined by a fast network into one computing system.', 'Muchos nodos unidos por una red rápida en un solo sistema de cómputo.')),
  ('ЦОД', b('Дата-центр: здание с мощным питанием, охлаждением и связью для серверов.', 'A data center: a building with heavy power, cooling and connectivity for servers.', 'Un centro de datos: un edificio con mucha energía, refrigeración y conexión para servidores.')),
  ('AI-фабрика', b('ЦОД, построенный специально под обучение и запуск AI-моделей.', 'A data center built specifically to train and run AI models.', 'Un centro de datos hecho especialmente para entrenar y ejecutar modelos de IA.')),
  ('LLM', b('Большая языковая модель, которая пишет текст токен за токеном.', 'A large language model that writes text token by token.', 'Un modelo de lenguaje grande que escribe token a token.')),
  ('kW / MW', b('Киловатт и мегаватт (1 000 кВт): мощность стоек и площадок.', 'Kilowatt and megawatt (1,000 kW): the power of racks and sites.', 'Kilovatio y megavatio (1.000 kW): la potencia de racks y sitios.')),
  ('PUE', b('Сколько энергии площадка тратит на каждый ватт IT. 1,0 — идеал.', 'How much energy the site spends per watt of IT. 1.0 is ideal.', 'Cuánta energía gasta el sitio por vatio de TI. 1,0 es lo ideal.')),
  ('GPU-hour', b('Один GPU на один час — единица цены вычислений.', 'One GPU for one hour: the unit of compute pricing.', 'Una GPU durante una hora: la unidad de precio del cómputo.')),
  ('CapEx / OpEx', b('Разовые вложения и текущие расходы.', 'One-off investment and running costs.', 'Inversión única y gastos corrientes.')),
  ('Колокация', b('Аренда места и питания в чужом ЦОД под свои серверы.', 'Renting space and power in someone else\'s data center for your own servers.', 'Alquilar espacio y energía en un centro ajeno para tus propios servidores.')),
]

ROOMS = {
  'd1': b('Учебный класс', 'Classroom', 'Aula'),
  'd2': b('Склад серверов', 'Server store', 'Almacén de servidores'),
  'd3': b('Сетевой ряд', 'Network row', 'Fila de red'),
  'd4': b('Энергоблок', 'Power block', 'Bloque eléctrico'),
  'd5': b('Машинный зал', 'Data hall', 'Sala de datos'),
  'd6': b('Финансовый отдел', 'Finance desk', 'Oficina financiera'),
  'd7': b('Офис ASG Compute', 'ASG Compute office', 'Oficina de ASG Compute'),
  'd8': b('Площадка AI-фабрики', 'AI factory site', 'Sitio de la fábrica de IA'),
}
OBJ = {
  '1.1': ('neural', b('Языковая модель', 'Language model', 'Modelo de lenguaje'), 'Tokens · LLM', 2, b('LLM предсказывает следующий токен; токен ≈ 3/4 слова.', 'An LLM predicts the next token; a token ≈ 3/4 of a word.', 'Un LLM predice el siguiente token; un token ≈ 3/4 de palabra.')),
  '1.2': ('train', b('Обучение и инференс', 'Training and inference', 'Entrenamiento e inferencia'), 'Train · Serve · Agents', 3, b('Обучение создаёт модель, инференс отвечает на запросы.', 'Training builds the model, inference answers requests.', 'El entrenamiento crea el modelo; la inferencia responde.')),
  '1.3': ('gpu', b('Первый GPU', 'First GPU', 'Primera GPU'), '~1 kW per GPU', 3, b('Тысячи параллельных операций и около 1 кВт на чип.', 'Thousands of parallel operations and about 1 kW per chip.', 'Miles de operaciones en paralelo y cerca de 1 kW por chip.')),
  '1.4': ('cloud', b('Рынок вычислений', 'Compute market', 'Mercado de cómputo'), 'Hyperscalers · Neoclouds', 2, b('Гиперскейлеры, лаборатории, неоклауды, корпорации.', 'Hyperscalers, labs, neoclouds, enterprises.', 'Hiperescaladores, laboratorios, neoclouds, empresas.')),
  '2.1': ('stack', b('Тензорные ядра', 'Tensor cores', 'Núcleos tensoriales'), 'FP16 · FP8 · FP4', 3, b('Меньше бит — быстрее и меньше памяти.', 'Fewer bits mean more speed and less memory.', 'Menos bits: más velocidad y menos memoria.')),
  '2.2': ('dgx', b('Узел HGX', 'HGX node', 'Nodo HGX'), '8 GPU · NVLink', 5, b('H100 → H200 → B200 → B300; NVL72 — 72 GPU в стойке.', 'H100 → H200 → B200 → B300; NVL72 is 72 GPUs in a rack.', 'H100 → H200 → B200 → B300; NVL72 son 72 GPU en un rack.')),
  '2.3': ('gpu', b('Узел AMD Instinct', 'AMD Instinct node', 'Nodo AMD Instinct'), 'Instinct · ROCm', 4, b('Много HBM, программный стек ROCm.', 'Plenty of HBM, the ROCm software stack.', 'Mucha HBM y la pila de software ROCm.')),
  '2.4': ('nvl72', b('Стойка NVL72', 'NVL72 rack', 'Rack NVL72'), 'HBM · NVLink domain', 5, b('72 GPU в одном домене NVLink, ~130 кВт.', '72 GPUs in one NVLink domain, ~130 kW.', '72 GPU en un dominio NVLink, ~130 kW.')),
  '2.5': ('dcgm', b('Монитор nvidia-smi', 'nvidia-smi monitor', 'Monitor nvidia-smi'), 'Util · Mem · Temp · W', 3, b('Загрузка, память, температура и мощность каждой GPU.', 'Load, memory, temperature and power of each GPU.', 'Carga, memoria, temperatura y potencia de cada GPU.')),
  '2.6': ('crane', b('Цепочка поставки', 'Supply chain', 'Cadena de suministro'), 'Chip → OEM → Reseller', 3, b('Вендор чипов, OEM или ODM, дистрибьютор, реселлер, клиент.', 'Chip vendor, OEM or ODM, distributor, reseller, client.', 'Fabricante de chips, OEM u ODM, distribuidor, revendedor, cliente.')),
  '2.7': ('gate', b('Пост экспортного контроля', 'Export control gate', 'Puesto de control de exportación'), 'BIS · EAR · KYC', 3, b('Что, куда, кто и для чего: проверка до сделки.', 'What, where, who and for what: checked before the deal.', 'Qué, adónde, quién y para qué: se revisa antes del trato.')),
  '3.1': ('leaf', b('Leaf-коммутаторы', 'Leaf switches', 'Switches leaf'), 'Scale-up · Scale-out', 3, b('NVLink внутри узла, сеть между узлами.', 'NVLink inside the node, a network between nodes.', 'NVLink dentro del nodo, una red entre nodos.')),
  '3.2': ('ib', b('Фабрика InfiniBand', 'InfiniBand fabric', 'Red InfiniBand'), 'RDMA · Rail-optimized', 4, b('RDMA и rail-optimized leaf/spine для обучения.', 'RDMA and a rail-optimized leaf/spine for training.', 'RDMA y leaf/spine rail-optimized para entrenar.')),
  '3.3': ('data', b('Хранилище NVMe', 'NVMe storage', 'Almacenamiento NVMe'), 'Parallel FS · Checkpoints', 3, b('Быстро читает датасет и пишет чекпоинты.', 'Reads the dataset fast and writes checkpoints.', 'Lee rápido el dataset y escribe checkpoints.')),
  '3.4': ('sched', b('Планировщик задач', 'Job scheduler', 'Planificador'), 'Slurm · K8s · MIG', 3, b('Slurm — обучение, Kubernetes — сервисы.', 'Slurm for training, Kubernetes for services.', 'Slurm para entrenar, Kubernetes para servicios.')),
  '4.1': ('gauge', b('Счётчик мощности', 'Power meter', 'Medidor de potencia'), 'kW · MW · kWh', 3, b('кВт — мощность, кВт·ч — энергия.', 'kW is power, kWh is energy.', 'kW es potencia, kWh es energía.')),
  '4.2': ('switchgear', b('Распредустройство', 'Switchgear', 'Celdas de media tensión'), 'UPS · ATS · Busway', 4, b('Сеть → трансформатор → ИБП → шинопровод → стойка.', 'Grid → transformer → UPS → busway → rack.', 'Red → transformador → UPS → barras → rack.')),
  '4.3': ('genset', b('Дизель-генераторы', 'Gensets', 'Grupos electrógenos'), 'N+1 · 2N', 4, b('Резерв на случай отключения сети.', 'Backup for when the grid goes down.', 'Respaldo para cuando cae la red.')),
  '4.4': ('gate', b('Вход в колокацию', 'Colocation entrance', 'Entrada a la colocation'), 'kW → MW → GW', 4, b('Сначала стойки в чужом ЦОД, потом свой зал и кампус.', 'First racks in someone else\'s data center, then your own hall and campus.', 'Primero racks en un centro ajeno, luego sala propia y campus.')),
  '5.1': ('cdu', b('CDU', 'CDU', 'CDU'), 'DLC · 45 °C', 4, b('Жидкость снимает тепло с чипов.', 'Liquid takes the heat off the chips.', 'El líquido saca el calor de los chips.')),
  '5.2': ('drycooler', b('Сухие охладители', 'Dry coolers', 'Aerorrefrigeradores'), 'PUE 1.1–1.3', 4, b('Мощность от сети = IT × PUE.', 'Grid power = IT × PUE.', 'Potencia de red = TI × PUE.')),
  '5.3': ('aisle', b('Ряд машинного зала', 'Data hall row', 'Fila de la sala'), '1.4 t · Hot aisle', 4, b('Вес, коридоры и трубы над рядами.', 'Weight, aisles and pipes over the rows.', 'Peso, pasillos y tuberías sobre las filas.')),
  '6.1': ('plan', b('Расчёт GPU-часа', 'GPU-hour model', 'Cálculo de la hora-GPU'), 'CapEx · OpEx', 3, b('Амортизация — главная часть цены часа.', 'Amortization is the main part of the hourly price.', 'La amortización es la parte principal del precio por hora.')),
  '6.2': ('cert', b('Контракт на вычисления', 'Compute contract', 'Contrato de cómputo'), 'Rent · Offtake · SLA', 3, b('Гибкость по часам или цена за объём.', 'Hourly flexibility or a volume price.', 'Flexibilidad por hora o precio por volumen.')),
  '6.3': ('crane', b('Поставка и монтаж', 'Delivery and install', 'Entrega y montaje'), 'Lead time · TCO', 3, b('Узлы делают под заказ: доставка, монтаж, тесты.', 'Nodes are built to order: shipping, install, tests.', 'Los nodos se hacen por pedido: envío, montaje, pruebas.')),
  '7.1': ('head', b('Офис ASG Compute', 'ASG Compute office', 'Oficina de ASG Compute'), 'AI infrastructure', 3, b('От развёртывания до эксплуатации.', 'From deployment to operations.', 'Del despliegue a la operación.')),
  '7.2': ('pipeline', b('Продукты ASG', 'ASG products', 'Productos de ASG'), 'Optify · Agent Cloud · Pay', 4, b('Optify считает, Agent Cloud продаёт, ASG Pay проводит оплату.', 'Optify sizes, Agent Cloud sells, ASG Pay moves the money.', 'Optify calcula, Agent Cloud vende, ASG Pay cobra.')),
  '7.3': ('noc', b('Правила общения', 'Communication rules', 'Reglas de comunicación'), 'Planned → Operating', 2, b('Точные глаголы и никаких обещаний без команды.', 'Exact verbs and no promises without the team.', 'Verbos exactos y ninguna promesa sin el equipo.')),
  '7.4': ('robot', b('Первая встреча', 'First meeting', 'Primera reunión'), 'Discovery · Call', 3, b('Выясни задачу и назначь короткий звонок с командой.', 'Find out the job and book a short call with the team.', 'Averigua la tarea y agenda una llamada corta con el equipo.')),
  '8.1': ('su', b('Кластер клиента', 'Client cluster', 'Clúster del cliente'), 'Memory → GPUs → Nodes', 5, b('Сначала задача, потом железо.', 'The job first, then the hardware.', 'Primero la tarea, luego el hardware.')),
  '8.2': ('busway', b('Питание стоек', 'Rack power', 'Energía de racks'), 'kW per rack × PUE', 4, b('Узлы × кВт, затем × PUE.', 'Nodes × kW, then × PUE.', 'Nodos × kW, luego × PUE.')),
  '8.3': ('site', b('AI-фабрика сдана', 'AI factory handed over', 'Fábrica de IA entregada'), 'One-page result', 5, b('Нагрузка, конфигурация, мощность, оплата, риски.', 'Workload, configuration, power, payment, risks.', 'Carga, configuración, potencia, pago, riesgos.')),
}
LEVELS = [(0, b('Новичок', 'Newcomer', 'Principiante')), (120, b('Знаю термины', 'Knows the terms', 'Conoce los términos')),
  (300, b('Разбираюсь в GPU', 'Knows GPUs', 'Entiende de GPU')), (550, b('Понимаю кластер', 'Understands clusters', 'Entiende de clústeres')),
  (900, b('Считаю мощность', 'Sizes power', 'Calcula potencia')), (1350, b('Считаю экономику', 'Runs the numbers', 'Hace las cuentas')),
  (1900, b('Знаю ASG Compute', 'Knows ASG Compute', 'Conoce ASG Compute')), (2600, b('Подбираю конфигурации', 'Sizes configurations', 'Dimensiona configuraciones')),
  (3500, b('Готов к экзамену', 'Exam ready', 'Listo para el examen')), (4600, b('Эксперт ASG Compute', 'ASG Compute expert', 'Experto en ASG Compute'))]
RANKS = [(0, b('Пустой участок', 'Empty plot', 'Parcela vacía')), (1, b('Первый объект', 'First building', 'Primer edificio')), (6, b('Склад серверов', 'Server store', 'Almacén de servidores')),
  (12, b('Сеть проложена', 'Network laid', 'Red tendida')), (18, b('Зал под нагрузкой', 'Hall under load', 'Sala con carga')), (24, b('Офис открыт', 'Office open', 'Oficina abierta')),
  (30, b('AI-фабрика сдана', 'AI factory handed over', 'Fábrica de IA entregada'))]
TIPS = [
  b('Память весов ≈ <b>параметры × байты</b>: 70B в FP8 ≈ 70 ГБ.', 'Weight memory ≈ <b>parameters × bytes</b>: 70B in FP8 ≈ 70 GB.', 'Memoria de pesos ≈ <b>parámetros × bytes</b>: 70B en FP8 ≈ 70 GB.'),
  b('Мощность от сети = <b>IT × PUE</b>.', 'Grid power = <b>IT × PUE</b>.', 'Potencia de red = <b>TI × PUE</b>.'),
  b('NVL72 ≈ <b>130 кВт</b> и <b>1,4 т</b> на стойку.', 'An NVL72 is about <b>130 kW</b> and <b>1.4 t</b> per rack.', 'Un NVL72 son unos <b>130 kW</b> y <b>1,4 t</b> por rack.'),
  b('Главная часть цены GPU-часа — <b>амортизация</b>, а не электричество.', 'The main part of a GPU-hour price is <b>amortization</b>, not power.', 'La parte principal del precio de la hora-GPU es la <b>amortización</b>, no la energía.'),
  b('Сначала <b>задача клиента</b>, потом железо.', 'First the <b>client\'s job</b>, then the hardware.', 'Primero la <b>tarea del cliente</b>, luego el hardware.'),
  b('Не обещай <b>цену и сроки</b> без письменного подтверждения команды.', 'Never promise <b>price or dates</b> without the team confirming in writing.', 'No prometas <b>precio ni plazos</b> sin confirmación escrita del equipo.'),
  b('Говори точно: <b>planned, contracted, deploying, operating</b>.', 'Be exact: <b>planned, contracted, deploying, operating</b>.', 'Habla con precisión: <b>planned, contracted, deploying, operating</b>.'),
]
VQ = {
  '1.1': 'what is a large language model tokens explained', '1.2': 'AI training vs inference explained', '1.3': 'why GPUs for AI explained',
  '1.4': 'neocloud GPU cloud market explained', '2.1': 'CPU vs GPU tensor cores explained', '2.2': 'NVIDIA H100 H200 B200 B300 GB300 NVL72 explained',
  '2.3': 'AMD Instinct MI355X ROCm explained', '2.4': 'HBM memory NVLink explained', '2.5': 'nvidia-smi output explained', '2.6': 'server OEM ODM distributor reseller explained', '2.7': 'BIS export controls EAR end user compliance explained',
  '3.1': 'scale up vs scale out GPU cluster networking', '3.2': 'InfiniBand vs RoCE AI cluster rail optimized', '3.3': 'AI training storage checkpoints parallel file system',
  '3.4': 'Slurm vs Kubernetes GPU cluster', '4.1': 'data center power kW per rack AI', '4.2': 'data center power distribution UPS ATS busway explained',
  '4.3': 'data center redundancy N+1 2N Tier explained', '4.4': 'data center colocation vs build your own wholesale retail', '5.1': 'direct liquid cooling CDU explained', '5.2': 'PUE power usage effectiveness explained',
  '5.3': 'AI data center liquid cooled rack weight hot aisle', '6.1': 'GPU cloud economics cost per GPU hour', '6.2': 'GPU rental vs buying take or pay contract',
  '6.3': 'GPU cluster TCO depreciation', '7.1': 'AI infrastructure company explained', '7.2': 'MCP server AI agents pay per call HTTP 402',
  '7.3': 'B2B sales honest claims technology', '7.4': 'B2B discovery call questions', '8.1': 'how to size a GPU cluster for LLM',
  '8.2': 'GPU cluster power planning racks', '8.3': 'GPU cluster proposal one pager',
}
VCOURSES = []
VTOPIC = {}
LB = {}
KIND = {}
EXTRA = [
  ('Внутренний итоговый тест ASG Compute, а не сертификация NVIDIA или AMD. 35 вопросов за 45 минут, нужно 75 % в целом и не меньше 60 % в каждом модуле. Цены и характеристики GPU меняются: свежие цифры для клиента подтверждает команда.',
   'An internal ASG Compute final test, not an NVIDIA or AMD certification. 35 questions in 45 minutes; you need 75% overall and at least 60% in every module. GPU prices and specs change: the team confirms current numbers for a client.',
   'Una prueba final interna de ASG Compute, no una certificación de NVIDIA ni de AMD. 35 preguntas en 45 minutos; necesitas 75 % en total y al menos 60 % en cada módulo. Los precios y datos de las GPU cambian: el equipo confirma las cifras actuales para un cliente.'),
]

# Card terms written in Russian: G rows add only their definitions to the tables, so the terms themselves go here.
EXTRA = EXTRA + [
  ('Токен', 'Token', 'Token'),
  ('Узел (сервер)', 'Node (server)', 'Nodo (servidor)'),
  ('Колокация', 'Colocation', 'Colocation'),
  ('AI-инфраструктура', 'AI infrastructure', 'Infraestructura de IA'),
  ('Короткий звонок', 'Short call', 'Llamada corta'),
  ('Передача запроса', 'Request handoff', 'Traspaso de la solicitud'),
  ('Письменное предложение', 'Written proposal', 'Propuesta por escrito'),
  ('Дистрибьютор', 'Distributor', 'Distribuidor'),
  ('Реселлер', 'Reseller', 'Revendedor'),
  ('VAR / интегратор', 'VAR / integrator', 'VAR / integrador'),
  ('Эталонная плата', 'Reference board', 'Placa de referencia'),
  ('Красный флаг', 'Red flag', 'Bandera roja'),
  ('Реэкспорт', 'Reexport', 'Reexportación'),
  ('AI-агент', 'AI agent', 'Agente de IA'),
  ('GPU-час', 'GPU-hour', 'Hora de GPU'),
  ('Гиперскейлер', 'Hyperscaler', 'Hiperescalador'),
  ('Неоклауд', 'Neocloud', 'Neocloud'),
  ('Суверенный AI', 'Sovereign AI', 'IA soberana'),
  ('кВт / МВт', 'kW / MW', 'kW / MW'),
  ('кВт·ч', 'kWh', 'kWh'),
  ('ИБП (UPS)', 'UPS', 'UPS (SAI)'),
  ('Шинопровод', 'Busway', 'Ducto de barras (busway)'),
  ('1,4 т', '1.4 t', '1,4 t'),
  ('99,9 %', '99.9%', '99,9 %'),
  ('Сайзинг', 'Sizing', 'Dimensionamiento (sizing)'),
  ('Реплика', 'Replica', 'Réplica'),
  ('KV-кэш', 'KV cache', 'Caché KV'),
  ('Бюджет стойки', 'Rack budget', 'Presupuesto del rack'),
  ('730 часов', '730 hours', '730 horas'),
  ('Одностраничник', 'One-pager', 'Resumen de una página (one-pager)'),
]
