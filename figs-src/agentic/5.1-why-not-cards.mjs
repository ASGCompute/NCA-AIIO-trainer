import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-5-1", topic: "5.1",
  title: L("Почему карты не подходят агентам", "Why cards don't fit agents", "Por qué las tarjetas no sirven a los agentes"),
  cap: L("Слева карточный платёж: человек, форма, SMS-код, комиссия съедает пару центов, деньги идут днями. Справа два пути для агентов: особые карты с лимитами человека и цифровые доллары прямо в HTTP-запросе.",
    "Left: a card payment: a person, a form, an SMS code, a fee that eats a few cents, money arriving in days. Right: two paths for agents: special cards with the person's limits, and digital dollars right inside the HTTP request.",
    "Izquierda: un pago con tarjeta: una persona, un formulario, un código SMS, una comisión que se come unos centavos y dinero que llega en días. Derecha: dos caminos para agentes: tarjetas especiales con límites de la persona y dólares digitales dentro de la petición HTTP."),
  nodes: [
    n("person", "person|человек|persona|name|имя|nombre|SMS|form|форм|formulario", L("Нужен человек", "Needs a person", "Necesita una persona"), L("Имя, адрес, телефон, код из SMS, форма и привязка карты", "Name, address, phone, SMS code, a form and a linked card", "Nombre, dirección, teléfono, código SMS, formulario y tarjeta vinculada")),
    n("fee", "fee|комисс|comisi|cents|цент|centavo", L("Комиссия", "Fee", "Comisión"), L("Платёж в пару центов невыгоден: фиксированная комиссия съедает всё", "A few-cent payment doesn't pay: the fixed fee eats it all", "Un pago de pocos centavos no sale: la comisión fija se lo come todo")),
    n("slow", "days|дни|días|settle|расчёт|liquidación", L("Деньги идут днями", "Money takes days", "El dinero tarda días"), L("Продавец получает деньги через дни", "The seller gets the money days later", "El vendedor recibe el dinero días después")),
    n("needs", "agent|агент|agente|per request|за запрос|por petición|instant|сразу|al instante", L("Что нужно агенту", "What an agent needs", "Qué necesita un agente"), L("Копейки за каждый запрос, сразу, без регистрации, в любой стране", "Cents per request, instantly, no sign-up, in any country", "Centavos por petición, al instante, sin registro, en cualquier país")),
    n("paths", "token|токен|stablecoin|стейблкоин|card|карт|tarjeta|limit|лимит|límite", L("Два пути", "Two paths", "Dos caminos"), L("Особые карты и токены с лимитами человека — или стейблкоины в HTTP-запросе", "Special cards and tokens with the person's limits, or stablecoins in the HTTP request", "Tarjetas y tokens especiales con límites de la persona, o stablecoins en la petición HTTP")),
  ],
  steps: [
    s("person", [], "Привычные платежи сделаны для людей. Чтобы платить картой, нужен человек с именем, адресом, телефоном, иногда с кодом из SMS, а для счёта в сервисе — форма и привязанная карта.", "Familiar payments are built for people. Paying by card needs a person with a name, address, phone, sometimes an SMS code; an account needs a form and a linked card.", "Los pagos habituales están hechos para personas. Pagar con tarjeta requiere una persona con nombre, dirección, teléfono y a veces un código SMS; una cuenta requiere un formulario y una tarjeta vinculada."),
    s("fee", [], "Платёж в пару центов картой невыгоден: фиксированная комиссия съедает всю сумму.", "A few-cent card payment doesn't pay off: the fixed fee eats the whole amount.", "Un pago con tarjeta de pocos centavos no compensa: la comisión fija se come todo el importe."),
    s("slow", [], "А деньги продавцу приходят через дни.", "And the seller gets the money days later.", "Y el vendedor recibe el dinero días después."),
    s("needs", ["ag"], "Агенту нужно другое: платить за каждый запрос копейки, сразу, без регистрации и в любой стране.", "An agent needs something else: pay cents per request, instantly, without sign-up, in any country.", "Un agente necesita otra cosa: pagar centavos por petición, al instante, sin registro y en cualquier país."),
    s("paths", ["ag"], "Поэтому появились два пути. Первый — особые карты и токены, привязанные к человеку и его лимитам. Второй — цифровые доллары (стейблкоины) прямо внутри HTTP-запроса.", "So two paths appeared. One: special cards and tokens tied to a person and their limits. Two: digital dollars (stablecoins) right inside the HTTP request.", "Por eso surgieron dos caminos. Uno: tarjetas y tokens especiales vinculados a una persona y sus límites. Dos: dólares digitales (stablecoins) dentro de la petición HTTP."),
  ],
};
