# Course metadata for DC-BUILD (Data Center Design and Construction): every user-visible string as (ru, en, es).
DOMAINS = [
  ('d1', 'Standards, Tiers and Redundancy', ('Стандарты и надёжность', 'Standards and resilience', 'Normas y resiliencia'), 14, 6),
  ('d2', 'Site Selection and Building Design', ('Площадка и здание', 'Site and building', 'Sitio y edificio'), 12, 5),
  ('d3', 'Power Supply and Distribution', ('Электроснабжение', 'Power systems', 'Sistemas eléctricos'), 18, 7),
  ('d4', 'Cooling Plant and Airflow Management', ('Охлаждение', 'Cooling and airflow', 'Refrigeración y aire'), 16, 6),
  ('d5', 'Structured Cabling Infrastructure', ('Кабельная система', 'Cabling', 'Cableado'), 10, 4),
  ('d6', 'Fire Protection and Physical Security', ('Пожарная защита и охрана', 'Fire protection and security', 'Incendios y seguridad'), 10, 4),
  ('d7', 'Project Delivery and Commissioning', ('Стройка и пусконаладка', 'Delivery and commissioning', 'Obra y puesta en marcha'), 12, 5),
  ('d8', 'Operations and Energy Efficiency', ('Эксплуатация и эффективность', 'Operations and efficiency', 'Operación y eficiencia'), 8, 3),
]
DOMAIN_NAME_ES = {'Standards, Tiers and Redundancy': 'Normas, niveles Tier y redundancia', 'Site Selection and Building Design': 'Selección del sitio y diseño del edificio', 'Power Supply and Distribution': 'Suministro y distribución eléctrica',
  'Cooling Plant and Airflow Management': 'Planta de frío y gestión del aire', 'Structured Cabling Infrastructure': 'Infraestructura de cableado estructurado', 'Fire Protection and Physical Security': 'Protección contra incendios y seguridad física',
  'Project Delivery and Commissioning': 'Ejecución del proyecto y puesta en marcha', 'Operations and Energy Efficiency': 'Operación y eficiencia energética'}
DOMAIN_NAME_RU = {'Standards, Tiers and Redundancy': 'Стандарты, уровни и резервирование', 'Site Selection and Building Design': 'Выбор площадки и здание', 'Power Supply and Distribution': 'Системы электроснабжения',
  'Cooling Plant and Airflow Management': 'Охлаждение и воздушные потоки', 'Structured Cabling Infrastructure': 'Кабельная инфраструктура', 'Fire Protection and Physical Security': 'Пожарная защита и безопасность',
  'Project Delivery and Commissioning': 'Реализация проекта и пусконаладка', 'Operations and Energy Efficiency': 'Эксплуатация и энергоэффективность'}

TOPICS = {
  '1.1': ('Уровни надёжности: Tier, Rated, классы', 'Resilience levels: Tier, Rated, classes', 'Niveles de resiliencia: Tier, Rated, clases'),
  '1.2': ('Резервирование: N+1, 2N, SPOF', 'Redundancy: N+1, 2N, SPOF', 'Redundancia: N+1, 2N, SPOF'),
  '1.3': ('Доступность и причины аварий', 'Availability and outage causes', 'Disponibilidad y causas de caídas'),
  '2.1': ('Выбор площадки', 'Site selection', 'Selección del sitio'),
  '2.2': ('Здание и конструкции', 'Building and structure', 'Edificio y estructura'),
  '2.3': ('Помещения ЦОД', 'Data center spaces', 'Espacios del centro de datos'),
  '3.1': ('Ввод и распределение', 'Utility and distribution', 'Acometida y distribución'),
  '3.2': ('ИБП и батареи', 'UPS and batteries', 'SAI y baterías'),
  '3.3': ('Генераторы и топливо', 'Generators and fuel', 'Generadores y combustible'),
  '3.4': ('Защита, заземление, качество', 'Protection, grounding, power quality', 'Protección, tierra y calidad'),
  '4.1': ('Тепловая нагрузка и ASHRAE', 'Heat load and ASHRAE', 'Carga térmica y ASHRAE'),
  '4.2': ('Холодильные системы', 'Cooling plant', 'Planta de refrigeración'),
  '4.3': ('Воздушные потоки и изоляция', 'Airflow and containment', 'Flujo de aire y confinamiento'),
  '5.1': ('Топология TIA-942', 'TIA-942 topology', 'Topología TIA-942'),
  '5.2': ('Оптика и медь', 'Fiber and copper', 'Fibra y cobre'),
  '5.3': ('Трассы и маркировка', 'Pathways and labeling', 'Recorridos y etiquetado'),
  '6.1': ('Обнаружение пожара', 'Fire detection', 'Detección de incendios'),
  '6.2': ('Пожаротушение', 'Fire suppression', 'Extinción de incendios'),
  '6.3': ('Физическая безопасность', 'Physical security', 'Seguridad física'),
  '7.1': ('Этапы и контракты', 'Phases and contracts', 'Fases y contratos'),
  '7.2': ('Модули и стройка', 'Prefab and construction', 'Prefabricación y obra'),
  '7.3': ('Пусконаладка L1–L5', 'Commissioning L1–L5', 'Puesta en marcha L1–L5'),
  '8.1': ('PUE, WUE и метрики', 'PUE, WUE and metrics', 'PUE, WUE y métricas'),
  '8.2': ('Процедуры и обслуживание', 'Procedures and maintenance', 'Procedimientos y mantenimiento'),
  '8.3': ('Регулирование и тепло', 'Regulation and heat reuse', 'Regulación y reutilización de calor'),
}

