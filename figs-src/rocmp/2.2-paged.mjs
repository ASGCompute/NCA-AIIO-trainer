// 2.2 · PagedAttention: the KV cache in fixed-size blocks in HBM, a block table per request, a shared prefix block and free blocks.
import { L, s, docs, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "p2-2", width: 620, height: 420, azimuth: 34, elevation: 36 };
export const meta = {
  id: spec.id, topic: "2.2",
  title: L("KV-кэш страницами", "The KV cache in pages", "La caché KV en páginas"),
  cap: L("Память HBM поделена на блоки KV-кэша. Три запроса занимают блоки вразброс, таблица блоков помнит, где чьи, общий префикс лежит в одном блоке, остальное свободно.", "HBM is divided into KV cache blocks. Three requests take blocks anywhere, a block table remembers which is whose, a shared prefix sits in one block and the rest is free.", "La HBM se divide en bloques de caché KV. Tres peticiones ocupan bloques en cualquier sitio, una tabla de bloques recuerda de quién es cada uno, un prefijo común está en un bloque y el resto queda libre."),
  nodes: [
    { id: "hbm", kw: "HBM|gpu-memory-utilization|memory", name: L("Пул KV в HBM", "KV pool in HBM", "Pool KV en HBM"), read: L("Что осталось после весов: --gpu-memory-utilization", "What is left after the weights: --gpu-memory-utilization", "Lo que queda tras los pesos: --gpu-memory-utilization") },
    { id: "blk", kw: "block|page|PagedAttention", name: L("Блоки запросов", "Request blocks", "Bloques de peticiones"), read: L("Фиксированного размера (например 16 токенов) · не обязаны идти подряд", "Fixed size (for example 16 tokens) · need not be contiguous", "Tamaño fijo (por ejemplo 16 tokens) · no tienen que ser contiguos") },
    { id: "tab", kw: "block table|mapping", name: L("Таблица блоков", "Block table", "Tabla de bloques"), read: L("Для каждого запроса: логический блок → физический", "For each request: logical block → physical block", "Para cada petición: bloque lógico → bloque físico") },
    { id: "pre", kw: "prefix|shared|system prompt", name: L("Общий префикс", "Shared prefix", "Prefijo común"), read: L("Один блок на несколько запросов · prefix caching", "One block for several requests · prefix caching", "Un bloque para varias peticiones · prefix caching") },
    { id: "free", kw: "free|fragment|waste", name: L("Свободные блоки", "Free blocks", "Bloques libres"), read: L("Выдаются по мере роста ответа · почти нет потерь", "Handed out as the answer grows · almost no waste", "Se entregan a medida que crece la respuesta · casi sin desperdicio") },
  ],
  steps: [
    s("hbm", ["hbm"], "После загрузки весов оставшаяся HBM становится пулом KV-кэша. Его размер задаёт --gpu-memory-utilization.", "After the weights load, the remaining HBM becomes the KV cache pool. --gpu-memory-utilization sets its size.", "Tras cargar los pesos, la HBM restante se convierte en el pool de caché KV. Su tamaño lo fija --gpu-memory-utilization."),
    s("blk", ["blk"], "PagedAttention делит пул на блоки фиксированного размера. Блоки одного запроса могут лежать где угодно, как страницы виртуальной памяти.", "PagedAttention splits the pool into fixed-size blocks. One request's blocks can sit anywhere, like pages of virtual memory.", "PagedAttention divide el pool en bloques de tamaño fijo. Los bloques de una petición pueden estar en cualquier sitio, como páginas de memoria virtual."),
    s("tab", ["tab"], "Таблица блоков хранит для каждого запроса, где лежат его блоки. Ядро внимания читает их по этой таблице.", "The block table stores where each request's blocks are. The attention kernel reads them through this table.", "La tabla de bloques guarda dónde están los bloques de cada petición. El kernel de atención los lee a través de esta tabla."),
    s("pre", ["pre"], "Одинаковое начало запросов, например системный промпт, хранится один раз и используется несколькими запросами.", "A shared start of requests, such as a system prompt, is stored once and used by several requests.", "Un comienzo común de las peticiones, como un prompt de sistema, se guarda una vez y lo usan varias peticiones."),
    s("free", ["free"], "Новые блоки выдаются по мере роста ответа. Потери только в последнем неполном блоке, поэтому в ту же память помещается больше запросов.", "New blocks are handed out as the answer grows. Only the last partial block is wasted, so more requests fit in the same memory.", "Los bloques nuevos se entregan a medida que crece la respuesta. Solo se pierde el último bloque incompleto, así que caben más peticiones en la misma memoria."),
  ],
};
export function build(F) {
  F.base({ x: -24, y: -84, w: 240, d: 168, r: 8 }, 7);
  F.part("pool", "hbm", { x: -10, y: -70, w: 156, d: 140, r: 3 }, 0, 4, { steps: 2, tint: "hbm", crease: "lo", name: "kv.pool" });
  // owner of each cell: 0 free, 1..3 requests, 9 shared prefix
  const own = [1, 0, 2, 9, 0, 3, 2, 1, 0, 3, 0, 2, 0, 1, 3, 0, 2, 0, 0, 1];
  const tint = { 1: "gold", 2: "cu", 3: "die", 9: "pcb" };
  own.forEach((o, i) => {
    const x = -4 + (i % 5) * 30, y = -64 + Math.floor(i / 5) * 34, sel = o === 0 ? "free" : o === 9 ? "pre" : "blk";
    F.part("b" + i, sel, { x, y, w: 24, d: 28, r: 1 }, 4, o === 0 ? 2 : 6, { steps: 2, tint: tint[o], tone: o === 0 ? "lo" : "mid", crease: "lo", name: o === 0 ? "free.block" : "kv.block" });
  });
  const t = docs(F, "tab", "tab", 168, -40, 30, 40, 4, 0);
  cable(F, "w", "tab", t, [-4 + 3 * 30 + 12, -64 + 14, 10], 22, { tone: "mid", name: "lookup" });
}
