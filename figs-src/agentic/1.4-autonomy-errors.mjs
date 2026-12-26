import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-1-4", topic: "1.4",
  title: L("Автономность и ошибки агентов", "Autonomy and agent errors", "Autonomía y errores de los agentes"),
  cap: L("Слева три уровня свободы: советует, действует с подтверждением, работает сам в рамках. Справа — типичные ошибки и правила, которые их останавливают.",
    "Left: three levels of freedom: advises, acts with confirmation, works alone within limits. Right: typical errors and the rules that stop them.",
    "Izquierda: tres niveles de libertad: aconseja, actúa con confirmación, trabaja solo dentro de límites. Derecha: errores típicos y las reglas que los frenan."),
  nodes: [
    n("advise", "advise|совет|aconseja", L("Советует", "Advises", "Aconseja"), L("Агент предлагает, действует человек", "The agent suggests, a person acts", "El agente sugiere, actúa una persona")),
    n("confirm", "confirm|подтвержд|confirma", L("Действует с подтверждением", "Acts with confirmation", "Actúa con confirmación"), L("Каждое важное действие подтверждает человек", "A person confirms every important action", "Una persona confirma cada acción importante")),
    n("auto", "autonom|автоном|сам|alone|solo|frame|рамк|límite", L("Работает сам в рамках", "Works alone within limits", "Trabaja solo dentro de límites"), L("Бюджет, список инструментов, время. Чем выше свобода, тем важнее рамки", "Budget, tool list, time. The more freedom, the more limits matter", "Presupuesto, lista de herramientas, tiempo. Cuanta más libertad, más importan los límites")),
    n("errors", "hallucin|галлюцин|alucin|loop|зацикл|bucle|overspend|перерасход|gasto|injection|инъекц", L("Ошибки агентов", "Agent errors", "Errores de agentes"), L("Галлюцинация, зацикливание, перерасход, prompt injection", "Hallucination, looping, overspending, prompt injection", "Alucinación, bucles, gasto excesivo, prompt injection")),
    n("rules", "rule|правил|regla|limit|лимит|check|провер|verifica", L("Правила", "Rules", "Reglas"), L("Лимиты, проверки и подтверждение человеком там, где цена ошибки высока", "Limits, checks and human confirmation where a mistake is costly", "Límites, verificaciones y confirmación humana donde un error sale caro")),
  ],
  steps: [
    s("advise", [], "Агенту можно дать разную свободу. На нижнем уровне он только советует, а действует человек.", "An agent can get different amounts of freedom. At the bottom it only advises and a person acts.", "A un agente se le puede dar distinta libertad. En el nivel más bajo solo aconseja y actúa una persona."),
    s("confirm", [], "Выше он действует, но каждое важное действие подтверждает человек.", "Higher up it acts, but a person confirms every important action.", "Más arriba actúa, pero una persona confirma cada acción importante."),
    s("auto", [], "На верхнем уровне агент работает сам в рамках: бюджет, разрешённые инструменты, время. Чем выше свобода, тем важнее рамки.", "At the top the agent works alone within limits: budget, allowed tools, time. The more freedom, the more the limits matter.", "En lo más alto el agente trabaja solo dentro de límites: presupuesto, herramientas permitidas, tiempo. Cuanta más libertad, más importan los límites."),
    s("errors", [], "Агенты ошибаются по-своему: выдумывают факты (галлюцинация), зацикливаются, тратят больше, чем стоила задача, или слушаются вредного текста на чужой странице (prompt injection).", "Agents make their own kinds of mistakes: they invent facts (hallucination), loop, spend more than the task was worth, or obey malicious text on someone's page (prompt injection).", "Los agentes fallan a su manera: inventan datos (alucinación), entran en bucle, gastan más de lo que valía la tarea u obedecen texto malicioso de una página ajena (prompt injection)."),
    s("rules", ["guard"], "Всё это лечат не «умной моделью», а правилами: лимиты, проверки и подтверждение человеком там, где цена ошибки высока.", "These are fixed not by a \"smarter model\" but by rules: limits, checks and human confirmation where a mistake is costly.", "Esto no se arregla con un «modelo más listo» sino con reglas: límites, verificaciones y confirmación humana donde un error sale caro."),
  ],
};
