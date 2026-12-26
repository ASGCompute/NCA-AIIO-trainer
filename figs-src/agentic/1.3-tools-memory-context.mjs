import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-1-3", topic: "1.3",
  title: L("Инструменты, память, контекст", "Tools, memory, context", "Herramientas, memoria, contexto"),
  cap: L("Модель пишет вызов инструмента, программа-хозяин выполняет его и возвращает результат. Контекст ограничен и платный, поэтому важное уходит в память.",
    "The model writes a tool call, the host program runs it and returns the result. Context is limited and paid for, so important things go to memory.",
    "El modelo escribe una llamada a una herramienta, el programa anfitrión la ejecuta y devuelve el resultado. El contexto es limitado y de pago, así que lo importante va a la memoria."),
  nodes: [
    n("model", "model|модел|modelo|LLM", L("Модель", "Model", "Modelo"), L("Не выполняет код сама, а пишет: «вызови get_weather(city=Москва)»", "Doesn't run code itself; it writes \"call get_weather(city=Moscow)\"", "No ejecuta código; escribe «llama get_weather(city=Moscú)»")),
    n("host", "host|хозя|anfitri|program|программ|programa|function calling|вызов функц", L("Программа-хозяин", "Host program", "Programa anfitrión"), L("Выполняет вызов и возвращает результат модели (function calling)", "Runs the call and returns the result to the model (function calling)", "Ejecuta la llamada y devuelve el resultado al modelo (function calling)")),
    n("tool", "tool|инструмент|herramient|get_weather|function|функци|función", L("Инструмент", "Tool", "Herramienta"), L("Функция с именем, описанием и параметрами", "A function with a name, a description and parameters", "Una función con nombre, descripción y parámetros")),
    n("context", "context|контекст|contexto|token|токен", L("Контекст", "Context", "Contexto"), L("Всё, что модель видит сейчас; ограничен и стоит денег за токен", "Everything the model sees now; limited and paid per token", "Todo lo que el modelo ve ahora; limitado y se paga por token")),
    n("memory", "memory|памят|memoria|notes|заметк|notas|database|база|base de datos", L("Память", "Memory", "Memoria"), L("Заметки и базы: отложить важное, достать нужное", "Notes and databases: put important things aside, fetch what's needed", "Notas y bases: guardar lo importante y sacar lo necesario")),
  ],
  steps: [
    s("model", ["req"], "Инструмент для агента — функция с именем и параметрами. Модель не выполняет код сама: она пишет «вызови get_weather с city=Москва».", "A tool is a function with a name and parameters. The model doesn't run code itself: it writes \"call get_weather with city=Moscow\".", "Una herramienta es una función con nombre y parámetros. El modelo no ejecuta código: escribe «llama get_weather con city=Moscú»."),
    s("host", ["req"], "Программа-хозяин получает этот вызов.", "The host program receives the call.", "El programa anfitrión recibe la llamada."),
    s("tool", ["req", "res"], "Она выполняет функцию и возвращает результат модели. Этот приём называют вызовом функций (function calling).", "It runs the function and returns the result to the model. This is called function calling.", "Ejecuta la función y devuelve el resultado al modelo. Esto se llama function calling."),
    s("context", [], "Контекст — всё, что модель видит прямо сейчас: задача, история шагов, результаты. Он ограничен и стоит денег за каждый токен.", "Context is everything the model sees right now: the task, step history, results. It is limited and costs money per token.", "El contexto es todo lo que el modelo ve ahora: la tarea, el historial y los resultados. Es limitado y cuesta dinero por token."),
    s("memory", ["mem"], "Поэтому у агентов есть память: туда откладывают важное и оттуда достают нужное. В контексте — только то, что нужно для следующего шага.", "So agents have memory: important things are put aside there and fetched when needed. Context holds only what the next step needs.", "Por eso los agentes tienen memoria: ahí se guarda lo importante y se saca cuando hace falta. En el contexto queda solo lo que necesita el siguiente paso."),
  ],
};
