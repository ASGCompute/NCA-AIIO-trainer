// 1.1 · Ring all-reduce in data-parallel training: four GPUs, each with its own gradients, pass chunks around the ring until all hold the sum.
import { L, s, chip, tokens, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "p1-1", width: 620, height: 420, azimuth: 34, elevation: 34 };
export const meta = {
  id: spec.id, topic: "1.1",
  title: L("Кольцевой all-reduce", "Ring all-reduce", "All-reduce en anillo"),
  cap: L("Четыре GPU с одной моделью, у каждой свои градиенты. RCCL передаёт куски по кольцу: reduce-scatter, затем all-gather, и в конце у всех одинаковая сумма.", "Four GPUs with the same model, each with its own gradients. RCCL passes chunks around a ring: reduce-scatter, then all-gather, and in the end all hold the same sum.", "Cuatro GPU con el mismo modelo, cada una con sus gradientes. RCCL pasa trozos por un anillo: reduce-scatter y luego all-gather, y al final todas tienen la misma suma."),
  nodes: [
    { id: "gpu", kw: "replica|GPU|data parallel|DDP", name: L("Реплики модели", "Model replicas", "Réplicas del modelo"), read: L("Одна модель на каждой GPU · свой кусок батча", "The same model on each GPU · its own slice of the batch", "El mismo modelo en cada GPU · su parte del lote") },
    { id: "grad", kw: "gradient|chunk", name: L("Градиенты по кускам", "Gradients in chunks", "Gradientes en trozos"), read: L("Вектор градиентов делится на столько кусков, сколько GPU", "The gradient vector is cut into as many chunks as GPUs", "El vector de gradientes se corta en tantos trozos como GPU") },
    { id: "ring", kw: "ring|reduce-scatter|all-gather|RCCL", name: L("Кольцо RCCL", "RCCL ring", "Anillo RCCL"), read: L("Каждая GPU шлёт соседу и принимает от другого соседа", "Each GPU sends to one neighbor and receives from the other", "Cada GPU envía a un vecino y recibe del otro") },
    { id: "sum", kw: "sum|average|optimizer step", name: L("Общая сумма", "The shared sum", "La suma común"), read: L("У всех одинаковые градиенты → одинаковый шаг оптимизатора", "All have the same gradients → the same optimizer step", "Todas tienen los mismos gradientes → el mismo paso del optimizador") },
  ],
  steps: [
    s("gpu", ["gpu"], "В data parallel каждая GPU держит полную копию модели и считает градиенты на своей части батча.", "In data parallel each GPU holds a full copy of the model and computes gradients on its share of the batch.", "Con paralelismo de datos cada GPU guarda una copia completa del modelo y calcula gradientes sobre su parte del lote."),
    s("grad", ["grad"], "Градиенты у всех разные. RCCL режет вектор на 4 куска — по числу GPU.", "The gradients differ on every GPU. RCCL cuts the vector into 4 chunks, one per GPU.", "Los gradientes son distintos en cada GPU. RCCL corta el vector en 4 trozos, uno por GPU."),
    s("ring", ["ring"], "Reduce-scatter: куски идут по кольцу и складываются; через 3 шага каждая GPU держит полную сумму одного куска. All-gather: эти суммы расходятся по кольцу ко всем.", "Reduce-scatter: chunks travel the ring and are added up; after 3 steps each GPU holds the full sum of one chunk. All-gather: those sums travel the ring to everyone.", "Reduce-scatter: los trozos recorren el anillo y se suman; tras 3 pasos cada GPU tiene la suma completa de un trozo. All-gather: esas sumas recorren el anillo hacia todas."),
    s("sum", ["sum"], "В конце у всех GPU одинаковая сумма градиентов, и шаг оптимизатора одинаковый. Каждая GPU передаёт около 2× размера градиентов, сколько бы GPU ни было.", "In the end every GPU has the same gradient sum and takes the same optimizer step. Each GPU sends about 2× the gradient size, however many GPUs there are.", "Al final todas las GPU tienen la misma suma de gradientes y dan el mismo paso del optimizador. Cada GPU envía unas 2× el tamaño de los gradientes, haya las GPU que haya."),
  ],
};
export function build(F) {
  F.base({ x: -20, y: -84, w: 220, d: 168, r: 8 }, 7);
  const pos = [[0, -70], [110, -70], [110, 14], [0, 14]], c = [];
  pos.forEach(([x, y], i) => { c.push(chip(F, "g" + i, "gpu", x, y, 64, 46, 0, { name: "gpu", hbm: true })); });
  const tints = ["gold", "cu", "die", "hbm"];
  pos.forEach(([x, y], i) => tokens(F, "gr" + i, i === 3 ? "sum" : "grad", [0, 1, 2, 3].map((k) => [x + 6 + k * 14, y + 54, 0]), 8, { tint: i === 3 ? "gold" : tints[(i + 1) % 4], name: "chunk" }));
  for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; cable(F, "w", "ring", [a[0], a[1], a[2]], [b[0], b[1], b[2]], 18, { tone: "mid", width: 1.6, name: "ring.link" }); }
}
