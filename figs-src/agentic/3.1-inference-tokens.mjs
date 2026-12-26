import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-3-1", topic: "3.1",
  title: L("Инференс, токены, GPU", "Inference, tokens, GPUs", "Inferencia, tokens, GPU"),
  cap: L("Каждый шаг агента — это инференс на GPU: входные токены читаются, выходные генерируются, счёт идёт по токенам. Справа — чем больше агентов, тем больше GPU, электричества и ЦОД.",
    "Every agent step is inference on a GPU: input tokens are read, output tokens generated, and the bill counts tokens. Right: more agents mean more GPUs, power and data centres.",
    "Cada paso del agente es inferencia en una GPU: se leen tokens de entrada, se generan los de salida y la factura cuenta tokens. Derecha: más agentes significan más GPU, electricidad y centros de datos."),
  nodes: [
    n("input", "input|вход|entrada", L("Входные токены", "Input tokens", "Tokens de entrada"), L("Задача, история шагов, результаты инструментов", "The task, step history, tool results", "La tarea, el historial y los resultados de herramientas")),
    n("gpu", "GPU|inference|инференс|inferencia", L("Инференс на GPU", "Inference on a GPU", "Inferencia en GPU"), L("Модель читает вход и генерирует ответ", "The model reads the input and generates the answer", "El modelo lee la entrada y genera la respuesta")),
    n("output", "output|выход|salida", L("Выходные токены", "Output tokens", "Tokens de salida"), L("Обычно дороже входных", "Usually cost more than input tokens", "Suelen costar más que los de entrada")),
    n("bill", "bill|счёт|factura|token|токен|price|цена|precio", L("Счёт за токены", "Token bill", "Factura de tokens"), L("Длинный контекст и много кругов быстро превращаются в счёт", "Long context and many laps quickly turn into a bill", "Contexto largo y muchas vueltas se convierten pronto en factura")),
    n("demand", "demand|спрос|demanda|data centre|ЦОД|centro de datos|power|электрич|electricidad", L("Спрос на вычисления", "Compute demand", "Demanda de cómputo"), L("Больше агентов — больше GPU, электричества и ЦОД", "More agents: more GPUs, power and data centres", "Más agentes: más GPU, electricidad y centros de datos")),
  ],
  steps: [
    s("input", ["in"], "За каждым шагом агента стоит работа железа. Модель читает входные токены: задачу, историю, результаты инструментов.", "Behind every agent step is hardware at work. The model reads input tokens: the task, history, tool results.", "Detrás de cada paso del agente trabaja el hardware. El modelo lee tokens de entrada: la tarea, el historial, los resultados."),
    s("gpu", ["in"], "Когда агент «думает», модель выполняет инференс на GPU.", "When the agent \"thinks\", the model runs inference on a GPU.", "Cuando el agente «piensa», el modelo ejecuta inferencia en una GPU."),
    s("output", ["out"], "И генерирует выходные токены — они обычно дороже входных.", "And generates output tokens, which usually cost more than input ones.", "Y genera tokens de salida, que suelen costar más que los de entrada."),
    s("bill", ["out"], "Платят именно за токены. Длинный контекст и много кругов цикла быстро превращаются в счёт.", "You pay for tokens. Long context and many loop laps quickly turn into a bill.", "Se paga por tokens. El contexto largo y muchas vueltas del ciclo se convierten pronto en factura."),
    s("demand", [], "Агентная экономика — это экономика вычислений. Чем больше агентов, тем больше инференса, а значит GPU, электричества и ЦОД: агенты — главный новый потребитель вычислений.", "The agent economy is a compute economy. More agents means more inference, and so more GPUs, power and data centres: agents are the main new consumer of compute.", "La economía de agentes es una economía de cómputo. Más agentes significan más inferencia y, por tanto, más GPU, electricidad y centros de datos: los agentes son el gran nuevo consumidor de cómputo."),
  ],
};
