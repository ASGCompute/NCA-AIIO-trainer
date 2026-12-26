// 4.1 · Prompt engineering: a prompt assembled from layers (system prompt, few-shot examples, the question), chain-of-thought steps, a temperature dial, guided decoding into a JSON schema, and versioned prompts with regression tests.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a4-1", topic: "4.1",
  title: L("Промпт-инжиниринг", "Prompt engineering", "Ingeniería de prompts"),
  cap: L("Промпт собирают из слоёв: системные правила, примеры, вопрос. Рассуждение по шагам, низкая температура и JSON-схема делают ответ точнее, а версии промптов проверяют тестами.", "A prompt is built from layers: system rules, examples, the question. Step-by-step reasoning, low temperature and a JSON schema make answers more reliable, and prompt versions are regression-tested.", "El prompt se arma por capas: reglas de sistema, ejemplos y la pregunta. Razonar paso a paso, baja temperatura y un esquema JSON hacen la respuesta más fiable, y las versiones del prompt se prueban."),
  nodes: [
    n("sys", "system prompt|role|rules|format|системн", L("Системный промпт", "System prompt", "Prompt de sistema"), L("Роль, правила и формат ответа", "Role, rules and answer format", "Rol, reglas y formato de respuesta")),
    n("few", "few-shot|example|пример", L("Few-shot", "Few-shot", "Few-shot"), L("Несколько разобранных примеров прямо в промпте", "A few worked examples right in the prompt", "Unos ejemplos resueltos en el propio prompt")),
    n("cot", "chain-of-thought|step by step|reasoning|рассужд", L("Chain-of-thought", "Chain-of-thought", "Chain-of-thought"), L("Промежуточные шаги перед ответом", "Intermediate steps before the answer", "Pasos intermedios antes de la respuesta")),
    n("temp", "temperature|top-p|sampling|deterministic|температур", L("Температура", "Temperature", "Temperatura"), L("Ниже — ответы стабильнее и точнее", "Lower means steadier, more focused answers", "Más baja, respuestas más estables y precisas")),
    n("guided", "guided decoding|JSON schema|structured output|схем", L("Guided decoding", "Guided decoding", "Guided decoding"), L("Вывод строго по JSON-схеме", "Output strictly follows a JSON schema", "La salida sigue estrictamente un esquema JSON")),
    n("ver", "version|regression|eval set|верси", L("Версии и тесты", "Versions and tests", "Versiones y pruebas"), L("Промпт в git и прогон на наборе оценки", "Prompt in git and a run on an eval set", "El prompt en git y una pasada por un conjunto de evaluación")),
  ],
  steps: [
    s("sys", ["build"], "Системный промпт задаёт роль модели, правила и формат ответа.", "The system prompt sets the model's role, rules and answer format.", "El prompt de sistema fija el rol del modelo, las reglas y el formato de la respuesta."),
    s("few", ["build"], "Few-shot: в промпт кладут несколько разобранных примеров задачи.", "Few-shot: a few worked examples of the task go into the prompt.", "Few-shot: se ponen en el prompt unos ejemplos resueltos de la tarea."),
    s("cot", ["cot"], "Chain-of-thought: модель сначала проходит промежуточные шаги, а потом отвечает. Это помогает в математике и логике.", "Chain-of-thought: the model works through intermediate steps, then answers. It helps with math and logic.", "Chain-of-thought: el modelo recorre pasos intermedios y luego responde. Ayuda en matemáticas y lógica."),
    s("temp", [], "Низкая температура делает ответы стабильнее и точнее, высокая — разнообразнее.", "A low temperature makes answers steadier and more focused; a high one makes them more varied.", "Una temperatura baja hace las respuestas más estables y precisas; una alta, más variadas."),
    s("guided", ["json"], "Нужен чистый JSON без лишнего текста — guided decoding по JSON-схеме надёжнее любых просьб в промпте.", "You need clean JSON with no extra prose: guided decoding with a JSON schema is more reliable than any request in the prompt.", "Hace falta JSON limpio sin texto extra: el guided decoding con un esquema JSON es más fiable que cualquier petición en el prompt."),
    s("ver", [], "Промпты версионируют и прогоняют регрессионные тесты на фиксированном наборе оценки — так изменения не ломают продукт незаметно.", "Prompts are versioned and regression-tested on a fixed eval set, so changes don't silently break the product.", "Los prompts se versionan y se prueban con un conjunto de evaluación fijo, así los cambios no rompen el producto sin avisar."),
  ],
};
