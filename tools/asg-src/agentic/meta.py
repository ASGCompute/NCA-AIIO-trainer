# Course metadata for ASG Agentic Foundations (ASG-AF): every user-visible string as (ru, en, es).
# Public course: ASG products only as in public docs; El Salvador only as a public-law example, never linked to ASG.
def b(ru, en, es): return (ru, en, es)

DOMAINS = [
  ('d1', 'What an AI Agent Is', ('Что такое ИИ-агент', 'What an AI agent is', 'Qué es un agente de IA'), 10, 4),
  ('d2', 'How Agents Connect', ('Как агенты подключаются', 'How agents connect', 'Cómo se conectan los agentes'), 10, 4),
  ('d3', 'Compute for Agents', ('Вычисления для агентов', 'Compute for agents', 'Cómputo para agentes'), 10, 4),
  ('d4', 'ASG Agent Cloud', ('ASG Agent Cloud', 'ASG Agent Cloud', 'ASG Agent Cloud'), 12, 5),
  ('d5', 'Money for Machines', ('Деньги для машин', 'Money for machines', 'Dinero para máquinas'), 10, 4),
  ('d6', 'Agent Payment Protocols', ('Протоколы x402 и MPP', 'x402 and MPP protocols', 'Protocolos x402 y MPP'), 16, 6),
  ('d7', 'Tokenizing Assets and GPUs', ('Токенизация активов и GPU', 'Tokenizing assets and GPUs', 'Tokenizar activos y GPU'), 12, 5),
  ('d8', 'ASG Pay and ASG Card', ('ASG Pay и ASG Card', 'ASG Pay and ASG Card', 'ASG Pay y ASG Card'), 10, 4),
  ('d9', 'Security, Rules and Practice', ('Безопасность и практикум', 'Security and practice', 'Seguridad y práctica'), 10, 4),
]
DOMAIN_NAME_RU = {'What an AI Agent Is': 'Основы ИИ-агентов', 'How Agents Connect': 'Как агенты подключаются к миру', 'Compute for Agents': 'Вычисления и бюджеты агентов',
  'ASG Agent Cloud': 'Облако ASG Agent Cloud', 'Money for Machines': 'Деньги для машин и блокчейн', 'Agent Payment Protocols': 'Протоколы агентных платежей',
  'Tokenizing Assets and GPUs': 'Токенизация реальных активов и GPU', 'ASG Pay and ASG Card': 'Платежи ASG Pay и ASG Card', 'Security, Rules and Practice': 'Безопасность, правила и практикум'}
DOMAIN_NAME_ES = {'What an AI Agent Is': 'Qué es un agente de IA', 'How Agents Connect': 'Cómo se conectan los agentes', 'Compute for Agents': 'Cómputo para agentes',
  'ASG Agent Cloud': 'ASG Agent Cloud', 'Money for Machines': 'Dinero para máquinas', 'Agent Payment Protocols': 'Protocolos de pago para agentes',
  'Tokenizing Assets and GPUs': 'Tokenizar activos y GPU', 'ASG Pay and ASG Card': 'ASG Pay y ASG Card', 'Security, Rules and Practice': 'Seguridad, reglas y práctica'}

