import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-4-2", topic: "4.2",
  title: L("Сервисы Agent Cloud", "Agent Cloud services", "Servicios de Agent Cloud"),
  cap: L("По публичной документации: три сервиса доступны сегодня (Inference, Sandbox, Optify VRAM), два — в планах (Serverless, GPU). Честно называть статус.",
    "Per the public docs: three services are available today (Inference, Sandbox, Optify VRAM) and two are planned (Serverless, GPU). Name the status honestly.",
    "Según la documentación pública: tres servicios disponibles hoy (Inference, Sandbox, Optify VRAM) y dos en planes (Serverless, GPU). Hay que decir el estado con honestidad."),
  nodes: [
    n("inference", "Inference|инференс|inferencia|OpenAI|LLM", L("Inference", "Inference", "Inference"), L("Ответы LLM: более сотни моделей через один OpenAI-совместимый интерфейс", "LLM answers: 100+ models through one OpenAI-compatible interface", "Respuestas de LLM: más de cien modelos con una interfaz compatible con OpenAI")),
    n("sandbox", "Sandbox|песочниц|Python|JavaScript", L("Sandbox", "Sandbox", "Sandbox"), L("Песочница для кода на Python и JavaScript", "A sandbox for Python and JavaScript code", "Un sandbox para código Python y JavaScript")),
    n("optify", "Optify|VRAM", L("Optify VRAM", "Optify VRAM", "Optify VRAM"), L("Сколько видеопамяти нужно модели — как калькулятор Optify", "How much video memory a model needs, like the Optify calculator", "Cuánta memoria de vídeo necesita un modelo, como la calculadora Optify")),
    n("planned", "Serverless|GPU|planned|в планах|en planes", L("В планах", "Planned", "En planes"), L("Serverless (фоновые задачи) и GPU (машины с посекундной оплатой)", "Serverless (background jobs) and GPU (machines billed by the second)", "Serverless (tareas en segundo plano) y GPU (máquinas por segundo)")),
    n("honest", "status|статус|estado|available|доступно|disponible|honest|честно|honest", L("Честный статус", "Honest status", "Estado honesto"), L("«Доступно» — только то, что работает сегодня", "\"Available\" means only what works today", "«Disponible» es solo lo que funciona hoy")),
  ],
  steps: [
    s("inference", [], "По публичной документации в Agent Cloud сейчас работают три сервиса. Inference — ответы больших языковых моделей: больше сотни моделей через один OpenAI-совместимый интерфейс.", "Per the public docs, Agent Cloud runs three services today. Inference: answers from large language models, 100+ models through one OpenAI-compatible interface.", "Según la documentación pública, Agent Cloud tiene hoy tres servicios. Inference: respuestas de grandes modelos de lenguaje, más de cien modelos con una interfaz compatible con OpenAI."),
    s("sandbox", [], "Sandbox — песочница для кода на Python и JavaScript.", "Sandbox: a sandbox for Python and JavaScript code.", "Sandbox: un sandbox para código Python y JavaScript."),
    s("optify", [], "Optify VRAM — оценка, сколько видеопамяти нужно модели, тот же расчёт, что в калькуляторе Optify на сайте.", "Optify VRAM: an estimate of how much video memory a model needs, the same maths as the Optify calculator on the website.", "Optify VRAM: una estimación de cuánta memoria de vídeo necesita un modelo, el mismo cálculo que la calculadora Optify del sitio."),
    s("planned", [], "Ещё два сервиса в планах: Serverless (фоновые задачи) и GPU (выделенные машины с посекундной оплатой).", "Two more are planned: Serverless (background jobs) and GPU (dedicated machines billed by the second).", "Otros dos están en planes: Serverless (tareas en segundo plano) y GPU (máquinas dedicadas por segundo)."),
    s("honest", [], "Говоря с клиентом, важно честно называть статус: «доступно» — только то, что работает сегодня, остальное — «в планах».", "When talking to a client, name the status honestly: \"available\" is only what works today; the rest is \"planned\".", "Al hablar con un cliente, di el estado con honestidad: «disponible» es solo lo que funciona hoy; lo demás está «en planes»."),
  ],
};
