// 7.4 · First meeting and getting started: discovery questions → Optify estimate → hand-off with notes → short call with the team → written proposal; handling "tell me the price now".
import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "asgf-7-4", topic: "7.4",
  title: L("Первая встреча и старт", "First meeting and getting started", "Primera reunión y arranque"),
  cap: L("Путь слева направо: встреча-discovery, оценка в Optify, передача команде, короткий звонок и письменное предложение. Спереди — что делать, если клиент требует цену сразу. Схема-объяснение.",
    "The path from left to right: the discovery meeting, an Optify estimate, the hand-off to the team, a short call and a written proposal. Front: what to do when a client wants a price right away. An explainer diagram.",
    "El camino de izquierda a derecha: la reunión de discovery, una estimación en Optify, el traspaso al equipo, una llamada corta y una propuesta escrita. Al frente, qué hacer si el cliente pide un precio de inmediato. Esquema explicativo."),
  nodes: [
    n("discovery", "discovery|встреч|reunión|question|вопрос|pregunta|task|задач|tarea|training|обучен|inference|инференс", L("Discovery", "Discovery", "Discovery"), L("Выяснить задачу: обучение или инференс, модель, сколько GPU, срок, старт, ограничения", "Find out the job: training or inference, model, how many GPUs, term, start, constraints", "Averiguar la tarea: entrenamiento o inferencia, modelo, cuántas GPU, plazo, inicio, restricciones")),
    n("optify", "Optify|estimate|оцен|estimación|calculator|калькулятор", L("Оценка в Optify", "Optify estimate", "Estimación en Optify"), L("Если клиент не знает, сколько GPU нужно, модель оценивают в Optify", "If the client doesn't know how many GPUs are needed, size the model in Optify", "Si el cliente no sabe cuántas GPU necesita, se estima el modelo en Optify")),
    n("handoff", "hand off|переда|traspaso|notes|заметк|notas|team|команд|equipo", L("Передача команде", "Hand-off to the team", "Traspaso al equipo"), L("Запрос уходит команде вместе с заметками партнёра", "The request goes to the team together with the partner's notes", "La solicitud va al equipo junto con las notas del socio")),
    n("call", "call|звонок|llamada|asgcompute.com|meeting|созвон", L("Короткий звонок", "Short call", "Llamada corta"), L("Следующий шаг — короткий звонок с командой через asgcompute.com", "The next step is a short call with the team via asgcompute.com", "El siguiente paso es una llamada corta con el equipo vía asgcompute.com")),
    n("proposal", "proposal|предложен|propuesta|written|письмен|escrit|offer|оффер|oferta", L("Письменное предложение", "Written proposal", "Propuesta escrita"), L("По итогам команда готовит письменное предложение", "After the call the team prepares a written proposal", "Tras la llamada el equipo prepara una propuesta escrita")),
    n("pressure", "price now|цену сейчас|precio ahora|pressure|давит|presión|benchmark|ориентир|referencia|median|медиан|mediana", L("«Скажите цену сейчас»", "\"Tell me the price now\"", "«Dígame el precio ya»"), L("Дать публичный рыночный ориентир (медианы GPU-часа) и пообещать точное предложение от команды, но не называть цену от себя", "Give a public market benchmark (GPU-hour medians) and promise an exact offer from the team, but don't name a price yourself", "Dar una referencia pública de mercado (medianas de la hora-GPU) y prometer una oferta exacta del equipo, sin dar un precio propio")),
  ],
  steps: [
    s("discovery", ["path"], "Первая встреча с клиентом — это discovery: выяснить задачу, а не продавать железо. Обучение или инференс, какая модель, сколько GPU, на какой срок, когда старт и какие ограничения: бюджет, площадка, данные.",
      "The first client meeting is discovery: find out the job, don't sell hardware. Training or inference, which model, how many GPUs, for how long, when to start and what constraints: budget, site, data.",
      "La primera reunión con el cliente es discovery: averiguar la tarea, no vender hardware. Entrenamiento o inferencia, qué modelo, cuántas GPU, por cuánto tiempo, cuándo empezar y qué restricciones: presupuesto, sitio, datos."),
    s("optify", ["path"], "Если клиент сам не знает, сколько GPU нужно, модель можно сразу оценить в Optify.",
      "If the client doesn't know how many GPUs are needed, the model can be sized in Optify right away.",
      "Si el cliente no sabe cuántas GPU necesita, el modelo se puede estimar en Optify de inmediato."),
    s("handoff", ["path"], "Дальше партнёр передаёт запрос команде вместе со своими заметками.",
      "Next, the partner hands the request to the team together with their notes.",
      "Después, el socio pasa la solicitud al equipo junto con sus notas."),
    s("call", ["path"], "Следующий шаг — короткий звонок с командой через asgcompute.com.",
      "The next step is a short call with the team via asgcompute.com.",
      "El siguiente paso es una llamada corta con el equipo vía asgcompute.com."),
    s("proposal", ["path"], "По итогам команда готовит письменное предложение.",
      "After it, the team prepares a written proposal.",
      "Después, el equipo prepara una propuesta escrita."),
    s("pressure", [], "Если клиент давит «скажите цену прямо сейчас», можно дать публичный рыночный ориентир, например медианы GPU-часа, и пообещать точное предложение от команды — но не называть цену от себя.",
      "If the client pushes \"tell me the price right now\", give a public market benchmark, such as GPU-hour medians, and promise an exact offer from the team, but don't name a price yourself.",
      "Si el cliente presiona «dígame el precio ya», se puede dar una referencia pública de mercado, como las medianas de la hora-GPU, y prometer una oferta exacta del equipo, pero sin dar un precio propio."),
  ],
};
