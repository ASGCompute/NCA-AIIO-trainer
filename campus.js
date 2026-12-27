// Agentic campus: a second place in the Factory tab, next to the data center. It belongs to the Agentic course only:
// XP earned there builds the campus (and does not move the data center career), XP from every other course builds the
// data center. Learners who never start the Agentic course never see the campus. Stages open in order at XP thresholds,
// like the career; one stage per course module, plus the foundation and the launch. The 3D scene is campus3d.js.
const CAMPUS_COURSE = 'agentic';
// Keys are the Russian originals, as everywhere in the app; EN/ES below.
const CAMPUS = [
  { go: 'Заложить фундамент', n: 'Площадка кампуса', s: 'Круглый фундамент под офисы команд.', f: 'Агентный кампус — место, где люди проектируют, запускают и проверяют ИИ-агентов. Агент — программа на основе модели, которая сама планирует шаги и вызывает инструменты, чтобы довести задачу до конца.', say: 'Это твой второй объект: кампус для команд, которые строят ИИ-агентов. Начинаем с фундамента.' },
  { go: 'Открыть студию', n: 'Студия агентов', s: 'Первое крыло: здесь собирают агентов.', f: 'Агент работает циклом: смотрит на задачу, выбирает действие, вызывает инструмент, проверяет результат и решает, что дальше. Модель — это «мозг», инструменты — «руки».', say: 'Первое крыло встаёт. Здесь будут собирать и учить агентов.' },
  { go: 'Подключить крыло', n: 'Крыло интеграций', s: 'MCP и A2A связывают агентов с миром.', f: 'MCP (Model Context Protocol) — открытый стандарт, по которому агент подключается к инструментам и данным. A2A (Agent2Agent) — протокол, по которому агенты разных систем общаются между собой и передают друг другу задачи.', say: 'Агенту мало думать, ему нужны инструменты и коллеги. Строим крыло интеграций.' },
  { go: 'Запустить лабораторию', n: 'Лаборатория вычислений', s: 'Инференс, песочницы и бюджеты.', f: 'Каждый шаг агента — это запрос к модели (инференс) и вызовы инструментов. Код агента запускают в изолированной песочнице, а на задачу ставят лимит токенов и денег, чтобы агент не ушёл в бесконечный цикл.', say: 'Агенты потребляют вычисления. Ставим лабораторию: инференс, песочницы и лимиты.' },
  { go: 'Включить облако', n: 'Agent Cloud', s: 'Облако в центре кампуса, где работают агенты.', f: 'Агентное облако собирает в одном месте всё, что нужно агенту: модели, песочницы, память, инструменты и оплату. Агенты работают круглые сутки, а мощность растёт вместе с нагрузкой.', say: 'Сердце кампуса: облако, где агенты работают круглые сутки.' },
  { go: 'Открыть казначейство', n: 'Казначейство', s: 'Кошельки и стейблкоины для машин.', f: 'Чтобы агент мог платить сам, ему нужен кошелёк с лимитами. Чаще всего используют стейблкоины — токены, привязанные к доллару: они переводятся за секунды и подходят для микроплатежей.', say: 'Кольцо замыкается. В последнем крыле — казначейство: деньги для машин.' },
  { go: 'Открыть шлюз', n: 'Шлюз платежей', s: 'x402 и MPP: агент платит за каждый запрос.', f: 'x402 опирается на код HTTP 402 «Payment Required»: сервер называет цену, агент платит стейблкоином и повторяет запрос. MPP (Machine Payments Protocol) — открытый протокол машинных платежей от Stripe и Tempo, где агент может платить и стейблкоином, и картой.', say: 'Агенты начинают покупать сами. На въезде ставим шлюз платежей.' },
  { go: 'Открыть хранилище', n: 'Хранилище токенов', s: 'Токенизация активов и GPU.', f: 'Токенизация — запись прав на актив, например доли в GPU-кластере и дохода от его аренды, в виде цифровых токенов. Такие доли можно дробить и передавать быстрее обычных бумаг, но они остаются ценными бумагами и подчиняются законам.', say: 'Строим хранилище: здесь права на GPU и доходы от них превращаются в токены.' },
  { go: 'Открыть павильон', n: 'Павильон ASG Pay', s: 'Платежи и карты для агентов.', f: 'Агенту выдают карту или платёжный счёт с правилами трат. Человек пополняет баланс, видит каждую операцию и может в любой момент заморозить карту. Так устроены ASG Pay и ASG Card.', say: 'Агентам нужны свои платёжные инструменты. Открываем павильон ASG Pay.' },
  { go: 'Включить охрану', n: 'Центр безопасности', s: 'Права, лимиты и проверка действий.', f: 'Агенту дают минимум прав: только нужные инструменты, лимиты трат и подтверждение человеком для важных действий. Главные риски — prompt injection (чужие инструкции, спрятанные в данных), утечка ключей и лишние траты.', say: 'Чем больше агенты умеют, тем важнее охрана. Ставим центр безопасности.' },
  { go: 'Запустить кампус', n: 'Кампус запущен', s: 'Сад, солнечная крыша, команды на местах.', f: 'В агентной экономике агенты сами находят сервисы, платят за них и работают вместе с людьми. Команды кампуса строят для этого агентов, облако и платёжные рельсы.', say: 'Всё готово. Открываем кампус: команды на местах, агенты работают.' },
];
const CAMPUS_N = CAMPUS.length;
// XP of the Agentic course needed for each stage: the first lesson lays the foundation, then about one stage per module
// (35 topics and 9 unit tests give about 900-950 XP in one pass, so the campus opens fully at the end of the course).
const CAMPUS_T = [1, 70, 150, 240, 330, 420, 510, 600, 690, 790, 900];
const CAMPUS_LS = 'asg-campus-v1';
const campusRead = () => { try { const o = JSON.parse(localStorage.getItem(CAMPUS_LS) || 'null'); return o && typeof o.b === 'number' ? o : null; } catch (e) { return null; } };
const campusWrite = o => { try { localStorage.setItem(CAMPUS_LS, JSON.stringify(o)); } catch (e) {} };
const campusAvailFor = xp => { let n = 0; while (n < CAMPUS_N && xp >= CAMPUS_T[n]) n++; return n; };
// XP of the Agentic course when another course is open (read once per page load, like the career).
const campusOtherXP = (() => {
  if (COURSE === CAMPUS_COURSE) return 0;
  try { const ls = (COURSES[CAMPUS_COURSE] && COURSES[CAMPUS_COURSE].ls) || '-' + CAMPUS_COURSE; const o = JSON.parse(localStorage.getItem('aiio-path-v2' + ls) || 'null'); return o && typeof o.xp === 'number' && isFinite(o.xp) ? Math.max(0, Math.min(1e6, o.xp)) : 0; } catch (e) { return 0; }
})();
const campusTxt = (i, k) => tr(CAMPUS[Math.min(i, CAMPUS_N - 1)][k]);