TOPICS = {
  '1.1': b('Модель, чат-бот, агент', 'Model, chatbot, agent', 'Modelo, chatbot, agente'),
  '1.2': b('Цикл агента', 'The agent loop', 'El ciclo del agente'),
  '1.3': b('Инструменты, память, контекст', 'Tools, memory, context', 'Herramientas, memoria, contexto'),
  '1.4': b('Автономность и ошибки агентов', 'Autonomy and agent mistakes', 'Autonomía y errores de los agentes'),
  '2.1': b('MCP: хост, клиент, сервер', 'MCP: host, client, server', 'MCP: host, cliente, servidor'),
  '2.2': b('Транспорты и вход через OAuth', 'Transports and OAuth sign-in', 'Transportes y acceso con OAuth'),
  '2.3': b('Агент к агенту: A2A', 'Agent to agent: A2A', 'Agente a agente: A2A'),
  '2.4': b('Практика: MCP ASG Academy', 'Practice: the ASG Academy MCP', 'Práctica: el MCP de ASG Academy'),
  '3.1': b('Инференс, токены, GPU', 'Inference, tokens, GPUs', 'Inferencia, tokens, GPU'),
  '3.2': b('Песочницы и изоляция', 'Sandboxes and isolation', 'Sandboxes y aislamiento'),
  '3.3': b('Бюджеты, идемпотентность, наблюдаемость', 'Budgets, idempotency, observability', 'Presupuestos, idempotencia, observabilidad'),
  '4.1': b('Облако для агентов', 'A cloud for agents', 'Una nube para agentes'),
  '4.2': b('Сервисы Agent Cloud', 'Agent Cloud services', 'Servicios de Agent Cloud'),
  '4.3': b('Цикл оплаты: 402 и чек', 'The payment loop: 402 and receipt', 'El ciclo de pago: 402 y recibo'),
  '4.4': b('Run, Step, бюджет, microusd', 'Run, Step, budget, microusd', 'Run, Step, presupuesto, microusd'),
  '5.1': b('Почему карты не подходят агентам', 'Why cards do not fit agents', 'Por qué las tarjetas no sirven a los agentes'),
  '5.2': b('Кошелёк, ключ, подпись, gas', 'Wallet, key, signature, gas', 'Billetera, clave, firma, gas'),
  '5.3': b('Стейблкоины и USDC', 'Stablecoins and USDC', 'Stablecoins y USDC'),
  '5.4': b('Кошельки и on/off-ramp', 'Wallets and on/off-ramps', 'Billeteras y on/off-ramp'),
  '6.1': b('HTTP 402 Payment Required', 'HTTP 402 Payment Required', 'HTTP 402 Payment Required'),
  '6.2': b('x402: участники и заголовки', 'x402: parties and headers', 'x402: actores y cabeceras'),
  '6.3': b('MPP: Stripe и Tempo', 'MPP: Stripe and Tempo', 'MPP: Stripe y Tempo'),
  '6.4': b('x402 и MPP рядом', 'x402 and MPP side by side', 'x402 y MPP lado a lado'),
  '6.5': b('Слои: ACP, AP2, x402, MPP', 'Layers: ACP, AP2, x402, MPP', 'Capas: ACP, AP2, x402, MPP'),
  '7.1': b('Что такое токенизация актива', 'What asset tokenization is', 'Qué es tokenizar un activo'),
  '7.2': b('Токенизированное SPV', 'The tokenized SPV', 'La SPV tokenizada'),
  '7.3': b('Токенизация GPU', 'Tokenizing GPUs', 'Tokenizar GPU'),
  '7.4': b('Пример Сальвадора: закон LEAD', 'The El Salvador example: the LEAD law', 'El ejemplo de El Salvador: la ley LEAD'),
  '7.5': b('Риски для владельца', 'Risks for the holder', 'Riesgos para el titular'),
  '8.1': b('ASG Pay: пополнение агента', 'ASG Pay: funding an agent', 'ASG Pay: recargar un agente'),
  '8.2': b('ASG Card кратко', 'ASG Card in brief', 'ASG Card en breve'),
  '8.3': b('Продукты ASG вместе', 'ASG products together', 'Los productos de ASG juntos'),
  '9.1': b('Риски: injection, ключи', 'Risks: injection, keys', 'Riesgos: injection, claves'),
  '9.2': b('Контроль, аудит, KYC', 'Control, audit, KYC', 'Control, auditoría, KYC'),
  '9.3': b('Практикум: платёжный поток', 'Workshop: a payment flow', 'Taller: un flujo de pago'),
}

