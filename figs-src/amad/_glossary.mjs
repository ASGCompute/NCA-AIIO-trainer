// Tap-to-explain terms in NCA-AMAD figure captions (regex source, whole word, case-sensitive), ru / en / es.
const g = (re, ru, en, es) => ({ re, t: { ru, en, es } });
export const GLOSSARY = [
  g("LLM", "Большая языковая модель: читает и пишет текст, предсказывая следующий токен.", "Large language model: reads and writes text by predicting the next token.", "Modelo de lenguaje grande: lee y escribe texto prediciendo el siguiente token."),
  g("JSON", "Текстовый формат «ключ: значение»; в нём модель выдаёт вызов инструмента.", "A \"key: value\" text format; the model emits tool calls in it.", "Formato de texto «clave: valor»; en él el modelo emite las llamadas a herramientas."),
  g("harness", "Код вокруг модели, который крутит цикл агента, исполняет инструменты и следит за лимитами.", "The code around the model that runs the agent loop, executes tools and enforces limits.", "El código alrededor del modelo que mueve el bucle, ejecuta herramientas y aplica límites."),
  g("MCP", "Model Context Protocol: открытый стандарт подключения AI-приложений к инструментам и данным.", "Model Context Protocol: an open standard for connecting AI apps to tools and data.", "Model Context Protocol: estándar abierto para conectar apps de IA con herramientas y datos."),
  g("JSON-RPC", "Простой протокол вызовов: запрос и ответ в JSON. На нём работает MCP.", "A simple call protocol: request and reply in JSON. MCP runs on it.", "Protocolo simple de llamadas: petición y respuesta en JSON. MCP funciona sobre él."),
  g("RAG", "Retrieval-Augmented Generation: найти нужные фрагменты и дать их модели вместе с вопросом.", "Retrieval-Augmented Generation: find the right passages and give them to the model with the question.", "Retrieval-Augmented Generation: buscar los fragmentos adecuados y dárselos al modelo con la pregunta."),
  g("TTFT", "Time to first token: сколько ждать первого токена ответа.", "Time to first token: how long until the first token of the answer.", "Time to first token: cuánto tarda el primer token de la respuesta."),
  g("ITL", "Inter-token latency: время между соседними токенами ответа.", "Inter-token latency: the time between two tokens of the answer.", "Inter-token latency: el tiempo entre dos tokens de la respuesta."),
  g("KV-кэш|KV cache|caché KV", "Ключи и значения внимания для уже обработанных токенов; растёт с контекстом.", "Attention keys and values for tokens already processed; it grows with the context.", "Claves y valores de atención de los tokens ya procesados; crece con el contexto."),
  g("HBM", "Сверхбыстрая память рядом с кристаллом GPU; в ней лежат веса и KV-кэш.", "Very fast memory beside the GPU die; it holds the weights and the KV cache.", "Memoria muy rápida junto al chip de la GPU; guarda los pesos y la caché KV."),
  g("NVLink", "Быстрая прямая связь GPU с GPU внутри узла.", "A fast direct GPU-to-GPU link inside a node.", "Enlace directo y rápido entre GPU dentro de un nodo."),
  g("NIXL", "Библиотека Dynamo для быстрой передачи KV-кэша между GPU и узлами.", "Dynamo's library for moving the KV cache fast between GPUs and nodes.", "Biblioteca de Dynamo para mover rápido la caché KV entre GPU y nodos."),
  g("LoRA", "Обучаемые матрицы низкого ранга поверх замороженных весов.", "Trainable low-rank matrices on top of frozen weights.", "Matrices entrenables de bajo rango sobre pesos congelados."),
  g("NIM", "Контейнер NVIDIA: модель + оптимизированный движок + стандартное API.", "An NVIDIA container: model + optimized engine + standard API.", "Un contenedor de NVIDIA: modelo + motor optimizado + API estándar."),
  g("FP8", "Формат чисел в 1 байт: вдвое меньше памяти, чем FP16.", "A 1-byte number format: half the memory of FP16.", "Formato numérico de 1 byte: la mitad de memoria que FP16."),
  g("FP16", "Формат чисел в 2 байта.", "A 2-byte number format.", "Formato numérico de 2 bytes."),
  g("BM25", "Классический поиск по совпадению слов; хорош для кодов и имён.", "Classic keyword search; good for codes and names.", "Búsqueda clásica por palabras; buena para códigos y nombres."),
  g("OpenUSD", "Открытый формат описания 3D-сцен; основа Omniverse.", "An open format for describing 3D scenes; the basis of Omniverse.", "Formato abierto para describir escenas 3D; la base de Omniverse."),
  g("HITL", "Human-in-the-loop: человек подтверждает рискованные действия.", "Human-in-the-loop: a person approves risky actions.", "Human-in-the-loop: una persona aprueba las acciones riesgosas."),
  g("Prometheus", "Система сбора метрик; NIM и DCGM отдают в неё данные.", "A metrics collection system; NIM and DCGM send data to it.", "Sistema de recogida de métricas; NIM y DCGM le envían datos."),
];
