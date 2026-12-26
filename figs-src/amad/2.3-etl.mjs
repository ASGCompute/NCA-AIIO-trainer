// 2.3 · ETL and data pipelines: batch files and a Kafka stream, extract-transform-load on GPUs (RAPIDS for Spark, cudf.pandas), a lakehouse, and a RAG branch that chunks, embeds and indexes.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a2-3", topic: "2.3",
  title: L("ETL и конвейеры данных", "ETL and data pipelines", "ETL y pipelines de datos"),
  cap: L("Пакеты и потоки событий проходят extract → transform → load, на GPU это ускоряет RAPIDS. Итог ложится в lakehouse, а для RAG документы режут и индексируют.", "Batches and event streams go through extract → transform → load, sped up on GPUs by RAPIDS. The result lands in a lakehouse; for RAG, documents are chunked and indexed.", "Lotes y flujos de eventos pasan por extract → transform → load, acelerados en GPU con RAPIDS. El resultado va a un lakehouse; para RAG, los documentos se trocean e indexan."),
  nodes: [
    n("src", "batch|stream|Kafka|пакет|поток", L("Пакеты и потоки", "Batch and streams", "Lotes y flujos"), L("Ограниченные данные по расписанию и бесконечные события · Kafka", "Bounded data on a schedule and endless events · Kafka", "Datos acotados con horario y eventos continuos · Kafka")),
    n("etl", "ETL|extract|transform|load|извлеч", L("ETL", "ETL", "ETL"), L("Извлечь, преобразовать, загрузить", "Extract, transform, load", "Extraer, transformar, cargar")),
    n("gpu", "RAPIDS|cudf|Spark|GPU accelerat|ускор", L("RAPIDS на GPU", "RAPIDS on GPUs", "RAPIDS en GPU"), L("Spark и pandas на GPU почти без изменений кода", "Spark and pandas on GPUs with almost no code changes", "Spark y pandas en GPU casi sin cambiar código")),
    n("lake", "lakehouse|Databricks|warehouse|lake", L("Lakehouse", "Lakehouse", "Lakehouse"), L("Озеро данных с таблицами, например Databricks", "A data lake with tables, such as Databricks", "Un lago de datos con tablas, como Databricks")),
    n("rag", "chunk|embed|index|RAG|фрагмент|индекс", L("Для RAG", "For RAG", "Para RAG"), L("Документы → фрагменты → эмбеддинги → индекс", "Documents → chunks → embeddings → index", "Documentos → fragmentos → embeddings → índice")),
  ],
  steps: [
    s("src", ["batch", "stream"], "Источники: пакетные данные по расписанию (ограниченный набор) и непрерывные потоки событий. Потоки между системами возит Apache Kafka.", "Sources: batch data on a schedule (a bounded set) and continuous event streams. Apache Kafka carries the streams between systems.", "Fuentes: datos por lotes con horario (un conjunto acotado) y flujos de eventos continuos. Apache Kafka lleva los flujos entre sistemas."),
    s("etl", [], "ETL: извлечь (extract), преобразовать (transform), загрузить (load).", "ETL: extract, transform, load.", "ETL: extraer, transformar, cargar."),
    s("gpu", ["gpu"], "На GPU: RAPIDS Accelerator ускоряет задачи Apache Spark без переписывания кода, а cudf.pandas — обычный pandas.", "On GPUs: the RAPIDS Accelerator speeds up Apache Spark jobs without code rewrites, and cudf.pandas speeds up plain pandas.", "En GPU: RAPIDS Accelerator acelera los trabajos de Apache Spark sin reescribir código, y cudf.pandas acelera pandas."),
    s("lake", [], "Результат ложится в lakehouse — например, Databricks, платформу данных и ИИ на Spark.", "The result lands in a lakehouse, such as Databricks, a data and AI platform built on Spark.", "El resultado va a un lakehouse, como Databricks, una plataforma de datos e IA sobre Spark."),
    s("rag", ["rag"], "Для RAG документы режут на фрагменты, превращают в эмбеддинги и индексируют.", "For RAG, documents are chunked, embedded and indexed.", "Para RAG, los documentos se trocean, se convierten en embeddings y se indexan."),
  ],
};