NOTES = {
 'd1': [
  (b('Агент', 'Agent', 'Agente'), [
    b('Модель отвечает, чат-бот разговаривает, агент сам действует ради цели', 'A model answers, a chatbot talks, an agent acts by itself towards a goal', 'Un modelo responde, un chatbot conversa, un agente actúa solo hacia una meta'),
    b('Цикл: цель → план → действие → проверка, и снова', 'The loop: goal → plan → action → check, and again', 'El ciclo: meta → plan → acción → revisión, y otra vez'),
    b('Инструменты дают руки, память и контекст дают знание задачи', 'Tools give it hands; memory and context give it the task', 'Las herramientas le dan manos; memoria y contexto, la tarea'),
  ]),
  (b('Ошибки', 'Mistakes', 'Errores'), [
    b('Галлюцинации, зацикливание и лишние траты — главные риски', 'Hallucinations, loops and needless spending are the main risks', 'Alucinaciones, bucles y gastos innecesarios son los riesgos principales'),
    b('Чем больше автономности, тем важнее бюджет и проверка человеком', 'The more autonomy, the more a budget and human check matter', 'Cuanta más autonomía, más importan el presupuesto y la revisión humana'),
  ]),
 ],
 'd2': [
  (b('MCP', 'MCP', 'MCP'), [
    b('Хост — приложение, клиент — связь, сервер — инструменты, ресурсы и промпты', 'The host is the app, the client is the link, the server offers tools, resources and prompts', 'El host es la app, el cliente el enlace, el servidor ofrece herramientas, recursos y prompts'),
    b('Локально через stdio, удалённо через Streamable HTTP, вход через OAuth', 'Locally over stdio, remotely over Streamable HTTP, sign-in with OAuth', 'En local por stdio, en remoto por Streamable HTTP, acceso con OAuth'),
    b('A2A связывает агентов между собой; карточка агента описывает, что он умеет', 'A2A links agents to each other; an agent card says what it can do', 'A2A conecta agentes entre sí; la tarjeta del agente dice qué sabe hacer'),
  ]),
 ],
 'd3': [
  (b('Вычисления', 'Compute', 'Cómputo'), [
    b('Каждый шаг агента — это инференс: токены на GPU', 'Every agent step is inference: tokens on GPUs', 'Cada paso del agente es inferencia: tokens en GPU'),
    b('Код агента запускают в песочнице, отдельно от остальной системы', 'Agent code runs in a sandbox, apart from the rest of the system', 'El código del agente corre en un sandbox, aparte del resto del sistema'),
    b('Бюджет ограничивает траты, ключ идемпотентности не даёт заплатить дважды', 'A budget caps spending; an idempotency key stops paying twice', 'Un presupuesto limita el gasto; una clave de idempotencia evita pagar dos veces'),
  ]),
 ],
 'd4': [
  (b('Agent Cloud', 'Agent Cloud', 'Agent Cloud'), [
    b('Облако, где клиент — агент: доступ через MCP, оплата за вызов, без договора', 'A cloud whose customer is an agent: access over MCP, pay per call, no contract', 'Una nube cuyo cliente es un agente: acceso por MCP, pago por llamada, sin contrato'),
    b('Сейчас работают Inference, Sandbox и Optify VRAM; Serverless и GPU в планах', 'Inference, Sandbox and Optify VRAM are live; Serverless and GPU are planned', 'Inference, Sandbox y Optify VRAM funcionan; Serverless y GPU están previstos'),
    b('Цикл: котировка → 402 → оплата в USDC → повтор с доказательством → результат и чек', 'The loop: quote → 402 → USDC payment → retry with proof → result and receipt', 'El ciclo: cotización → 402 → pago en USDC → reintento con prueba → resultado y recibo'),
    b('Суммы в microusd: 1 доллар = 1 000 000; бюджеты на Run и Step', 'Amounts in microusd: 1 dollar = 1,000,000; budgets per Run and Step', 'Importes en microusd: 1 dólar = 1.000.000; presupuestos por Run y Step'),
  ]),
 ],
 'd5': [
  (b('Деньги', 'Money', 'Dinero'), [
    b('Карте нужен человек, договор и минимальный чек; агенту нужны мелкие платежи за секунды', 'A card needs a person, a contract and a minimum charge; an agent needs tiny payments in seconds', 'Una tarjeta necesita persona, contrato y monto mínimo; un agente, pagos mínimos en segundos'),
    b('Кошелёк хранит ключ, ключ подписывает перевод, сеть берёт комиссию (gas)', 'A wallet keeps the key, the key signs the transfer, the network charges a fee (gas)', 'La billetera guarda la clave, la clave firma, la red cobra una comisión (gas)'),
    b('USDC — доллар в блокчейне, обеспечен резервами 1:1', 'USDC is a dollar on a blockchain, backed 1:1 by reserves', 'USDC es un dólar en blockchain, respaldado 1:1 por reservas'),
    b('On-ramp меняет фиат на стейблкоины, off-ramp — обратно', 'An on-ramp turns fiat into stablecoins, an off-ramp turns them back', 'Un on-ramp cambia fiat por stablecoins y un off-ramp, al revés'),
  ]),
 ],
 'd6': [
  (b('x402', 'x402', 'x402'), [
    b('Сервер отвечает 402 и условиями, клиент платит и повторяет запрос', 'The server answers 402 with terms; the client pays and retries', 'El servidor responde 402 con condiciones; el cliente paga y reintenta'),
    b('Заголовки PAYMENT-REQUIRED, PAYMENT-SIGNATURE, PAYMENT-RESPONSE; схемы exact и upto', 'Headers PAYMENT-REQUIRED, PAYMENT-SIGNATURE, PAYMENT-RESPONSE; schemes exact and upto', 'Cabeceras PAYMENT-REQUIRED, PAYMENT-SIGNATURE, PAYMENT-RESPONSE; esquemas exact y upto'),
    b('Фасилитатор проверяет и проводит платёж за продавца', 'A facilitator verifies and settles the payment for the seller', 'Un facilitador verifica y liquida el pago por el vendedor'),
  ]),
  (b('MPP и слои', 'MPP and layers', 'MPP y capas'), [
    b('MPP: WWW-Authenticate: Payment → Authorization: Payment → Payment-Receipt', 'MPP: WWW-Authenticate: Payment → Authorization: Payment → Payment-Receipt', 'MPP: WWW-Authenticate: Payment → Authorization: Payment → Payment-Receipt'),
    b('Намерения charge, session, subscription; методы — стейблкоины, карты, Lightning', 'Intents charge, session, subscription; methods include stablecoins, cards, Lightning', 'Intenciones charge, session, subscription; métodos: stablecoins, tarjetas, Lightning'),
    b('ACP — покупка, AP2 — мандат человека, x402 и MPP — расчёт: это слои', 'ACP is checkout, AP2 the person\'s mandate, x402 and MPP the settlement: they are layers', 'ACP es la compra, AP2 el mandato, x402 y MPP la liquidación: son capas'),
  ]),
 ],
 'd7': [
  (b('Токенизация', 'Tokenization', 'Tokenización'), [
    b('Токен в реестре — право на реальную вещь: долю, долг или доход', 'A token on a ledger is a right to a real thing: a share, a debt or income', 'Un token en un registro es un derecho sobre algo real: participación, deuda o ingreso'),
    b('В SPV актив держит отдельная компания, токен — её доля или долговое право', 'In an SPV a separate company holds the asset; the token is its share or debt', 'En una SPV una empresa aparte tiene el activo; el token es su participación o deuda'),
    b('Доход от токенизированной GPU = аренда минус расходы оператора; зависит от загрузки', 'Income from a tokenized GPU = rental minus operator costs; it depends on utilization', 'El ingreso de una GPU tokenizada = alquiler menos costes del operador; depende de la ocupación'),
  ]),
  (b('Право и риски', 'Law and risks', 'Ley y riesgos'), [
    b('Сальвадор: закон LEAD 2023 г., надзор CNAD, ключевой документ DIR', 'El Salvador: the 2023 LEAD law, CNAD supervision, the DIR key document', 'El Salvador: la ley LEAD de 2023, supervisión de la CNAD, el documento DIR'),
    b('Права задают документы выпуска; риски — закон, ликвидность, оператор, ключи', 'Issuance documents set the rights; risks are law, liquidity, operator and keys', 'Los documentos de emisión fijan los derechos; riesgos: ley, liquidez, operador y claves'),
    b('Это обучение, а не юридическая или инвестиционная консультация', 'This is education, not legal or investment advice', 'Esto es formación, no asesoría legal ni de inversión'),
  ]),
 ],
 'd8': [
  (b('ASG Pay и Card', 'ASG Pay and Card', 'ASG Pay y Card'), [
    b('ASG Pay пополняет кошелёк агента по одной ссылке: карта или банк, мост, прямой перевод', 'ASG Pay funds an agent wallet through one link: card or bank, bridge, direct send', 'ASG Pay recarga la billetera del agente con un enlace: tarjeta o banco, puente, envío directo'),
    b('Сети: EVM (в том числе Base), Solana и Stellar; протоколы x402 и MPP', 'Networks: EVM (including Base), Solana and Stellar; protocols x402 and MPP', 'Redes: EVM (incluida Base), Solana y Stellar; protocolos x402 y MPP'),
    b('ASG Card — виртуальная карта для агента там, где принимают только карты', 'ASG Card is a virtual card for an agent where only cards are accepted', 'ASG Card es una tarjeta virtual para el agente donde solo aceptan tarjetas'),
    b('ASG Pay даёт деньги, Agent Cloud — работу, ASG Card — оплату вне блокчейна', 'ASG Pay brings the money, Agent Cloud the work, ASG Card paying off-chain', 'ASG Pay aporta el dinero, Agent Cloud el trabajo, ASG Card pagar fuera de la cadena'),
  ]),
 ],
 'd9': [
  (b('Безопасность', 'Security', 'Seguridad'), [
    b('Prompt injection может заставить агента платить: проверяй источник команды', 'Prompt injection can make an agent pay: check where an instruction came from', 'El prompt injection puede hacer pagar al agente: revisa de dónde viene la orden'),
    b('Ключи не кладут в код и промпты; платёж в блокчейне не отменить', 'Keys never go into code or prompts; a blockchain payment cannot be undone', 'Las claves nunca van en el código ni en prompts; un pago en blockchain no se deshace'),
    b('Бюджет, подтверждение человеком, белый список и чеки для аудита', 'A budget, human approval, an allowlist and receipts for audit', 'Presupuesto, aprobación humana, lista blanca y recibos para auditoría'),
    b('За действия агента отвечает тот, кто его запустил и пополнил', 'Whoever launched and funded the agent answers for its actions', 'Responde por el agente quien lo lanzó y lo recargó'),
  ]),
 ],
}

