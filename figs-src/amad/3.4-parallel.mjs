// 3.4 · Three ways to spread a model over GPUs: tensor, pipeline and data parallelism.
import { L, s, chip, tokens, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a3-4", width: 620, height: 420, azimuth: 34, elevation: 32 };
export const meta = {
  id: spec.id, topic: "3.4",
  title: L("TP, PP и DP", "TP, PP and DP", "TP, PP y DP"),
  cap: L("Три пары GPU, на каждой стопка слоёв модели. TP режет каждый слой, PP делит слои на этапы, DP копирует модель целиком.", "Three GPU pairs, each with a stack of model layers. TP splits every layer, PP splits the layers into stages, DP copies the whole model.", "Tres pares de GPU, cada uno con una pila de capas del modelo. TP divide cada capa, PP reparte las capas en etapas y DP copia el modelo entero."),
  nodes: [
    { id: "tp", kw: "tensor parallel|TP", name: L("Тензорный (TP)", "Tensor (TP)", "Tensorial (TP)"), read: L("Каждый слой разрезан между GPU", "Every layer is split across GPUs", "Cada capa se divide entre GPU") },
    { id: "nvl", kw: "NVLink|all-reduce|interconnect", name: L("NVLink", "NVLink", "NVLink"), read: L("Обмен на каждом слое · TP держат внутри узла", "An exchange on every layer · keep TP inside a node", "Intercambio en cada capa · TP se mantiene dentro del nodo") },
    { id: "pp", kw: "pipeline parallel|PP|stage", name: L("Конвейерный (PP)", "Pipeline (PP)", "Pipeline (PP)"), read: L("Слои поделены на этапы, активации идут по цепочке", "Layers split into stages, activations flow down the chain", "Capas repartidas en etapas, las activaciones pasan en cadena") },
    { id: "dp", kw: "data parallel|DP|replica", name: L("Данных (DP)", "Data (DP)", "Datos (DP)"), read: L("Полные копии модели, запросы делятся между ними", "Full copies of the model, requests are shared out", "Copias completas del modelo, las peticiones se reparten") },
  ],
  steps: [
    s("tp", ["tp"], "Тензорный параллелизм (TP): каждый слой разрезан на части, и каждая GPU держит свою часть каждого слоя. Модель влезает, и один запрос считается быстрее.", "Tensor parallelism (TP): every layer is cut into parts and each GPU holds its part of every layer. The model fits, and a single request runs faster.", "Paralelismo tensorial (TP): cada capa se corta en partes y cada GPU guarda su parte de cada capa. El modelo cabe y una sola petición va más rápido."),
    s("nvl", ["nvl"], "На каждом слое GPU обмениваются частичными результатами. Поэтому TP нужна очень быстрая связь — NVLink, обычно внутри одного сервера.", "On every layer the GPUs exchange partial results. So TP needs a very fast link, NVLink, usually inside one server.", "En cada capa las GPU intercambian resultados parciales. Por eso TP necesita un enlace muy rápido, NVLink, normalmente dentro de un servidor."),
    s("pp", ["pp"], "Конвейерный параллелизм (PP): первая GPU держит первые слои, вторая — следующие. Активации передаются один раз на этап, поэтому PP подходит и между узлами.", "Pipeline parallelism (PP): the first GPU holds the first layers, the second holds the next ones. Activations move once per stage, so PP also works across nodes.", "Paralelismo de pipeline (PP): la primera GPU guarda las primeras capas y la segunda las siguientes. Las activaciones se pasan una vez por etapa, así que PP sirve también entre nodos."),
    s("dp", ["dp"], "Параллелизм данных (DP): каждая GPU держит полную копию модели, запросы делятся между копиями. Растёт пропускная способность, но память на копию не уменьшается.", "Data parallelism (DP): each GPU holds a full copy of the model and requests are shared between copies. Throughput grows, but memory per copy does not shrink.", "Paralelismo de datos (DP): cada GPU guarda una copia completa del modelo y las peticiones se reparten. Crece el rendimiento, pero la memoria por copia no baja."),
    s("", ["tp", "pp", "dp", "nvl"], "TP и PP нужны, чтобы большая модель влезла; DP — чтобы обслужить больше пользователей. Их комбинируют, например TP = 8 внутри узла и PP = 2 между узлами.", "TP and PP make a big model fit; DP serves more users. They are combined, for example TP = 8 inside a node and PP = 2 across nodes.", "TP y PP hacen que un modelo grande quepa; DP atiende a más usuarios. Se combinan, por ejemplo TP = 8 dentro del nodo y PP = 2 entre nodos."),
  ],
};
// a pair of GPUs at x; layers is a list per GPU of [count, depth] slabs on the die
function pair(F, key, sel, x, layers) {
  const out = [];
  for (let g = 0; g < 2; g++) {
    const y = -70 + g * 56, c = chip(F, key + g, sel, x, y, 40, 40, 0, { name: "gpu", hbm: true });
    const [n, dd, z0] = layers[g];
    for (let i = 0; i < n; i++) F.part(key + g, sel, { x: c[0] - 7, y: c[1] - 7 + (dd < 14 && g ? 7 : 0), w: 14, d: dd, r: 0.6 }, 7 + i * 4, 4, { steps: 2, tone: i % 2 ? "mid" : "hi", tint: z0, crease: "lo", name: "layer" });
    out.push([x + 4, y + 20, 3]);
  }
  return out;
}
export function build(F) {
  F.base({ x: -14, y: -84, w: 250, d: 150, r: 8 }, 7);
  const t = pair(F, "tp", "tp", 0, [[4, 7, "gold"], [4, 7, "gold"]]);
  const p = pair(F, "pp", "pp", 84, [[2, 14, "cu"], [2, 14, "cu"]]);
  const d = pair(F, "dp", "dp", 168, [[4, 14], [4, 14]]);
  cable(F, "w", "nvl", t[0], t[1], 12, { tone: "mid", width: 1.6 });
  cable(F, "w", "pp", p[0], p[1], 10);
  tokens(F, "rq", "dp", [[224, -40, 0], [224, -30, 0], [224, -20, 0]], 7, { name: "request" });
  cable(F, "w", "dp", [227.5, -36.5, 7], [208, -50, 3], 14);
  cable(F, "w", "dp", [227.5, -16.5, 7], [208, 6, 3], 14);
}