def b(ru, en, es): return (ru, en, es)
NOTES = {
 'd1': [
  (b('Уровни', 'Levels', 'Niveles'), [
    b('Tier I — базовый, Tier II — резервные компоненты, Tier III — обслуживание без остановки, Tier IV — отказоустойчивость', 'Tier I basic, Tier II redundant components, Tier III concurrently maintainable, Tier IV fault tolerant', 'Tier I básico, Tier II componentes redundantes, Tier III mantenible sin parada, Tier IV tolerante a fallas'),
    b('Uptime Tier, TIA-942-C Rated 1–4, EN 50600 / ISO/IEC 22237 классы 1–4 — разные системы с разным аудитом', 'Uptime Tier, TIA-942-C Rated 1–4, EN 50600 / ISO/IEC 22237 classes 1–4: separate systems with separate audits', 'Uptime Tier, TIA-942-C Rated 1–4, EN 50600 / ISO/IEC 22237 clases 1–4: sistemas distintos con auditorías distintas'),
    b('Uptime сертифицирует проект (TCDD), объект (TCCF) и эксплуатацию', 'Uptime certifies design (TCDD), facility (TCCF) and operations', 'Uptime certifica diseño (TCDD), instalación (TCCF) y operación'),
  ]),
  (b('Резерв и доступность', 'Redundancy and availability', 'Redundancia y disponibilidad'), [
    b('N+1 — плюс один элемент; 2N — два независимых пути A и B; distributed redundant — «4 из 3»', 'N+1 adds one unit; 2N is two independent paths A and B; distributed redundant is "4-to-make-3"', 'N+1 añade una unidad; 2N son dos rutas A y B independientes; redundancia distribuida es «4 para 3»'),
    b('SPOF ищут на схемах и в автоматике; однобайпасное IT — через стоечный ATS', 'Hunt SPOFs in drawings and controls; single-corded IT goes through a rack ATS', 'Los SPOF se buscan en planos y controles; la TI de una fuente va con ATS de rack'),
    b('A = MTBF/(MTBF+MTTR); последовательно ×, параллельно 1 − Π(1 − A)', 'A = MTBF/(MTBF+MTTR); series multiply, parallel 1 − Π(1 − A)', 'A = MTBF/(MTBF+MTTR); serie se multiplica, paralelo 1 − Π(1 − A)'),
    b('Чаще всего аварии из-за питания; человеческий фактор — во многих', 'Power is the top outage cause; human error is in many', 'La energía es la causa principal; el error humano está en muchas'),
  ]),
 ],
 'd2': [
  (b('Площадка', 'Site', 'Sitio'), [
    b('Сначала мощность и срок присоединения, затем оптика (2+ трассы), риски, климат, разрешения, кадры', 'First power and connection time, then fiber (2+ routes), risks, climate, permits, staff', 'Primero potencia y plazo de conexión, luego fibra (2+ rutas), riesgos, clima, permisos, personal'),
    b('Избегать паводков, глиссад аэропортов, химии, опасных ж/д, разломов', 'Avoid floodplains, flight paths, chemical plants, hazardous rail, faults', 'Evitar zonas inundables, rutas de aproximación, química, ferrocarril peligroso, fallas'),
  ]),
  (b('Здание', 'Building', 'Edificio'), [
    b('Перекрытие: минимум 7,2 кПа, рекомендовано 12 кПа (TIA-942); для AI — точечные нагрузки', 'Floor: 7.2 kPa minimum, 12 kPa recommended (TIA-942); point loads for AI', 'Forjado: 7,2 kPa mínimo, 12 kPa recomendado (TIA-942); cargas puntuales para IA'),
    b('Плита + верхняя разводка или фальшпол + подпольный воздух; высота в чистоте ≥ 2,6 м, обычно 3+ м', 'Slab + overhead services or raised floor + underfloor air; clear height ≥ 2.6 m, usually 3+ m', 'Losa + servicios aéreos o falso suelo + aire bajo suelo; altura libre ≥ 2,6 m, normalmente 3+ m'),
    b('White space — IT; grey space — щитовые, ИБП, насосные; meet-me room, staging отдельно', 'White space is IT; grey space is switch rooms, UPS, pumps; meet-me room and staging apart', 'Espacio blanco: TI; gris: cuadros, SAI, bombas; meet-me room y staging aparte'),
  ]),
 ],
 'd3': [
  (b('Цепочка питания', 'Power chain', 'Cadena eléctrica'), [
    b('СН → трансформатор → ГРЩ → ИБП → PDU/шинопровод → стоечный PDU; ДГУ через АВР', 'MV → transformer → main board → UPS → PDU/busway → rack PDU; genset via ATS', 'MT → transformador → cuadro general → SAI → PDU/busway → PDU de rack; grupo por ATS'),
    b('ATS — механика (сеть ↔ ДГУ); STS — тиристоры, ~4–8 мс между ИБП', 'ATS is mechanical (grid ↔ genset); STS is thyristor, ~4–8 ms between UPS', 'ATS mecánico (red ↔ grupo); STS de tiristores, ~4–8 ms entre SAI'),
    b('3 фазы: S = √3 × U × I; 400 В 32 А ≈ 22 кВА', '3-phase: S = √3 × U × I; 400 V 32 A ≈ 22 kVA', 'Trifásica: S = √3 × U × I; 400 V 32 A ≈ 22 kVA'),
  ]),
  (b('ИБП и ДГУ', 'UPS and gensets', 'SAI y grupos'), [
    b('VFI: выпрямитель → DC + батарея → инвертор; ECO ~99 % КПД, но ближе к сети', 'VFI: rectifier → DC + battery → inverter; ECO ~99% efficient but closer to the grid', 'VFI: rectificador → CC + batería → inversor; ECO ~99 % pero más expuesto a la red'),
    b('Батарея на минуты (5–10); Li-ion LFP 10–15 лет + BMS; DRUPS — маховик + дизель', 'Battery for minutes (5–10); Li-ion LFP 10–15 years + BMS; DRUPS is flywheel + diesel', 'Batería para minutos (5–10); litio LFP 10–15 años + BMS; DRUPS es volante + diésel'),
    b('ДГУ: Continuous или DCC; ≥ 12 ч топлива (Tier III/IV); тесты на load bank против wet stacking', 'Gensets: Continuous or DCC; ≥ 12 h fuel (Tier III/IV); load bank tests against wet stacking', 'Grupos: Continuous o DCC; ≥ 12 h de combustible (Tier III/IV); bancos de carga contra el wet stacking'),
    b('Селективность, уравнивание потенциалов (TN-S), arc flash, гармоники', 'Selectivity, bonding (TN-S), arc flash, harmonics', 'Selectividad, equipotencialidad (TN-S), arc flash, armónicos'),
  ]),
 ],
 'd4': [
  (b('Тепло и воздух', 'Heat and air', 'Calor y aire'), [
    b('1 кВт IT = 1 кВт тепла; ≈ 300 м³/ч воздуха на кВт при ΔT 10 К', '1 kW of IT = 1 kW of heat; ≈ 300 m³/h of air per kW at ΔT 10 K', '1 kW de TI = 1 kW de calor; ≈ 300 m³/h de aire por kW con ΔT 10 K'),
    b('ASHRAE: 18–27 °C на входе (A1–A4), H1 — 18–22 °C; мерить на фронте стойки', 'ASHRAE: 18–27 °C at inlet (A1–A4), H1 18–22 °C; measure at the rack front', 'ASHRAE: 18–27 °C en la entrada (A1–A4), H1 18–22 °C; medir en el frente del rack'),
  ]),
  (b('Холод', 'Cooling plant', 'Planta de frío'), [
    b('CRAC — свой компрессор; CRAH — вода от чиллеров', 'CRAC: own compressor; CRAH: chilled water from the plant', 'CRAC: compresor propio; CRAH: agua de las enfriadoras'),
    b('Free cooling: водяной или воздушный экономайзер; тёплая вода — больше часов', 'Free cooling: water or air economizer; warmer water means more hours', 'Free cooling: economizador por agua o aire; agua más cálida, más horas'),
    b('Градирня испаряет воду (ниже PUE, выше WUE); сухая — без воды; баки холода для Tier IV', 'Towers evaporate water (lower PUE, higher WUE); dry coolers use none; chilled water storage for Tier IV', 'La torre evapora agua (PUE menor, WUE mayor); el aerorrefrigerador no; tanques de frío para Tier IV'),
  ]),
  (b('Воздушные потоки', 'Airflow', 'Flujo de aire'), [
    b('Холодный/горячий коридор, CAC или HAC, заглушки, щётки, перфоплитки только в холодном коридоре', 'Hot/cold aisles, CAC or HAC, blanking panels, brushes, perforated tiles only in the cold aisle', 'Pasillos frío/caliente, CAC o HAC, paneles ciegos, cepillos, baldosas perforadas solo en el pasillo frío'),
    b('Bypass — холод мимо IT; recirculation — горячее на вход; после изоляции поднять подачу', 'Bypass is cold air skipping IT; recirculation is hot air back to inlets; after containment raise supply', 'Bypass: frío que evita la TI; recirculación: caliente a la entrada; tras confinar, subir la impulsión'),
  ]),
 ],
 'd5': [
  (b('Топология', 'Topology', 'Topología'), [
    b('ER → MDA → (IDA) → HDA → (ZDA) → EDA', 'ER → MDA → (IDA) → HDA → (ZDA) → EDA', 'ER → MDA → (IDA) → HDA → (ZDA) → EDA'),
    b('ToR — коммутатор в стойке; EoR/MoR — в ряду; шкафы с коммутаторами ≥ 800 мм (TIA-942-C)', 'ToR: a switch per rack; EoR/MoR: in the row; switch cabinets ≥ 800 mm (TIA-942-C)', 'ToR: switch por rack; EoR/MoR: en la fila; armarios de switches ≥ 800 mm (TIA-942-C)'),
  ]),
  (b('Среды и трассы', 'Media and pathways', 'Medios y recorridos'), [
    b('Медь Cat6A: канал 100 м (90 + 10); OM3/OM4 — десятки метров; OS2 — сотни м и км', 'Cat6A copper: 100 m channel (90 + 10); OM3/OM4: tens of meters; OS2: hundreds of m and km', 'Cobre Cat6A: canal de 100 m (90 + 10); OM3/OM4: decenas de metros; OS2: cientos de m y km'),
    b('MPO 8–24 волокна, полярность; «осмотри — почисти — осмотри»', 'MPO 8–24 fibers, polarity; "inspect, clean, inspect"', 'MPO 8–24 fibras, polaridad; «inspeccionar, limpiar, inspeccionar»'),
    b('Силовые отдельно от информационных; лотки ~40–50 % на старте; маркировка TIA-606', 'Power apart from data; trays ~40–50% at start; TIA-606 labeling', 'Energía aparte de datos; bandejas ~40–50 % al inicio; etiquetado TIA-606'),
  ]),
 ],
 'd6': [
  (b('Пожар', 'Fire', 'Incendio'), [
    b('Аспирационная детекция (VESDA) — самая ранняя; газ выпускается по двум сигналам', 'Aspirating detection (VESDA) is the earliest; gas releases on two signals', 'La detección por aspiración (VESDA) es la más temprana; el gas se libera con dos señales'),
    b('Pre-action с двойной блокировкой; инертные газы (O₂ ~12–14 %) или химические агенты', 'Double-interlock pre-action; inert gases (O₂ ~12–14%) or chemical agents', 'Preacción de doble enclavamiento; gases inertes (O₂ ~12–14 %) o agentes químicos'),
    b('Тест герметичности (~10 мин удержания); Novec 1230 от 3M снят с выпуска в 2025; Li-ion — UL 9540A', 'Room integrity test (~10 min hold); 3M Novec 1230 discontinued in 2025; Li-ion: UL 9540A', 'Prueba de estanqueidad (~10 min); Novec 1230 de 3M descatalogado en 2025; litio: UL 9540A'),
  ]),
  (b('Охрана', 'Security', 'Seguridad'), [
    b('Слои: периметр → здание → шлюз → зал → клетка → стойка; видео и журналы на каждом', 'Layers: perimeter → building → mantrap → hall → cage → rack; video and logs at each', 'Capas: perímetro → edificio → esclusa → sala → jaula → rack; vídeo y registros en cada una'),
    b('EPO закрывают крышками и обучают персонал', 'Cover EPO buttons and train staff', 'Tapar los EPO y formar al personal'),
  ]),
 ],
 'd7': [
  (b('Проект', 'Project', 'Proyecto'), [
    b('OPR → BoD → проект → закупка → стройка → Cx → передача', 'OPR → BoD → design → procurement → construction → Cx → handover', 'OPR → BoD → diseño → compras → obra → Cx → entrega'),
    b('Design-Bid-Build, Design-Build, CM at Risk (GMP), EPCM; fast-track — внахлёст', 'Design-Bid-Build, Design-Build, CM at Risk (GMP), EPCM; fast-track overlaps', 'Design-Bid-Build, Design-Build, CM at Risk (GMP), EPCM; fast-track solapa'),
    b('Long-lead: трансформаторы, РУ СН, ДГУ, ИБП, чиллеры — заказывать первыми', 'Long-lead: transformers, MV gear, gensets, UPS, chillers: order first', 'Plazo largo: transformadores, celdas MT, grupos, SAI, enfriadoras: pedir primero'),
  ]),
  (b('Пусконаладка', 'Commissioning', 'Puesta en marcha'), [
    b('L1 завод → L2 приёмка → L3 пуск → L4 функциональные → L5 IST под нагрузкой', 'L1 factory → L2 delivery → L3 start-up → L4 functional → L5 IST under load', 'L1 fábrica → L2 recepción → L3 arranque → L4 funcionales → L5 IST con carga'),
    b('Load banks имитируют IT; CxA — независимый; передача: as-built, O&M, обучение, ЗИП', 'Load banks simulate IT; the CxA is independent; handover: as-builts, O&M, training, spares', 'Los bancos de carga simulan la TI; el CxA es independiente; entrega: as-built, O&M, formación, repuestos'),
  ]),
 ],
 'd8': [
  (b('Метрики и эксплуатация', 'Metrics and operations', 'Métricas y operación'), [
    b('PUE = вся энергия / энергия IT за год; WUE — вода, CUE — углерод, ERF — тепло', 'PUE = total energy / IT energy over a year; WUE water, CUE carbon, ERF heat', 'PUE = energía total / energía de TI en un año; WUE agua, CUE carbono, ERF calor'),
    b('MOP — план работы, SOP — регламент, EOP — авария; предиктивное обслуживание по состоянию', 'MOP: job plan, SOP: routine, EOP: emergency; predictive maintenance by condition', 'MOP: plan del trabajo, SOP: rutina, EOP: emergencia; mantenimiento predictivo según estado'),
    b('DCIM против stranded capacity', 'DCIM against stranded capacity', 'DCIM contra la capacidad varada'),
    b('ЕС: отчёт от 500 кВт (EED); Германия: PUE ≤ 1,2 для новых с 07.2026, ERF ≥ 10 %', 'EU: reporting from 500 kW (EED); Germany: PUE ≤ 1.2 for new sites from 07/2026, ERF ≥ 10%', 'UE: informes desde 500 kW (EED); Alemania: PUE ≤ 1,2 para nuevos desde 07/2026, ERF ≥ 10 %'),
  ]),
 ],
}

