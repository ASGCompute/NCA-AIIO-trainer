// 4.1 · A kernel launch: a grid of blocks, each block a set of 64-thread wavefronts, one thread with its global index.
import { L, s, tokens } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "r4-1", width: 620, height: 420, azimuth: 34, elevation: 36 };
export const meta = {
  id: spec.id, topic: "4.1",
  title: L("Grid, блоки и wavefront", "Grid, blocks and wavefronts", "Grid, bloques y wavefronts"),
  cap: L("Запуск ядра: grid из блоков, в каждом блоке ряды по 64 потока — wavefront, и один поток со своим глобальным индексом.", "A kernel launch: a grid of blocks, rows of 64 threads (wavefronts) in each block, and one thread with its global index.", "Un lanzamiento de kernel: un grid de bloques, filas de 64 hilos (wavefronts) en cada bloque y un hilo con su índice global."),
  nodes: [
    { id: "grid", kw: "grid|gridDim|launch", name: L("Grid", "Grid", "Grid"), read: L("Все блоки одного запуска · (N + 255) / 256 блоков", "All blocks of one launch · (N + 255) / 256 blocks", "Todos los bloques de un lanzamiento · (N + 255) / 256 bloques") },
    { id: "blk", kw: "block|workgroup|blockDim|blockIdx", name: L("Блок (workgroup)", "Block (workgroup)", "Bloque (workgroup)"), read: L("До 1024 потоков · целиком на одном CU · общий LDS", "Up to 1024 threads · runs on one CU · shares LDS", "Hasta 1024 hilos · corre en una CU · comparte LDS") },
    { id: "wave", kw: "wavefront|wave64|warp", name: L("Wavefront", "Wavefront", "Wavefront"), read: L("64 потока в ногу · warpSize = 64 на Instinct", "64 threads in lockstep · warpSize = 64 on Instinct", "64 hilos al unísono · warpSize = 64 en Instinct") },
    { id: "th", kw: "thread|threadIdx|index", name: L("Поток", "Thread", "Hilo"), read: L("i = blockIdx.x * blockDim.x + threadIdx.x · проверка i < N", "i = blockIdx.x * blockDim.x + threadIdx.x · check i < N", "i = blockIdx.x * blockDim.x + threadIdx.x · comprobar i < N") },
  ],
  steps: [
    s("grid", ["grid"], "Запуск ядра создаёт grid — все блоки сразу. Для N элементов по 256 потоков нужно (N + 255) / 256 блоков.", "A kernel launch creates a grid: all the blocks at once. For N elements at 256 threads you need (N + 255) / 256 blocks.", "Lanzar un kernel crea un grid: todos los bloques a la vez. Para N elementos con 256 hilos hacen falta (N + 255) / 256 bloques."),
    s("blk", ["blk"], "Блок — до 1024 потоков. Он целиком исполняется на одном CU, и его потоки делят LDS и могут синхронизироваться.", "A block has up to 1024 threads. It runs entirely on one CU, and its threads share LDS and can synchronize.", "Un bloque tiene hasta 1024 hilos. Corre entero en una CU, y sus hilos comparten LDS y pueden sincronizarse."),
    s("wave", ["wave"], "Внутри блока потоки идут группами по 64 — это wavefront. Размер блока лучше делать кратным 64.", "Inside a block, threads run in groups of 64: a wavefront. Make the block size a multiple of 64.", "Dentro de un bloque, los hilos van en grupos de 64: un wavefront. Conviene que el tamaño de bloque sea múltiplo de 64."),
    s("th", ["th"], "Каждый поток считает свой индекс i = blockIdx.x * blockDim.x + threadIdx.x и проверяет i < N — последний блок обычно заполнен не до конца.", "Each thread computes its index i = blockIdx.x * blockDim.x + threadIdx.x and checks i < N, because the last block is usually not full.", "Cada hilo calcula su índice i = blockIdx.x * blockDim.x + threadIdx.x y comprueba i < N, porque el último bloque no suele estar lleno."),
  ],
};
export function build(F) {
  F.base({ x: -20, y: -80, w: 230, d: 160, r: 8 }, 7);
  F.part("grid", "grid", { x: -8, y: -68, w: 206, d: 136, r: 3 }, 0, 3, { steps: 2, tone: "lo", name: "grid.tray" });
  for (let b = 0; b < 6; b++) {
    const x = (b % 3) * 66, y = -60 + Math.floor(b / 3) * 64, sel = b === 0 ? "blk" : "grid";
    F.part("b" + b, sel, { x, y, w: 58, d: 56, r: 1.5 }, 3, 4, { steps: 2, tone: "mid", tint: b === 0 ? "gold" : undefined, crease: "lo", name: "block" });
    for (let w = 0; w < 3; w++) {
      const wsel = b === 0 && w === 0 ? "wave" : sel, pts = [];
      for (let t = 0; t < 6; t++) pts.push([x + 4 + t * 9, y + 6 + w * 17, 7]);
      tokens(F, "t" + b + w, wsel, pts, 6, { name: "thread" });
    }
  }
  F.part("th", "th", { x: 4, y: 6 - 60 + 0, w: 6, d: 6, r: 0.6 }, 13, 10, { steps: 2, tint: "die", crease: "lo", name: "thread.i" });
}
