# Course metadata for DC-AI (AI Factory Design and Build): every user-visible string as (ru, en, es).
DOMAINS = [
  ('d1', 'AI Workloads and Rack Density', ('Нагрузка AI и плотность', 'AI workloads and density', 'Cargas de IA y densidad'), 15, 5),
  ('d2', 'Electrical Design for AI Factories', ('Питание AI-фабрики', 'Power for AI factories', 'Energía para fábricas de IA'), 20, 6),
  ('d3', 'Liquid Cooling for GPUs', ('Жидкостное охлаждение', 'Liquid cooling', 'Refrigeración líquida'), 25, 7),
  ('d4', 'Cluster Network Fabric and Cabling', ('Сеть и кабели кластера', 'Network fabric and cabling', 'Red y cables'), 12, 4),
  ('d5', 'AI Data Hall Design', ('Зал для AI', 'AI white space', 'Sala para IA'), 13, 4),
  ('d6', 'Commissioning and Operating an AI Hall', ('Пусконаладка и эксплуатация', 'Commissioning and operations', 'Puesta en marcha y operación'), 15, 4),
]
DOMAIN_NAME_ES = {'AI Workloads and Rack Density': 'Cargas de IA y densidad de racks', 'Electrical Design for AI Factories': 'Diseño eléctrico de fábricas de IA', 'Liquid Cooling for GPUs': 'Refrigeración líquida para GPU',
  'Cluster Network Fabric and Cabling': 'Red y cableado del clúster', 'AI Data Hall Design': 'Diseño de la sala de IA', 'Commissioning and Operating an AI Hall': 'Puesta en marcha y operación de la sala de IA'}
DOMAIN_NAME_RU = {'AI Workloads and Rack Density': 'Нагрузка AI и плотность стоек', 'Electrical Design for AI Factories': 'Электропитание AI-фабрики', 'Liquid Cooling for GPUs': 'Жидкостное охлаждение GPU',
  'Cluster Network Fabric and Cabling': 'Сетевая фабрика и кабели', 'AI Data Hall Design': 'Машинный зал для AI', 'Commissioning and Operating an AI Hall': 'Пусконаладка и эксплуатация AI-зала'}

TOPICS = {
  '1.1': ('Чем AI-нагрузка отличается', 'How AI load differs', 'En qué se diferencia la carga de IA'),
  '1.2': ('Стойка NVL72 и её поколения', 'The NVL72 rack and its generations', 'El rack NVL72 y sus generaciones'),
  '1.3': ('Расчёт мощности кластера', 'Sizing a cluster', 'Dimensionar un clúster'),
  '2.1': ('Питание стойки и шинопроводы', 'Rack power and busway', 'Energía del rack y barras'),
  '2.2': ('800 VDC', '800 VDC', '800 VCC'),
  '2.3': ('Скачки нагрузки и накопители', 'Power swings and storage', 'Picos de carga y almacenamiento'),
  '3.1': ('Технологии жидкостного охлаждения', 'Liquid cooling technologies', 'Tecnologías de refrigeración líquida'),
  '3.2': ('CDU, расход и температура', 'CDU, flow and temperature', 'CDU, caudal y temperatura'),
  '3.3': ('Теплоноситель, фильтры, протечки', 'Coolant, filters, leaks', 'Refrigerante, filtros y fugas'),
  '3.4': ('Отвод тепла наружу', 'Heat rejection', 'Rechazo de calor'),
  '4.1': ('Топология кластера', 'Cluster topology', 'Topología del clúster'),
  '4.2': ('Оптика и кабельные трассы', 'Optics and cable routes', 'Óptica y recorridos de cable'),
  '5.1': ('Здание и трубы', 'Building and piping', 'Edificio y tuberías'),
  '5.2': ('Планировка AI-зала', 'AI hall layout', 'Distribución de la sala de IA'),
  '6.1': ('Пусконаладка AI-зала', 'Commissioning an AI hall', 'Puesta en marcha de la sala de IA'),
  '6.2': ('Эксплуатация жидкостного зала', 'Operating a liquid-cooled hall', 'Operar una sala con líquido'),
}

