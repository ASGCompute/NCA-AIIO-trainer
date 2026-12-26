// 2.1 · Compute Unit and wavefront: one CU opened up with SIMD units, Matrix Cores, a scalar unit, register files, LDS and L1; a wavefront of 64 lanes; divergence when lanes take different branches.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r2-1", topic: "2.1",
  title: L("CU, wavefront и регистры", "CUs, wavefronts and registers", "CU, wavefronts y registros"),
  cap: L("Compute Unit — аналог SM у NVIDIA: SIMD, Matrix Cores, регистры, LDS и L1. Потоки идут wavefront по 64, а ветвление внутри wavefront выполняется по очереди.", "A Compute Unit is the counterpart of an NVIDIA SM: SIMD units, Matrix Cores, registers, LDS and L1. Threads run in 64-wide wavefronts, and branches inside a wavefront run one after another.", "Una Compute Unit equivale al SM de NVIDIA: SIMD, Matrix Cores, registros, LDS y L1. Los hilos van en wavefronts de 64, y las ramas dentro de un wavefront se ejecutan por turnos."),
  nodes: [
    n("cu", "Compute Unit|CU|SM", L("Compute Unit", "Compute Unit", "Compute Unit"), L("Аналог SM · сотни CU на чипе", "Counterpart of an SM · hundreds per chip", "Equivale a un SM · cientos por chip")),
    n("simd", "SIMD|vector", L("SIMD", "SIMD", "SIMD"), L("Векторные блоки для обычных операций", "Vector units for ordinary math", "Unidades vectoriales para cálculos normales")),
    n("mfma", "Matrix Core|MFMA", L("Matrix Cores", "Matrix Cores", "Matrix Cores"), L("Умножение матриц", "Matrix multiplication", "Multiplicación de matrices")),
    n("reg", "VGPR|SGPR|register|LDS", L("Регистры и LDS", "Registers and LDS", "Registros y LDS"), L("VGPR · SGPR · LDS · L1", "VGPR · SGPR · LDS · L1", "VGPR · SGPR · LDS · L1")),
    n("wave", "wavefront|warp|64", L("Wavefront 64", "Wavefront of 64", "Wavefront de 64"), L("У NVIDIA warp — 32 потока", "NVIDIA warps have 32 threads", "En NVIDIA un warp tiene 32 hilos")),
    n("div", "divergence|branch|mask", L("Divergence", "Divergence", "Divergencia"), L("Ветки по очереди под маской", "Branches take turns under a mask", "Las ramas van por turnos con máscara")),
  ],
  steps: [
    s("cu", [], "Compute Unit — основной блок GPU AMD, как SM у NVIDIA. У MI300X их 304.", "The Compute Unit is the basic block of an AMD GPU, like an NVIDIA SM. MI300X has 304 of them.", "La Compute Unit es el bloque básico de una GPU AMD, como un SM de NVIDIA. La MI300X tiene 304."),
    s("simd", ["vec"], "SIMD-блоки выполняют одну инструкцию сразу для многих потоков: сложения, умножения, сравнения.", "SIMD units run one instruction for many threads at once: adds, multiplies, compares.", "Las unidades SIMD ejecutan una instrucción para muchos hilos a la vez: sumas, multiplicaciones, comparaciones."),
    s("mfma", ["mat"], "Matrix Cores выполняют инструкции MFMA — умножение блоков матриц, на котором держится AI.", "Matrix Cores run MFMA instructions — multiplying blocks of matrices, the core of AI work.", "Los Matrix Cores ejecutan instrucciones MFMA: multiplicar bloques de matrices, la base del trabajo de IA."),
    s("reg", [], "У каждого потока свои VGPR, общие для wavefront — SGPR. LDS и L1 — быстрая память внутри CU.", "Each thread has its own VGPRs; SGPRs are shared by the wavefront. LDS and L1 are fast memory inside the CU.", "Cada hilo tiene sus VGPR; los SGPR los comparte el wavefront. LDS y L1 son memoria rápida dentro de la CU."),
    s("wave", ["lanes"], "Wavefront на CDNA — 64 потока шагом в ногу. У NVIDIA warp — 32: это главная разница при переносе кода.", "A wavefront on CDNA is 64 threads in lockstep. An NVIDIA warp is 32 — the key difference when porting code.", "Un wavefront en CDNA son 64 hilos al mismo paso. Un warp de NVIDIA son 32: la diferencia clave al portar código."),
    s("div", ["mask"], "Если потоки wavefront идут в разные ветки if, ветки выполняются по очереди под маской, и часть потоков простаивает.", "If a wavefront's threads take different if-branches, the branches run one after another under a mask, and some threads sit idle.", "Si los hilos de un wavefront toman ramas distintas de un if, las ramas se ejecutan por turnos con máscara y parte de los hilos espera."),
  ],
};
