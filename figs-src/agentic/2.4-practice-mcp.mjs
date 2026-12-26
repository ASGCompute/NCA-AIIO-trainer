import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-2-4", topic: "2.4",
  title: L("Практика: MCP ASG Academy", "Practice: the ASG Academy MCP", "Práctica: el MCP de ASG Academy"),
  cap: L("Путь подключения: экран «ИИ-репетитор» в приложении, кнопка ассистента, сервер ASG Academy описывает свои инструменты, ассистент сам вызывает урок и вопросы.",
    "The connection path: the \"AI tutor\" screen in the app, the assistant button, the ASG Academy server describes its tools, the assistant calls the lesson and questions itself.",
    "El camino de conexión: la pantalla «Tutor IA» en la app, el botón del asistente, el servidor de ASG Academy describe sus herramientas y el asistente llama la lección y las preguntas."),
  nodes: [
    n("app", "tutor|репетитор|app|приложен|aplicación|screen|экран|pantalla", L("Экран «ИИ-репетитор»", "\"AI tutor\" screen", "Pantalla «Tutor IA»"), L("Открыть экран и нажать кнопку своего ассистента", "Open the screen and tap your assistant's button", "Abrir la pantalla y pulsar el botón de tu asistente")),
    n("assistant", "assistant|ассистент|asistente|Claude|ChatGPT|teach me|учи меня|enséñame", L("Ассистент", "Assistant", "Asistente"), L("После подключения сказать «учи меня»", "After connecting, say \"teach me\"", "Tras conectar, decir «enséñame»")),
    n("server", "server|сервер|servidor|ASG Academy|MCP", L("Сервер ASG Academy", "ASG Academy server", "Servidor de ASG Academy"), L("Сам описывает себя: список инструментов и их описания", "Describes itself: the list of tools and their descriptions", "Se describe solo: la lista de herramientas y sus descripciones")),
    n("tools", "tool|инструмент|herramient|lesson|урок|lección|quiz|вопрос|pregunta", L("Инструменты курса", "Course tools", "Herramientas del curso"), L("Урок, вопросы, проверка ответа, прогресс", "Lesson, questions, answer check, progress", "Lección, preguntas, revisión de respuesta, progreso")),
    n("anywhere", "cloud|облак|nube|payment|платёж|pago|any|любой|cualquier", L("Так же везде", "Same everywhere", "Igual en todas partes"), L("Так же агент подключается к облаку и платёжным сервисам", "An agent connects to a cloud or payment service the same way", "Un agente se conecta igual a una nube o a un servicio de pago")),
  ],
  steps: [
    s("app", ["path"], "Лучший способ понять MCP — подключить его самому. Откройте экран «ИИ-репетитор» и нажмите кнопку своего ассистента.", "The best way to understand MCP is to connect one yourself. Open the \"AI tutor\" screen and tap your assistant's button.", "La mejor forma de entender MCP es conectarlo tú mismo. Abre la pantalla «Tutor IA» y pulsa el botón de tu asistente."),
    s("assistant", ["path"], "После подключения скажите ассистенту «учи меня».", "After connecting, tell the assistant \"teach me\".", "Tras conectar, dile al asistente «enséñame»."),
    s("server", ["path", "list"], "Длинные инструкции не нужны: ассистент сам узнаёт у сервера список инструментов и их описания.", "No long instructions needed: the assistant asks the server for its list of tools and their descriptions.", "No hacen falta instrucciones largas: el asistente pide al servidor la lista de herramientas y sus descripciones."),
    s("tools", ["call"], "Дальше он сам вызывает инструменты курса: показывает урок и вопросы. Сервер описывает себя, а агент решает, что вызвать.", "Then it calls the course tools itself: shows the lesson and questions. The server describes itself; the agent decides what to call.", "Luego llama solo las herramientas del curso: muestra la lección y las preguntas. El servidor se describe; el agente decide qué llamar."),
    s("anywhere", [], "Точно так же агент подключается к облаку, к платёжному сервису или к любому другому MCP-серверу.", "An agent connects to a cloud, a payment service or any other MCP server in exactly the same way.", "Un agente se conecta exactamente igual a una nube, a un servicio de pago o a cualquier otro servidor MCP."),
  ],
};
