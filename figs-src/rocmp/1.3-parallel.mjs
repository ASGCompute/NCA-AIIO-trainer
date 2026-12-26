// 1.3 · Tensor, pipeline and expert parallelism: a layer matrix split across GPUs (TP) inside a node, layers split into pipeline stages across nodes with micro-batches, MoE experts placed on different GPUs with all-to-all, and a long sequence split for context parallelism.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p1-3", topic: "1.3",
  title: L("Тензорный, конвейерный и экспертный параллелизм", "Tensor, pipeline and expert parallelism", "Paralelismo tensorial, de pipeline y de expertos"),
  cap: L("Когда модель не влезает в одну GPU, её делят: матрицы слоя (TP), слои по стадиям (PP), экспертов MoE (EP) или длинную последовательность (context parallel).", "When a model does not fit one GPU it is split: layer matrices (TP), layers into stages (PP), MoE experts (EP) or a long sequence (context parallel).", "Cuando un modelo no cabe en una GPU se divide: las matrices de una capa (TP), las capas en etapas (PP), los expertos MoE (EP) o una secuencia larga (paralelismo de contexto)."),
  nodes: [
    n("tp", "tensor parallel|TP", L("Тензорный (TP)", "Tensor (TP)", "Tensorial (TP)"), L("Матрица слоя делится · нужен быстрый scale-up", "A layer matrix is split · needs fast scale-up", "La matriz de la capa se divide · requiere scale-up rápido")),
    n("pp", "pipeline|PP|micro-batch|bubble", L("Конвейерный (PP)", "Pipeline (PP)", "Pipeline (PP)"), L("Слои по стадиям · микробатчи уменьшают пузырь", "Layers in stages · micro-batches shrink the bubble", "Capas por etapas · los micro-lotes reducen la burbuja")),
    n("ep", "expert parallel|MoE|all-to-all", L("Экспертный (EP)", "Expert (EP)", "Expertos (EP)"), L("Эксперты MoE на разных GPU · all-to-all", "MoE experts on different GPUs · all-to-all", "Expertos MoE en distintas GPU · all-to-all")),
    n("cp", "context parallel|sequence|long context", L("Контекстный", "Context", "De contexto"), L("Длинная последовательность делится", "A long sequence is split", "Una secuencia larga se divide")),
  ],
  steps: [
    s("tp", ["tp"], "TP делит матрицы одного слоя между GPU. Обмен идёт на каждом слое, поэтому TP держат внутри узла с Infinity Fabric.", "TP splits the matrices of one layer across GPUs. They talk on every layer, so TP stays inside a node on Infinity Fabric.", "TP divide las matrices de una capa entre GPU. Se comunican en cada capa, así que TP se queda dentro del nodo con Infinity Fabric."),
    s("pp", ["pp"], "PP делит слои на стадии на разных узлах. Батч режут на микробатчи, чтобы стадии не простаивали в «пузыре».", "PP splits layers into stages on different nodes. The batch is cut into micro-batches so stages do not sit idle in the \"bubble\".", "PP divide las capas en etapas en nodos distintos. El lote se corta en micro-lotes para que las etapas no esperen en la «burbuja»."),
    s("ep", ["a2a"], "EP раздаёт экспертов MoE по GPU. Токены едут к своим экспертам через all-to-all.", "EP places MoE experts on different GPUs. Tokens travel to their experts through an all-to-all.", "EP coloca los expertos MoE en GPU distintas. Los tokens viajan a sus expertos mediante un all-to-all."),
    s("cp", [], "Context parallel режет очень длинную последовательность на части и раздаёт их разным GPU.", "Context parallelism cuts a very long sequence into parts and gives them to different GPUs.", "El paralelismo de contexto corta una secuencia muy larga en partes y las reparte entre GPU."),
  ],
};