def b(ru, en, es): return (ru, en, es)
NOTES = {
 'd1': [
  (b('Нагрузка', 'Load', 'Carga'), [
    b('Обучение — тысячи GPU работают синхронно: все стойки греются и тянут мощность одновременно', 'Training runs thousands of GPUs in lockstep: every rack heats up and draws power at the same moment', 'El entrenamiento mueve miles de GPU al unísono: todos los racks calientan y consumen a la vez'),
    b('Корпоративные стойки 5–10 кВт, GB200/GB300 NVL72 ≈ 120–140 кВт, следующие поколения — сотни кВт', 'Enterprise racks draw 5–10 kW, GB200/GB300 NVL72 about 120–140 kW, the next generations hundreds of kW', 'Los racks corporativos consumen 5–10 kW, GB200/GB300 NVL72 unos 120–140 kW, las próximas generaciones cientos de kW'),
    b('Кластер обучения иногда строят с меньшим резервом, инференс и клиентские сервисы — с полным', 'Training clusters are sometimes built with less redundancy; inference and customer services get full redundancy', 'Los clústeres de entrenamiento a veces llevan menos redundancia; la inferencia y los servicios a clientes, la completa'),
  ]),
  (b('Стойка', 'Rack', 'Rack'), [
    b('GB200 NVL72: 72 GPU + 36 CPU, 18 вычислительных и 9 коммутаторных лотков, медный NVLink-спайн', 'GB200 NVL72: 72 GPUs + 36 CPUs, 18 compute and 9 switch trays, a copper NVLink spine', 'GB200 NVL72: 72 GPU + 36 CPU, 18 bandejas de cómputo y 9 de switch, columna NVLink de cobre'),
    b('Один NVLink-домен нельзя разнести на две стойки: медь короткая', 'One NVLink domain cannot be split over two racks: the copper is short', 'Un dominio NVLink no se reparte en dos racks: el cobre es corto'),
    b('MGX-габарит общий для GB200, GB300 и Vera Rubin; Kyber (2027) — до 576 GPU, 800 VDC', 'The MGX footprint is shared by GB200, GB300 and Vera Rubin; Kyber (2027) brings up to 576 GPUs and 800 VDC', 'El formato MGX es común a GB200, GB300 y Vera Rubin; Kyber (2027) trae hasta 576 GPU y 800 VCC'),
  ]),
  (b('Расчёт', 'Sizing', 'Dimensionado'), [
    b('IT = стойки × кВт; мощность от сети = IT × PUE', 'IT = racks × kW; grid power = IT × PUE', 'TI = racks × kW; potencia de red = TI × PUE'),
    b('1 000 GPU ≈ 14 стоек NVL72 ≈ 1,8 МВт IT', '1,000 GPUs ≈ 14 NVL72 racks ≈ 1.8 MW of IT', '1.000 GPU ≈ 14 racks NVL72 ≈ 1,8 MW de TI'),
    b('Срок проекта чаще всего задаёт присоединение к сети, а не стройка', 'The grid connection, not construction, usually sets the timeline', 'La conexión a la red, no la obra, suele marcar el plazo'),
  ]),
 ],
 'd2': [
  (b('Стойка', 'Rack', 'Rack'), [
    b('Полки питания: AC → 48–54 В DC на вертикальную шину стойки', 'Power shelves convert AC to 48–54 V DC on the rack busbar', 'Los estantes de energía convierten CA en 48–54 V CC sobre la barra del rack'),
    b('Полки резервируют N+N: половина от пути A, половина от пути B', 'Shelves are N+N: half on path A, half on path B', 'Los estantes son N+N: la mitad en la ruta A, la mitad en la B'),
    b('Шинопроводы сверху с мощными отводами упрощают подключение 130 кВт стоек', 'Overhead busway with high-power tap-offs simplifies 130 kW rack hookups', 'Las barras aéreas con derivaciones potentes simplifican conectar racks de 130 kW'),
  ]),
  (b('800 VDC', '800 VDC', '800 VCC'), [
    b('54 В упирается в медь: на 1 МВт стойки ушло бы ~200 кг шин', '54 V runs out of copper: a 1 MW rack would need ~200 kg of busbar', '54 V se queda sin cobre: un rack de 1 MW necesitaría ~200 kg de barras'),
    b('800 VDC: +85 % мощности по тому же проводнику, −45 % меди, до 5 % выше КПД', '800 VDC: 85% more power on the same conductor, 45% less copper, up to 5% better efficiency', '800 VCC: un 85 % más de potencia por el mismo conductor, 45 % menos cobre, hasta 5 % más eficiencia'),
    b('13,8 кВ AC → 800 VDC на периметре (SST); в стойке — DC/DC; нужны новые правила защиты от дуги', '13.8 kV AC → 800 VDC at the perimeter (SST); DC/DC inside the rack; new arc protection rules are needed', '13,8 kV CA → 800 VCC en el perímetro (SST); CC/CC en el rack; hacen falta reglas nuevas contra arcos'),
  ]),
  (b('Скачки', 'Swings', 'Picos'), [
    b('Синхронные шаги обучения дают перепады в десятки МВт за доли секунды', 'Synchronized training steps cause swings of tens of MW in fractions of a second', 'Los pasos sincronizados de entrenamiento causan saltos de decenas de MW en fracciones de segundo'),
    b('GB300: ограничение скорости разгона, конденсаторы, «power burner» — до 30 % ниже пик', 'GB300: ramp limits, capacitors and a power burner cut peaks by up to 30%', 'GB300: límites de rampa, condensadores y «power burner» reducen los picos hasta un 30 %'),
    b('BESS сглаживает скачки и помогает сети; «мост» — временная генерация до подключения', 'BESS smooths swings and helps the grid; bridge power is temporary generation until the hookup', 'El BESS suaviza los picos y ayuda a la red; la energía puente es generación temporal hasta la conexión'),
  ]),
 ],
 'd3': [
  (b('Технологии', 'Technologies', 'Tecnologías'), [
    b('Основной путь — DLC: холодные пластины на GPU/CPU, ~85–90 % тепла в жидкость', 'The mainstream is DLC: cold plates on GPUs/CPUs, ~85–90% of the heat into liquid', 'Lo habitual es DLC: placas frías sobre GPU/CPU, ~85–90 % del calor al líquido'),
    b('Остаток тепла уходит в воздух: зал всё равно нужен с CRAH или RDHx', 'The rest goes to air: the hall still needs CRAHs or RDHx', 'El resto va al aire: la sala aún necesita CRAH o RDHx'),
    b('Двухфазное охлаждение использует кипение; иммерсия — погружение в диэлектрик', 'Two-phase cooling uses boiling; immersion dips servers in a dielectric', 'La refrigeración bifásica usa ebullición; la inmersión sumerge en dieléctrico'),
  ]),
  (b('Контуры', 'Loops', 'Circuitos'), [
    b('TCS (стойки) ↔ CDU ↔ FWS (здание) ↔ сухие охладители', 'TCS (racks) ↔ CDU ↔ FWS (building) ↔ dry coolers', 'TCS (racks) ↔ CDU ↔ FWS (edificio) ↔ aerorrefrigeradores'),
    b('Расход ≈ 1,5 л/мин на кВт при ΔT 10 К', 'Flow ≈ 1.5 L/min per kW at ΔT 10 K', 'Caudal ≈ 1,5 L/min por kW con ΔT 10 K'),
    b('Подача до 45 °C (ASHRAE W45) — можно обойтись без чиллеров', 'Supply up to 45 °C (ASHRAE W45) makes chillers optional', 'Impulsión hasta 45 °C (ASHRAE W45) hace opcionales las enfriadoras'),
  ]),
  (b('Качество', 'Quality', 'Calidad'), [
    b('Фильтрация 25–50 мкм, PG25 с ингибиторами, совместимые материалы', '25–50 µm filtration, PG25 with inhibitors, compatible materials', 'Filtrado de 25–50 µm, PG25 con inhibidores, materiales compatibles'),
    b('Датчики протечек, поддоны, автоматическая отсечка', 'Leak sensors, drip trays, automatic isolation', 'Sensores de fuga, bandejas y corte automático'),
    b('Тёплая вода + сухие охладители: WUE близок к нулю, тепло легко отдать городу', 'Warm water plus dry coolers: WUE near zero, heat easy to reuse', 'Agua templada + aerorrefrigeradores: WUE casi cero y calor fácil de reutilizar'),
  ]),
 ],
 'd4': [
  (b('Топология', 'Topology', 'Topología'), [
    b('Scale-up — NVLink внутри стойки по меди; scale-out — InfiniBand/Ethernet между стойками по оптике', 'Scale-up is NVLink inside the rack on copper; scale-out is InfiniBand/Ethernet between racks on fiber', 'Scale-up es NVLink dentro del rack por cobre; scale-out es InfiniBand/Ethernet entre racks por fibra'),
    b('Rail-optimized: одинаковые GPU всех узлов — в один leaf', 'Rail-optimized: the same GPU index of every node goes to one leaf', 'Rail-optimized: la misma GPU de cada nodo va a un leaf'),
    b('SU GB200 SuperPOD — 8 стоек NVL72 (576 GPU)', 'A GB200 SuperPOD SU is 8 NVL72 racks (576 GPUs)', 'Una SU de GB200 SuperPOD son 8 racks NVL72 (576 GPU)'),
  ]),
  (b('Кабели', 'Cables', 'Cables'), [
    b('Тысячи трансиверов — заметная доля мощности; CPO/LPO её снижают', 'Thousands of transceivers are a visible share of power; CPO/LPO reduce it', 'Miles de transceptores son una parte visible de la potencia; CPO/LPO la reducen'),
    b('Сетевые стойки в середине ряда — короче кабели', 'Network racks mid-row mean shorter cables', 'Racks de red en mitad de fila: cables más cortos'),
    b('Лотки с запасом, отдельно от труб с жидкостью, радиусы изгиба', 'Trays with spare room, kept apart from liquid pipes, with bend radii respected', 'Bandejas con margen, separadas de las tuberías de líquido, respetando radios de curvatura'),
  ]),
 ],
 'd5': [
  (b('Здание', 'Building', 'Edificio'), [
    b('NVL72 ≈ 1,4 т: проверяют перекрытие, пандусы, лифты и путь доставки', 'An NVL72 weighs ~1.4 t: check the slab, ramps, lifts and delivery path', 'Un NVL72 pesa ~1,4 t: revisar forjado, rampas, montacargas y ruta de entrega'),
    b('Трубы — сверху над рядами с поддонами или под полом; электрика отдельно', 'Pipes run overhead with drip trays or under the floor; electrical apart', 'Tuberías por arriba con bandejas o bajo el suelo; la electricidad aparte'),
    b('Переделка старого зала упирается в мощность, вес и трубы', 'Retrofits hit limits on power, weight and piping', 'Las reformas chocan con potencia, peso y tuberías'),
  ]),
  (b('Планировка', 'Layout', 'Distribución'), [
    b('Ряд: GPU-стойки, CDU и сетевые стойки в пределах длины кабелей', 'A row: GPU racks, CDUs and network racks within cable reach', 'Una fila: racks de GPU, CDU y racks de red al alcance del cable'),
    b('Зоны плотности: GPU на жидкости, сеть и хранилище на воздухе', 'Density zones: GPUs on liquid, network and storage on air', 'Zonas de densidad: GPU con líquido, red y almacenamiento por aire'),
    b('Запас под следующее поколение: трубы, шины и пол', 'Headroom for the next generation: pipes, busbars and floor', 'Margen para la próxima generación: tuberías, barras y suelo'),
  ]),
 ],
 'd6': [
  (b('Пусконаладка', 'Commissioning', 'Puesta en marcha'), [
    b('Промывка и опрессовка контура до подключения стоек', 'Flush and pressure-test the loop before racks connect', 'Lavar y probar a presión el circuito antes de conectar racks'),
    b('Жидкостные нагрузочные модули проверяют охлаждение до прихода GPU', 'Liquid load banks prove the cooling before GPUs arrive', 'Los bancos de carga líquidos prueban el frío antes de que lleguen las GPU'),
    b('Burn-in GPU — заодно и тест здания под реальной нагрузкой', 'GPU burn-in doubles as a building test under real load', 'El burn-in de GPU también prueba el edificio con carga real'),
  ]),
  (b('Эксплуатация', 'Operations', 'Operación'), [
    b('Следят за подачей/возвратом, ΔT, расходом, давлением, фильтрами и химией', 'Watch supply/return, ΔT, flow, pressure, filters and chemistry', 'Vigilar impulsión/retorno, ΔT, caudal, presión, filtros y química'),
    b('PUE новых залов с тёплой водой ≈ 1,1–1,2', 'New warm-water halls reach PUE ≈ 1.1–1.2', 'Las salas nuevas con agua templada logran PUE ≈ 1,1–1,2'),
    b('Протечка: локализовать, отсечь, ограничить мощность GPU, а не обесточивать всё', 'A leak: locate, isolate, cap GPU power rather than cut everything', 'Una fuga: localizar, aislar y limitar la potencia de GPU en vez de cortar todo'),
  ]),
 ],
}

