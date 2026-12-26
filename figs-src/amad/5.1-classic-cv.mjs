// 5.1 · Classic ML and computer vision: a table into a gradient-boosted tree model, a camera image into a neural net on a GPU, three vision tasks (classification, detection boxes, instance masks), and TAO fine-tuning.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a5-1", topic: "5.1",
  title: L("Классический ML и компьютерное зрение", "Classic ML and computer vision", "ML clásico y visión por computadora"),
  cap: L("Таблицы и объяснимость — деревья с бустингом. Много изображений, текста и звука — нейросети на GPU. Задачи зрения: класс, рамки, точные маски.", "Tables and explainability call for boosted trees. Lots of images, text and audio call for neural nets on GPUs. Vision tasks: a class, boxes, exact masks.", "Tablas y explicabilidad piden árboles con boosting. Muchas imágenes, texto y audio piden redes neuronales en GPU. Tareas de visión: clase, cajas, máscaras exactas."),
  nodes: [
    n("tree", "XGBoost|gradient-boost|tabular|tree|decision tree|дерев", L("Деревья с бустингом", "Boosted trees", "Árboles con boosting"), L("Табличные данные и объяснимые решения: XGBoost", "Tabular data and explainable decisions: XGBoost", "Datos tabulares y decisiones explicables: XGBoost")),
    n("dnn", "deep neural|neural network|unstructured|parallel matrix|нейросет", L("Нейросеть на GPU", "Neural net on GPUs", "Red neuronal en GPU"), L("Большие объёмы неструктурированных данных · параллельная матричная математика", "Large volumes of unstructured data · parallel matrix math", "Grandes volúmenes de datos no estructurados · cálculo matricial en paralelo")),
    n("det", "object detection|bounding box|detect|детекц", L("Детекция объектов", "Object detection", "Detección de objetos"), L("Рамка и метка на каждом объекте", "A box and a label on every object", "Una caja y una etiqueta en cada objeto")),
    n("seg", "segmentation|pixel|mask|сегмент", L("Сегментация", "Segmentation", "Segmentación"), L("Точные пиксели каждого объекта отдельно", "The exact pixels of each object, separately", "Los píxeles exactos de cada objeto, por separado")),
    n("tao", "TAO|pretrained vision|fine-tune", L("TAO Toolkit", "TAO Toolkit", "TAO Toolkit"), L("Дообучение готовых моделей зрения почти без кода", "Fine-tuning pretrained vision models with little code", "Ajustar modelos de visión preentrenados con poco código")),
  ],
  steps: [
    s("tree", ["tab"], "Банк, 20 000 строк табличных данных, каждое решение нужно объяснить: часто лучший выбор — деревья с градиентным бустингом, например XGBoost.", "A bank with 20,000 rows of tabular data must explain every decision: gradient-boosted trees such as XGBoost are often the best fit.", "Un banco con 20 000 filas de datos tabulares debe explicar cada decisión: los árboles con gradient boosting, como XGBoost, suelen ser la mejor opción."),
    s("dnn", ["img"], "Глубокие нейросети выигрывают на больших объёмах неструктурированных данных. GPU подходят им, потому что нейросеть — это в основном параллельная матричная математика.", "Deep neural nets win on large volumes of unstructured data. GPUs suit them because a neural net is mostly parallel matrix math.", "Las redes neuronales profundas ganan con grandes volúmenes de datos no estructurados. Las GPU les van bien porque una red es sobre todo cálculo matricial en paralelo."),
    s("det", [], "Детекция объектов: камера на заводе рисует рамку вокруг каждого дефекта и подписывает его.", "Object detection: a factory camera draws a box around every defect and labels it.", "Detección de objetos: una cámara en la fábrica dibuja una caja alrededor de cada defecto y lo etiqueta."),
    s("seg", [], "Instance segmentation: выделить точные пиксели каждой опухоли отдельно.", "Instance segmentation: outline the exact pixels of each tumor separately.", "Instance segmentation: marcar los píxeles exactos de cada tumor por separado."),
    s("tao", [], "TAO Toolkit помогает дообучать готовые модели зрения на своих данных почти без кода.", "TAO Toolkit helps fine-tune pretrained vision models on your own data with little code.", "TAO Toolkit ayuda a ajustar modelos de visión preentrenados con tus datos y poco código."),
  ],
};
