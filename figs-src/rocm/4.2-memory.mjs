// 4.2 · Memory management: hipMalloc on the device, hipMemcpy host to device, pinned host memory for async copies, a workgroup sharing an LDS tile with __syncthreads, and atomicAdd on a shared counter.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r4-2", topic: "4.2",
  title: L("Управление памятью", "Memory management", "Gestión de memoria"),
  cap: L("Память GPU выделяют hipMalloc, данные копируют hipMemcpy. Pinned-память ускоряет асинхронные копии, а __shared__ и атомики помогают потокам работать вместе.", "GPU memory is allocated with hipMalloc and data is copied with hipMemcpy. Pinned memory speeds up async copies, and __shared__ and atomics let threads work together.", "La memoria de la GPU se reserva con hipMalloc y los datos se copian con hipMemcpy. La memoria pinned acelera las copias asíncronas, y __shared__ y los atómicos ayudan a los hilos a cooperar."),
  nodes: [
    n("malloc", "hipMalloc|hipFree", L("hipMalloc", "hipMalloc", "hipMalloc"), L("Выделить память на GPU · hipFree освобождает", "Allocate on the GPU · hipFree releases", "Reservar en la GPU · hipFree libera")),
    n("copy", "hipMemcpy", L("hipMemcpy", "hipMemcpy", "hipMemcpy"), L("Синхронная копия host ↔ device", "Synchronous host ↔ device copy", "Copia síncrona host ↔ device")),
    n("pinned", "hipHostMalloc|pinned|hipMemcpyAsync", L("Pinned и async", "Pinned and async", "Pinned y async"), L("hipHostMalloc + hipMemcpyAsync", "hipHostMalloc + hipMemcpyAsync", "hipHostMalloc + hipMemcpyAsync")),
    n("shared", "__shared__|__syncthreads|LDS", L("__shared__", "__shared__", "__shared__"), L("Общий тайл в LDS + барьер", "Shared LDS tile + barrier", "Tile compartido en LDS + barrera")),
    n("atomic", "atomicAdd|atomic", L("atomicAdd", "atomicAdd", "atomicAdd"), L("Безопасный общий счётчик", "A safe shared counter", "Un contador compartido seguro")),
  ],
  steps: [
    s("malloc", [], "hipMalloc выделяет буфер в HBM GPU, hipFree его освобождает — как malloc и free, но на device.", "hipMalloc allocates a buffer in GPU HBM and hipFree releases it — like malloc and free, but on the device.", "hipMalloc reserva un búfer en la HBM de la GPU y hipFree lo libera: como malloc y free, pero en el device."),
    s("copy", ["h2d"], "hipMemcpy копирует данные между host и device и ждёт окончания копии.", "hipMemcpy copies data between host and device and waits until the copy is done.", "hipMemcpy copia datos entre host y device y espera a que la copia termine."),
    s("pinned", ["async"], "Память, выделенная hipHostMalloc, закреплена (pinned): копии hipMemcpyAsync идут быстрее и не блокируют CPU.", "Memory from hipHostMalloc is pinned: hipMemcpyAsync copies run faster and do not block the CPU.", "La memoria de hipHostMalloc está fijada (pinned): las copias hipMemcpyAsync van más rápido y no bloquean la CPU."),
    s("shared", ["tile"], "Потоки одного workgroup кладут тайл в __shared__ (LDS), ждут друг друга на __syncthreads() и читают его много раз.", "Threads of one workgroup load a tile into __shared__ (LDS), wait for each other at __syncthreads() and read it many times.", "Los hilos de un workgroup cargan un tile en __shared__ (LDS), se esperan en __syncthreads() y lo leen muchas veces."),
    s("atomic", ["add"], "Когда многие потоки пишут в одну ячейку, atomicAdd делает это без потерь.", "When many threads write to one location, atomicAdd does it without losing updates.", "Cuando muchos hilos escriben en una posición, atomicAdd lo hace sin perder actualizaciones."),
  ],
};
