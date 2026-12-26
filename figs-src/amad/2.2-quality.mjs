// 2.2 · Data quality and labeling: cleaning and dedup, a leaked feature, class imbalance, active learning on uncertain examples, inter-annotator agreement.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a2-2", topic: "2.2",
  title: L("Качество данных и разметка", "Data quality and labeling", "Calidad de datos y etiquetado"),
  cap: L("Перед обучением данные чистят, ищут утечки и дисбаланс. Разметку тратят на самые неуверенные примеры и проверяют согласием разметчиков.", "Before training, data is cleaned and checked for leakage and imbalance. Labeling goes to the least certain examples and is checked by annotator agreement.", "Antes de entrenar, los datos se limpian y se revisan fugas y desequilibrios. El etiquetado va a los ejemplos más inciertos y se verifica con el acuerdo entre anotadores."),
  nodes: [
    n("clean", "missing|duplicate|dedup|HTML|Unicode|пропуск|дубл", L("Чистка", "Cleaning", "Limpieza"), L("Пропуски, дубликаты и почти-дубликаты, мусор в тексте", "Missing values, duplicates and near-duplicates, junk in text", "Faltantes, duplicados y casi duplicados, basura en el texto")),
    n("leak", "leak|утечк", L("Утечка данных", "Data leakage", "Fuga de datos"), L("Признак из будущего даёт 99% на валидации и ноль в жизни", "A feature from the future gives 99% in validation and nothing in real life", "Una característica del futuro da un 99% en validación y nada en la realidad")),
    n("imb", "imbalanc|0\\.5%|rare|accuracy can look|дисбаланс", L("Дисбаланс классов", "Class imbalance", "Desequilibrio de clases"), L("Высокая accuracy при нуле пойманных редких случаев", "High accuracy while catching none of the rare cases", "Alta exactitud sin detectar ningún caso raro")),
    n("label", "active learning|label|uncertain|размет", L("Active learning", "Active learning", "Active learning"), L("Людям — самые неуверенные примеры", "People get the least certain examples", "Las personas reciben los ejemplos más inciertos")),
    n("iaa", "inter-annotator|agreement|согласи", L("Согласие разметчиков", "Annotator agreement", "Acuerdo entre anotadores"), L("Проверка надёжности разметки", "Checks how reliable the labels are", "Comprueba la fiabilidad de las etiquetas")),
  ],
  steps: [
    s("clean", ["in"], "Сначала проверка качества: пропуски и дубликаты. Для текста — чистка HTML, нормализация Unicode, фильтр по языку и удаление почти-дубликатов, чтобы не тратить вычисления и не провоцировать запоминание.", "First, quality checks: missing values and duplicates. For text: strip HTML, normalize Unicode, filter by language and remove near-duplicates so you don't waste compute or drive memorization.", "Primero, controles de calidad: valores faltantes y duplicados. En texto: quitar HTML, normalizar Unicode, filtrar por idioma y eliminar casi duplicados para no gastar cómputo ni fomentar la memorización."),
    s("leak", [], "Утечка данных: признак, известный только после события (например, дата закрытия счёта), даёт 99% на валидации и ноль пользы в жизни.", "Data leakage: a feature known only after the event (such as an account-closed date) gives 99% in validation and no use in real life.", "Fuga de datos: una característica conocida solo después del evento (como la fecha de cierre de cuenta) da un 99% en validación y ninguna utilidad real."),
    s("imb", [], "Дисбаланс классов: при 0,5% мошенничества accuracy высокая, даже если модель не ловит ни одного случая. Смотрите recall и precision.", "Class imbalance: with 0.5% fraud, accuracy looks high even if the model never flags fraud. Look at recall and precision.", "Desequilibrio de clases: con un 0,5% de fraude, la exactitud parece alta aunque el modelo nunca detecte fraude. Mira recall y precisión."),
    s("label", ["label"], "Бюджет на разметку мал: active learning отправляет людям примеры, в которых модель меньше всего уверена.", "The labeling budget is small: active learning sends people the examples the model is least sure about.", "El presupuesto de etiquetado es pequeño: el active learning envía a las personas los ejemplos en los que el modelo está menos seguro."),
    s("iaa", [], "Надёжность разметки проверяют согласием разметчиков (inter-annotator agreement).", "Label reliability is checked with inter-annotator agreement.", "La fiabilidad de las etiquetas se comprueba con el acuerdo entre anotadores."),
  ],
};