// Flat top view of the campus for devices without WebGL: the ring in four arcs, the centre, the buildings around.
function campusArt(n) {
  const O = '#FF6A13', IV = '#F4F0E8', G = '#3a3632', D = '#1c1a18', on = k => n > k;
  const arc = (a0, a1, r) => { const p = a => [180 + r * Math.sin(a), 110 - r * Math.cos(a) * 0.62]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${(r * 0.62).toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
  const P = Math.PI, arcs = [[P * 0.75, P * 1.25, 1], [P * 1.25, P * 1.75, 2], [P * 0.25, P * 0.75, 3], [-P * 0.25, P * 0.25, 5]];
  return `<svg class="car-art" viewBox="0 0 360 220" role="img" aria-label="${tr('Agentic-кампус')}">
    <rect x="0" y="0" width="360" height="220" rx="14" fill="#2c3a24"/>
    ${on(0) ? '' : `<ellipse cx="180" cy="110" rx="72" ry="45" fill="none" stroke="${O}" stroke-width="2" stroke-dasharray="4 6"/>`}
    ${arcs.map(([a, b, k]) => `<path d="${arc(a, b, 72)}" fill="none" stroke="${on(k) ? IV : on(k - 1) ? O : '#46523c'}" stroke-width="22" ${on(k) ? '' : 'opacity=".55"'}/>`).join('')}
    ${on(4) ? `<ellipse cx="180" cy="110" rx="18" ry="11" fill="${IV}"/><circle cx="180" cy="110" r="4" fill="${O}"/>` : ''}
    ${on(6) ? `<rect x="166" y="178" width="28" height="10" rx="2" fill="${IV}"/><text x="180" y="186" text-anchor="middle" font-size="7" font-weight="800" fill="${D}">x402</text>` : ''}
    ${on(7) ? `<rect x="286" y="62" width="18" height="40" rx="8" fill="#e2b04a"/>` : ''}
    ${on(8) ? `<rect x="50" y="118" width="40" height="24" rx="4" fill="${IV}"/><rect x="56" y="124" width="28" height="8" rx="2" fill="${O}"/>` : ''}
    ${on(9) ? `<ellipse cx="180" cy="110" rx="150" ry="94" fill="none" stroke="#5f7d43" stroke-width="5"/>` : ''}
    ${on(10) ? `<ellipse cx="180" cy="110" rx="56" ry="34" fill="none" stroke="#1b2a44" stroke-width="7"/>` : `<text x="180" y="208" text-anchor="middle" font-size="10" fill="${G}"> </text>`}
  </svg>`;
}

(function campusDict() {
  const T = {
    en: {
      'Agentic-кампус': 'Agentic campus', 'Кампус': 'Campus', 'Часть B · кампус запущен': 'Part B · campus launched',
      'Курс Agentic': 'Agentic course',
      'Кампус запущен: команды на местах, агенты работают.': 'Campus launched: teams in place, agents at work.',
      'Сначала открой этап «{0}»': 'First open the stage «{0}»',
      'Заложить фундамент': 'Lay the foundation', 'Площадка кампуса': 'Campus site', 'Круглый фундамент под офисы команд.': 'A round foundation for the team offices.',
      'Агентный кампус — место, где люди проектируют, запускают и проверяют ИИ-агентов. Агент — программа на основе модели, которая сама планирует шаги и вызывает инструменты, чтобы довести задачу до конца.': 'An agentic campus is where people design, launch and test AI agents. An agent is a program built on a model that plans its own steps and calls tools to get a task done.',
      'Это твой второй объект: кампус для команд, которые строят ИИ-агентов. Начинаем с фундамента.': 'This is your second site: a campus for the teams who build AI agents. We start with the foundation.',
      'Открыть студию': 'Open the studio', 'Студия агентов': 'Agent studio', 'Первое крыло: здесь собирают агентов.': 'The first wing: agents are built here.',
      'Агент работает циклом: смотрит на задачу, выбирает действие, вызывает инструмент, проверяет результат и решает, что дальше. Модель — это «мозг», инструменты — «руки».': 'An agent works in a loop: it looks at the task, picks an action, calls a tool, checks the result and decides what comes next. The model is the "brain", the tools are the "hands".',
      'Первое крыло встаёт. Здесь будут собирать и учить агентов.': 'The first wing goes up. This is where agents will be built and trained.',
      'Подключить крыло': 'Connect the wing', 'Крыло интеграций': 'Integration wing', 'MCP и A2A связывают агентов с миром.': 'MCP and A2A connect agents to the world.',
      'MCP (Model Context Protocol) — открытый стандарт, по которому агент подключается к инструментам и данным. A2A (Agent2Agent) — протокол, по которому агенты разных систем общаются между собой и передают друг другу задачи.': 'MCP (Model Context Protocol) is an open standard for connecting an agent to tools and data. A2A (Agent2Agent) is a protocol that lets agents from different systems talk to each other and hand over tasks.',
      'Агенту мало думать, ему нужны инструменты и коллеги. Строим крыло интеграций.': 'Thinking is not enough: an agent needs tools and colleagues. We build the integration wing.',
      'Запустить лабораторию': 'Start the lab', 'Лаборатория вычислений': 'Compute lab', 'Инференс, песочницы и бюджеты.': 'Inference, sandboxes and budgets.',
      'Каждый шаг агента — это запрос к модели (инференс) и вызовы инструментов. Код агента запускают в изолированной песочнице, а на задачу ставят лимит токенов и денег, чтобы агент не ушёл в бесконечный цикл.': 'Every step of an agent is a model request (inference) plus tool calls. Agent code runs in an isolated sandbox, and each task gets a token and money limit so the agent cannot loop forever.',
      'Агенты потребляют вычисления. Ставим лабораторию: инференс, песочницы и лимиты.': 'Agents consume compute. We set up the lab: inference, sandboxes and limits.',
      'Включить облако': 'Switch on the cloud', 'Облако в центре кампуса, где работают агенты.': 'The cloud at the heart of the campus, where agents work.',
      'Агентное облако собирает в одном месте всё, что нужно агенту: модели, песочницы, память, инструменты и оплату. Агенты работают круглые сутки, а мощность растёт вместе с нагрузкой.': 'An agent cloud puts everything an agent needs in one place: models, sandboxes, memory, tools and payments. Agents work around the clock and capacity grows with the load.',
      'Сердце кампуса: облако, где агенты работают круглые сутки.': 'The heart of the campus: a cloud where agents work around the clock.',
      'Открыть казначейство': 'Open the treasury', 'Казначейство': 'Treasury', 'Кошельки и стейблкоины для машин.': 'Wallets and stablecoins for machines.',
      'Чтобы агент мог платить сам, ему нужен кошелёк с лимитами. Чаще всего используют стейблкоины — токены, привязанные к доллару: они переводятся за секунды и подходят для микроплатежей.': 'To pay on its own an agent needs a wallet with limits. Stablecoins are the usual choice: tokens pegged to the dollar that move in seconds and suit micropayments.',
      'Кольцо замыкается. В последнем крыле — казначейство: деньги для машин.': 'The ring closes. The last wing holds the treasury: money for machines.',
      'Открыть шлюз': 'Open the gateway', 'Шлюз платежей': 'Payment gateway', 'x402 и MPP: агент платит за каждый запрос.': 'x402 and MPP: the agent pays per request.',
      'x402 опирается на код HTTP 402 «Payment Required»: сервер называет цену, агент платит стейблкоином и повторяет запрос. MPP (Machine Payments Protocol) — открытый протокол машинных платежей от Stripe и Tempo, где агент может платить и стейблкоином, и картой.': 'x402 builds on HTTP 402 "Payment Required": the server names a price, the agent pays in stablecoin and repeats the request. MPP (Machine Payments Protocol) is an open machine payments protocol from Stripe and Tempo, where an agent can pay with a stablecoin or a card.',
      'Агенты начинают покупать сами. На въезде ставим шлюз платежей.': 'Agents start buying on their own. We put a payment gateway at the entrance.',
      'Открыть хранилище': 'Open the vault', 'Хранилище токенов': 'Token vault', 'Токенизация активов и GPU.': 'Tokenization of assets and GPUs.',
      'Токенизация — запись прав на актив, например доли в GPU-кластере и дохода от его аренды, в виде цифровых токенов. Такие доли можно дробить и передавать быстрее обычных бумаг, но они остаются ценными бумагами и подчиняются законам.': 'Tokenization records rights to an asset, such as a share of a GPU cluster and its rental income, as digital tokens. Such shares can be split and transferred faster than paper, but they remain securities and follow the law.',
      'Строим хранилище: здесь права на GPU и доходы от них превращаются в токены.': 'We build the vault: rights to GPUs and their income turn into tokens here.',
      'Открыть павильон': 'Open the pavilion', 'Павильон ASG Pay': 'ASG Pay pavilion', 'Платежи и карты для агентов.': 'Payments and cards for agents.',
      'Агенту выдают карту или платёжный счёт с правилами трат. Человек пополняет баланс, видит каждую операцию и может в любой момент заморозить карту. Так устроены ASG Pay и ASG Card.': 'An agent gets a card or a payment account with spending rules. A person tops up the balance, sees every transaction and can freeze the card at any time. That is how ASG Pay and ASG Card work.',
      'Агентам нужны свои платёжные инструменты. Открываем павильон ASG Pay.': 'Agents need their own payment tools. We open the ASG Pay pavilion.',
      'Включить охрану': 'Switch on security', 'Центр безопасности': 'Security centre', 'Права, лимиты и проверка действий.': 'Permissions, limits and checks.',
      'Агенту дают минимум прав: только нужные инструменты, лимиты трат и подтверждение человеком для важных действий. Главные риски — prompt injection (чужие инструкции, спрятанные в данных), утечка ключей и лишние траты.': 'An agent gets the least privilege: only the tools it needs, spending limits and human approval for important actions. The main risks are prompt injection (someone else\'s instructions hidden in data), leaked keys and overspending.',
      'Чем больше агенты умеют, тем важнее охрана. Ставим центр безопасности.': 'The more agents can do, the more security matters. We set up the security centre.',
      'Запустить кампус': 'Launch the campus', 'Кампус запущен': 'Campus launched', 'Сад, солнечная крыша, команды на местах.': 'Garden, solar roof, teams in place.',
      'В агентной экономике агенты сами находят сервисы, платят за них и работают вместе с людьми. Команды кампуса строят для этого агентов, облако и платёжные рельсы.': 'In the agent economy, agents find services, pay for them and work alongside people. The campus teams build the agents, the cloud and the payment rails for it.',
      'Всё готово. Открываем кампус: команды на местах, агенты работают.': 'Everything is ready. We open the campus: teams in place, agents at work.',
    },
    es: {
      'Agentic-кампус': 'Campus Agentic', 'Кампус': 'Campus', 'Часть B · кампус запущен': 'Parte B · campus en marcha',
      'Курс Agentic': 'Curso Agentic',
      'Кампус запущен: команды на местах, агенты работают.': 'Campus en marcha: equipos en su sitio, agentes trabajando.',
      'Сначала открой этап «{0}»': 'Primero abre la etapa «{0}»',
      'Заложить фундамент': 'Poner los cimientos', 'Площадка кампуса': 'Terreno del campus', 'Круглый фундамент под офисы команд.': 'Cimientos redondos para las oficinas de los equipos.',
      'Агентный кампус — место, где люди проектируют, запускают и проверяют ИИ-агентов. Агент — программа на основе модели, которая сама планирует шаги и вызывает инструменты, чтобы довести задачу до конца.': 'Un campus agéntico es donde las personas diseñan, lanzan y prueban agentes de IA. Un agente es un programa basado en un modelo que planifica sus propios pasos y llama a herramientas para completar una tarea.',
      'Это твой второй объект: кампус для команд, которые строят ИИ-агентов. Начинаем с фундамента.': 'Este es tu segundo proyecto: un campus para los equipos que construyen agentes de IA. Empezamos por los cimientos.',
      'Открыть студию': 'Abrir el estudio', 'Студия агентов': 'Estudio de agentes', 'Первое крыло: здесь собирают агентов.': 'El primer ala: aquí se construyen los agentes.',
      'Агент работает циклом: смотрит на задачу, выбирает действие, вызывает инструмент, проверяет результат и решает, что дальше. Модель — это «мозг», инструменты — «руки».': 'Un agente trabaja en bucle: mira la tarea, elige una acción, llama a una herramienta, revisa el resultado y decide qué sigue. El modelo es el «cerebro», las herramientas son las «manos».',
      'Первое крыло встаёт. Здесь будут собирать и учить агентов.': 'Se levanta el primer ala. Aquí se construirán y entrenarán los agentes.',
      'Подключить крыло': 'Conectar el ala', 'Крыло интеграций': 'Ala de integraciones', 'MCP и A2A связывают агентов с миром.': 'MCP y A2A conectan a los agentes con el mundo.',
      'MCP (Model Context Protocol) — открытый стандарт, по которому агент подключается к инструментам и данным. A2A (Agent2Agent) — протокол, по которому агенты разных систем общаются между собой и передают друг другу задачи.': 'MCP (Model Context Protocol) es un estándar abierto para conectar un agente con herramientas y datos. A2A (Agent2Agent) es un protocolo que permite a agentes de distintos sistemas hablar entre sí y pasarse tareas.',
      'Агенту мало думать, ему нужны инструменты и коллеги. Строим крыло интеграций.': 'Pensar no basta: un agente necesita herramientas y colegas. Construimos el ala de integraciones.',
      'Запустить лабораторию': 'Poner en marcha el laboratorio', 'Лаборатория вычислений': 'Laboratorio de cómputo', 'Инференс, песочницы и бюджеты.': 'Inferencia, sandboxes y presupuestos.',
      'Каждый шаг агента — это запрос к модели (инференс) и вызовы инструментов. Код агента запускают в изолированной песочнице, а на задачу ставят лимит токенов и денег, чтобы агент не ушёл в бесконечный цикл.': 'Cada paso de un agente es una petición al modelo (inferencia) más llamadas a herramientas. El código del agente corre en un sandbox aislado, y cada tarea tiene un límite de tokens y de dinero para que el agente no entre en un bucle infinito.',
      'Агенты потребляют вычисления. Ставим лабораторию: инференс, песочницы и лимиты.': 'Los agentes consumen cómputo. Montamos el laboratorio: inferencia, sandboxes y límites.',
      'Включить облако': 'Encender la nube', 'Облако в центре кампуса, где работают агенты.': 'La nube en el centro del campus, donde trabajan los agentes.',
      'Агентное облако собирает в одном месте всё, что нужно агенту: модели, песочницы, память, инструменты и оплату. Агенты работают круглые сутки, а мощность растёт вместе с нагрузкой.': 'Una nube de agentes reúne en un solo lugar todo lo que un agente necesita: modelos, sandboxes, memoria, herramientas y pagos. Los agentes trabajan día y noche y la capacidad crece con la carga.',
      'Сердце кампуса: облако, где агенты работают круглые сутки.': 'El corazón del campus: una nube donde los agentes trabajan día y noche.',
      'Открыть казначейство': 'Abrir la tesorería', 'Казначейство': 'Tesorería', 'Кошельки и стейблкоины для машин.': 'Billeteras y stablecoins para máquinas.',
      'Чтобы агент мог платить сам, ему нужен кошелёк с лимитами. Чаще всего используют стейблкоины — токены, привязанные к доллару: они переводятся за секунды и подходят для микроплатежей.': 'Para pagar por sí mismo, un agente necesita una billetera con límites. Lo habitual son las stablecoins: tokens ligados al dólar que se transfieren en segundos y sirven para micropagos.',
      'Кольцо замыкается. В последнем крыле — казначейство: деньги для машин.': 'El anillo se cierra. En la última ala está la tesorería: dinero para máquinas.',
      'Открыть шлюз': 'Abrir la pasarela', 'Шлюз платежей': 'Pasarela de pagos', 'x402 и MPP: агент платит за каждый запрос.': 'x402 y MPP: el agente paga por cada petición.',
      'x402 опирается на код HTTP 402 «Payment Required»: сервер называет цену, агент платит стейблкоином и повторяет запрос. MPP (Machine Payments Protocol) — открытый протокол машинных платежей от Stripe и Tempo, где агент может платить и стейблкоином, и картой.': 'x402 se apoya en el código HTTP 402 «Payment Required»: el servidor indica un precio, el agente paga con stablecoin y repite la petición. MPP (Machine Payments Protocol) es un protocolo abierto de pagos entre máquinas de Stripe y Tempo, donde el agente puede pagar con stablecoin o con tarjeta.',
      'Агенты начинают покупать сами. На въезде ставим шлюз платежей.': 'Los agentes empiezan a comprar solos. En la entrada ponemos la pasarela de pagos.',
      'Открыть хранилище': 'Abrir la bóveda', 'Хранилище токенов': 'Bóveda de tokens', 'Токенизация активов и GPU.': 'Tokenización de activos y GPU.',
      'Токенизация — запись прав на актив, например доли в GPU-кластере и дохода от его аренды, в виде цифровых токенов. Такие доли можно дробить и передавать быстрее обычных бумаг, но они остаются ценными бумагами и подчиняются законам.': 'La tokenización registra derechos sobre un activo, como una parte de un clúster de GPU y sus ingresos por alquiler, en forma de tokens digitales. Esas partes se pueden dividir y transferir más rápido que los papeles, pero siguen siendo valores y cumplen la ley.',
      'Строим хранилище: здесь права на GPU и доходы от них превращаются в токены.': 'Construimos la bóveda: aquí los derechos sobre GPU y sus ingresos se convierten en tokens.',
      'Открыть павильон': 'Abrir el pabellón', 'Павильон ASG Pay': 'Pabellón ASG Pay', 'Платежи и карты для агентов.': 'Pagos y tarjetas para agentes.',
      'Агенту выдают карту или платёжный счёт с правилами трат. Человек пополняет баланс, видит каждую операцию и может в любой момент заморозить карту. Так устроены ASG Pay и ASG Card.': 'El agente recibe una tarjeta o una cuenta de pago con reglas de gasto. Una persona recarga el saldo, ve cada operación y puede congelar la tarjeta en cualquier momento. Así funcionan ASG Pay y ASG Card.',
      'Агентам нужны свои платёжные инструменты. Открываем павильон ASG Pay.': 'Los agentes necesitan sus propias herramientas de pago. Abrimos el pabellón ASG Pay.',
      'Включить охрану': 'Activar la seguridad', 'Центр безопасности': 'Centro de seguridad', 'Права, лимиты и проверка действий.': 'Permisos, límites y control de acciones.',
      'Агенту дают минимум прав: только нужные инструменты, лимиты трат и подтверждение человеком для важных действий. Главные риски — prompt injection (чужие инструкции, спрятанные в данных), утечка ключей и лишние траты.': 'Al agente se le da el mínimo de permisos: solo las herramientas necesarias, límites de gasto y aprobación humana para las acciones importantes. Los riesgos principales son la prompt injection (instrucciones ajenas escondidas en los datos), la filtración de claves y el gasto excesivo.',
      'Чем больше агенты умеют, тем важнее охрана. Ставим центр безопасности.': 'Cuanto más pueden hacer los agentes, más importa la seguridad. Montamos el centro de seguridad.',
      'Запустить кампус': 'Inaugurar el campus', 'Кампус запущен': 'Campus en marcha', 'Сад, солнечная крыша, команды на местах.': 'Jardín, techo solar, equipos en su sitio.',
      'В агентной экономике агенты сами находят сервисы, платят за них и работают вместе с людьми. Команды кампуса строят для этого агентов, облако и платёжные рельсы.': 'En la economía de agentes, los agentes encuentran servicios, los pagan y trabajan junto a las personas. Los equipos del campus construyen para ello los agentes, la nube y los rieles de pago.',
      'Всё готово. Открываем кампус: команды на местах, агенты работают.': 'Todo listo. Abrimos el campus: equipos en su sitio, agentes trabajando.',
    },
    vi: {
  "Agentic-кампус": "Khuôn viên Agentic",
  "Кампус": "Campus",
  "Часть B · кампус запущен": "Phần B · Đã ra mắt học xá",
      "Курс Agentic": "Khóa Agentic",
      "Кампус запущен: команды на местах, агенты работают.": "Campus đã chạy: các nhóm đã vào vị trí, agent đang làm việc.",
  "Сначала открой этап «{0}»": "Trước tiên, hãy mở giai đoạn «{0}»",
  "Заложить фундамент": "Đặt nền móng",
  "Площадка кампуса": "Cơ Sở/Địa Điểm:",
  "Круглый фундамент под офисы команд.": "Một nền móng tròn cho các văn phòng của đội.",
  "Агентный кампус — место, где люди проектируют, запускают и проверяют ИИ-агентов. Агент — программа на основе модели, которая сама планирует шаги и вызывает инструменты, чтобы довести задачу до конца.": "Khu phức hợp tác nhân là nơi mọi người thiết kế, ra mắt và thử nghiệm các tác nhân AI. Tác nhân là một chương trình được xây dựng dựa trên một mô hình, có khả năng tự lập kế hoạch các bước thực hiện và gọi các công cụ để hoàn thành một nhiệm vụ.",
  "Это твой второй объект: кампус для команд, которые строят ИИ-агентов. Начинаем с фундамента.": "Đây là địa điểm thứ hai của bạn: một khuôn viên dành cho các nhóm xây dựng tác nhân AI. Chúng ta bắt đầu từ nền tảng.",
  "Открыть студию": "Mở studio",
  "Студия агентов": "Agent Studio",
  "Первое крыло: здесь собирают агентов.": "Cánh thứ nhất: các tác nhân được tạo ra ở đây.",
  "Агент работает циклом: смотрит на задачу, выбирает действие, вызывает инструмент, проверяет результат и решает, что дальше. Модель — это «мозг», инструменты — «руки».": "Một tác nhân hoạt động theo vòng lặp: nó xem xét nhiệm vụ, chọn một hành động, gọi một công cụ, kiểm tra kết quả và quyết định bước tiếp theo. Mô hình là \"bộ não\", các công cụ là \"đôi tay\".",
  "Первое крыло встаёт. Здесь будут собирать и учить агентов.": "Cánh đầu tiên được dựng lên. Đây là nơi các đặc vụ sẽ được chế tạo và huấn luyện.",
  "Подключить крыло": "Gắn cánh",
  "Крыло интеграций": "Cánh tích hợp",
  "MCP и A2A связывают агентов с миром.": "MCP và A2A kết nối các nhân viên chăm sóc khách hàng với thế giới.",
  "MCP (Model Context Protocol) — открытый стандарт, по которому агент подключается к инструментам и данным. A2A (Agent2Agent) — протокол, по которому агенты разных систем общаются между собой и передают друг другу задачи.": "MCP (Giao thức ngữ cảnh mô hình) là một tiêu chuẩn mở để kết nối tác nhân với các công cụ và dữ liệu. A2A (Agent2Agent) là một giao thức cho phép các tác nhân từ các hệ thống khác nhau giao tiếp với nhau và chuyển giao nhiệm vụ.",
  "Агенту мало думать, ему нужны инструменты и коллеги. Строим крыло интеграций.": "Suy nghĩ thôi là chưa đủ: một nhân viên cần có các công cụ và đồng nghiệp. Chúng tôi xây dựng bộ phận tích hợp.",
  "Запустить лабораторию": "Bắt đầu bài thực hành",
  "Лаборатория вычислений": "Phòng thực hành điện toán",
  "Инференс, песочницы и бюджеты.": "Suy luận, hộp cát và ngân sách.",
  "Каждый шаг агента — это запрос к модели (инференс) и вызовы инструментов. Код агента запускают в изолированной песочнице, а на задачу ставят лимит токенов и денег, чтобы агент не ушёл в бесконечный цикл.": "Mỗi bước của một tác nhân là một yêu cầu mô hình (suy luận) cộng với các lệnh gọi công cụ. Mã agent chạy trong một hộp cát (sandbox) tách biệt, và mỗi tác vụ được cấp một token cùng giới hạn tiền để đảm bảo agent không thể chạy vòng lặp vô hạn.",
  "Агенты потребляют вычисления. Ставим лабораторию: инференс, песочницы и лимиты.": "Các tác nhân tiêu thụ tài nguyên điện toán. Chúng ta thiết lập phòng thực hành: suy luận, hộp cát và giới hạn.",
  "Включить облако": "Chuyển sang đám mây",
  "Облако в центре кампуса, где работают агенты.": "Nền tảng đám mây ở trung tâm của khuôn viên, nơi các nhân viên chăm sóc khách hàng làm việc.",
  "Агентное облако собирает в одном месте всё, что нужно агенту: модели, песочницы, память, инструменты и оплату. Агенты работают круглые сутки, а мощность растёт вместе с нагрузкой.": "Một đám mây tác nhân tập hợp mọi thứ mà một tác nhân cần ở cùng một nơi: các mô hình, hộp cát, bộ nhớ, công cụ và thanh toán. Các tác nhân hoạt động 24/7 và công suất tăng theo tải.",
  "Сердце кампуса: облако, где агенты работают круглые сутки.": "Trọng tâm của khuôn viên: một đám mây nơi các nhân viên hỗ trợ làm việc suốt ngày đêm.",
  "Открыть казначейство": "Mở kho báu",
  "Казначейство": "Kho bạc",
  "Кошельки и стейблкоины для машин.": "Ví và stablecoin cho máy móc.",
  "Чтобы агент мог платить сам, ему нужен кошелёк с лимитами. Чаще всего используют стейблкоины — токены, привязанные к доллару: они переводятся за секунды и подходят для микроплатежей.": "Để tự thanh toán, đại lý cần có một ví có giới hạn. Stablecoin là lựa chọn phổ biến: các token được chốt giá theo đồng đô la, có thể chuyển khoản trong vài giây và phù hợp với các khoản thanh toán vi mô.",
  "Кольцо замыкается. В последнем крыле — казначейство: деньги для машин.": "Vòng tròn khép lại. Cánh cuối cùng chứa kho báu: tiền để mua máy móc.",
  "Открыть шлюз": "Mở cổng ra!",
  "Шлюз платежей": "Cổng thanh toán",
  "x402 и MPP: агент платит за каждый запрос.": "x402 và MPP: nhân viên chăm sóc khách hàng thanh toán theo yêu cầu.",
  "x402 опирается на код HTTP 402 «Payment Required»: сервер называет цену, агент платит стейблкоином и повторяет запрос. MPP (Machine Payments Protocol) — открытый протокол машинных платежей от Stripe и Tempo, где агент может платить и стейблкоином, и картой.": "x402 dựa trên HTTP 402 \"Yêu cầu thanh toán\": máy chủ nêu mức giá, tác nhân thanh toán bằng stablecoin và lặp lại yêu cầu. MPP (Giao thức thanh toán bằng máy) là một giao thức thanh toán bằng máy mở của Stripe và Tempo, trong đó đại lý có thể thanh toán bằng stablecoin hoặc thẻ.",
  "Агенты начинают покупать сами. На въезде ставим шлюз платежей.": "Các đại lý bắt đầu tự mua hàng. Chúng tôi đặt một cổng thanh toán ở lối vào.",
  "Открыть хранилище": "Mở hầm chứa",
  "Хранилище токенов": "Kho mã thông báo",
  "Токенизация активов и GPU.": "Mã hóa tài sản và GPU.",
  "Токенизация — запись прав на актив, например доли в GPU-кластере и дохода от его аренды, в виде цифровых токенов. Такие доли можно дробить и передавать быстрее обычных бумаг, но они остаются ценными бумагами и подчиняются законам.": "Token hóa ghi lại các quyền đối với một tài sản, chẳng hạn như một phần của cụm GPU và thu nhập cho thuê của cụm đó, dưới dạng token kỹ thuật số. Những cổ phần như vậy có thể được chia nhỏ và chuyển nhượng nhanh hơn so với cổ phần trên giấy, nhưng chúng vẫn là chứng khoán và tuân theo quy định của pháp luật.",
  "Строим хранилище: здесь права на GPU и доходы от них превращаются в токены.": "Chúng tôi xây dựng kho lưu trữ: quyền sở hữu GPU và thu nhập từ GPU được chuyển thành token tại đây.",
  "Открыть павильон": "Mở gian hàng",
  "Павильон ASG Pay": "Gian hàng ASG Pay",
  "Платежи и карты для агентов.": "Thanh toán và thẻ cho đại lý.",
  "Агенту выдают карту или платёжный счёт с правилами трат. Человек пополняет баланс, видит каждую операцию и может в любой момент заморозить карту. Так устроены ASG Pay и ASG Card.": "Đại lý nhận được thẻ hoặc tài khoản thanh toán có các quy tắc chi tiêu. Một người nạp tiền vào số dư, xem mọi giao dịch và có thể khóa thẻ bất cứ lúc nào. Đó là cách thức hoạt động của ASG Pay và ASG Card.",
  "Агентам нужны свои платёжные инструменты. Открываем павильон ASG Pay.": "Các đại lý cần có công cụ thanh toán riêng. Chúng tôi khai trương gian hàng ASG Pay.",
  "Включить охрану": "Bật chế độ bảo mật",
  "Центр безопасности": "Trung tâm bảo mật",
  "Права, лимиты и проверка действий.": "Quyền hạn, giới hạn và kiểm tra.",
  "Агенту дают минимум прав: только нужные инструменты, лимиты трат и подтверждение человеком для важных действий. Главные риски — prompt injection (чужие инструкции, спрятанные в данных), утечка ключей и лишние траты.": "Một tác nhân được cấp quyền tối thiểu: chỉ có các công cụ cần thiết, giới hạn chi tiêu và cần sự chấp thuận của con người đối với các hành động quan trọng. Các rủi ro chính là tấn công chèn lệnh (hướng dẫn của người khác được ẩn trong dữ liệu), rò rỉ khóa và chi tiêu vượt mức.",
  "Чем больше агенты умеют, тем важнее охрана. Ставим центр безопасности.": "Nhân viên càng có thể làm nhiều việc thì vấn đề bảo mật càng quan trọng. Chúng tôi đã thành lập trung tâm an ninh.",
  "Запустить кампус": "Khởi chạy học xá",
  "Кампус запущен": "Đã ra mắt Campus",
  "Сад, солнечная крыша, команды на местах.": "Vườn, mái nhà năng lượng mặt trời, các đội đã sẵn sàng.",
  "В агентной экономике агенты сами находят сервисы, платят за них и работают вместе с людьми. Команды кампуса строят для этого агентов, облако и платёжные рельсы.": "Trong nền kinh tế tác nhân, các tác nhân tìm kiếm các dịch vụ, thanh toán cho các dịch vụ đó và làm việc cùng với con người. Các nhóm tại khuôn viên xây dựng các tác nhân, đám mây và các kênh thanh toán cho tác nhân.",
  "Всё готово. Открываем кампус: команды на местах, агенты работают.": "Mọi thứ đã sẵn sàng. Chúng tôi mở cửa học xá: các đội đã vào vị trí, các nhân viên đang làm việc."
},
  };
  if (T[LANG]) Object.assign(DICT, T[LANG]);
})();