BASICS = [
  ('LLM', b('Большая языковая модель: пишет текст токен за токеном.', 'A large language model: writes text token by token.', 'Un modelo de lenguaje grande: escribe token a token.')),
  ('ИИ-агент', b('Программа на модели, которая сама планирует и выполняет шаги ради цели.', 'A program on a model that plans and carries out steps towards a goal by itself.', 'Un programa sobre un modelo que planifica y ejecuta pasos solo hacia una meta.')),
  ('MCP', b('Открытый протокол, по которому ассистент подключает инструменты и данные.', 'An open protocol an assistant uses to plug in tools and data.', 'Un protocolo abierto con el que un asistente conecta herramientas y datos.')),
  ('API', b('Способ, которым одна программа обращается к другой.', 'The way one program calls another.', 'La forma en que un programa llama a otro.')),
  ('HTTP 402', b('Код ответа «нужна оплата»: сервер просит заплатить за ресурс.', 'The "payment required" response code: the server asks to be paid for a resource.', 'El código «pago requerido»: el servidor pide cobrar por un recurso.')),
  ('Блокчейн', b('Общий реестр переводов, который нельзя тайно переписать.', 'A shared ledger of transfers that cannot be secretly rewritten.', 'Un registro común de transferencias que no se puede reescribir a escondidas.')),
  ('Кошелёк', b('Программа, которая хранит ключ и подписывает переводы.', 'A program that stores the key and signs transfers.', 'Un programa que guarda la clave y firma transferencias.')),
  ('USDC', b('Стейблкоин: цифровой доллар, обеспеченный резервами 1:1.', 'A stablecoin: a digital dollar backed 1:1 by reserves.', 'Una stablecoin: un dólar digital respaldado 1:1 por reservas.')),
  ('Токенизация', b('Запись прав на реальный актив токенами в цифровом реестре.', 'Recording rights to a real asset as tokens on a digital ledger.', 'Registrar derechos sobre un activo real como tokens en un registro digital.')),
  ('SPV', b('Отдельная компания, созданная под один актив или проект.', 'A separate company set up for one asset or project.', 'Una empresa aparte creada para un solo activo o proyecto.')),
]

