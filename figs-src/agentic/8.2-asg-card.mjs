import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-8-2", topic: "8.2",
  title: L("ASG Card: выход в мир карт", "ASG Card: a way into the card world", "ASG Card: salida al mundo de las tarjetas"),
  cap: L("Слева сервисы, которые принимают x402 и стейблкоины, справа магазины только с картами. Агент выпускает и пополняет виртуальную карту через x402 и платит ею там, где принимают обычные карты.",
    "Left: services that accept x402 and stablecoins; right: shops that only take cards. The agent issues and tops up a virtual card through x402 and pays with it wherever regular cards work.",
    "Izquierda: servicios que aceptan x402 y stablecoins; derecha: tiendas que solo aceptan tarjetas. El agente emite y recarga una tarjeta virtual vía x402 y paga con ella donde se aceptan tarjetas normales."),
  nodes: [
    n("cardonly", "card only|только карт|solo tarjeta|shop|магазин|tienda|checkout", L("Только карты", "Cards only", "Solo tarjetas"), L("Многие сервисы и магазины принимают только карты", "Many services and shops only take cards", "Muchos servicios y tiendas solo aceptan tarjetas")),
    n("issue", "issue|выпуск|emite|top up|пополн|recarga|x402", L("Выпуск и пополнение", "Issue and top up", "Emisión y recarga"), L("Агент выпускает и пополняет карту, оплачивая через x402", "The agent issues and tops up the card, paying via x402", "El agente emite y recarga la tarjeta pagando vía x402")),
    n("card", "ASG Card|virtual|виртуальн|tarjeta virtual", L("Виртуальная карта", "Virtual card", "Tarjeta virtual"), L("Платит там, где принимают обычные карты", "Pays wherever regular cards are accepted", "Paga donde se aceptan tarjetas normales")),
    n("both", "both|оба|ambos|world|мир|mundo", L("Оба мира", "Both worlds", "Ambos mundos"), L("x402 там, где его принимают, карта — где есть только обычная касса; условия — в официальных материалах", "x402 where supported, a card where there's only a usual checkout; terms in official materials", "x402 donde se admite, tarjeta donde solo hay caja habitual; condiciones en los materiales oficiales")),
  ],
  steps: [
    s("cardonly", [], "Не каждый продавец принимает стейблкоины: многие сервисы и магазины берут только карты.", "Not every seller accepts stablecoins: many services and shops only take cards.", "No todos los vendedores aceptan stablecoins: muchos servicios y tiendas solo aceptan tarjetas."),
    s("issue", ["x"], "Для таких случаев есть ASG Card — виртуальная карта для агента. Агент выпускает и пополняет её, оплачивая через x402.", "For those cases there is ASG Card, a virtual card for an agent. The agent issues and tops it up, paying through x402.", "Para esos casos existe ASG Card, una tarjeta virtual para un agente. El agente la emite y la recarga pagando vía x402."),
    s("card", ["x", "c"], "Дальше агент платит картой везде, где принимают обычные карты.", "Then the agent pays with the card wherever regular cards are accepted.", "Después, el agente paga con la tarjeta donde se acepten tarjetas normales."),
    s("both", ["d", "c"], "Так у агента оба мира: стейблкоины и x402 там, где сервис поддерживает платежи агентов, и карта там, где есть только привычная касса. Условия и комиссии — в официальных материалах продукта: курс объясняет идею, а не прайс.", "That gives the agent both worlds: stablecoins and x402 where the service supports agent payments, and a card where there is only a familiar checkout. Terms and fees are in the product's official materials: the course covers the idea, not the price list.", "Así el agente tiene ambos mundos: stablecoins y x402 donde el servicio admite pagos de agentes, y una tarjeta donde solo hay la caja de siempre. Las condiciones y comisiones están en los materiales oficiales del producto: el curso explica la idea, no la lista de precios."),
  ],
};
