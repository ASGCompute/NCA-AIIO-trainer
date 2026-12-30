// 1.5 · Evaluating agents: benchmark tasks, production metrics, step tracing, an LLM judge with a rubric, and NeMo Agent Toolkit profiling.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a1-5", topic: "1.5",
  title: L("Оценка агентов и инструменты NVIDIA", "Agent evaluation and NVIDIA tools", "Evaluación de agentes y herramientas de NVIDIA"),
  cap: L("Агента гоняют на задачах, меряют успех, шаги, задержку и цену, трассируют каждый шаг, а свободные ответы оценивает LLM-судья.", "The agent runs test tasks; success, steps, latency and cost are measured, every step is traced, and an LLM judge grades open answers.", "El agente ejecuta tareas de prueba; se miden éxito, pasos, latencia y coste, se traza cada paso y un juez LLM califica las respuestas abiertas."),
  nodes: [
    n("bench", "benchmark|scenario|end-to-end|task suite|бенчмарк|сценари", L("Тестовые задачи", "Test tasks", "Tareas de prueba"), L("Сквозные многошаговые задачи: бенчмарки плюс свои сценарии", "End-to-end multi-step tasks: benchmarks plus your own scenarios", "Tareas de varios pasos de principio a fin: benchmarks y escenarios propios")),
    n("metrics", "task success|tool-call accuracy|latency|cost|steps|tokens|метрик|задержк", L("Метрики", "Metrics", "Métricas"), L("Успех задачи, точность вызовов, шаги, задержка, стоимость", "Task success, tool-call accuracy, steps, latency, cost", "Éxito, precisión de llamadas, pasos, latencia, coste")),
    n("trace", "trac|span|which step|трассир", L("Трассировка", "Tracing", "Trazas"), L("Каждый шаг и вызов инструмента: видно, где ошибка", "Every step and tool call: you see where it went wrong", "Cada paso y llamada: se ve dónde falló")),
    n("judge", "judge|rubric|судья|рубрик", L("LLM-судья", "LLM judge", "Juez LLM"), L("Оценивает свободные ответы по рубрике в больших объёмах", "Grades open-ended answers against a rubric at scale", "Califica respuestas abiertas con una rúbrica a gran escala")),
    n("nat", "Agent Toolkit|profil|optimiz|NemoClaw|Nemotron|профил", L("NeMo Agent Toolkit", "NeMo Agent Toolkit", "NeMo Agent Toolkit"), L("Профилирует, оценивает и оптимизирует агентов на любых фреймворках (end of life)", "Profiles, evaluates and optimizes agents across frameworks (end of life)", "Perfila, evalúa y optimiza agentes en cualquier framework (end of life)")),
  ],
  steps: [
    s("bench", ["runs"], "Агента гоняют на сквозных многошаговых задачах: публичные бенчмарки плюс свои сценарии.", "The agent runs end-to-end multi-step tasks: public benchmarks plus the team's own scenarios.", "El agente ejecuta tareas de varios pasos de principio a fin: benchmarks públicos y escenarios propios."),
    s("metrics", [], "Метрики: успех задачи, точность вызовов инструментов, число шагов, задержка, стоимость. Агент с 8 вызовами модели тратит в разы больше токенов и времени, чем один вызов.", "Metrics: task success, tool-call accuracy, steps, latency, cost. An agent with 8 model calls per task costs several times the tokens and latency of a single call.", "Métricas: éxito de la tarea, precisión de las llamadas, pasos, latencia y coste. Un agente con 8 llamadas al modelo gasta varias veces más tokens y tiempo que una sola llamada."),
    s("trace", ["trace"], "Трассировка каждого шага и вызова инструмента показывает, где именно агент ошибся: шаг, инструмент или найденный документ.", "Tracing every step and tool call shows exactly where the agent went wrong: which step, tool or retrieved document.", "La traza de cada paso y llamada muestra exactamente dónde falló el agente: qué paso, herramienta o documento."),
    s("judge", [], "LLM-as-a-judge оценивает свободные ответы по рубрике в больших объёмах.", "LLM-as-a-judge grades open-ended answers against a rubric, at scale.", "LLM-as-a-judge califica respuestas abiertas según una rúbrica, a gran escala."),
    s("nat", [], "NeMo Agent Toolkit (end of life) профилирует, оценивает и оптимизирует агентов на любых фреймворках. Самый медленный инструмент сначала оптимизируют или кэшируют.", "NeMo Agent Toolkit (end of life) profiles, evaluates and optimizes agents across frameworks. The slowest tool gets optimized or cached first.", "NeMo Agent Toolkit (end of life) perfila, evalúa y optimiza agentes en cualquier framework. La herramienta más lenta se optimiza o se cachea primero."),
  ],
};