ROOMS = {
  'd1': b('Лаборатория агентов', 'Agent lab', 'Laboratorio de agentes'),
  'd2': b('Узел связи', 'Connection hub', 'Nodo de conexión'),
  'd3': b('Вычислительный блок', 'Compute block', 'Bloque de cómputo'),
  'd4': b('Agent Cloud', 'Agent Cloud', 'Agent Cloud'),
  'd5': b('Казначейство', 'Treasury', 'Tesorería'),
  'd6': b('Платёжный шлюз', 'Payment gateway', 'Pasarela de pago'),
  'd7': b('Реестр активов', 'Asset registry', 'Registro de activos'),
  'd8': b('Офис ASG Pay', 'ASG Pay office', 'Oficina de ASG Pay'),
  'd9': b('Центр безопасности', 'Security center', 'Centro de seguridad'),
}
OBJ = {
  '1.1': ('neural', b('Модель и агент', 'Model and agent', 'Modelo y agente'), 'Model · Chat · Agent', 2, b('Агент сам действует ради цели.', 'An agent acts by itself towards a goal.', 'Un agente actúa solo hacia una meta.')),
  '1.2': ('robot', b('Цикл агента', 'The agent loop', 'El ciclo del agente'), 'Goal → Plan → Act → Check', 3, b('Цель, план, действие, проверка.', 'Goal, plan, action, check.', 'Meta, plan, acción, revisión.')),
  '1.3': ('stack', b('Инструменты и память', 'Tools and memory', 'Herramientas y memoria'), 'Tools · Memory · Context', 3, b('Инструменты дают агенту руки.', 'Tools give the agent hands.', 'Las herramientas dan manos al agente.')),
  '1.4': ('noc', b('Пульт надзора', 'Oversight desk', 'Mesa de supervisión'), 'Autonomy levels', 3, b('Больше автономности — строже бюджет.', 'More autonomy, a stricter budget.', 'Más autonomía, presupuesto más estricto.')),
  '2.1': ('pipeline', b('Сервер MCP', 'MCP server', 'Servidor MCP'), 'Host · Client · Server', 3, b('Инструменты, ресурсы и промпты.', 'Tools, resources and prompts.', 'Herramientas, recursos y prompts.')),
  '2.2': ('patch', b('Коммутационная панель', 'Patch panel', 'Panel de conexiones'), 'stdio · HTTP · OAuth', 3, b('Локально или удалённо, вход через OAuth.', 'Local or remote, sign-in with OAuth.', 'Local o remoto, acceso con OAuth.')),
  '2.3': ('leaf', b('Сеть агентов', 'Agent network', 'Red de agentes'), 'A2A · Agent card', 3, b('Агенты договариваются друг с другом.', 'Agents talk to each other.', 'Los agentes se hablan entre sí.')),
  '2.4': ('head', b('Учебный терминал', 'Study terminal', 'Terminal de estudio'), 'ASG Academy MCP', 2, b('Подключи курс к своему ассистенту.', 'Plug the course into your assistant.', 'Conecta el curso a tu asistente.')),
  '3.1': ('gpu', b('GPU для инференса', 'Inference GPU', 'GPU de inferencia'), 'Tokens · GPU', 3, b('Каждый шаг агента — это инференс.', 'Every agent step is inference.', 'Cada paso del agente es inferencia.')),
  '3.2': ('mig', b('Песочница', 'A sandbox', 'Un sandbox'), 'Isolation', 3, b('Код агента работает отдельно.', 'Agent code runs apart.', 'El código del agente corre aparte.')),
  '3.3': ('dcgm', b('Панель наблюдения', 'Observability panel', 'Panel de observabilidad'), 'Budget · Idempotency · Logs', 4, b('Бюджет, ключ идемпотентности, логи.', 'Budget, idempotency key, logs.', 'Presupuesto, clave de idempotencia, logs.')),
  '4.1': ('cloud', b('Облако для агентов', 'A cloud for agents', 'Una nube para agentes'), 'MCP gateway', 3, b('Клиент — агент, оплата за вызов.', 'The customer is an agent, pay per call.', 'El cliente es un agente, pago por llamada.')),
  '4.2': ('nim', b('Сервисы Agent Cloud', 'Agent Cloud services', 'Servicios de Agent Cloud'), 'Inference · Sandbox · Optify', 4, b('Три сервиса работают, два в планах.', 'Three services live, two planned.', 'Tres servicios activos, dos previstos.')),
  '4.3': ('gate', b('Платёжные ворота', 'Payment gate', 'Puerta de pago'), 'Quote → 402 → Pay → Receipt', 4, b('Котировка, оплата, результат и чек.', 'Quote, payment, result and receipt.', 'Cotización, pago, resultado y recibo.')),
  '4.4': ('gauge', b('Счётчик microusd', 'microusd meter', 'Medidor de microusd'), 'Run · Step · Budget', 4, b('1 доллар = 1 000 000 microusd.', '1 dollar = 1,000,000 microusd.', '1 dólar = 1.000.000 microusd.')),
  '5.1': ('cert', b('Старая касса', 'Old till', 'Caja antigua'), 'Cards vs agents', 2, b('Картам нужен человек и договор.', 'Cards need a person and a contract.', 'Las tarjetas necesitan persona y contrato.')),
  '5.2': ('switchgear', b('Хранилище ключей', 'Key vault', 'Bóveda de claves'), 'Key · Signature · Gas', 3, b('Ключ подписывает, сеть подтверждает.', 'The key signs, the network confirms.', 'La clave firma, la red confirma.')),
  '5.3': ('bess', b('Резерв USDC', 'USDC reserve', 'Reserva de USDC'), 'Stablecoin 1:1', 3, b('Цифровой доллар с резервом 1:1.', 'A digital dollar with 1:1 reserves.', 'Un dólar digital con reserva 1:1.')),
  '5.4': ('busway', b('Ввод и вывод денег', 'Money in and out', 'Entrada y salida de dinero'), 'On-ramp · Off-ramp', 3, b('Фиат в стейблкоины и обратно.', 'Fiat to stablecoins and back.', 'Fiat a stablecoins y de vuelta.')),
  '6.1': ('loadbank', b('Табло 402', '402 board', 'Panel 402'), 'Payment Required', 2, b('Код 402 ждал своего часа 30 лет.', 'Code 402 waited 30 years for its time.', 'El código 402 esperó 30 años.')),
  '6.2': ('ib', b('Шлюз x402', 'x402 gateway', 'Pasarela x402'), 'Facilitator · exact · upto', 5, b('Клиент, сервер ресурса, фасилитатор.', 'Client, resource server, facilitator.', 'Cliente, servidor de recurso, facilitador.')),
  '6.3': ('spine', b('Шлюз MPP', 'MPP gateway', 'Pasarela MPP'), 'Challenge · Credential · Receipt', 4, b('charge, session, subscription.', 'charge, session, subscription.', 'charge, session, subscription.')),
  '6.4': ('dpu', b('Сравнительный стенд', 'Comparison bench', 'Banco de comparación'), 'x402 vs MPP', 4, b('Оба продолжают ответ 402.', 'Both build on the 402 answer.', 'Ambos parten de la respuesta 402.')),
  '6.5': ('data', b('Слои платежей', 'Payment layers', 'Capas de pago'), 'ACP · AP2 · x402 · MPP', 4, b('Покупка, мандат, расчёт.', 'Checkout, mandate, settlement.', 'Compra, mandato, liquidación.')),
  '7.1': ('plan', b('Цифровой реестр', 'Digital ledger', 'Registro digital'), 'Asset → Token', 3, b('Токен — право на реальную вещь.', 'A token is a right to a real thing.', 'Un token es un derecho sobre algo real.')),
  '7.2': ('site', b('Компания SPV', 'SPV company', 'Empresa SPV'), 'Equity · Debt', 4, b('Актив держит отдельная компания.', 'A separate company holds the asset.', 'Una empresa aparte tiene el activo.')),
  '7.3': ('dgx', b('Токенизированный узел', 'Tokenized node', 'Nodo tokenizado'), 'Ownership · Rental income', 5, b('Доход = аренда минус расходы.', 'Income = rental minus costs.', 'Ingreso = alquiler menos costes.')),
  '7.4': ('crane', b('Регулятор', 'Regulator', 'Regulador'), 'LEAD · CNAD · DIR', 4, b('Закон, надзор и документ выпуска.', 'Law, supervision and the issuance document.', 'Ley, supervisión y documento de emisión.')),
  '7.5': ('vesda', b('Датчик рисков', 'Risk sensor', 'Sensor de riesgos'), 'Law · Liquidity · Keys', 3, b('Права задают документы выпуска.', 'Issuance documents set the rights.', 'Los documentos de emisión fijan los derechos.')),
  '8.1': ('power', b('Пополнение ASG Pay', 'ASG Pay funding', 'Recarga ASG Pay'), 'EVM · Solana · Stellar', 4, b('Одна ссылка, три пути, USDC агенту.', 'One link, three rails, USDC to the agent.', 'Un enlace, tres vías, USDC al agente.')),
  '8.2': ('sched', b('ASG Card', 'ASG Card', 'ASG Card'), 'Virtual card', 2, b('Карта там, где принимают только карты.', 'A card where only cards work.', 'Una tarjeta donde solo valen tarjetas.')),
  '8.3': ('su', b('Экосистема ASG', 'ASG ecosystem', 'Ecosistema ASG'), 'Pay · Cloud · Card', 4, b('Деньги, работа и оплата вместе.', 'Money, work and payment together.', 'Dinero, trabajo y pago juntos.')),
  '9.1': ('fire', b('Защита от атак', 'Attack shield', 'Escudo contra ataques'), 'Injection · Keys', 4, b('Проверяй источник каждой команды.', 'Check the source of every instruction.', 'Revisa el origen de cada orden.')),
  '9.2': ('chiller', b('Пост контроля', 'Control post', 'Puesto de control'), 'Approval · Audit · KYC', 3, b('Бюджет, подтверждение, чеки.', 'Budget, approval, receipts.', 'Presupuesto, aprobación, recibos.')),
  '9.3': ('train', b('Платёжный поток', 'Payment flow', 'Flujo de pago'), 'End to end', 5, b('Спроектируй поток от начала до конца.', 'Design the flow end to end.', 'Diseña el flujo de punta a punta.')),
}
LEVELS = [(0, b('Новичок', 'Newcomer', 'Principiante')), (100, b('Знаю агентов', 'Knows agents', 'Conoce los agentes')),
  (250, b('Подключаю MCP', 'Connects MCP', 'Conecta MCP')), (450, b('Считаю бюджеты', 'Sets budgets', 'Fija presupuestos')),
  (700, b('Знаю Agent Cloud', 'Knows Agent Cloud', 'Conoce Agent Cloud')), (1000, b('Понимаю стейблкоины', 'Understands stablecoins', 'Entiende las stablecoins')),
  (1400, b('Знаю x402 и MPP', 'Knows x402 and MPP', 'Conoce x402 y MPP')), (1900, b('Понимаю токенизацию', 'Understands tokenization', 'Entiende la tokenización')),
  (2600, b('Готов к экзамену', 'Exam ready', 'Listo para el examen')), (3500, b('Эксперт агентной экономики', 'Agent economy expert', 'Experto en economía de agentes'))]
