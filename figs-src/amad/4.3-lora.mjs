// 4.3 · LoRA: the base weights stay frozen; two small matrices A and B learn the change; many adapters share one base model.
import { L, s, chip, tokens, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a4-3", width: 620, height: 420, azimuth: 34, elevation: 32 };
export const meta = {
  id: spec.id, topic: "4.3",
  title: L("Как работает LoRA", "How LoRA works", "Cómo funciona LoRA"),
  cap: L("Большой серый блок — замороженные веса W. Два узких золотых — обучаемые матрицы A и B. Справа одна базовая модель с несколькими адаптерами.", "The big grey block is the frozen weights W. The two narrow gold ones are the trainable matrices A and B. On the right, one base model with several adapters.", "El bloque gris grande son los pesos congelados W. Los dos estrechos dorados son las matrices entrenables A y B. A la derecha, un modelo base con varios adaptadores."),
  nodes: [
    { id: "w", kw: "frozen|base model|pretrained", name: L("Веса W (заморожены)", "Weights W (frozen)", "Pesos W (congelados)"), read: L("Не меняются при обучении", "Do not change during training", "No cambian durante el entrenamiento") },
    { id: "a", kw: "matrix A|low-rank|rank", name: L("Матрица A", "Matrix A", "Matriz A"), read: L("Сжимает вход до ранга r (обычно 8–64)", "Squeezes the input down to rank r (often 8–64)", "Comprime la entrada al rango r (a menudo 8–64)") },
    { id: "b", kw: "matrix B|adapter", name: L("Матрица B", "Matrix B", "Matriz B"), read: L("Разворачивает обратно до размера слоя", "Expands back to the layer's size", "Expande de nuevo al tamaño de la capa") },
    { id: "sum", kw: "merge|W x|output", name: L("Выход слоя", "Layer output", "Salida de la capa") , read: L("W·x + B·A·x", "W·x + B·A·x", "W·x + B·A·x") },
    { id: "multi", kw: "multi-LoRA|serve|NIM|swap", name: L("Много адаптеров", "Many adapters", "Muchos adaptadores"), read: L("Одна база в памяти, адаптер выбирается на запрос", "One base in memory, the adapter is picked per request", "Una base en memoria, el adaptador se elige por petición") },
  ],
  steps: [
    s("w", ["w"], "Берём готовую модель. Её веса W замораживаем: при обучении они не меняются, оптимизатору не нужна память под них.", "Take a pretrained model. Its weights W are frozen: they do not change in training, and the optimizer needs no memory for them.", "Se toma un modelo preentrenado. Sus pesos W se congelan: no cambian al entrenar y el optimizador no necesita memoria para ellos."),
    s("a", ["a"], "LoRA добавляет рядом две маленькие матрицы. A сжимает вход до малого ранга r, обычно 8–64.", "LoRA adds two small matrices beside them. A squeezes the input down to a small rank r, often 8–64.", "LoRA añade dos matrices pequeñas al lado. A comprime la entrada a un rango pequeño r, a menudo 8–64."),
    s("b", ["b"], "B разворачивает результат обратно. Обучаются только A и B — обычно меньше 1 % параметров модели.", "B expands the result back. Only A and B are trained, usually under 1% of the model's parameters.", "B expande el resultado de nuevo. Solo se entrenan A y B, normalmente menos del 1 % de los parámetros."),
    s("sum", ["sum", "w", "a", "b"], "Выход слоя = W·x + B·A·x. После обучения B·A можно влить в W, и лишней задержки не будет. QLoRA делает то же поверх базы в 4 битах.", "Layer output = W·x + B·A·x. After training, B·A can be merged into W, so there is no extra latency. QLoRA does the same on top of a 4-bit base.", "Salida de la capa = W·x + B·A·x. Tras entrenar, B·A puede fusionarse en W y no hay latencia extra. QLoRA hace lo mismo sobre una base de 4 bits."),
    s("multi", ["multi"], "Адаптер весит мегабайты, а не гигабайты. NIM может держать одну базовую модель и много LoRA-адаптеров и выбирать нужный по имени модели в запросе.", "An adapter weighs megabytes, not gigabytes. A NIM can hold one base model and many LoRA adapters and pick one by the model name in the request.", "Un adaptador pesa megabytes, no gigabytes. Un NIM puede tener un modelo base y muchos adaptadores LoRA y elegir uno por el nombre de modelo en la petición."),
  ],
};
export function build(F) {
  F.base({ x: -14, y: -84, w: 260, d: 160, r: 8 }, 7);
  tokens(F, "x", "sum", [[0, -30, 0]], 10, { name: "input" });
  F.part("w", "w", { x: 24, y: -70, w: 50, d: 50, r: 1 }, 0, 14, { steps: 2, tint: "ghost", tone: "mid", crease: "lo", name: "W" });
  F.part("a", "a", { x: 24, y: -6, w: 50, d: 8, r: 0.8 }, 0, 14, { steps: 2, tint: "gold", tone: "hi", crease: "lo", name: "A" });
  F.part("b", "b", { x: 86, y: -6, w: 8, d: 50, r: 0.8 }, 0, 14, { steps: 2, tint: "gold", tone: "hi", crease: "lo", name: "B" });
  tokens(F, "y", "sum", [[104, -50, 0]], 10, { name: "output" });
  cable(F, "w1", "w", [5, -25, 10], [49, -45, 14], 22);
  cable(F, "w1", "a", [5, -25, 10], [49, -2, 14], 18);
  cable(F, "w1", "b", [70, -2, 14], [90, 10, 14], 20);
  cable(F, "w1", "sum", [49, -45, 14], [109, -45, 10], 26);
  cable(F, "w1", "sum", [90, 30, 14], [109, -45, 10], 30);
  const c = chip(F, "nim", "multi", 168, -60, 44, 44, 0, { name: "base", hbm: true });
  const ad = [[150, 10], [170, 18], [190, 18], [210, 10]];
  ad.forEach(([x, y], i) => { F.part("ad" + i, "multi", { x, y, w: 12, d: 12, r: 0.8 }, 0, 4, { steps: 2, tint: "gold", tone: "hi", name: "adapter" }); cable(F, "w2", "multi", [x + 6, y + 6, 4], [c[0] - 6 + i * 4, c[1] + 4, 7], 12 + i * 2); });
}
