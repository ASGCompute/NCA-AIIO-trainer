import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-2-1", topic: "2.1",
  title: L("MCP: хост, клиент, сервер", "MCP: host, client, server", "MCP: host, cliente, servidor"),
  cap: L("Слева «до»: каждый сервис подключали к каждому ассистенту отдельно. Справа — MCP: хост с клиентами, по одному на сервер, и серверы, которые отдают инструменты, ресурсы и промпты.",
    "Left, \"before\": every service was wired to every assistant separately. Right, MCP: a host with clients, one per server, and servers offering tools, resources and prompts.",
    "Izquierda, «antes»: cada servicio se conectaba a cada asistente por separado. Derecha, MCP: un host con clientes, uno por servidor, y servidores que ofrecen herramientas, recursos y prompts."),
  nodes: [
    n("before", "before|раньше|antes|separately|отдельно|por separado", L("Раньше", "Before", "Antes"), L("Каждый сервис — к каждому ассистенту отдельно", "Every service wired to every assistant separately", "Cada servicio conectado a cada asistente por separado")),
    n("usb", "USB|standard|стандарт|estándar|open|открыт|abierto", L("Один разъём", "One connector", "Un conector"), L("MCP — открытый стандарт, как USB-разъём (Anthropic, 2024)", "MCP is an open standard, like a USB port (Anthropic, 2024)", "MCP es un estándar abierto, como un puerto USB (Anthropic, 2024)")),
    n("host", "host|хост|Claude|ChatGPT", L("Хост", "Host", "Host"), L("Приложение, где живёт модель: Claude, ChatGPT", "The app where the model lives: Claude, ChatGPT", "La app donde vive el modelo: Claude, ChatGPT")),
    n("client", "client|клиент|cliente|connection|соединен|conexión", L("Клиенты", "Clients", "Clientes"), L("Соединения внутри хоста, по одному на сервер", "Connections inside the host, one per server", "Conexiones dentro del host, una por servidor")),
    n("server", "server|сервер|servidor|tools|инструмент|herramient|resources|ресурс|recurso|prompts|промпт", L("Серверы", "Servers", "Servidores"), L("Отдают инструменты, ресурсы и промпты; один раз описывают себя", "Offer tools, resources and prompts; describe themselves once", "Ofrecen herramientas, recursos y prompts; se describen una vez")),
  ],
  steps: [
    s("before", [], "Раньше каждый сервис подключали к каждому ассистенту отдельно — паутина проводов.", "Before, every service was wired to every assistant separately: a web of cables.", "Antes, cada servicio se conectaba a cada asistente por separado: una maraña de cables."),
    s("usb", [], "MCP (Model Context Protocol) — открытый стандарт, который делает подключение одинаковым, как USB-разъём. Его предложила Anthropic в 2024 году, сейчас его поддерживают основные ИИ-ассистенты.", "MCP (Model Context Protocol) is an open standard that makes connecting the same everywhere, like a USB port. Anthropic proposed it in 2024; the main AI assistants support it now.", "MCP (Model Context Protocol) es un estándar abierto que hace la conexión igual en todas partes, como un puerto USB. Lo propuso Anthropic en 2024 y hoy lo soportan los principales asistentes."),
    s("host", [], "В MCP три роли. Хост — приложение, где живёт модель, например Claude или ChatGPT.", "MCP has three roles. The host is the app where the model lives, such as Claude or ChatGPT.", "MCP tiene tres roles. El host es la app donde vive el modelo, como Claude o ChatGPT."),
    s("client", ["mcp"], "Клиент — соединение внутри хоста, по одному на каждый сервер.", "A client is a connection inside the host, one per server.", "Un cliente es una conexión dentro del host, una por servidor."),
    s("server", ["mcp"], "Сервер отдаёт агенту инструменты (действия), ресурсы (данные) и промпты (готовые сценарии). Он один раз описывает себя, и любой совместимый хост может им пользоваться.", "A server offers the agent tools (actions), resources (data) and prompts (ready scenarios). It describes itself once, and any compatible host can use it.", "Un servidor ofrece al agente herramientas (acciones), recursos (datos) y prompts (escenarios listos). Se describe una vez y cualquier host compatible puede usarlo."),
  ],
};