RANKS = [(0, b('Пустой участок', 'Empty plot', 'Parcela vacía')), (1, b('Первый агент', 'First agent', 'Primer agente')), (8, b('MCP подключён', 'MCP connected', 'MCP conectado')),
  (15, b('Agent Cloud работает', 'Agent Cloud running', 'Agent Cloud en marcha')), (24, b('Платежи идут', 'Payments flowing', 'Pagos en curso')), (32, b('Реестр открыт', 'Registry open', 'Registro abierto')),
  (35, b('Кампус агентов готов', 'Agent campus ready', 'Campus de agentes listo'))]
TIPS = [
  b('Агент = модель + <b>инструменты</b> + цикл проверки.', 'An agent = a model + <b>tools</b> + a check loop.', 'Un agente = modelo + <b>herramientas</b> + ciclo de revisión.'),
  b('Порядок x402: <b>запрос → 402 → оплата → повтор → ресурс</b>.', 'The x402 order: <b>request → 402 → payment → retry → resource</b>.', 'El orden x402: <b>petición → 402 → pago → reintento → recurso</b>.'),
  b('<b>1 доллар = 1 000 000 microusd</b>.', '<b>1 dollar = 1,000,000 microusd</b>.', '<b>1 dólar = 1.000.000 microusd</b>.'),
  b('ACP, AP2, x402 и MPP — <b>слои</b>, а не конкуренты.', 'ACP, AP2, x402 and MPP are <b>layers</b>, not rivals.', 'ACP, AP2, x402 y MPP son <b>capas</b>, no rivales.'),
  b('Права по токену задают <b>документы выпуска</b>.', 'The <b>issuance documents</b> set a token\'s rights.', 'Los <b>documentos de emisión</b> fijan los derechos del token.'),
  b('Платёж в блокчейне <b>нельзя отменить</b>: сначала бюджет и проверка.', 'A blockchain payment <b>cannot be undone</b>: budget and check first.', 'Un pago en blockchain <b>no se deshace</b>: primero presupuesto y revisión.'),
  b('Ключи <b>никогда</b> не кладут в код и промпты.', 'Keys <b>never</b> go into code or prompts.', 'Las claves <b>nunca</b> van en el código ni en prompts.'),
]
VQ = {
  '1.1': 'what is an AI agent vs chatbot explained', '1.2': 'AI agent loop plan act observe explained', '1.3': 'AI agent tools memory context window explained',
  '1.4': 'AI agent levels of autonomy risks', '2.1': 'Model Context Protocol MCP explained host client server', '2.2': 'MCP streamable HTTP OAuth remote server',
  '2.3': 'Agent2Agent A2A protocol explained', '2.4': 'how to add a custom MCP connector to Claude', '3.1': 'LLM inference tokens GPU explained',
  '3.2': 'code sandbox for AI agents isolation', '3.3': 'idempotency key API explained', '4.1': 'cloud for AI agents pay per call MCP',
  '4.2': 'AI inference API OpenAI compatible explained', '4.3': 'HTTP 402 payment required agent payments flow', '4.4': 'AI agent budget spending limits run step',
  '5.1': 'why AI agents cannot use credit cards micropayments', '5.2': 'crypto wallet private key signature gas fee explained', '5.3': 'USDC stablecoin explained',
  '5.4': 'custodial vs non custodial wallet on ramp off ramp', '6.1': 'HTTP 402 payment required explained', '6.2': 'x402 protocol explained facilitator',
  '6.3': 'Machine Payments Protocol MPP Stripe Tempo explained', '6.4': 'x402 vs MPP agent payments', '6.5': 'ACP AP2 x402 agent payment protocols compared',
  '7.1': 'real world asset tokenization explained', '7.2': 'tokenized SPV equity token explained', '7.3': 'GPU tokenization rental income explained',
  '7.4': 'El Salvador digital assets issuance law CNAD', '7.5': 'tokenized securities risks investors', '8.1': 'stablecoin wallet funding link agent',
  '8.2': 'virtual card for AI agents', '8.3': 'AI agent economy payments compute', '9.1': 'prompt injection AI agents explained',
  '9.2': 'human in the loop approval AI agent payments KYC AML', '9.3': 'design AI agent payment flow',
}
VCOURSES = []
VTOPIC = {}
LB = {}
KIND = {}
EXTRA = [
  ('Внутренний итоговый тест ASG Compute. 40 вопросов за 45 минут, нужно 75 % в целом и не меньше 60 % в каждом модуле. Протоколы и продукты быстро меняются: свежие условия для клиента подтверждает команда. Темы о токенизации — обучение, а не юридическая или инвестиционная консультация.',
   'An internal ASG Compute final test. 40 questions in 45 minutes; you need 75% overall and at least 60% in every module. Protocols and products change fast: the team confirms current terms for a client. The tokenization topics are education, not legal or investment advice.',
   'Una prueba final interna de ASG Compute. 40 preguntas en 45 minutos; necesitas 75 % en total y al menos 60 % en cada módulo. Los protocolos y productos cambian rápido: el equipo confirma las condiciones actuales para un cliente. Los temas de tokenización son formación, no asesoría legal ni de inversión.'),
  ('Курс об агентах, Agent Cloud, ASG Pay и платежах x402 и MPP', 'A course on agents, Agent Cloud, ASG Pay and x402 and MPP payments', 'Un curso sobre agentes, Agent Cloud, ASG Pay y pagos x402 y MPP'),
]
# Card terms written in Russian: G rows add only their definitions to the tables, so the terms themselves go here.
EXTRA = EXTRA + [
  ('ИИ-агент', 'AI agent', 'Agente de IA'), ('Контекст', 'Context', 'Contexto'),
  ('MCP-хост', 'MCP host', 'Host MCP'), ('MCP-сервер', 'MCP server', 'Servidor MCP'),
  ('Карточка агента', 'Agent card', 'Tarjeta del agente'), ('Инференс', 'Inference', 'Inferencia'), ('Цена за токен', 'Price per token', 'Precio por token'),
  ('Бюджет', 'Budget', 'Presupuesto'), 
  ('Наблюдаемость', 'Observability', 'Observabilidad'), ('Котировка', 'Quote', 'Cotización'), ('Чек (receipt)', 'Receipt', 'Recibo (receipt)'),
  ('Микроплатёж', 'Micropayment', 'Micropago'), ('Закрытый ключ', 'Private key', 'Clave privada'), ('Стейблкоин', 'Stablecoin', 'Stablecoin'),
  ('Кастодиальный кошелёк', 'Custodial wallet', 'Billetera custodial'), ('Намерение MPP', 'MPP intent', 'Intención MPP'),
  ('Токенизация актива', 'Asset tokenization', 'Tokenización de activos'), ('Токен-доля', 'Equity token', 'Token de participación'),
  ('Токенизированная GPU', 'Tokenized GPU', 'GPU tokenizada'), ('Ликвидность', 'Liquidity', 'Liquidez'), ('Ссылка на пополнение', 'Funding link', 'Enlace de recarga'),
  ('Экосистема ASG для агентов', 'ASG ecosystem for agents', 'Ecosistema ASG para agentes'), ('Необратимость', 'Irreversibility', 'Irreversibilidad'),
  ('Белый список', 'Allowlist', 'Lista blanca'), ('Платёжный поток агента', 'Agent payment flow', 'Flujo de pago del agente'),
  ('ИИ-агент', 'AI agent', 'Agente de IA'), ('Кошелёк', 'Wallet', 'Billetera'), ('Блокчейн', 'Blockchain', 'Blockchain'), ('Токенизация', 'Tokenization', 'Tokenización'),
]
# Part B cases (course.js exam.cases): Russian originals there, EN/ES here.
EXTRA = EXTRA + [
  ('Агенту клиента нужно вызывать платный инструмент через MCP и платить за каждый вызов в USDC. Опиши поток от первого запроса до чека: кто участвует, что приходит в ответе 402, как агент платит, как не заплатить дважды и как ограничить траты.',
   'A client\'s agent needs to call a paid tool over MCP and pay for every call in USDC. Describe the flow from the first request to the receipt: who takes part, what comes in the 402 answer, how the agent pays, how not to pay twice and how to cap spending.',
   'El agente de un cliente necesita llamar a una herramienta de pago por MCP y pagar cada llamada en USDC. Describe el flujo de la primera petición al recibo: quién participa, qué llega en la respuesta 402, cómo paga el agente, cómo no pagar dos veces y cómo limitar el gasto.'),
  ('Назвал участников: агент, сервер инструмента, фасилитатор или платёжная сеть', 'Named the parties: agent, tool server, facilitator or payment network', 'Nombró a los actores: agente, servidor de la herramienta, facilitador o red de pago'),
  ('Описал порядок: запрос → 402 с условиями → оплата → повтор с доказательством → результат и чек', 'Described the order: request → 402 with terms → payment → retry with proof → result and receipt', 'Describió el orden: petición → 402 con condiciones → pago → reintento con prueba → resultado y recibo'),
  ('Указал бюджет на запуск и шаг и что будет при его превышении', 'Set a budget per run and step and said what happens when it is exceeded', 'Fijó un presupuesto por ejecución y paso y dijo qué pasa si se supera'),
  ('Упомянул ключ идемпотентности, чтобы не заплатить дважды', 'Mentioned an idempotency key so as not to pay twice', 'Mencionó una clave de idempotencia para no pagar dos veces'),
  ('Сказал, где хранится ключ кошелька и что платёж в блокчейне не отменить', 'Said where the wallet key is kept and that a blockchain payment cannot be undone', 'Dijo dónde se guarda la clave de la billetera y que un pago en blockchain no se deshace'),
  ('Объясни в 5–7 предложениях техническому директору стартапа, зачем его агентам Agent Cloud и ASG Pay и как начать.',
   'Explain in 5–7 sentences to a startup\'s CTO why their agents need Agent Cloud and ASG Pay and how to start.',
   'Explica en 5–7 frases al CTO de una startup por qué sus agentes necesitan Agent Cloud y ASG Pay y cómo empezar.'),
  ('Одной фразой сказал, что агенту нужны вычисления и деньги без договоров', 'Said in one sentence that an agent needs compute and money without contracts', 'Dijo en una frase que un agente necesita cómputo y dinero sin contratos'),
  ('Объяснил Agent Cloud: сервисы через MCP с оплатой за вызов', 'Explained Agent Cloud: services over MCP, paid per call', 'Explicó Agent Cloud: servicios por MCP con pago por llamada'),
  ('Объяснил ASG Pay: пополнение кошелька агента по одной ссылке', 'Explained ASG Pay: funding the agent wallet through one link', 'Explicó ASG Pay: recargar la billetera del agente con un enlace'),
  ('Не обещал цену, лимиты или сроки и не рассказывал о чужих сделках', 'Promised no price, limits or dates and shared no other deals', 'No prometió precio, límites ni plazos ni contó otros acuerdos'),
  ('Закончил понятным следующим шагом', 'Ended with a clear next step', 'Terminó con un siguiente paso claro'),
]
