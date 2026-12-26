import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-1-2", topic: "1.2",
  title: L("Цикл агента", "The agent loop", "El ciclo del agente"),
  cap: L("Кольцо вокруг агента: цель, план, действие, наблюдение — и снова по кругу, пока цель не достигнута или не сработал лимит. Каждый круг стоит денег.",
    "The ring around the agent: goal, plan, action, observation, and round again until the goal is reached or a limit stops it. Every lap costs money.",
    "El anillo alrededor del agente: objetivo, plan, acción, observación y otra vuelta hasta lograr el objetivo o hasta que un límite lo pare. Cada vuelta cuesta dinero."),
  nodes: [
    n("goal", "goal|цель|objetivo", L("Цель", "Goal", "Objetivo"), L("Что нужно получить: «закажи GPU на 2 часа и запусти обучение»", "What to get: \"rent a GPU for 2 hours and start training\"", "Qué conseguir: «alquila una GPU 2 horas y lanza el entrenamiento»")),
    n("plan", "plan|план", L("План", "Plan", "Plan"), L("Какие шаги ведут к цели", "Which steps lead to the goal", "Qué pasos llevan al objetivo")),
    n("act", "action|act|действ|acción|call|вызов|llamada", L("Действие", "Action", "Acción"), L("Вызвать инструмент: проверить цены, оплатить, запустить", "Call a tool: check prices, pay, start", "Llamar una herramienta: ver precios, pagar, lanzar")),
    n("observe", "observ|наблюд|log|лог|result|результат", L("Наблюдение", "Observation", "Observación"), L("Прочитать результат и логи, при ошибке исправить", "Read the result and logs, fix on error", "Leer el resultado y los logs; corregir si hay error")),
    n("limit", "limit|лимит|límite|stop|стоп|budget|бюджет|presupuesto", L("Лимит", "Limit", "Límite"), L("Каждый круг стоит денег и времени: хороший агент вовремя останавливается", "Every lap costs money and time: a good agent stops in time", "Cada vuelta cuesta dinero y tiempo: un buen agente sabe parar a tiempo")),
  ],
  steps: [
    s("goal", ["loop"], "Любой агент работает по одному циклу. Начало — цель: что нужно получить.", "Every agent runs the same loop. It starts with a goal: what to get.", "Todo agente sigue el mismo ciclo. Empieza con un objetivo: qué conseguir."),
    s("plan", ["loop"], "План: какие шаги к этому ведут.", "Plan: which steps lead there.", "Plan: qué pasos llevan ahí."),
    s("act", ["loop"], "Действие: вызвать инструмент — например, проверить цены на GPU и оплатить.", "Action: call a tool, for example check GPU prices and pay.", "Acción: llamar una herramienta, por ejemplo ver precios de GPU y pagar."),
    s("observe", ["loop"], "Наблюдение: прочитать результат. Дальше цикл повторяется, пока агент не решит, что цель достигнута.", "Observation: read the result. Then the loop repeats until the agent decides the goal is reached.", "Observación: leer el resultado. Luego el ciclo se repite hasta que el agente decide que logró el objetivo."),
    s("limit", [], "Или пока его не остановит лимит. Каждый круг стоит денег и времени, поэтому хороший агент делает мало лишних шагов.", "Or until a limit stops it. Every lap costs money and time, so a good agent takes few extra steps.", "O hasta que un límite lo pare. Cada vuelta cuesta dinero y tiempo, así que un buen agente da pocos pasos de más."),
  ],
};
