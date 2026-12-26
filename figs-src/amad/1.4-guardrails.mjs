// 1.4 · Guardrails around an agent: input rails, the LLM, output rails, a sandbox for tools and a human for risky actions.
import { L, s, srv, chip, gate, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a1-4", width: 620, height: 440, azimuth: 36, elevation: 32 };
export const meta = {
  id: spec.id, topic: "1.4",
  title: L("Guardrails вокруг агента", "Guardrails around an agent", "Guardrails alrededor de un agente"),
  cap: L("Запрос проходит входные рельсы, LLM и выходные рельсы. Инструменты работают в песочнице, а рискованные действия подтверждает человек.", "A request passes the input rails, the LLM and the output rails. Tools run in a sandbox, and a person approves risky actions.", "La petición pasa los rails de entrada, el LLM y los rails de salida. Las herramientas corren en un sandbox y una persona aprueba las acciones riesgosas."),
  nodes: [
    { id: "user", kw: "user|request", name: L("Запрос", "Request", "Petición"), read: L("Сообщение пользователя или данные извне", "A user message or outside data", "Un mensaje del usuario o datos externos") },
    { id: "inrail", kw: "input rail|jailbreak|prompt injection|topic", name: L("Входные рельсы", "Input rails", "Rails de entrada"), read: L("Jailbreak, prompt injection, запретные темы", "Jailbreaks, prompt injection, off-topic requests", "Jailbreaks, prompt injection, temas prohibidos") },
    { id: "llm", kw: "LLM|model", name: L("LLM", "LLM", "LLM"), read: L("Отвечает в рамках диалоговых рельсов (Colang)", "Answers within the dialog rails (Colang)", "Responde dentro de los rails de diálogo (Colang)") },
    { id: "outrail", kw: "output rail|content safety|PII|filter", name: L("Выходные рельсы", "Output rails", "Rails de salida"), read: L("Безопасность контента, PII, проверка фактов", "Content safety, PII, fact checks", "Seguridad del contenido, PII, verificación de hechos") },
    { id: "box", kw: "sandbox|OpenShell|execution", name: L("Песочница", "Sandbox", "Sandbox"), read: L("Инструменты видят только разрешённые файлы и сеть", "Tools see only allowed files and network", "Las herramientas solo ven archivos y red permitidos") },
    { id: "hitl", kw: "human|approval|HITL|threshold", name: L("Человек (HITL)", "Human (HITL)", "Humano (HITL)"), read: L("Подтверждает необратимые и дорогие действия", "Approves irreversible and costly actions", "Aprueba acciones irreversibles y costosas") },
  ],
  steps: [
    s("user", ["user"], "Запрос приходит от пользователя или из документа, который читает агент.", "A request arrives from a user or from a document the agent reads.", "La petición llega de un usuario o de un documento que lee el agente."),
    s("inrail", ["inrail"], "Входные рельсы NeMo Guardrails ловят jailbreak, prompt injection и темы вне разрешённых.", "NeMo Guardrails input rails catch jailbreaks, prompt injection and off-topic requests.", "Los rails de entrada de NeMo Guardrails detectan jailbreaks, prompt injection y temas no permitidos."),
    s("llm", [], "LLM отвечает, а диалоговые рельсы держат разговор в заданном сценарии.", "The LLM answers, and dialog rails keep the conversation on script.", "El LLM responde y los rails de diálogo mantienen la conversación en el guion."),
    s("box", ["box"], "Если нужен инструмент, он выполняется в песочнице: обманутый агент не выйдет за её пределы.", "If a tool is needed, it runs in a sandbox: a tricked agent cannot get out of it.", "Si hace falta una herramienta, corre en un sandbox: un agente engañado no puede salir de él."),
    s("hitl", ["hitl"], "Рискованное действие, например возврат выше порога, ждёт подтверждения человека.", "A risky action, such as a refund above a threshold, waits for a person to approve it.", "Una acción riesgosa, como un reembolso sobre un umbral, espera la aprobación de una persona."),
    s("outrail", ["outrail"], "Выходные рельсы проверяют ответ: безопасность контента, PII, факты по источникам.", "Output rails check the answer: content safety, PII, facts against sources.", "Los rails de salida revisan la respuesta: seguridad, PII, hechos frente a las fuentes."),
  ],
};
export function build(F) {
  F.base({ x: -24, y: -104, w: 252, d: 208, r: 6 }, 7);
  srv(F, "user", "user", 0, 10, 26, 34, 18, { name: "terminal", ports: 0, bays: 0, vents: 0 });
  F.part("user", "user", { x: 4, y: 14, w: 4, d: 26, r: 0.6 }, 18, 16, { steps: 2, tone: "hi", crease: "lo", name: "screen" });
  gate(F, "rails", "inrail", 54, 2, 50, 34, { tint: "pcb" });
  const c = chip(F, "llm", "llm", 84, 4, 46, 46, 0, { name: "llm", hbm: true });
  gate(F, "rails", "outrail", 150, 2, 50, 34, { tint: "pcb" });
  srv(F, "out", "user", 180, 10, 26, 34, 18, { name: "terminal", ports: 0, bays: 0, vents: 0 });
  F.part("out", "user", { x: 184, y: 14, w: 4, d: 26, r: 0.6 }, 18, 16, { steps: 2, tone: "hi", crease: "lo", name: "screen" });
  cable(F, "w", "inrail", [26, 27, 10], [c[0] - 6, 27, 7], 12, { name: "in" });
  cable(F, "w", "outrail", [c[0] + 6, 27, 7], [180, 27, 10], 12, { name: "out" });
  // sandbox: a tool server inside a see-through cage at the back
  const cage = { x: 70, y: -92, w: 64, d: 52, r: 2 };
  F.part("box", "box", cage, 0, 2, { steps: 2, tone: "lo", name: "cage.floor" });
  srv(F, "box", "box", 88, -80, 28, 28, 22, { z: 2, name: "tool", ports: 2 });
  for (const [x, y] of [[70, -92], [130, -92], [70, -44], [130, -44]]) F.part("box", "box", { x, y, w: 4, d: 4, r: 0.4 }, 2, 34, { steps: 1, bevel: 0, tone: "mid", name: "cage.post" });
  F.part("box", "box", cage, 36, 2, { steps: 2, tone: "lo", tint: "ghost", name: "cage.roof" });
  cable(F, "w", "box", [c[0] - 3, c[1] - 8, 7], [116, -66, 14], 14, { name: "exec" });
  srv(F, "hitl", "hitl", 170, -80, 24, 30, 16, { name: "approver", ports: 0, bays: 0, vents: 0 });
  F.part("hitl", "hitl", { x: 174, y: -76, w: 4, d: 22, r: 0.6 }, 16, 14, { steps: 2, tone: "hi", crease: "lo", name: "screen" });
  F.wire("w", "hitl", [[c[0] + 3, c[1] - 8, 7], [c[0] + 3, c[1] - 8, 44], [c[0] + 3, -65, 44], [200, -65, 44], [200, -65, 9], [194, -65, 9]], { name: "approve", tone: "faint", width: 1 });
}
