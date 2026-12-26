// 1.1 · How a GPU computes: a CPU with a few big cores next to a GPU with thousands of small ones; the host prepares data and launches a kernel; a grid of blocks splits into 64-thread wavefronts; PCIe copies cost time.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r1-1", topic: "1.1",
  title: L("Как считает GPU", "How a GPU computes", "Cómo calcula una GPU"),
  cap: L("CPU — несколько сильных ядер, GPU — тысячи простых. Host готовит данные и запускает ядро на device, а ядро делится на блоки и wavefront по 64 потока.", "A CPU has a few strong cores, a GPU has thousands of simple ones. The host prepares data and launches a kernel on the device; the kernel splits into blocks and 64-thread wavefronts.", "Una CPU tiene pocos núcleos potentes y una GPU miles de núcleos simples. El host prepara los datos y lanza un kernel en el device; el kernel se divide en bloques y wavefronts de 64 hilos."),
  nodes: [
    n("cpu", "CPU|latency|core", L("CPU", "CPU", "CPU"), L("Мало сильных ядер · низкая задержка", "Few strong cores · low latency", "Pocos núcleos potentes · baja latencia")),
    n("gpu", "GPU|throughput|thread", L("GPU", "GPU", "GPU"), L("Тысячи потоков · пропускная способность", "Thousands of threads · throughput", "Miles de hilos · rendimiento")),
    n("host", "host|device|launch", L("Host и device", "Host and device", "Host y device"), L("CPU + RAM запускает ядра на GPU + HBM", "CPU + RAM launches kernels on GPU + HBM", "CPU + RAM lanza kernels en GPU + HBM")),
    n("grid", "grid|block|workgroup|wavefront", L("Grid → блоки → wavefront", "Grid → blocks → wavefronts", "Grid → bloques → wavefronts"), L("Блок до 1024 потоков · wavefront 64 потока", "Block up to 1024 threads · wavefront of 64", "Bloque de hasta 1024 hilos · wavefront de 64")),
    n("pcie", "PCIe|copy|transfer", L("Копии по PCIe", "PCIe copies", "Copias por PCIe"), L("Дорого: держите данные на GPU", "Costly: keep data on the GPU", "Costosas: mantén los datos en la GPU")),
  ],
  steps: [
    s("cpu", [], "CPU построен на низкую задержку: несколько сильных ядер с большими кэшами быстро решают одну задачу за другой.", "A CPU is built for low latency: a few strong cores with big caches finish one task after another quickly.", "La CPU está hecha para baja latencia: pocos núcleos potentes con cachés grandes terminan una tarea tras otra rápidamente."),
    s("gpu", ["thr"], "GPU построен на пропускную способность: тысячи лёгких потоков, и пока одни ждут память, другие считают.", "A GPU is built for throughput: thousands of light threads, and while some wait for memory, others compute.", "La GPU está hecha para el rendimiento: miles de hilos ligeros, y mientras unos esperan a la memoria, otros calculan."),
    s("host", ["launch"], "Host (CPU и его память) готовит данные и запускает ядро. Device (GPU и HBM) выполняет его в тысячах копий.", "The host (CPU and its memory) prepares data and launches the kernel. The device (GPU and HBM) runs it in thousands of copies.", "El host (la CPU y su memoria) prepara los datos y lanza el kernel. El device (GPU y HBM) lo ejecuta en miles de copias."),
    s("grid", [], "Запуск — это grid из блоков (workgroup до 1024 потоков). Внутри блока потоки идут группами по 64 — это wavefront.", "A launch is a grid of blocks (workgroups of up to 1024 threads). Inside a block, threads run in groups of 64 called wavefronts.", "Un lanzamiento es un grid de bloques (workgroups de hasta 1024 hilos). Dentro de un bloque, los hilos van en grupos de 64 llamados wavefronts."),
    s("pcie", ["copy"], "Копии между host и device по PCIe дорогие. Данные держат на GPU между шагами и копируют как можно реже.", "Copies between host and device over PCIe are costly. Data stays on the GPU between steps and is copied as rarely as possible.", "Las copias entre host y device por PCIe son costosas. Los datos se quedan en la GPU entre pasos y se copian lo menos posible."),
  ],
};
