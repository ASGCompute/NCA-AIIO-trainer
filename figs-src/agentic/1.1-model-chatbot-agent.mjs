import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-1-1", topic: "1.1",
  title: L("Модель, чат-бот, агент", "Model, chatbot, agent", "Modelo, chatbot, agente"),
  cap: L("Слева направо: модель только предсказывает текст, чат-бот отвечает в окне переписки, агент сам вызывает инструменты и меняет что-то в мире.",
    "Left to right: a model only predicts text, a chatbot answers in a chat window, an agent calls tools itself and changes something in the world.",
    "De izquierda a derecha: un modelo solo predice texto, un chatbot responde en una ventana de chat y un agente llama herramientas y cambia algo en el mundo."),
  nodes: [
    n("llm", "LLM|модел|model|modelo|predict|предсказ|predic", L("Модель (LLM)", "Model (LLM)", "Modelo (LLM)"), L("По тексту на входе предсказывает продолжение", "Predicts how the input text continues", "Predice cómo continúa el texto de entrada")),
    n("chatbot", "chatbot|чат-бот|chat", L("Чат-бот", "Chatbot", "Chatbot"), L("Модель плюс окно переписки: спросили — ответил", "A model plus a chat window: asked, answered", "Un modelo más una ventana de chat: se pregunta y responde")),
    n("agent", "agent|агент|agente|goal|цель|objetivo", L("Агент", "Agent", "Agente"), L("Модель с целью и инструментами: сама делает шаги", "A model with a goal and tools: takes the steps itself", "Un modelo con un objetivo y herramientas: da los pasos solo")),
    n("tools", "tool|инструмент|herramient|search|поиск|búsqueda|code|код|código|mail|почт|correo|pay|оплат|pago", L("Инструменты", "Tools", "Herramientas"), L("Поиск, код, почта, база данных, оплата", "Search, code, email, database, payment", "Búsqueda, código, correo, base de datos, pago")),
    n("world", "world|мир|mundo|action|действ|acción|result|результат|resultado", L("Результат в мире", "Result in the world", "Resultado en el mundo"), L("Заказ, письмо, запущенная задача", "An order, an email, a running job", "Un pedido, un correo, una tarea en marcha")),
  ],
  steps: [
    s("llm", [], "Языковая модель умеет одно: по тексту на входе предсказать продолжение. Сама по себе она ничего в мире не меняет.", "A language model does one thing: predicts how the input text continues. On its own it changes nothing in the world.", "Un modelo de lenguaje hace una cosa: predice cómo continúa el texto de entrada. Por sí solo no cambia nada en el mundo."),
    s("chatbot", ["chat"], "Чат-бот — это модель плюс окно переписки: человек спрашивает, модель отвечает, и на этом всё.", "A chatbot is a model plus a chat window: a person asks, the model answers, and that's it.", "Un chatbot es un modelo más una ventana de chat: una persona pregunta, el modelo responde y ya está."),
    s("agent", [], "ИИ-агент — это модель, которой дали цель и руки.", "An AI agent is a model that has been given a goal and hands.", "Un agente de IA es un modelo al que se le dan un objetivo y manos."),
    s("tools", ["call"], "Руки — это инструменты: поиск, код, почта, база данных, оплата. Агент сам решает, какой вызвать, и смотрит на результат.", "The hands are tools: search, code, email, database, payment. The agent decides which one to call and looks at the result.", "Las manos son herramientas: búsqueda, código, correo, base de datos, pago. El agente decide cuál llamar y mira el resultado."),
    s("world", ["call", "act"], "Разница простая: чат-бот отвечает, агент делает — заказывает, отправляет, запускает.", "The difference is simple: a chatbot answers, an agent does: orders, sends, runs.", "La diferencia es simple: el chatbot responde, el agente hace: pide, envía, ejecuta."),
  ],
};
