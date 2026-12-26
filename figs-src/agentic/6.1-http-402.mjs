import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-6-1", topic: "6.1",
  title: L("HTTP 402 Payment Required", "HTTP 402 Payment Required", "HTTP 402 Payment Required"),
  cap: L("Код 402 зарезервирован в HTTP с 1990-х, но тридцать лет почти не использовался. Теперь цикл такой: запрос → 402 с условиями → оплата и повтор с доказательством → ресурс.",
    "The 402 code has been reserved in HTTP since the 1990s but went almost unused for thirty years. Now the loop is: request → 402 with terms → payment and retry with proof → resource.",
    "El código 402 está reservado en HTTP desde los años noventa pero casi no se usó durante treinta años. Ahora el ciclo es: petición → 402 con condiciones → pago y reintento con prueba → recurso."),
  nodes: [
    n("history", "1990|reserved|зарезерв|reservad|thirty|тридцать|treinta", L("Код из 1990-х", "A code from the 1990s", "Un código de los noventa"), L("Зарезервирован на будущее, но не было способа платить в запросе", "Reserved for the future, but there was no way to pay inside a request", "Reservado para el futuro, pero no había forma de pagar dentro de una petición")),
    n("request", "request|запрос|petición|client|клиент|cliente", L("Запрос", "Request", "Petición"), L("Клиент просит ресурс", "The client asks for a resource", "El cliente pide un recurso")),
    n("terms", "402|terms|услови|condicion|how much|сколько|cuánto", L("402 и условия", "402 and terms", "402 y condiciones"), L("Сколько, чем и кому заплатить", "How much, in what and to whom to pay", "Cuánto, con qué y a quién pagar")),
    n("retry", "pay|оплат|pago|proof|доказательств|prueba|retry|повтор|reintento", L("Оплата и повтор", "Pay and retry", "Pago y reintento"), L("Клиент платит и повторяет запрос с доказательством", "The client pays and repeats the request with proof", "El cliente paga y repite la petición con prueba")),
    n("resource", "resource|ресурс|recurso|200|x402|MPP", L("Ресурс", "Resource", "Recurso"), L("Без регистрации, карты и месячного счёта; на этом стоят x402 и MPP", "No sign-up, card or monthly bill; x402 and MPP are built on this", "Sin registro, tarjeta ni factura mensual; x402 y MPP se basan en esto")),
  ],
  steps: [
    s("history", [], "В протоколе HTTP с 1990-х есть код 402 Payment Required — «требуется оплата». Его зарезервировали на будущее, но тридцать лет почти не использовали: не было способа платить прямо внутри запроса.", "HTTP has had the 402 Payment Required code since the 1990s. It was reserved for the future but went almost unused for thirty years: there was no way to pay inside a request.", "HTTP tiene el código 402 Payment Required desde los noventa. Se reservó para el futuro pero casi no se usó en treinta años: no había forma de pagar dentro de una petición."),
    s("request", ["r1"], "Агенты и стейблкоины дали коду 402 новую жизнь. Клиент просит ресурс.", "Agents and stablecoins gave 402 a new life. The client asks for a resource.", "Los agentes y las stablecoins dieron nueva vida al 402. El cliente pide un recurso."),
    s("terms", ["r1", "t"], "Сервер отвечает 402 и пишет, сколько, чем и кому заплатить.", "The server replies 402 and says how much, in what and to whom to pay.", "El servidor responde 402 e indica cuánto, con qué y a quién pagar."),
    s("retry", ["p"], "Клиент платит и повторяет запрос с доказательством оплаты.", "The client pays and repeats the request with proof of payment.", "El cliente paga y repite la petición con la prueba de pago."),
    s("resource", ["p", "ok"], "Сервер проверяет и отдаёт ресурс. Без регистрации, без карты, без месячного счёта. На этой идее построены x402 и MPP.", "The server checks it and returns the resource. No sign-up, no card, no monthly bill. x402 and MPP are both built on this idea.", "El servidor lo verifica y entrega el recurso. Sin registro, sin tarjeta, sin factura mensual. x402 y MPP se basan en esta idea."),
  ],
};
