// 1.1 · An agent at work: the LLM thinks, calls tools, reads what comes back, keeps memory, and the harness runs the loop.
import { L, s, srv, db, chip, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a1-1", width: 620, height: 440, azimuth: 36, elevation: 32 };
export const meta = {
  id: spec.id, topic: "1.1",
  title: L("Агент в цикле ReAct", "An agent in the ReAct loop", "Un agente en el bucle ReAct"),
  cap: L("В центре LLM. Слева инструменты, справа память, впереди пользователь. Платформа под всем — harness: он крутит цикл и следит за лимитами.", "The LLM sits in the middle. Tools on the left, memory on the right, the user in front. The platform under it all is the harness: it runs the loop and enforces limits.", "En el centro, el LLM. A la izquierda, las herramientas; a la derecha, la memoria; delante, el usuario. La plataforma debajo es el harness: mueve el bucle y vigila los límites."),
  nodes: [
    { id: "user", kw: "user|goal|request", name: L("Пользователь", "User", "Usuario"), read: L("Ставит цель и получает итоговый ответ", "Sets the goal and gets the final answer", "Fija la meta y recibe la respuesta final") },
    { id: "llm", kw: "Thought|reason|plan|LLM", name: L("LLM: Thought", "LLM: Thought", "LLM: Thought"), read: L("Рассуждает и выбирает следующий шаг или даёт ответ", "Reasons and picks the next step, or answers", "Razona y elige el siguiente paso o responde") },
    { id: "act", kw: "Action|tool call|function call|calls tools", name: L("Action: вызов инструмента", "Action: tool call", "Action: llamada a herramienta"), read: L("Модель выдаёт JSON-вызов, harness исполняет его", "The model emits a JSON call; the harness runs it", "El modelo emite una llamada JSON; el harness la ejecuta") },
    { id: "tools", kw: "tool|API|search|database", name: L("Инструменты", "Tools", "Herramientas"), read: L("Поиск, база данных, внешний API", "Search, a database, an external API", "Búsqueda, base de datos, API externa") },
    { id: "obs", kw: "Observation|result", name: L("Observation", "Observation", "Observation"), read: L("Результат инструмента возвращается в контекст", "The tool result goes back into the context", "El resultado de la herramienta vuelve al contexto") },
    { id: "mem", kw: "memory|long-term|vector", name: L("Память", "Memory", "Memoria"), read: L("Краткосрочная — контекст; долгосрочная — внешнее хранилище", "Short-term is the context; long-term is an external store", "Corto plazo: el contexto; largo plazo: un almacén externo") },
    { id: "harness", kw: "harness|runtime|limit|loop", name: L("Harness", "Harness", "Harness"), read: L("Крутит цикл, хранит состояние, лимит шагов и токенов", "Runs the loop, keeps state, caps steps and tokens", "Mueve el bucle, guarda el estado, limita pasos y tokens") },
  ],
  steps: [
    s("user", ["user"], "Пользователь ставит цель: «найди заказ и оформи возврат».", "The user sets a goal: \"find the order and issue a refund\".", "El usuario fija una meta: «busca el pedido y haz la devolución»."),
    s("llm", [], "Thought: LLM рассуждает, чего не хватает, и решает вызвать инструмент.", "Thought: the LLM reasons about what is missing and decides to call a tool.", "Thought: el LLM razona qué falta y decide llamar a una herramienta."),
    s("act", ["act"], "Action: модель выдаёт JSON-вызов с аргументами. Исполняет его harness, а не сама модель.", "Action: the model emits a JSON call with arguments. The harness runs it, not the model.", "Action: el modelo emite una llamada JSON con argumentos. La ejecuta el harness, no el modelo."),
    s("obs", ["obs"], "Observation: результат инструмента возвращается в контекст модели.", "Observation: the tool result goes back into the model's context.", "Observation: el resultado vuelve al contexto del modelo."),
    s("mem", ["mem"], "Важное сохраняется в память, чтобы не держать всё в контексте.", "Important facts go to memory so the context stays small.", "Lo importante va a la memoria para que el contexto siga pequeño."),
    s("harness", [], "Цикл Thought → Action → Observation повторяется. Harness ограничивает число шагов и токенов.", "The Thought → Action → Observation loop repeats. The harness caps steps and tokens.", "El bucle Thought → Action → Observation se repite. El harness limita pasos y tokens."),
    s("user", ["user"], "Когда цели достигнуты, LLM пишет финальный ответ пользователю.", "When the goal is met, the LLM writes the final answer to the user.", "Cuando se cumple la meta, el LLM escribe la respuesta final al usuario."),
  ],
};
export function build(F) {
  F.base({ x: -24, y: -104, w: 252, d: 208, r: 6 }, 7);
  F.part("tray", "harness", { x: -10, y: -92, w: 224, d: 184, r: 4 }, 0, 3, { steps: 2, tone: "lo", name: "harness.tray" }, F.grid({ x: -10, y: -92, w: 224, d: 184 }, 3, 16));
  const c = chip(F, "llm", "llm", 80, -26, 52, 52, 3, { name: "llm", hbm: true });
  const tool = [];
  tool.push(srv(F, "tools", "tools", 0, -80, 30, 30, 24, { z: 3, name: "search" }));
  const d = db(F, "tools", "tools", 15, 2, 12, 3, 3, { name: "tooldb" });
  tool.push([27, 2, 13]);
  tool.push(srv(F, "tools", "tools", 0, 50, 30, 30, 24, { z: 3, name: "api" }));
  const top = [c[0], c[1], c[2]];
  tool.forEach((t, i) => {
    const y = t[1];
    cable(F, "w", "act", [c[0] - 10, c[1] - 4 + i * 4, 10], [t[0] + 1, y - 3, t[2]], 30 + i * 2, { name: "action" });
    cable(F, "w", "obs", [t[0] + 1, y + 3, t[2] - 3], [c[0] - 7, c[1] - 2 + i * 4, 10], 22 + i * 2, { name: "observation" });
  });
  db(F, "mem", "mem", 182, -52, 14, 3, 4, { name: "memory" });
  cable(F, "w", "mem", [c[0] + 12, c[1] - 6, 10], [182, -52, 31], 40, { name: "memory.link" });
  const u = srv(F, "user", "user", 170, 40, 26, 34, 16, { z: 3, name: "terminal", ports: 0, bays: 0, vents: 0 });
  F.part("user", "user", { x: 176, y: 44, w: 4, d: 26, r: 0.6 }, 19, 18, { steps: 2, tone: "hi", crease: "lo", name: "screen" });
  cable(F, "w", "user", [c[0] + 12, c[1] + 8, 10], [172, 57, 19], 26, { name: "answer" });
}
