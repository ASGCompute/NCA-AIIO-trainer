import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-3-3", topic: "3.3",
  title: L("Бюджеты, идемпотентность, наблюдаемость", "Budgets, idempotency, observability", "Presupuestos, idempotencia, observabilidad"),
  cap: L("Слева — потолок трат и время жизни задачи. В центре — повтор запроса с тем же ключом не списывает деньги второй раз. Справа — журнал и чеки по каждому шагу.",
    "Left: a spending ceiling and the task's time to live. Centre: a retry with the same key doesn't charge twice. Right: a log and receipts for every step.",
    "Izquierda: un techo de gasto y el tiempo de vida de la tarea. Centro: un reintento con la misma clave no cobra dos veces. Derecha: un registro y recibos de cada paso."),
  nodes: [
    n("budget", "budget|бюджет|presupuesto|ceiling|потол|techo", L("Бюджет", "Budget", "Presupuesto"), L("Потолок трат на задачу и на шаг: дошёл — остановка", "A spending ceiling per task and per step: hit it, stop", "Un techo de gasto por tarea y por paso: al llegar, se para")),
    n("ttl", "TTL|time to live|время жизни|tiempo de vida", L("Время жизни (TTL)", "Time to live (TTL)", "Tiempo de vida (TTL)"), L("Сколько задача может длиться", "How long a task may run", "Cuánto puede durar una tarea")),
    n("retry", "retry|повтор|reintento|network|сбой|fallo", L("Повтор после сбоя", "Retry after a failure", "Reintento tras un fallo"), L("Сеть оборвалась — агент повторяет запрос", "The network dropped; the agent repeats the request", "La red se cortó; el agente repite la petición")),
    n("idem", "idempot|ключ|key|clave", L("Ключ идемпотентности", "Idempotency key", "Clave de idempotencia"), L("Тот же ключ — сервис возвращает прежний результат без второго списания", "Same key: the service returns the earlier result without charging again", "Misma clave: el servicio devuelve el resultado anterior sin cobrar otra vez")),
    n("observe", "log|журнал|registro|trace|трассир|traza|receipt|чек|recibo|observab", L("Наблюдаемость", "Observability", "Observabilidad"), L("Журналы, трассировки и чеки: что сделал, сколько потратил, почему", "Logs, traces and receipts: what it did, how much it spent, why", "Registros, trazas y recibos: qué hizo, cuánto gastó y por qué")),
  ],
  steps: [
    s("budget", [], "Агент, который тратит деньги, должен работать в рамках. Бюджет задаёт потолок трат на задачу и на шаг: дошёл до потолка — остановка.", "An agent that spends money must work within limits. The budget sets a spending ceiling per task and per step: reach it and it stops.", "Un agente que gasta dinero debe trabajar con límites. El presupuesto fija un techo por tarea y por paso: al alcanzarlo, se para."),
    s("ttl", [], "Время жизни (TTL) ограничивает, сколько задача может длиться. Так один зациклившийся агент не опустошит счёт.", "Time to live (TTL) limits how long a task can run. So one looping agent can't drain the account.", "El tiempo de vida (TTL) limita cuánto puede durar una tarea. Así un agente en bucle no vacía la cuenta."),
    s("retry", ["try"], "Агент повторяет запрос после сбоя сети.", "The agent repeats a request after a network failure.", "El agente repite una petición tras un fallo de red."),
    s("idem", ["try", "same"], "Он шлёт тот же ключ идемпотентности, сервис понимает, что это повтор, и возвращает прежний результат, не списывая деньги второй раз.", "It sends the same idempotency key; the service sees it's a repeat and returns the earlier result without charging a second time.", "Envía la misma clave de idempotencia; el servicio ve que es un reintento y devuelve el resultado anterior sin cobrar otra vez."),
    s("observe", [], "Наблюдаемость — журналы, трассировки и чеки по каждому шагу — позволяет потом точно понять, что агент сделал, сколько потратил и почему.", "Observability (logs, traces and receipts for every step) lets you see later exactly what the agent did, how much it spent and why.", "La observabilidad (registros, trazas y recibos de cada paso) permite ver después qué hizo el agente, cuánto gastó y por qué."),
  ],
};