BASICS = [
  ('GPU', b('Графический ускоритель: главный вычислитель AI и главный источник тепла.', 'The graphics accelerator: the main AI compute and the main heat source.', 'El acelerador gráfico: el cómputo principal de IA y la mayor fuente de calor.')),
  ('NVL72', b('Стойка NVIDIA с 72 GPU, связанными NVLink в один большой ускоритель.', 'An NVIDIA rack with 72 GPUs joined by NVLink into one big accelerator.', 'Un rack de NVIDIA con 72 GPU unidas por NVLink como un gran acelerador.')),
  ('AI factory', b('ЦОД, построенный под обучение и запуск моделей: плотные стойки, жидкость, мощная сеть.', 'A data center built to train and serve models: dense racks, liquid, a big network.', 'Un centro de datos para entrenar y servir modelos: racks densos, líquido y una gran red.')),
  ('MW', b('Мегаватт = 1 000 кВт. AI-кампусы считают сотнями МВт.', 'A megawatt is 1,000 kW. AI campuses are counted in hundreds of MW.', 'Un megavatio son 1.000 kW. Los campus de IA se cuentan en cientos de MW.')),
  ('DLC', b('Прямое жидкостное охлаждение: жидкость идёт через пластины прямо на чипах.', 'Direct liquid cooling: liquid flows through plates right on the chips.', 'Refrigeración líquida directa: el líquido pasa por placas sobre los chips.')),
  ('CDU', b('Узел распределения теплоносителя между контуром стоек и водой здания.', 'The unit that passes heat between the rack loop and the building water.', 'La unidad que pasa el calor entre el circuito de racks y el agua del edificio.')),
  ('TCS / FWS', b('Контур стоек (чистый) и контур здания (технической воды).', 'The rack loop (clean) and the building loop (facility water).', 'El circuito de racks (limpio) y el del edificio (agua de instalación).')),
  ('Busway', b('Шинопровод: медные шины в коробе, к которым подключают отводы к стойкам.', 'Busway: copper bars in a duct with tap-off boxes for racks.', 'Barras conductoras en un ducto con cajas de derivación para racks.')),
  ('VDC / VAC', b('Постоянный и переменный ток. GPU внутри работают на постоянном.', 'Direct and alternating current. GPUs run on DC inside.', 'Corriente continua y alterna. Las GPU funcionan con continua por dentro.')),
  ('BESS', b('Большая аккумуляторная система на площадке.', 'A large on-site battery system.', 'Un gran sistema de baterías en el sitio.')),
  ('NVLink / InfiniBand', b('NVLink связывает GPU внутри стойки, InfiniBand/Ethernet — стойки между собой.', 'NVLink joins GPUs inside a rack; InfiniBand/Ethernet joins racks.', 'NVLink une GPU dentro del rack; InfiniBand/Ethernet une racks.')),
  ('ΔT', b('Разница температур подачи и возврата. От неё зависит нужный расход.', 'The difference between supply and return temperature. It sets the needed flow.', 'La diferencia entre impulsión y retorno. Define el caudal necesario.')),
]

