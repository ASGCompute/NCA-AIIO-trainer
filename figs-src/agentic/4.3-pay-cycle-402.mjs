import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-4-3", topic: "4.3",
  title: L("Цикл оплаты: 402 и чек", "The payment cycle: 402 and a receipt", "El ciclo de pago: 402 y recibo"),
  cap: L("Два шага: вызов без оплаты → 402 с котировкой; перевод USDC и тот же вызов с доказательством → результат и чек. Котировка живёт недолго; проверка статуса бесплатна.",
    "Two steps: a call without payment → 402 with a quote; a USDC transfer and the same call with proof → result and receipt. The quote is short-lived; the status check is free.",
    "Dos pasos: una llamada sin pago → 402 con cotización; una transferencia de USDC y la misma llamada con prueba → resultado y recibo. La cotización dura poco; la consulta de estado es gratis."),
  nodes: [
    n("call", "call|вызов|llamada|first|первый|primer", L("Вызов без оплаты", "Call without payment", "Llamada sin pago"), L("Агент вызывает инструмент как обычно", "The agent calls the tool as usual", "El agente llama la herramienta como siempre")),
    n("quote", "402|quote|котировк|cotización|Payment Required", L("402 и котировка", "402 and a quote", "402 y cotización"), L("Цена, срок действия и куда платить", "Price, expiry and where to pay", "Precio, vencimiento y a dónde pagar")),
    n("pay", "pay|оплат|pago|USDC|transfer|перевод|transferencia|proof|доказательств|prueba", L("Оплата USDC", "USDC payment", "Pago en USDC"), L("Перевод и повтор того же вызова с доказательством оплаты", "A transfer and a repeat of the same call with proof of payment", "Transferencia y repetición de la misma llamada con prueba de pago")),
    n("receipt", "receipt|чек|recibo|result|результат|resultado|200", L("Результат и чек", "Result and receipt", "Resultado y recibo"), L("Шлюз проверяет платёж и отдаёт результат с чеком", "The gateway checks the payment and returns the result with a receipt", "La pasarela verifica el pago y devuelve el resultado con recibo")),
    n("free", "free|бесплат|gratis|status|статус|estado|expire|истек|vence", L("Детали", "Details", "Detalles"), L("Котировка живёт недолго; проверка статуса бесплатна", "A quote is short-lived; the status check is free", "La cotización dura poco; la consulta de estado es gratis")),
  ],
  steps: [
    s("call", ["c1"], "Платный вызов в Agent Cloud проходит в два шага. Шаг первый: агент вызывает инструмент без оплаты.", "A paid call in Agent Cloud takes two steps. Step one: the agent calls the tool without paying.", "Una llamada de pago en Agent Cloud tiene dos pasos. Primero: el agente llama la herramienta sin pagar."),
    s("quote", ["c1", "q"], "Шлюз отвечает 402 Payment Required и присылает котировку: цену, срок её действия и куда платить.", "The gateway replies 402 Payment Required with a quote: the price, how long it's valid and where to pay.", "La pasarela responde 402 Payment Required con una cotización: precio, validez y a dónde pagar."),
    s("pay", ["p"], "Шаг второй: агент переводит USDC и повторяет тот же вызов, приложив доказательство оплаты.", "Step two: the agent transfers USDC and repeats the same call with proof of payment attached.", "Segundo: el agente transfiere USDC y repite la misma llamada adjuntando la prueba de pago."),
    s("receipt", ["p", "r"], "Шлюз проверяет платёж и возвращает результат вместе с чеком. Это тот же код 402, что в основе x402 и MPP.", "The gateway checks the payment and returns the result with a receipt. It's the same 402 code that underlies x402 and MPP.", "La pasarela verifica el pago y devuelve el resultado con recibo. Es el mismo código 402 que está en la base de x402 y MPP."),
    s("free", [], "Котировка живёт недолго: не успел заплатить — запроси новую. Несколько инструментов бесплатны, например проверка статуса: ею удобно проверить подключение.", "A quote is short-lived: if the agent didn't pay in time, it asks for a new one. Some tools are free, like the status check, handy to test the connection.", "La cotización dura poco: si no pagó a tiempo, pide otra. Algunas herramientas son gratis, como la consulta de estado, útil para probar la conexión."),
  ],
};
