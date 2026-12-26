// 4.2 · RAG: indexing (documents → chunks → embeddings → vector DB) and the query path (question → retrieve → rerank → LLM).
import { L, s, srv, db, docs, chip, gate, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a4-2", width: 620, height: 440, azimuth: 34, elevation: 32 };
export const meta = {
  id: spec.id, topic: "4.2",
  title: L("Конвейер RAG", "The RAG pipeline", "El pipeline RAG"),
  cap: L("Задний ряд — индексирование заранее: документы, чанки, эмбеддинги, векторная БД. Передний ряд — запрос: поиск, reranking, ответ LLM.", "Back row: indexing ahead of time (documents, chunks, embeddings, vector DB). Front row: the query (retrieve, rerank, LLM answer).", "Fila de atrás: indexación previa (documentos, chunks, embeddings, base vectorial). Fila de delante: la consulta (búsqueda, reranking, respuesta del LLM)."),
  nodes: [
    { id: "docs", kw: "document|PDF|ingest|extract", name: L("Документы", "Documents", "Documentos"), read: L("PDF, вики, тикеты · извлечение текста и таблиц", "PDFs, wikis, tickets · text and table extraction", "PDF, wikis, tickets · extracción de texto y tablas") },
    { id: "chunk", kw: "chunk|split|overlap", name: L("Чанки", "Chunks", "Chunks"), read: L("Фрагменты по несколько сотен токенов с перекрытием", "Pieces of a few hundred tokens with overlap", "Fragmentos de unos cientos de tokens con solapamiento") },
    { id: "embed", kw: "embedding|embed|vector", name: L("Модель эмбеддингов", "Embedding model", "Modelo de embeddings"), read: L("Текст → вектор · NeMo Retriever embedding NIM", "Text → vector · NeMo Retriever embedding NIM", "Texto → vector · NeMo Retriever embedding NIM") },
    { id: "vdb", kw: "vector database|vector DB|Milvus|cuVS|index", name: L("Векторная БД", "Vector DB", "Base vectorial"), read: L("Поиск ближайших векторов · например, Milvus с cuVS", "Nearest-vector search · for example Milvus with cuVS", "Búsqueda de vectores cercanos · por ejemplo, Milvus con cuVS") },
    { id: "query", kw: "query|question|top-k|retriev", name: L("Вопрос", "Question", "Pregunta"), read: L("Кодируется той же моделью → top-k чанков", "Encoded by the same model → top-k chunks", "Se codifica con el mismo modelo → top-k chunks") },
    { id: "rerank", kw: "rerank|cross-encoder|relevance", name: L("Reranker", "Reranker", "Reranker"), read: L("Пересортировывает кандидатов, оставляет лучшие", "Re-sorts the candidates, keeps the best", "Reordena los candidatos y deja los mejores") },
    { id: "llm", kw: "LLM|generat|ground|citation|answer", name: L("LLM и ответ", "LLM and answer", "LLM y respuesta"), read: L("Вопрос + найденные чанки в промпте → ответ со ссылками", "Question + retrieved chunks in the prompt → answer with sources", "Pregunta + chunks recuperados en el prompt → respuesta con fuentes") },
  ],
  steps: [
    s("docs", ["docs"], "Индексирование делается заранее. Берём документы компании: PDF, вики, тикеты.", "Indexing is done ahead of time. Take the company's documents: PDFs, wikis, tickets.", "La indexación se hace de antemano. Se toman los documentos de la empresa: PDF, wikis, tickets."),
    s("chunk", ["chunk"], "Режем их на чанки по несколько сотен токенов с небольшим перекрытием, чтобы мысль не обрывалась на границе.", "Split them into chunks of a few hundred tokens with a small overlap so ideas are not cut at the border.", "Se dividen en chunks de unos cientos de tokens con un poco de solapamiento para no cortar ideas en el borde."),
    s("embed", ["embed"], "Модель эмбеддингов (например, NeMo Retriever embedding NIM) превращает каждый чанк в вектор: похожие по смыслу тексты дают близкие векторы.", "An embedding model (for example a NeMo Retriever embedding NIM) turns each chunk into a vector: texts with similar meaning get nearby vectors.", "Un modelo de embeddings (por ejemplo, un NeMo Retriever embedding NIM) convierte cada chunk en un vector: textos de significado parecido dan vectores cercanos."),
    s("vdb", ["vdb"], "Векторы ложатся в векторную БД, например Milvus с ускорением на GPU через cuVS.", "The vectors go into a vector DB, for example Milvus with GPU acceleration through cuVS.", "Los vectores van a una base vectorial, por ejemplo Milvus con aceleración en GPU mediante cuVS."),
    s("query", ["query"], "Пользователь спрашивает. Вопрос кодируется той же моделью эмбеддингов, и БД возвращает top-k ближайших чанков.", "The user asks. The question is encoded by the same embedding model and the DB returns the top-k nearest chunks.", "El usuario pregunta. La pregunta se codifica con el mismo modelo de embeddings y la base devuelve los top-k chunks más cercanos."),
    s("rerank", ["rerank"], "Reranker (например, NeMo Retriever reranking NIM) оценивает каждую пару «вопрос–чанк» точнее и оставляет лучшие.", "A reranker (for example a NeMo Retriever reranking NIM) scores each question–chunk pair more precisely and keeps the best ones.", "Un reranker (por ejemplo, un NeMo Retriever reranking NIM) puntúa con más precisión cada par pregunta–chunk y deja los mejores."),
    s("llm", ["llm"], "LLM получает вопрос и эти чанки в промпте и отвечает по ним, со ссылками на источники. Модель не дообучали — знания пришли из БД.", "The LLM gets the question and those chunks in its prompt and answers from them, citing sources. The model was not fine-tuned: the knowledge came from the DB.", "El LLM recibe la pregunta y esos chunks en el prompt y responde con ellos, citando las fuentes. No se ajustó el modelo: el conocimiento vino de la base."),
  ],
};
export function build(F) {
  F.base({ x: -36, y: -100, w: 290, d: 190, r: 8 }, 7);
  const d0 = docs(F, "docs", "docs", -20, -78, 24, 18, 5);
  const ch = [];
  for (let i = 0; i < 3; i++) ch.push(docs(F, "chunk" + i, "chunk", 30, -90 + i * 16, 12, 10, 2));
  const e = chip(F, "emb", "embed", 76, -88, 36, 36, 0, { name: "embedder" });
  const v = db(F, "vdb", "vdb", 158, -70, 15, 0, 3, { name: "vdb" });
  srv(F, "user", "query", -22, 28, 26, 26, 20, { name: "user.terminal", ports: 1, bays: 1 });
  const u = [-9, 41, 20];
  gate(F, "rr", "rerank", 96, 30, 28, 18, { tint: "gold" });
  const r = [98, 44, 22];
  const m = chip(F, "llm", "llm", 150, 24, 40, 40, 0, { name: "llm", hbm: true });
  const ans = docs(F, "ans", "llm", 214, 36, 18, 14, 3);
  cable(F, "w", "chunk", [d0[0], d0[1], d0[2]], [ch[1][0], ch[1][1], ch[1][2]], 30);
  ch.forEach((c, i) => cable(F, "w", "embed", c, [e[0] - 5, e[1] - 5 + i * 5, 7], 18 + i * 3));
  cable(F, "w", "vdb", [e[0] + 4, e[1], 7], v, 32);
  cable(F, "w", "query", u, [e[0], e[1] + 4, 7], 40);
  cable(F, "w", "rerank", v, r, 44);
  cable(F, "w", "llm", u, [r[0], r[1] + 6, 22], 34, { name: "question" });
  cable(F, "w", "llm", r, [m[0] - 4, m[1], 7], 30);
  cable(F, "w", "llm", [m[0] + 4, m[1], 7], ans, 24);
}