BASICS = [
  ('ЦОД / Data center', b('Здание или зал, где стоят серверы, сеть и хранилища, с питанием, охлаждением и охраной.', 'A building or hall that houses servers, network and storage, with power, cooling and security.', 'Un edificio o sala con servidores, red y almacenamiento, con energía, refrigeración y seguridad.')),
  ('IT load', b('Мощность, которую потребляет само IT-оборудование. От неё считают всё остальное.', 'The power drawn by the IT equipment itself. Everything else is sized from it.', 'La potencia que consume el propio equipo de TI. Todo lo demás se dimensiona a partir de ella.')),
  ('kW / kWh', b('кВт — мощность в моменте, кВт·ч — энергия за время. 10 кВт за час = 10 кВт·ч.', 'kW is power at a moment, kWh is energy over time. 10 kW for an hour = 10 kWh.', 'kW es potencia en un instante, kWh es energía en un tiempo. 10 kW durante una hora = 10 kWh.')),
  ('MV / LV', b('Среднее напряжение (6–35 кВ) от сети и низкое (0,4 кВ) у оборудования.', 'Medium voltage (6–35 kV) from the grid and low voltage (0.4 kV) at the equipment.', 'Media tensión (6–35 kV) de la red y baja tensión (0,4 kV) en los equipos.')),
  ('UPS / ИБП', b('Источник бесперебойного питания: держит нагрузку от батарей, пока не запустится генератор.', 'Uninterruptible power supply: carries the load on batteries until the generator starts.', 'Sistema de alimentación ininterrumpida: sostiene la carga con baterías hasta que arranca el generador.')),
  ('Genset / ДГУ', b('Дизель-генераторная установка: резервный или основной источник на площадке.', 'Diesel generator set: the backup or primary on-site source.', 'Grupo electrógeno diésel: la fuente de respaldo o principal del sitio.')),
  ('Rack', b('Стойка 19″ высотой около 42–52U; U = 44,45 мм.', 'A 19-inch rack about 42–52U tall; U = 44.45 mm.', 'Un rack de 19 pulgadas de unos 42–52U; U = 44,45 mm.')),
  ('Redundancy', b('Запас: дополнительные элементы или пути, чтобы отказ одного не остановил работу.', 'Spare elements or paths so one failure does not stop operation.', 'Elementos o rutas de reserva para que una falla no detenga la operación.')),
  ('Chiller', b('Холодильная машина, которая охлаждает воду для кондиционеров зала.', 'A refrigeration machine that chills water for the hall cooling units.', 'Una máquina frigorífica que enfría agua para los climatizadores de la sala.')),
  ('Hot / cold aisle', b('Стойки ставят лицом к лицу: холодный воздух входит спереди, горячий выходит сзади.', 'Racks face each other: cold air enters at the front, hot air leaves at the back.', 'Los racks se enfrentan: el aire frío entra por delante y el caliente sale por detrás.')),
  ('Fiber / Copper', b('Оптика передаёт свет и идёт далеко; медь (витая пара) — до 100 м.', 'Fiber carries light and goes far; copper (twisted pair) reaches 100 m.', 'La fibra lleva luz y llega lejos; el cobre (par trenzado) llega a 100 m.')),
  ('Commissioning (Cx)', b('Пусконаладка: проверка, что всё построено и работает как задумано.', 'Proving that everything is built and works as intended.', 'Comprobar que todo está construido y funciona como se diseñó.')),
  ('PUE', b('Во сколько раз вся энергия ЦОД больше энергии IT. Чем ближе к 1, тем лучше.', 'How many times total data center energy exceeds IT energy. Closer to 1 is better.', 'Cuántas veces la energía total supera a la de TI. Cuanto más cerca de 1, mejor.')),
  ('BMS / DCIM', b('BMS управляет инженерными системами здания; DCIM связывает инженерию и IT.', 'The BMS controls building systems; DCIM links facilities and IT.', 'El BMS controla las instalaciones del edificio; el DCIM une instalaciones y TI.')),
]

