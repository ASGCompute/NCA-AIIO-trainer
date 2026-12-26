import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-9-3", topic: "9.3",
  title: L("Практикум: платёжный поток агента", "Practicum: an agent's payment flow", "Práctica: el flujo de pagos de un agente"),
  cap: L("Пример: агент исследователя делает 200 запросов к модели каждую ночь и собирает таблицу. Поток: пополнение по ссылке ASG Pay → работа в Agent Cloud → оплата каждого вызова (402, условия, оплата, чек) под бюджетом → утром проверка чеков и журнала.",
    "Example: a researcher's agent makes 200 model requests every night and builds a table. The flow: top-up via an ASG Pay link, work in Agent Cloud, paying each call (402, terms, payment, receipt) within a budget, and checking receipts and the log in the morning.",
    "Ejemplo: el agente de un investigador hace 200 peticiones a un modelo cada noche y arma una tabla. El flujo: recarga con un enlace de ASG Pay, trabajo en Agent Cloud, pago de cada llamada (402, condiciones, pago, recibo) dentro de un presupuesto, y revisión de recibos y bitácora por la mañana."),
  nodes: [
    n("task", "task|задач|tarea|200|night|ноч|noche|table|таблиц|tabla", L("Задача", "Task", "Tarea"), L("200 запросов к модели каждую ночь, на выходе таблица", "200 model requests every night, a table as output", "200 peticiones al modelo cada noche; sale una tabla")),
    n("topup", "top up|пополн|recarga|ASG Pay|link|ссылк|enlace", L("Пополнение", "Top-up", "Recarga"), L("Человек пополняет агента по ссылке ASG Pay", "A person tops up the agent through an ASG Pay link", "Una persona recarga al agente con un enlace de ASG Pay")),
    n("work", "Agent Cloud|Inference|Sandbox|work|работа|trabajo", L("Работа", "Work", "Trabajo"), L("Agent Cloud: Inference и Sandbox", "Agent Cloud: Inference and Sandbox", "Agent Cloud: Inference y Sandbox")),
    n("paycall", "402|quote|условия|condiciones|receipt|чек|recibo|call|вызов|llamada", L("Оплата вызова", "Paying a call", "Pago de una llamada"), L("402 → условия → оплата → чек, на каждый вызов", "402, terms, payment, receipt, for every call", "402, condiciones, pago, recibo, en cada llamada")),
    n("limits", "budget|бюджет|presupuesto|confirm|подтвержд|confirm|limit|лимит|límite", L("Бюджет и подтверждения", "Budget and approvals", "Presupuesto y aprobaciones"), L("Бюджет на ночь и на шаг; что требует подтверждения человека", "A budget per night and per step; what needs a person's approval", "Presupuesto por noche y por paso; qué requiere aprobación humana")),
    n("morning", "morning|утр|mañana|check|провер|revis|log|журнал|bitácora", L("Утренняя проверка", "Morning check", "Revisión matutina"), L("Чеки и журнал; ответ — одна схема и 5–7 предложений", "Receipts and the log; the answer is one diagram and 5–7 sentences", "Recibos y bitácora; la respuesta: un diagrama y 5–7 frases")),
  ],
  steps: [
    s("task", [], "Соберём всё в одном примере. Задача: агент исследователя каждую ночь делает 200 запросов к модели и собирает из них таблицу. Спроектируйте поток.", "Put it all together in one example. The task: a researcher's agent runs 200 model requests every night and builds a table from them. Design the flow.", "Juntemos todo en un ejemplo. La tarea: el agente de un investigador hace 200 peticiones a un modelo cada noche y arma una tabla con ellas. Diseña el flujo."),
    s("topup", ["f1"], "Кто и как пополняет агента: ссылка ASG Pay.", "Who tops up the agent and how: an ASG Pay link.", "Quién recarga al agente y cómo: un enlace de ASG Pay."),
    s("work", ["f1", "f2"], "Где он работает: Agent Cloud, сервисы Inference и Sandbox.", "Where it works: Agent Cloud, the Inference and Sandbox services.", "Dónde trabaja: Agent Cloud, los servicios Inference y Sandbox."),
    s("paycall", ["f2", "f3"], "Как он платит за каждый вызов: 402, условия, оплата, чек.", "How it pays for each call: 402, terms, payment, receipt.", "Cómo paga cada llamada: 402, condiciones, pago, recibo."),
    s("limits", ["f3"], "Какой бюджет на ночь и на шаг и что требует подтверждения человека.", "What the budget is per night and per step, and what needs a person's confirmation.", "Cuál es el presupuesto por noche y por paso, y qué requiere la confirmación de una persona."),
    s("morning", ["f4"], "Что вы проверите утром: чеки и журнал. Хороший ответ умещается в одну схему и 5–7 предложений; партнёр рассказывает то же клиенту простыми словами. Это часть B итогового теста.", "What you will check in the morning: receipts and the log. A good answer fits in one diagram and 5–7 sentences; a partner tells a client the same in plain words. This is part B of the final test.", "Qué revisarás por la mañana: recibos y bitácora. Una buena respuesta cabe en un diagrama y 5–7 frases; un socio le cuenta lo mismo a un cliente con palabras sencillas. Es la parte B del examen final."),
  ],
};
