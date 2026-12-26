// 3.2 · Choosing parallelism for serving: a model that fits one GPU served as several replicas (DP), a bigger model split with TP inside one 8-GPU node, an even bigger one with PP across two nodes, and large HBM letting the model sit on fewer GPUs.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p3-2", topic: "3.2",
  title: L("Как раскладывать модель", "Choosing parallelism for serving", "Elegir el paralelismo para servir"),
  cap: L("Если модель влезает в одну GPU — несколько реплик выгоднее TP. TP держат внутри узла (до 8 GPU), PP — между узлами. Большая HBM позволяет обойтись меньшим числом GPU.", "If a model fits one GPU, several replicas beat TP. Keep TP inside a node (up to 8 GPUs) and PP across nodes. Large HBM lets you use fewer GPUs.", "Si el modelo cabe en una GPU, varias réplicas ganan a TP. TP dentro del nodo (hasta 8 GPU) y PP entre nodos. Una HBM grande permite usar menos GPU."),
  nodes: [
    n("dp", "replica|data parallel|DP", L("Реплики (DP)", "Replicas (DP)", "Réplicas (DP)"), L("Модель целиком на каждой GPU", "The whole model on each GPU", "El modelo entero en cada GPU")),
    n("tp", "tensor parallel|TP", L("TP в узле", "TP in a node", "TP en un nodo"), L("До 8 GPU по Infinity Fabric", "Up to 8 GPUs over Infinity Fabric", "Hasta 8 GPU por Infinity Fabric")),
    n("pp", "pipeline|PP", L("PP между узлами", "PP across nodes", "PP entre nodos"), L("Стадии на разных узлах", "Stages on different nodes", "Etapas en nodos distintos")),
    n("hbm", "HBM|192|288", L("Большая HBM", "Large HBM", "HBM grande"), L("192–288 ГБ на GPU → меньше GPU на модель", "192–288 GB per GPU → fewer GPUs per model", "192–288 GB por GPU → menos GPU por modelo")),
  ],
  steps: [
    s("dp", ["req"], "Модель влезает в одну GPU — запускайте несколько реплик: запросы делятся между ними, обмена между GPU нет.", "If the model fits one GPU, run several replicas: requests are split between them, and GPUs do not need to talk.", "Si el modelo cabe en una GPU, lanza varias réplicas: las peticiones se reparten y las GPU no necesitan comunicarse."),
    s("tp", ["tp"], "Модель больше одной GPU — TP внутри узла: до 8 GPU по быстрому Infinity Fabric.", "A model bigger than one GPU uses TP inside a node: up to 8 GPUs over fast Infinity Fabric.", "Un modelo más grande que una GPU usa TP dentro del nodo: hasta 8 GPU por el rápido Infinity Fabric."),
    s("pp", ["pp"], "Модель больше узла — PP между узлами: стадии слоёв на разных серверах.", "A model bigger than a node uses PP across nodes: layer stages on different servers.", "Un modelo más grande que un nodo usa PP entre nodos: etapas de capas en servidores distintos."),
    s("hbm", [], "192–288 ГБ HBM на GPU позволяют держать большие модели на меньшем числе GPU — меньше обмена, проще схема.", "192–288 GB of HBM per GPU lets big models sit on fewer GPUs — less communication, simpler layout.", "192–288 GB de HBM por GPU permiten tener modelos grandes en menos GPU: menos comunicación, un esquema más simple."),
  ],
};