ROOMS = {
  'd1': b('Расчётный отдел', 'Sizing desk', 'Oficina de cálculo'),
  'd2': b('Энергоблок', 'Power block', 'Bloque eléctrico'),
  'd3': b('Жидкостный контур', 'Liquid loop', 'Circuito líquido'),
  'd4': b('Сетевой ряд', 'Network row', 'Fila de red'),
  'd5': b('AI-зал', 'AI hall', 'Sala de IA'),
  'd6': b('Пульт эксплуатации', 'Operations desk', 'Puesto de operación'),
}
OBJ = {
  '1.1': ('su', b('Кластер обучения', 'Training cluster', 'Clúster de entrenamiento'), 'Lockstep · 130 kW', 3, b('Все GPU работают синхронно: тепло и мощность скачут вместе.', 'All GPUs run in lockstep: heat and power jump together.', 'Todas las GPU van al unísono: el calor y la potencia saltan juntos.')),
  '1.2': ('nvl72', b('Стойка NVL72', 'NVL72 rack', 'Rack NVL72'), '72 GPU · MGX · 1.4 t', 5, b('72 GPU, 18 вычислительных и 9 коммутаторных лотков, ~130 кВт.', '72 GPUs, 18 compute and 9 switch trays, ~130 kW.', '72 GPU, 18 bandejas de cómputo y 9 de switch, ~130 kW.')),
  '1.3': ('plan', b('Расчёт мощности', 'Power budget', 'Presupuesto de potencia'), 'IT × PUE', 3, b('1 000 GPU ≈ 1,8 МВт IT; от сети = IT × PUE.', '1,000 GPUs ≈ 1.8 MW of IT; grid = IT × PUE.', '1.000 GPU ≈ 1,8 MW de TI; red = TI × PUE.')),
  '2.1': ('busway', b('Шинопровод над рядом', 'Overhead busway', 'Barra aérea'), 'Tap-off · N+N', 4, b('Отводы по 2 пути A/B, полки питания N+N в стойке.', 'Tap-offs on paths A/B, N+N power shelves in the rack.', 'Derivaciones en rutas A/B, estantes N+N en el rack.')),
  '2.2': ('switchgear', b('Преобразователь 800 VDC', '800 VDC converter', 'Convertidor de 800 VCC'), '13.8 kV → 800 VDC', 4, b('Меньше меди и ступеней, но новые правила защиты от дуги.', 'Less copper and fewer stages, but new arc protection rules.', 'Menos cobre y etapas, pero nuevas reglas contra arcos.')),
  '2.3': ('bess', b('Накопитель BESS', 'BESS battery', 'Baterías BESS'), 'Smoothing · Bridge', 4, b('Сглаживает скачки обучения и помогает сети.', 'Smooths training swings and supports the grid.', 'Suaviza los picos del entrenamiento y apoya la red.')),
  '3.1': ('cooling', b('Холодные пластины', 'Cold plates', 'Placas frías'), 'DLC · RDHx · Immersion', 4, b('DLC снимает ~85–90 % тепла, остальное — воздух.', 'DLC removes ~85–90% of the heat; air takes the rest.', 'El DLC retira ~85–90 % del calor; el aire, el resto.')),
  '3.2': ('cdu', b('CDU', 'CDU', 'CDU'), '1.5 L/min/kW · 45 °C', 5, b('Теплообменник и насосы между стойками и водой здания.', 'Heat exchanger and pumps between racks and building water.', 'Intercambiador y bombas entre racks y agua del edificio.')),
  '3.3': ('gauge', b('Качество теплоносителя', 'Coolant quality', 'Calidad del refrigerante'), 'PG25 · 25–50 µm', 3, b('Фильтры, химия и датчики протечек.', 'Filters, chemistry and leak sensors.', 'Filtros, química y sensores de fuga.')),
  '3.4': ('drycooler', b('Сухие охладители', 'Dry coolers', 'Aerorrefrigeradores'), 'W45 · WUE ≈ 0', 4, b('Тёплая вода отдаёт тепло воздуху без испарения.', 'Warm water rejects heat to air without evaporation.', 'El agua templada cede calor al aire sin evaporar.')),
  '4.1': ('spine', b('Фабрика scale-out', 'Scale-out fabric', 'Red scale-out'), 'Rail-optimized · SU', 4, b('NVLink внутри стойки, InfiniBand/Ethernet между ними.', 'NVLink inside racks, InfiniBand/Ethernet between them.', 'NVLink dentro de los racks, InfiniBand/Ethernet entre ellos.')),
  '4.2': ('patch', b('Оптические трассы', 'Fiber routes', 'Recorridos de fibra'), 'AOC · MPO · CPO', 3, b('Тысячи трансиверов: короче кабели, меньше ватт.', 'Thousands of transceivers: shorter cables, fewer watts.', 'Miles de transceptores: cables más cortos, menos vatios.')),
  '5.1': ('crane', b('Усиленное перекрытие', 'Reinforced slab', 'Forjado reforzado'), '1.4 t · Overhead pipes', 3, b('Вес, трубы над рядами, отдельно от электрики.', 'Weight, pipes over rows, kept apart from power.', 'Peso, tuberías sobre las filas, separadas de la energía.')),
  '5.2': ('aisle', b('Ряд AI-зала', 'AI hall row', 'Fila de sala de IA'), 'GPU · CDU · Network', 4, b('GPU-стойки, CDU и сетевые стойки в одном ряду.', 'GPU racks, CDUs and network racks in one row.', 'Racks de GPU, CDU y racks de red en una fila.')),
  '6.1': ('loadbank', b('Жидкостные нагрузочные модули', 'Liquid load banks', 'Bancos de carga líquidos'), 'Flush · Burn-in', 4, b('Промывка, опрессовка, тест на проектной нагрузке.', 'Flushing, pressure test, design load test.', 'Lavado, prueba de presión, prueba con carga de diseño.')),
  '6.2': ('dcgm', b('Телеметрия контура', 'Loop telemetry', 'Telemetría del circuito'), 'ΔT · Flow · Power cap', 3, b('BMS + DCGM в одном DCIM: тревога до аварии.', 'BMS + DCGM in one DCIM: alarms before failures.', 'BMS + DCGM en un DCIM: alarmas antes de la falla.')),
}
LEVELS = [(0, b('Участок с подстанцией', 'Plot with a substation', 'Parcela con subestación')), (120, b('Первый мегаватт', 'First megawatt', 'Primer megavatio')),
  (300, b('Шинопроводы', 'Busway', 'Barras')), (550, b('Контур CDU', 'CDU loop', 'Circuito CDU')), (900, b('Сухие охладители', 'Dry coolers', 'Aerorrefrigeradores')),
  (1350, b('Первая стойка NVL72', 'First NVL72 rack', 'Primer rack NVL72')), (1900, b('Масштабируемый блок', 'Scalable unit', 'Unidad escalable')),
  (2600, b('AI-зал под нагрузкой', 'AI hall under load', 'Sala de IA con carga')), (3500, b('AI-фабрика', 'AI factory', 'Fábrica de IA')), (4600, b('Архитектор AI-фабрик', 'AI factory architect', 'Arquitecto de fábricas de IA'))]
