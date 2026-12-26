// 7.2 · Products and how they connect: the GPU infrastructure service, Optify (sizing calculator), Agent Cloud (MCP server with paid tool calls), ASG Pay (SDK for HTTP 402).
import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "asgf-7-2", topic: "7.2",
  title: L("Продукты и как они связаны", "Products and how they connect", "Productos y cómo se conectan"),
  cap: L("Слева — услуга GPU-инфраструктуры. Справа — цепочка для агентов: Optify считает, Agent Cloud продаёт, ASG Pay проводит оплату. Схема-объяснение, упрощённо.",
    "Left: the GPU infrastructure service. Right: the chain for agents: Optify sizes, Agent Cloud sells, ASG Pay moves the payment. A simplified explainer diagram.",
    "A la izquierda, el servicio de infraestructura GPU. A la derecha, la cadena para agentes: Optify calcula, Agent Cloud vende y ASG Pay cobra. Esquema explicativo simplificado."),
  nodes: [
    n("service", "service|услуг|servicio|infrastructure|инфраструктур|infraestructura|launch|запуск|operat|эксплуат", L("Услуга GPU-инфраструктуры", "GPU infrastructure service", "Servicio de infraestructura GPU"), L("Разбор задачи, подбор железа и площадки, запуск и эксплуатация", "Understanding the job, picking hardware and site, launch and operations", "Análisis de la tarea, elección de hardware y sitio, arranque y operación")),
    n("optify", "Optify|calculator|калькулятор|calculadora|VRAM|memory|памят|memoria|speed|скорост|velocidad|price|цена|precio", L("Optify", "Optify", "Optify"), L("Бесплатный калькулятор: сколько VRAM нужно модели, какая скорость и цена на разных GPU", "A free calculator: how much VRAM a model needs, and its speed and price on different GPUs", "Calculadora gratuita: cuánta VRAM necesita un modelo y su velocidad y precio en distintas GPU")),
    n("agentcloud", "Agent Cloud|MCP|tool|инструмент|herramienta|receipt|квитанц|recibo", L("Agent Cloud", "Agent Cloud", "Agent Cloud"), L("MCP-сервер: агент видит цену инструмента, платит за вызов и получает результат с квитанцией", "An MCP server: the agent sees a tool's price, pays per call and gets the result with a receipt", "Un servidor MCP: el agente ve el precio de la herramienta, paga por llamada y recibe el resultado con recibo")),
    n("pay", "ASG Pay|SDK|402|Payment Required|pay|оплат|pago", L("ASG Pay", "ASG Pay", "ASG Pay"), L("Открытый SDK: агент платит за API, когда сервис отвечает «HTTP 402 Payment Required»", "An open SDK: the agent pays for an API when the service answers \"HTTP 402 Payment Required\"", "Un SDK abierto: el agente paga una API cuando el servicio responde «HTTP 402 Payment Required»")),
  ],
  steps: [
    s("service", [], "Услуга GPU-инфраструктуры — это разбор задачи клиента, подбор железа и площадки, запуск и эксплуатация.",
      "The GPU infrastructure service means understanding the client's job, picking hardware and site, launch and operations.",
      "El servicio de infraestructura GPU es analizar la tarea del cliente, elegir hardware y sitio, arrancar y operar."),
    s("optify", ["size"], "Чтобы быстро оценить задачу, есть Optify: бесплатный калькулятор. Он показывает, сколько памяти (VRAM) нужно модели, какой будет скорость и цена на разных GPU.",
      "To size a job quickly there is Optify, a free calculator. It shows how much memory (VRAM) a model needs and what speed and price it will have on different GPUs.",
      "Para estimar una tarea rápido está Optify, una calculadora gratuita. Muestra cuánta memoria (VRAM) necesita un modelo y qué velocidad y precio tendrá en distintas GPU."),
    s("agentcloud", ["call"], "Для агентов есть Agent Cloud — MCP-сервер. Агент подключается к нему, видит цену инструмента, платит за вызов и получает результат с квитанцией.",
      "For agents there is Agent Cloud, an MCP server. The agent connects, sees a tool's price, pays for the call and gets the result with a receipt.",
      "Para agentes está Agent Cloud, un servidor MCP. El agente se conecta, ve el precio de la herramienta, paga la llamada y recibe el resultado con un recibo."),
    s("pay", ["pay"], "ASG Pay — открытый SDK, через который агент платит за API, когда сервис отвечает «HTTP 402 Payment Required».",
      "ASG Pay is an open SDK through which an agent pays for an API when the service answers \"HTTP 402 Payment Required\".",
      "ASG Pay es un SDK abierto con el que un agente paga una API cuando el servicio responde «HTTP 402 Payment Required»."),
    s("", ["size", "call", "pay"], "Вместе это цепочка: Optify считает, Agent Cloud продаёт агентам, ASG Pay проводит оплату.",
      "Together they form a chain: Optify sizes, Agent Cloud sells to agents, ASG Pay moves the payment.",
      "Juntos forman una cadena: Optify calcula, Agent Cloud vende a los agentes y ASG Pay cobra."),
  ],
};
