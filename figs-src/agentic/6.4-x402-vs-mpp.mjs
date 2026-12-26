import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-6-4", topic: "6.4",
  title: L("x402 и MPP рядом", "x402 and MPP side by side", "x402 y MPP lado a lado"),
  cap: L("В центре общее: код 402, оплата за запрос без регистрации, HTTP и MCP, открытые стандарты. По бокам — акценты: у x402 фасилитатор и стейблкоины, у MPP стандартная аутентификация, карты и сессии.",
    "Centre, what they share: the 402 code, pay-per-request without sign-up, HTTP and MCP, open standards. Sides, the emphasis: x402 has the facilitator and stablecoins; MPP has standard auth, cards and sessions.",
    "En el centro, lo común: el código 402, pago por petición sin registro, HTTP y MCP, estándares abiertos. A los lados, los énfasis: x402 tiene facilitador y stablecoins; MPP, autenticación estándar, tarjetas y sesiones."),
  nodes: [
    n("common", "both|оба|ambos|common|общ|común|402", L("Общее", "Shared", "En común"), L("402, оплата за запрос, HTTP и MCP, открытые; сервис может поддерживать оба", "402, pay-per-request, HTTP and MCP, open; a service can support both", "402, pago por petición, HTTP y MCP, abiertos; un servicio puede admitir ambos")),
    n("x402", "x402|facilitator|фасилитатор|facilitador|stablecoin|стейблкоин", L("Акцент x402", "x402 emphasis", "Énfasis de x402"), L("Из мира стейблкоинов: фасилитатор, свои заголовки", "From the stablecoin world: a facilitator, its own headers", "Del mundo stablecoin: facilitador y cabeceras propias")),
    n("mpp", "MPP|session|сесси|card|карт|tarjeta|rail|рельс|riel", L("Акцент MPP", "MPP emphasis", "Énfasis de MPP"), L("Стандартная HTTP-аутентификация, разные рельсы, сессии", "Standard HTTP auth, many rails, sessions", "Autenticación HTTP estándar, varios rieles, sesiones")),
    n("rule", "rule|правил|regla|simple|прост", L("Грубое правило", "Rule of thumb", "Regla general"), L("Простой платёж стейблкоином — оба; карты или длинная сессия — у MPP встроено", "A simple stablecoin payment: either; cards or a long session: built into MPP", "Pago simple con stablecoin: ambos; tarjetas o sesión larga: integrado en MPP")),
  ],
  steps: [
    s("common", [], "Общее у x402 и MPP: оба используют код 402, позволяют платить за запрос без регистрации, работают по HTTP и внутри MCP и открыты. Сервис может поддерживать оба и предлагать выбор.", "What x402 and MPP share: both use 402, let you pay per request without sign-up, work over HTTP and inside MCP, and are open. A service can support both and offer a choice.", "Lo común de x402 y MPP: ambos usan 402, permiten pagar por petición sin registro, funcionan por HTTP y dentro de MCP y son abiertos. Un servicio puede admitir ambos y ofrecer elegir."),
    s("x402", [], "x402 вырос из мира стейблкоинов: центральная роль у фасилитатора, который проверяет и проводит платёж в блокчейне, а условия описаны собственными заголовками.", "x402 grew out of the stablecoin world: the facilitator, which verifies and settles on the blockchain, plays the central role, and terms use its own headers.", "x402 nació del mundo stablecoin: el facilitador, que verifica y liquida en blockchain, tiene el papel central, y las condiciones usan cabeceras propias."),
    s("mpp", [], "MPP построен на стандартной схеме HTTP-аутентификации и с самого начала охватывает разные рельсы, включая карты, и сессии для потока микроплатежей.", "MPP is built on standard HTTP authentication and from the start covers many rails, including cards, and sessions for a stream of micropayments.", "MPP se basa en la autenticación HTTP estándar y desde el inicio cubre varios rieles, incluidas tarjetas, y sesiones para flujos de micropagos."),
    s("rule", [], "Грубое правило: нужен простой платёж стейблкоином за запрос — подойдут оба; нужны карты или длинная сессия с потоком мелких оплат — у MPP для этого есть встроенные механизмы.", "Rule of thumb: a simple stablecoin payment per request: either works; cards or a long session with a stream of small payments: MPP has built-in tools for that.", "Regla general: un pago simple con stablecoin por petición: sirven ambos; tarjetas o una sesión larga con flujo de pagos pequeños: MPP lo trae integrado."),
  ],
};
