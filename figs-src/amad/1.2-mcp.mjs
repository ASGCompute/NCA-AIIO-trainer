// 1.2 · MCP: one host app with an MCP client per server; servers expose tools, resources and prompts over JSON-RPC.
import { L, s, srv, db, docs, tokens, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a1-2", width: 620, height: 440, azimuth: 36, elevation: 32 };
export const meta = {
  id: spec.id, topic: "1.2",
  title: L("MCP: приложение и серверы", "MCP: the app and its servers", "MCP: la app y sus servidores"),
  cap: L("Слева AI-приложение (хост) с MCP-клиентами, справа три MCP-сервера. Один стандарт вместо отдельной интеграции для каждой пары.", "On the left, the AI app (host) with its MCP clients; on the right, three MCP servers. One standard instead of a custom integration for every pair.", "A la izquierda, la app de IA (host) con sus clientes MCP; a la derecha, tres servidores MCP. Un estándar en lugar de una integración por cada par."),
  nodes: [
    { id: "host", kw: "AI app|host|application", name: L("Хост", "Host", "Host"), read: L("AI-приложение или агент, в нём работает LLM", "The AI app or agent where the LLM runs", "La app o agente de IA donde corre el LLM") },
    { id: "client", kw: "client", name: L("MCP-клиенты", "MCP clients", "Clientes MCP"), read: L("По одному клиенту на каждое подключение к серверу", "One client per connection to a server", "Un cliente por cada conexión a un servidor") },
    { id: "rpc", kw: "JSON-RPC|stdio|HTTP|transport", name: L("Транспорт", "Transport", "Transporte"), read: L("Сообщения JSON-RPC · stdio локально или HTTP удалённо", "JSON-RPC messages · stdio locally or HTTP remotely", "Mensajes JSON-RPC · stdio en local o HTTP en remoto") },
    { id: "srvT", kw: "tools", name: L("Сервер: tools", "Server: tools", "Servidor: tools"), read: L("Действия, которые модель может вызвать", "Actions the model can call", "Acciones que el modelo puede llamar") },
    { id: "srvR", kw: "resources", name: L("Сервер: resources", "Server: resources", "Servidor: resources"), read: L("Данные для чтения: файлы, записи, документы", "Data to read: files, records, documents", "Datos para leer: archivos, registros, documentos") },
    { id: "srvP", kw: "prompts", name: L("Сервер: prompts", "Server: prompts", "Servidor: prompts"), read: L("Готовые шаблоны промптов", "Ready-made prompt templates", "Plantillas de prompts listas") },
  ],
  steps: [
    s("host", [], "Хост — AI-приложение или агент. Внутри работает LLM, которой нужны внешние данные и действия.", "The host is the AI app or agent. Inside it runs the LLM, which needs outside data and actions.", "El host es la app o agente de IA. Dentro corre el LLM, que necesita datos y acciones externas."),
    s("client", [], "Для каждого сервера хост создаёт MCP-клиента.", "For each server the host creates an MCP client.", "Por cada servidor, el host crea un cliente MCP."),
    s("rpc", ["rpc"], "Клиент и сервер обмениваются сообщениями JSON-RPC: по stdio на той же машине или по HTTP через сеть.", "Client and server exchange JSON-RPC messages: over stdio on the same machine or HTTP across the network.", "Cliente y servidor intercambian mensajes JSON-RPC: por stdio en la misma máquina o por HTTP en la red."),
    s("srvT", ["rpc"], "Сервер сообщает, что умеет. Tools — действия: создать тикет, отправить письмо, выполнить запрос.", "The server reports what it offers. Tools are actions: create a ticket, send an email, run a query.", "El servidor informa lo que ofrece. Tools son acciones: crear un ticket, enviar un correo, ejecutar una consulta."),
    s("srvR", [], "Resources — данные для чтения: файлы, записи CRM, документы.", "Resources are data to read: files, CRM records, documents.", "Resources son datos para leer: archivos, registros del CRM, documentos."),
    s("srvP", [], "Prompts — готовые шаблоны, которые пользователь или приложение могут выбрать.", "Prompts are ready-made templates the user or app can pick.", "Prompts son plantillas listas que el usuario o la app pueden elegir."),
    s("", ["rpc"], "Сервер пишут один раз, и им пользуется любое MCP-совместимое приложение: N + M вместо N × M интеграций.", "A server is written once and any MCP-compatible app can use it: N + M integrations instead of N × M.", "El servidor se escribe una vez y cualquier app compatible con MCP lo usa: N + M integraciones en vez de N × M."),
  ],
};
export function build(F) {
  F.base({ x: -24, y: -104, w: 236, d: 208, r: 6 }, 7);
  srv(F, "host", "host", 0, -40, 54, 80, 30, { name: "host", ports: 0, bays: 3 });
  const ys = [-28, -4, 20];
  ys.forEach((y) => F.part("client", "client", { x: 16, y, w: 20, d: 14, r: 1 }, 30, 7, { steps: 2, tone: "hi", crease: "lo", tint: "pcb", name: "client" }));
  const sy = [-90, -20, 50], ids = ["srvT", "srvR", "srvP"];
  sy.forEach((y, i) => srv(F, "srv", ids[i], 140, y, 36, 40, 26, { name: "mcp.server", ports: 2, vents: 0 }));
  F.cyl("srv", "srvT", 158, -78, 6, 26, 6, { steps: 24, tone: "hi", crease: "lo", name: "tool" });
  F.part("srv", "srvT", { x: 150, y: -66, w: 16, d: 4, r: 0.6 }, 26, 3, { steps: 1, name: "tool.handle" });
  docs(F, "srv", "srvR", 149, -14, 18, 14, 4, 26);
  tokens(F, "srv", "srvP", [[146, 58, 26], [154, 58, 26], [162, 58, 26], [150, 68, 26], [158, 68, 26]], 6, { name: "prompt.card" });
  ys.forEach((y, i) => cable(F, "w", "rpc", [26, y + 7, 37], [146, sy[i] + 30, 26], 48 - i * 3, { name: "jsonrpc", width: 1.2 }));
}
