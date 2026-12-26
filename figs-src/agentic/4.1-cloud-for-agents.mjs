import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-4-1", topic: "4.1",
  title: L("Облако для агентов", "A cloud for agents", "Una nube para agentes"),
  cap: L("Слева обычное облако для людей: регистрация, карта, кабинет, счёт раз в месяц. Справа ASG Agent Cloud по публичной документации: MCP, цена за запрос, предоплата в USDC, комиссии сети на платформе.",
    "Left: a regular cloud built for people: sign-up, card, dashboard, a monthly bill. Right: ASG Agent Cloud per its public docs: MCP, a price per request, prepayment in USDC, network fees on the platform.",
    "Izquierda: una nube normal para personas: registro, tarjeta, panel, factura mensual. Derecha: ASG Agent Cloud según su documentación pública: MCP, precio por petición, prepago en USDC y comisiones de red a cargo de la plataforma."),
  nodes: [
    n("human", "people|людей|personas|sign-up|регистрац|registro|card|карт|tarjeta|monthly|месяц|mensual", L("Облако для людей", "A cloud for people", "Una nube para personas"), L("Формы, карта, кабинет, счёт раз в месяц — агенту всё это мешает", "Forms, card, dashboard, a monthly bill: all in the agent's way", "Formularios, tarjeta, panel, factura mensual: todo estorba al agente")),
    n("mcp", "MCP", L("Подключение по MCP", "Connect over MCP", "Conexión por MCP"), L("Один протокол вместо десятков API", "One protocol instead of dozens of APIs", "Un protocolo en lugar de decenas de API")),
    n("perreq", "per request|за запрос|por petición|subscription|подписк|suscripción", L("Цена за запрос", "Price per request", "Precio por petición"), L("Без минимальных сумм и подписок", "No minimums and no subscriptions", "Sin mínimos ni suscripciones")),
    n("prepay", "prepay|предоплат|prepago|USDC", L("Предоплата в USDC", "Prepayment in USDC", "Prepago en USDC"), L("Сначала цена и оплата, потом работа", "Price and payment first, then the work", "Primero precio y pago, luego el trabajo")),
    n("receipt", "receipt|чек|recibo|result|результат|resultado|fee|комисс|comisi", L("Результат с чеком", "Result with a receipt", "Resultado con recibo"), L("Сетевые комиссии платформа берёт на себя", "The platform covers network fees", "La plataforma cubre las comisiones de red")),
  ],
  steps: [
    s("human", [], "Обычное облако сделано для людей: регистрация, карта, личный кабинет, счёт раз в месяц. Агенту всё это мешает: он не заполняет формы, у него нет карты.", "A regular cloud is built for people: sign-up, card, dashboard, a monthly bill. All of this gets in an agent's way: it doesn't fill in forms and has no card.", "Una nube normal está hecha para personas: registro, tarjeta, panel, factura mensual. Todo eso estorba al agente: no rellena formularios ni tiene tarjeta."),
    s("mcp", ["flow"], "ASG Agent Cloud — облако, которое ASG Compute строит для агентов. Агент подключается по MCP, а не через десятки разных API.", "ASG Agent Cloud is the cloud ASG Compute is building for agents. The agent connects over MCP, not through dozens of APIs.", "ASG Agent Cloud es la nube que ASG Compute construye para agentes. El agente se conecta por MCP, no por decenas de API."),
    s("perreq", ["flow"], "Оплата за каждый запрос, без минимальных сумм и подписок.", "Payment per request, with no minimums or subscriptions.", "Pago por petición, sin mínimos ni suscripciones."),
    s("prepay", ["flow"], "Только предоплата: сначала цена и оплата, потом работа. Деньги — стейблкоин USDC.", "Prepayment only: price and payment first, then the work. The money is the USDC stablecoin.", "Solo prepago: primero precio y pago, luego el trabajo. El dinero es la stablecoin USDC."),
    s("receipt", ["flow", "back"], "Агент получает результат с чеком, а сетевые комиссии платформа берёт на себя.", "The agent gets the result with a receipt, and the platform covers network fees.", "El agente recibe el resultado con recibo y la plataforma cubre las comisiones de red."),
  ],
};
