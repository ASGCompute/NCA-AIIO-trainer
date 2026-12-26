// Tap-to-explain terms in the ASG-AF figure captions and steps (regex source, whole word), ru / en / es.
const g = (re, ru, en, es) => ({ re, t: { ru, en, es } });
export const GLOSSARY = [
  g("LLM", "Языковая модель: по тексту предсказывает продолжение.", "A language model: predicts how a text continues.", "Un modelo de lenguaje: predice cómo continúa un texto."),
  g("MCP", "Model Context Protocol: открытый стандарт подключения агентов к сервисам.", "Model Context Protocol: an open standard for connecting agents to services.", "Model Context Protocol: un estándar abierto para conectar agentes con servicios."),
  g("A2A", "Agent2Agent: открытый протокол, по которому агенты общаются друг с другом.", "Agent2Agent: an open protocol for agents talking to each other.", "Agent2Agent: un protocolo abierto para que los agentes hablen entre sí."),
  g("OAuth", "Стандарт входа: пользователь один раз разрешает доступ, сервис получает токен.", "A sign-in standard: the user grants access once and the service gets a token.", "Un estándar de acceso: el usuario autoriza una vez y el servicio recibe un token."),
  g("x402", "Открытый протокол оплаты по HTTP: ответ 402 с ценой, повтор запроса с платежом.", "An open protocol for paying over HTTP: a 402 reply with the price, then a retry with payment.", "Un protocolo abierto para pagar por HTTP: respuesta 402 con el precio y reintento con el pago."),
  g("MPP", "Machine Payments Protocol: протокол машинных платежей от Stripe и Tempo.", "Machine Payments Protocol: a machine payments protocol from Stripe and Tempo.", "Machine Payments Protocol: un protocolo de pagos entre máquinas de Stripe y Tempo."),
  g("USDC", "Стейблкоин, привязанный к доллару 1:1.", "A stablecoin pegged 1:1 to the US dollar.", "Una stablecoin vinculada 1:1 al dólar."),
  g("prompt injection|инъекци", "Вредный текст в данных, который пытается отдать агенту команду.", "Malicious text in the data that tries to give the agent an order.", "Texto malicioso en los datos que intenta dar una orden al agente."),
];