ROOMS = {
  'd1': b('Бюро надёжности', 'Resilience office', 'Oficina de resiliencia'),
  'd2': b('Стройплощадка', 'Building site', 'Obra'),
  'd3': b('Энергоцентр', 'Power plant', 'Central eléctrica'),
  'd4': b('Холодильный центр', 'Cooling plant', 'Central de frío'),
  'd5': b('Кроссовая', 'Cabling room', 'Sala de cableado'),
  'd6': b('Пост безопасности', 'Safety post', 'Puesto de seguridad'),
  'd7': b('Штаб проекта', 'Project office', 'Oficina de proyecto'),
  'd8': b('Диспетчерская', 'Control room', 'Sala de control'),
}
# topic: (map kind, name, hw line, pf, fact)
OBJ = {
  '1.1': ('cert', b('Сертификат Tier', 'Tier certificate', 'Certificado Tier'), 'Tier · Rated · EN 50600', 3, b('Tier III — обслуживание без остановки, Tier IV — отказоустойчивость и компартментализация.', 'Tier III: concurrently maintainable; Tier IV: fault tolerant with compartmentalization.', 'Tier III: mantenible sin parada; Tier IV: tolerante a fallas con compartimentación.')),
  '1.2': ('power', b('Пути A и B', 'Paths A and B', 'Rutas A y B'), 'N+1 · 2N · SPOF', 4, b('N+1 резервирует элементы, 2N — целые пути. Ищи единые точки отказа.', 'N+1 backs up units, 2N whole paths. Hunt for single points of failure.', 'N+1 respalda unidades, 2N rutas completas. Busca puntos únicos de falla.')),
  '1.3': ('noc', b('Табло доступности', 'Availability board', 'Panel de disponibilidad'), 'MTBF · MTTR', 3, b('A = MTBF/(MTBF+MTTR). Последовательная цепочка снижает доступность, резерв повышает.', 'A = MTBF/(MTBF+MTTR). A series chain lowers availability; redundancy raises it.', 'A = MTBF/(MTBF+MTTR). Una cadena en serie la baja; la redundancia la sube.')),
  '2.1': ('site', b('Участок', 'Plot', 'Parcela'), 'Power · Fiber · Risk', 3, b('Сначала мощность и срок присоединения, затем оптика, риски и климат.', 'Power and connection time first, then fiber, risks and climate.', 'Primero potencia y plazo de conexión, luego fibra, riesgos y clima.')),
  '2.2': ('crane', b('Каркас здания', 'Building frame', 'Estructura del edificio'), '12 kPa · 3 m+', 4, b('Перекрытие 12 кПа, высота 3+ м, путь доставки стоек.', 'A 12 kPa floor, 3+ m height and a rack delivery path.', 'Forjado de 12 kPa, 3+ m de altura y ruta de entrega de racks.')),
  '2.3': ('su', b('Машинный зал', 'Data hall', 'Sala de datos'), 'White · Grey · MMR', 3, b('White space — IT, grey space — инженерия, meet-me room — операторы.', 'White space is IT, grey space the plant, the meet-me room the carriers.', 'Espacio blanco TI, gris instalaciones, meet-me room operadores.')),
  '3.1': ('switchgear', b('Распредустройство', 'Switchgear', 'Celdas'), 'MV · ATS · Busway', 4, b('СН → трансформатор → ГРЩ → ИБП → PDU. ATS — сеть ↔ ДГУ, STS — между ИБП.', 'MV → transformer → main board → UPS → PDU. ATS: grid ↔ genset; STS: between UPS.', 'MT → transformador → cuadro general → SAI → PDU. ATS: red ↔ grupo; STS: entre SAI.')),
  '3.2': ('power', b('Комната ИБП', 'UPS room', 'Sala de SAI'), 'VFI · Li-ion', 4, b('Двойное преобразование, батарея на 5–10 минут, Li-ion служит 10–15 лет.', 'Double conversion, a battery for 5–10 minutes, Li-ion lasting 10–15 years.', 'Doble conversión, batería para 5–10 minutos, litio de 10–15 años.')),
  '3.3': ('genset', b('Генераторный двор', 'Generator yard', 'Patio de generadores'), 'DCC · 12 h fuel', 4, b('Рейтинг Continuous/DCC, ≥ 12 ч топлива, тесты на нагрузочных модулях.', 'Continuous/DCC rating, ≥ 12 h of fuel, load bank tests.', 'Potencia Continuous/DCC, ≥ 12 h de combustible, pruebas con banco de carga.')),
  '3.4': ('switchgear', b('Защита и заземление', 'Protection and grounding', 'Protección y tierra'), 'Selectivity · TN-S', 3, b('Селективность, уравнивание потенциалов, расчёт дугового разряда.', 'Selectivity, bonding, arc flash study.', 'Selectividad, equipotencialidad, estudio de arc flash.')),
  '4.1': ('gauge', b('Датчики на входе', 'Inlet sensors', 'Sensores de entrada'), 'ASHRAE 18–27 °C', 3, b('1 кВт IT = 1 кВт тепла. Мерим на входе серверов: 18–27 °C.', '1 kW of IT = 1 kW of heat. Measure at server inlets: 18–27 °C.', '1 kW de TI = 1 kW de calor. Medir en la entrada: 18–27 °C.')),
  '4.2': ('chiller', b('Чиллерная станция', 'Chiller plant', 'Planta de enfriadoras'), 'CRAH · Free cooling', 4, b('Чиллеры, градирни или сухие охладители, экономайзер и баки холода.', 'Chillers, towers or dry coolers, an economizer and chilled water storage.', 'Enfriadoras, torres o aerorrefrigeradores, economizador y tanques de frío.')),
  '4.3': ('aisle', b('Изолированный коридор', 'Contained aisle', 'Pasillo confinado'), 'HAC · CAC', 3, b('Холодный и горячий потоки не смешиваются: заглушки, щётки, двери коридора.', 'Hot and cold streams never mix: blanking panels, brushes, aisle doors.', 'Las corrientes no se mezclan: paneles ciegos, cepillos, puertas de pasillo.')),
  '5.1': ('spine', b('Магистраль СКС', 'Cabling backbone', 'Troncal de cableado'), 'MDA · HDA · EDA', 3, b('ER → MDA → HDA → EDA. ToR или EoR.', 'ER → MDA → HDA → EDA. ToR or EoR.', 'ER → MDA → HDA → EDA. ToR o EoR.'), {'SPINE ⇄ LEAF · RoCE v2 / IB': 'MDA ⇄ HDA · TIA-942-C', 'spine': 'MDA'}),
  '5.2': ('patch', b('Оптический кросс', 'Fiber patch panel', 'Panel de fibra'), 'OS2 · OM4 · MPO', 3, b('OM4 — внутри зала, OS2 — далеко. Чистые торцы — половина успеха.', 'OM4 inside the hall, OS2 for distance. Clean end faces are half the job.', 'OM4 dentro de la sala, OS2 para distancia. Caras limpias son media tarea.')),
  '5.3': ('leaf', b('Кабельные лотки', 'Cable trays', 'Bandejas de cables'), 'TIA-606 · 50 % fill', 2, b('Силовые отдельно, запас по заполнению, маркировка каждого кабеля.', 'Power kept apart, spare tray fill, every cable labeled.', 'Energía aparte, bandejas con margen, cada cable etiquetado.')),
  '6.1': ('vesda', b('Аспирационный детектор', 'Aspirating detector', 'Detector por aspiración'), 'VESDA · Double knock', 3, b('Самая ранняя тревога: пробы воздуха по трубам. Газ — по двум сигналам.', 'The earliest alarm: air samples through pipes. Gas releases on two signals.', 'La alarma más temprana: muestras de aire por tubos. El gas sale con dos señales.')),
  '6.2': ('fire', b('Станция газового тушения', 'Gas suppression bank', 'Batería de extinción'), 'IG-541 · Pre-action', 4, b('Инертные газы снижают O₂ до ~12–14 %. Pre-action — сухие трубы до двух условий.', 'Inert gases cut O₂ to ~12–14%. Pre-action keeps pipes dry until two conditions.', 'Los gases inertes bajan el O₂ a ~12–14 %. La preacción mantiene secas las tuberías hasta dos condiciones.')),
  '6.3': ('gate', b('Шлюз и турникеты', 'Mantrap and gates', 'Esclusa y tornos'), 'Mantrap · CCTV', 2, b('Слои защиты от периметра до стойки, проход по одному.', 'Layers from the perimeter to the rack, one person at a time.', 'Capas del perímetro al rack, una persona cada vez.')),
  '7.1': ('plan', b('План-график', 'Master schedule', 'Cronograma'), 'OPR · Long-lead', 3, b('Длинные позиции (трансформаторы, ДГУ) задают критический путь.', 'Long-lead items (transformers, gensets) set the critical path.', 'Los elementos de plazo largo (transformadores, grupos) marcan la ruta crítica.')),
  '7.2': ('crane', b('Модульная сборка', 'Modular build', 'Montaje modular'), 'Prefab · Phases', 3, b('Модули с завода параллельно со стройкой, очереди по спросу.', 'Factory modules in parallel with site work, phases as demand grows.', 'Módulos de fábrica en paralelo con la obra, fases según la demanda.'), {}),
  '7.3': ('loadbank', b('Нагрузочные модули', 'Load banks', 'Bancos de carga'), 'Cx L1–L5 · IST', 4, b('L5 IST: всё вместе под нагрузкой, с отключением сети.', 'L5 IST: everything together under load, with a utility failure.', 'L5 IST: todo junto con carga y corte de red.')),
  '8.1': ('gauge', b('Счётчик PUE', 'PUE meter', 'Medidor de PUE'), 'PUE · WUE · ERF', 3, b('PUE = вся энергия / энергия IT за год. WUE — вода, ERF — тепло.', 'PUE = total energy / IT energy over a year. WUE is water, ERF heat.', 'PUE = energía total / energía de TI en un año. WUE agua, ERF calor.')),
  '8.2': ('noc', b('Пульт DCIM', 'DCIM console', 'Consola DCIM'), 'MOP · EOP · DCIM', 3, b('Работы по MOP, аварии по EOP, ёмкость в DCIM.', 'Work by MOP, failures by EOP, capacity in DCIM.', 'Trabajos con MOP, fallas con EOP, capacidad en DCIM.'), {'Prometheus · Grafana · Redfish': 'DCIM · BMS · EPMS'}),
  '8.3': ('heat', b('Теплообменник для города', 'District heat exchanger', 'Intercambiador urbano'), 'EED · EnEfG · ERF', 3, b('ЕС требует отчёты, Германия — PUE ≤ 1,2 и ERF ≥ 10 % для новых.', 'The EU requires reporting; Germany PUE ≤ 1.2 and ERF ≥ 10% for new sites.', 'La UE exige informes; Alemania PUE ≤ 1,2 y ERF ≥ 10 % para los nuevos.')),
}
LEVELS = [(0, b('Чистый участок', 'Empty plot', 'Parcela vacía')), (120, b('Котлован', 'Excavation', 'Excavación')), (300, b('Каркас', 'Frame', 'Estructura')),
  (550, b('Кровля и стены', 'Roof and walls', 'Techo y muros')), (900, b('Энергоцентр', 'Power plant', 'Central eléctrica')), (1350, b('Холодильный центр', 'Cooling plant', 'Central de frío')),
  (1900, b('Машинный зал', 'Data hall', 'Sala de datos')), (2600, b('Пусконаладка', 'Commissioning', 'Puesta en marcha')), (3500, b('Сертификат Tier', 'Tier certificate', 'Certificado Tier')), (4600, b('Главный инженер ЦОД', 'Chief data center engineer', 'Ingeniero jefe de centro de datos'))]