RANKS = [(0, b('Пустой зал', 'Empty hall', 'Sala vacía')), (1, b('Первая стойка', 'First rack', 'Primer rack')), (4, b('Контур заполнен', 'Loop filled', 'Circuito lleno')),
  (8, b('Ряд запущен', 'Row running', 'Fila en marcha')), (12, b('Кластер обучения', 'Training cluster', 'Clúster de entrenamiento')), (16, b('AI-фабрика сдана', 'AI factory handed over', 'Fábrica de IA entregada'))]
TIPS = [
  b('NVL72 ≈ <b>130 кВт</b> и <b>1,4 т</b> на стойку.', 'An NVL72 is about <b>130 kW</b> and <b>1.4 t</b> per rack.', 'Un NVL72 son unos <b>130 kW</b> y <b>1,4 t</b> por rack.'),
  b('Мощность от сети = <b>IT × PUE</b>.', 'Grid power = <b>IT × PUE</b>.', 'Potencia de red = <b>TI × PUE</b>.'),
  b('Жидкость: ≈ <b>1,5 л/мин на кВт</b> при ΔT 10 К.', 'Liquid: about <b>1.5 L/min per kW</b> at ΔT 10 K.', 'Líquido: unos <b>1,5 L/min por kW</b> con ΔT 10 K.'),
  b('Вода <b>45 °C</b> — можно без чиллеров, сухими охладителями.', '<b>45 °C</b> water means dry coolers, no chillers.', 'Agua a <b>45 °C</b>: aerorrefrigeradores, sin enfriadoras.'),
  b('DLC снимает <b>не всё</b> тепло: воздух в зале всё ещё нужен.', 'DLC does <b>not</b> remove all heat: the hall still needs air.', 'El DLC <b>no</b> retira todo el calor: la sala aún necesita aire.'),
  b('800 VDC: <b>меньше меди</b>, но <b>новая защита от дуги</b>.', '800 VDC: <b>less copper</b>, but <b>new arc protection</b>.', '800 VCC: <b>menos cobre</b>, pero <b>nueva protección contra arcos</b>.'),
  b('Скачки обучения гасят <b>сглаживанием в GPU</b> и <b>BESS</b>.', 'Training swings are tamed by <b>GPU smoothing</b> and <b>BESS</b>.', 'Los picos se doman con <b>suavizado en la GPU</b> y <b>BESS</b>.'),
  b('Перед подключением стоек контур <b>промывают</b> до чистых фильтров.', 'Before racks connect, the loop is <b>flushed</b> until filters are clean.', 'Antes de conectar racks, el circuito se <b>lava</b> hasta filtros limpios.'),
]
VQ = {
  '1.1': 'AI data center design density training cluster power', '1.2': 'GB200 NVL72 rack explained liquid cooling', '1.3': 'AI data center capacity planning megawatts GPUs',
  '2.1': 'GB200 NVL72 power shelf busbar busway data center', '2.2': 'NVIDIA 800 VDC architecture AI factory', '2.3': 'AI training power fluctuations grid battery energy storage data center',
  '3.1': 'direct to chip liquid cooling vs immersion data center', '3.2': 'coolant distribution unit CDU explained', '3.3': 'liquid cooling coolant PG25 filtration leak detection data center',
  '3.4': 'dry cooler warm water cooling data center heat reuse', '4.1': 'DGX SuperPOD GB200 scalable unit rail optimized network', '4.2': 'AI cluster optics transceivers co-packaged optics power',
  '5.1': 'AI data center floor loading overhead liquid piping', '5.2': 'AI data hall layout liquid cooled racks CDU row', '6.1': 'liquid cooling commissioning flushing load bank data center',
  '6.2': 'liquid cooled data center operations monitoring',
}
VCOURSES = []
VTOPIC = {}
LB = {}
KIND = {}
EXTRA = [
  ('Итоговый тест курса, а не официальная сертификация. Данные о стойках и питании меняются с каждым поколением GPU: сверяйся с актуальными руководствами NVIDIA, ASHRAE и OCP перед проектом.',
   'A final test for this course, not an official certification. Rack and power figures change with every GPU generation: check current NVIDIA, ASHRAE and OCP guides before a project.',
   'Una prueba final del curso, no una certificación oficial. Las cifras de racks y energía cambian con cada generación de GPU: revisa las guías actuales de NVIDIA, ASHRAE y OCP antes de un proyecto.'),
]
