// 2.5 · Metrics and evaluation data: a train/validation/test split, a confusion matrix with recall and precision, n-gram overlap (ROUGE), faithfulness to sources, and a task-specific eval set.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a2-5", topic: "2.5",
  title: L("Метрики и данные для оценки", "Metrics and evaluation data", "Métricas y datos de evaluación"),
  cap: L("Отложенный тест не трогают. Recall и precision читают по матрице ошибок, ROUGE меряет совпадение с эталоном, faithfulness — опору на источники.", "The held-out test set stays untouched. Recall and precision come from the confusion matrix, ROUGE measures overlap with a reference, faithfulness checks grounding in sources.", "El test reservado no se toca. Recall y precisión salen de la matriz de confusión, ROUGE mide la coincidencia con una referencia y la fidelidad, el apoyo en las fuentes."),
  nodes: [
    n("split", "held-out|test set|validation|split|отложен|валидац", L("Разбиение данных", "Data split", "División de datos"), L("Обучение, валидация и отложенный тест", "Training, validation and a held-out test set", "Entrenamiento, validación y test reservado")),
    n("cm", "recall|precision|confusion|false|F1|полнот|точност", L("Recall и precision", "Recall and precision", "Recall y precisión"), L("Recall — доля пойманных настоящих, precision — доля верных среди пойманных", "Recall: share of real positives caught · precision: share of flagged that are right", "Recall: positivos reales detectados · precisión: marcados que son correctos")),
    n("rouge", "ROUGE|BLEU|n-gram|overlap|summariz", L("ROUGE и BLEU", "ROUGE and BLEU", "ROUGE y BLEU"), L("Совпадение n-грамм с эталонным текстом", "N-gram overlap with a reference text", "Coincidencia de n-gramas con un texto de referencia")),
    n("faith", "faithful|grounded|hallucin|не в документ", L("Faithfulness", "Faithfulness", "Fidelidad"), L("Каждое утверждение опирается на найденные документы", "Every claim is backed by the retrieved documents", "Cada afirmación se apoya en los documentos recuperados")),
    n("custom", "application-specific|own eval|benchmark|свой набор", L("Свой набор оценки", "Your own eval set", "Conjunto de evaluación propio"), L("Задачи как в продукте, а не только публичные бенчмарки", "Tasks like in the product, not only public benchmarks", "Tareas como en el producto, no solo benchmarks públicos")),
  ],
  steps: [
    s("split", ["split"], "Данные делят на обучение, валидацию и отложенный тест. Тест не используют ни для обучения, ни для настройки — он даёт честную оценку.", "Data is split into training, validation and a held-out test set. The test set is never used for training or tuning, so it gives an unbiased estimate.", "Los datos se dividen en entrenamiento, validación y un test reservado. El test nunca se usa para entrenar ni ajustar, así da una estimación imparcial."),
    s("cm", [], "Матрица ошибок: recall — какую долю настоящих положительных поймали, precision — сколько из пойманных верны. Для скрининга болезней важнее recall.", "Confusion matrix: recall is the share of real positives caught; precision is how many flagged ones are right. Disease screening cares most about recall.", "Matriz de confusión: recall es la parte de positivos reales detectados; precisión, cuántos de los marcados son correctos. En cribado médico importa más el recall."),
    s("rouge", [], "ROUGE (и BLEU) сравнивают совпадение n-грамм с эталонным текстом — классика для суммаризации и перевода.", "ROUGE (and BLEU) measure n-gram overlap with a reference text, the classic metrics for summarization and translation.", "ROUGE (y BLEU) miden la coincidencia de n-gramas con un texto de referencia, las métricas clásicas de resumen y traducción."),
    s("faith", ["faith"], "Faithfulness (groundedness): каждое утверждение RAG-ответа должно опираться на найденные документы.", "Faithfulness (groundedness): every claim in a RAG answer must be backed by the retrieved documents.", "Fidelidad (groundedness): cada afirmación de una respuesta RAG debe apoyarse en los documentos recuperados."),
    s("custom", [], "Свой набор оценки под задачу важнее публичных бенчмарков: они могут не совпадать с реальными задачами.", "An evaluation set built for your own task matters more than public benchmarks, which may not match real tasks.", "Un conjunto de evaluación propio importa más que los benchmarks públicos, que pueden no coincidir con las tareas reales."),
  ],
};