RANKS = [(0, b('Пустой участок', 'Empty plot', 'Parcela vacía')), (1, b('Фундамент', 'Foundation', 'Cimentación')), (6, b('Коробка здания', 'Building shell', 'Envolvente')),
  (13, b('Инженерия смонтирована', 'Plant installed', 'Instalaciones montadas')), (19, b('Объект под нагрузкой', 'Site under load', 'Sitio con carga')), (25, b('ЦОД сдан', 'Data center handed over', 'Centro entregado'))]
TIPS = [
  b('Tier III — <b>обслуживание без остановки</b>, Tier IV — <b>любая одиночная авария не страшна</b>.', 'Tier III means <b>maintenance without stopping</b>; Tier IV means <b>any single failure is survivable</b>.', 'Tier III es <b>mantenimiento sin parar</b>; Tier IV es <b>soportar cualquier falla</b>.'),
  b('N+1 — плюс один <b>элемент</b>, 2N — второй <b>независимый путь</b>.', 'N+1 adds one <b>unit</b>; 2N adds a second <b>independent path</b>.', 'N+1 añade una <b>unidad</b>; 2N añade una segunda <b>ruta independiente</b>.'),
  b('Батарея ИБП — на <b>минуты</b>, генератор и топливо — на <b>часы и сутки</b>.', 'UPS batteries cover <b>minutes</b>; generators and fuel cover <b>hours and days</b>.', 'Las baterías del SAI cubren <b>minutos</b>; el generador y el combustible, <b>horas y días</b>.'),
  b('1 кВт IT = <b>1 кВт тепла</b>. Воздух: ≈ <b>300 м³/ч на кВт</b> при ΔT 10 К.', '1 kW of IT = <b>1 kW of heat</b>. Air: ≈ <b>300 m³/h per kW</b> at ΔT 10 K.', '1 kW de TI = <b>1 kW de calor</b>. Aire: ≈ <b>300 m³/h por kW</b> con ΔT 10 K.'),
  b('Температуру мерят <b>на входе серверов</b>, а не под потолком.', 'Measure temperature <b>at server inlets</b>, not at the ceiling.', 'La temperatura se mide <b>en la entrada de los servidores</b>, no en el techo.'),
  b('Перфоплитки — <b>только в холодном коридоре</b>.', 'Perforated tiles go <b>only in the cold aisle</b>.', 'Baldosas perforadas <b>solo en el pasillo frío</b>.'),
  b('Оптика: <b>осмотри — почисти — осмотри</b>.', 'Fiber: <b>inspect, clean, inspect</b>.', 'Fibra: <b>inspeccionar, limpiar, inspeccionar</b>.'),
  b('Трансформаторы и ДГУ заказывают <b>первыми</b>: это критический путь.', 'Order transformers and gensets <b>first</b>: they are the critical path.', 'Transformadores y grupos se piden <b>primero</b>: son la ruta crítica.'),
  b('L5 IST — <b>всё вместе под нагрузкой</b>, с отключением сети.', 'L5 IST is <b>everything together under load</b>, with a utility failure.', 'L5 IST es <b>todo junto con carga</b>, con corte de red.'),
  b('PUE = <b>вся энергия ÷ энергия IT</b> за год.', 'PUE = <b>total energy ÷ IT energy</b> over a year.', 'PUE = <b>energía total ÷ energía de TI</b> en un año.'),
]
VQ = {
  '1.1': 'Uptime Institute Tier I II III IV explained data center', '1.2': 'data center redundancy N+1 2N explained', '1.3': 'data center availability MTBF MTTR outage causes',
  '2.1': 'data center site selection criteria power fiber', '2.2': 'data center building design floor loading raised floor vs slab', '2.3': 'data center white space grey space meet me room',
  '3.1': 'data center power distribution switchgear ATS STS busway', '3.2': 'double conversion UPS explained lithium ion vs VRLA data center', '3.3': 'data center generator ISO 8528 ratings fuel load bank',
  '3.4': 'selective coordination arc flash data center grounding bonding', '4.1': 'ASHRAE thermal guidelines data center inlet temperature', '4.2': 'data center chiller plant CRAH free cooling economizer',
  '4.3': 'hot aisle containment cold aisle containment airflow management', '5.1': 'TIA-942 data center cabling topology MDA HDA EDA', '5.2': 'OM4 OS2 MPO fiber data center explained',
  '5.3': 'data center cable management labeling TIA-606', '6.1': 'VESDA aspirating smoke detection data center', '6.2': 'data center fire suppression inert gas pre-action sprinkler',
  '6.3': 'data center physical security layers mantrap', '7.1': 'data center construction project delivery design build long lead', '7.2': 'prefabricated modular data center construction',
  '7.3': 'data center commissioning levels L1 L5 integrated systems test', '8.1': 'PUE WUE data center metrics explained', '8.2': 'data center MOP SOP EOP maintenance DCIM',
  '8.3': 'data center waste heat reuse district heating EU energy efficiency directive',
}
VCOURSES = []
VTOPIC = {}
LB = {}
KIND = {}
EXTRA = [
  ('Итоговый тест курса, а не официальная сертификация. Он проверяет, что ты уверенно знаешь материал. Следующий шаг для карьеры — профильные программы: CDCP от EPI, DCDC от BICSI или курсы Uptime Institute (ATD, AOS).',
   'A final test for this course, not an official certification. It checks that you know the material well. The next career step is a dedicated program: CDCP from EPI, DCDC from BICSI or Uptime Institute courses (ATD, AOS).',
   'Una prueba final del curso, no una certificación oficial. Comprueba que dominas el material. El siguiente paso profesional es un programa específico: CDCP de EPI, DCDC de BICSI o los cursos de Uptime Institute (ATD, AOS).'),
]

# Basic terms that carry a Russian word: the app shows them through tr(), so English and Spanish get their own label.
EXTRA = list(globals().get('EXTRA', [])) + [
  ('ЦОД / Data center', 'Data center', 'Centro de datos (data center)'),
  ('UPS / ИБП', 'UPS', 'UPS (SAI)'),
  ('Genset / ДГУ', 'Genset', 'Grupo electrógeno (genset)'),
]
