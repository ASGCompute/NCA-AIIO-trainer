// 1.2 · DDP, FSDP and memory: memory per parameter as a stack (weights, gradients, optimizer states), DDP with a full copy on each GPU, FSDP/ZeRO-3 slicing all three across GPUs, and activation checkpointing trading memory for recompute.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p1-2", topic: "1.2",
  title: L("DDP, FSDP и память", "DDP, FSDP and memory", "DDP, FSDP y memoria"),
  cap: L("При обучении с Adam в смешанной точности на параметр уходит около 16 байт. DDP держит полную копию на каждой GPU, FSDP делит её между GPU.", "Mixed-precision training with Adam takes about 16 bytes per parameter. DDP keeps a full copy on each GPU, FSDP splits it across GPUs.", "Entrenar con Adam en precisión mixta ocupa unos 16 bytes por parámetro. DDP guarda una copia completa en cada GPU, FSDP la reparte entre las GPU."),
  nodes: [
    n("bytes", "16 bytes|Adam|optimizer", L("≈ 16 байт на параметр", "≈ 16 bytes per parameter", "≈ 16 bytes por parámetro"), L("Веса · градиенты · состояния Adam", "Weights · gradients · Adam states", "Pesos · gradientes · estados de Adam")),
    n("ddp", "DDP|replica|data parallel", L("DDP", "DDP", "DDP"), L("Полная копия модели на каждой GPU", "A full model copy on every GPU", "Una copia completa en cada GPU")),
    n("fsdp", "FSDP|ZeRO|shard", L("FSDP / ZeRO-3", "FSDP / ZeRO-3", "FSDP / ZeRO-3"), L("Каждая GPU хранит свою долю", "Each GPU keeps its own share", "Cada GPU guarda su parte")),
    n("ckpt", "activation checkpointing|recompute", L("Activation checkpointing", "Activation checkpointing", "Activation checkpointing"), L("Меньше памяти ценой пересчёта", "Less memory at the cost of recompute", "Menos memoria a costa de recalcular")),
  ],
  steps: [
    s("bytes", [], "С Adam в смешанной точности параметр стоит около 16 байт: веса, градиенты и два состояния оптимизатора. Активации — сверху.", "With Adam in mixed precision, one parameter costs about 16 bytes: weights, gradients and two optimizer states. Activations come on top.", "Con Adam en precisión mixta, un parámetro cuesta unos 16 bytes: pesos, gradientes y dos estados del optimizador. Las activaciones van aparte."),
    s("ddp", ["sync"], "DDP кладёт полную копию модели на каждую GPU и после шага складывает градиенты через all-reduce.", "DDP puts a full model copy on every GPU and sums gradients with an all-reduce after each step.", "DDP pone una copia completa del modelo en cada GPU y suma los gradientes con un all-reduce tras cada paso."),
    s("fsdp", ["gather"], "FSDP (ZeRO-3) делит параметры, градиенты и оптимизатор между GPU и собирает нужный слой через all-gather перед счётом.", "FSDP (ZeRO-3) splits parameters, gradients and optimizer states across GPUs and gathers each layer with an all-gather before computing.", "FSDP (ZeRO-3) reparte parámetros, gradientes y optimizador entre las GPU y reúne cada capa con un all-gather antes de calcular."),
    s("ckpt", ["re"], "Activation checkpointing не хранит все активации, а пересчитывает их на обратном проходе: меньше памяти, больше счёта.", "Activation checkpointing keeps only some activations and recomputes the rest in the backward pass: less memory, more compute.", "Activation checkpointing guarda solo algunas activaciones y recalcula el resto en la pasada hacia atrás: menos memoria, más cálculo."),
  ],
};
