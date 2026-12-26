// 1.2 · The ROCm stack bottom up: GPU, amdgpu driver, ROCr runtime, HIP, libraries, frameworks.
import { L, s, chip, srv } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "r1-2", width: 620, height: 440, azimuth: 34, elevation: 30 };
export const meta = {
  id: spec.id, topic: "1.2",
  title: L("Стек ROCm снизу вверх", "The ROCm stack, bottom up", "La pila ROCm de abajo arriba"),
  cap: L("GPU с HBM, драйвер amdgpu, среда ROCr, слой HIP, полка библиотек и фреймворки сверху. Каждый слой опирается на нижний.", "A GPU with HBM, the amdgpu driver, the ROCr runtime, the HIP layer, a shelf of libraries and frameworks on top. Each layer rests on the one below.", "Una GPU con HBM, el driver amdgpu, el runtime ROCr, la capa HIP, un estante de bibliotecas y los frameworks arriba. Cada capa se apoya en la de abajo."),
  nodes: [
    { id: "gpu", kw: "GPU|Instinct|gfx942|gfx950", name: L("GPU Instinct", "Instinct GPU", "GPU Instinct"), read: L("Железо: gfx942 (MI300X), gfx950 (MI355X)", "The hardware: gfx942 (MI300X), gfx950 (MI355X)", "El hardware: gfx942 (MI300X), gfx950 (MI355X)") },
    { id: "drv", kw: "amdgpu|driver|kfd|/dev/kfd|/dev/dri", name: L("Драйвер amdgpu", "amdgpu driver", "Driver amdgpu"), read: L("Модуль ядра Linux · /dev/kfd и /dev/dri", "Linux kernel module · /dev/kfd and /dev/dri", "Módulo del kernel de Linux · /dev/kfd y /dev/dri") },
    { id: "rocr", kw: "ROCr|HSA|runtime|queue", name: L("ROCr (HSA)", "ROCr (HSA)", "ROCr (HSA)"), read: L("Низкоуровневая среда: очереди, память, сигналы", "Low-level runtime: queues, memory, signals", "Runtime de bajo nivel: colas, memoria, señales") },
    { id: "hip", kw: "HIP|hipcc|amdclang|compiler", name: L("HIP и компилятор", "HIP and the compiler", "HIP y el compilador"), read: L("C++ API, язык ядер, amdclang++ / hipcc", "C++ API, kernel language, amdclang++ / hipcc", "API en C++, lenguaje de kernels, amdclang++ / hipcc") },
    { id: "lib", kw: "rocBLAS|hipBLASLt|MIOpen|RCCL|library|libraries", name: L("Библиотеки", "Libraries", "Bibliotecas"), read: L("rocBLAS, hipBLASLt, MIOpen, RCCL, Composable Kernel", "rocBLAS, hipBLASLt, MIOpen, RCCL, Composable Kernel", "rocBLAS, hipBLASLt, MIOpen, RCCL, Composable Kernel") },
    { id: "fw", kw: "PyTorch|JAX|vLLM|framework", name: L("Фреймворки", "Frameworks", "Frameworks"), read: L("PyTorch, JAX, vLLM, SGLang · код почти не меняется", "PyTorch, JAX, vLLM, SGLang · code barely changes", "PyTorch, JAX, vLLM, SGLang · el código apenas cambia") },
  ],
  steps: [
    s("gpu", ["gpu"], "Внизу — сама GPU Instinct с памятью HBM. Компилятор собирает код под её архитектуру: gfx942 для MI300X, gfx950 для MI355X.", "At the bottom is the Instinct GPU itself with HBM. The compiler builds code for its architecture: gfx942 for MI300X, gfx950 for MI355X.", "Abajo está la propia GPU Instinct con HBM. El compilador genera código para su arquitectura: gfx942 para MI300X, gfx950 para MI355X."),
    s("drv", ["drv"], "Драйвер amdgpu — модуль ядра Linux. Он даёт устройства /dev/kfd и /dev/dri; их же пробрасывают в контейнер.", "The amdgpu driver is a Linux kernel module. It provides /dev/kfd and /dev/dri, the same devices you pass into a container.", "El driver amdgpu es un módulo del kernel de Linux. Ofrece /dev/kfd y /dev/dri, los mismos dispositivos que se pasan al contenedor."),
    s("rocr", ["rocr"], "ROCr — низкоуровневая среда по стандарту HSA: очереди команд, выделение памяти и сигналы.", "ROCr is the low-level runtime based on HSA: command queues, memory allocation and signals.", "ROCr es el runtime de bajo nivel basado en HSA: colas de comandos, reserva de memoria y señales."),
    s("hip", ["hip"], "HIP — C++ API и язык ядер поверх ROCr. amdclang++ (обёртка hipcc) компилирует ядра; один исходник собирается и для NVIDIA.", "HIP is the C++ API and kernel language on top of ROCr. amdclang++ (wrapped by hipcc) compiles kernels; the same source also builds for NVIDIA.", "HIP es la API en C++ y el lenguaje de kernels sobre ROCr. amdclang++ (con el envoltorio hipcc) compila los kernels; el mismo código compila también para NVIDIA."),
    s("lib", ["lib"], "Библиотеки дают готовые быстрые ядра: rocBLAS и hipBLASLt — матрицы, MIOpen — слои нейросетей, RCCL — обмен между GPU.", "Libraries give ready fast kernels: rocBLAS and hipBLASLt for matrices, MIOpen for neural network layers, RCCL for GPU-to-GPU exchange.", "Las bibliotecas dan kernels rápidos listos: rocBLAS y hipBLASLt para matrices, MIOpen para capas de redes neuronales, RCCL para el intercambio entre GPU."),
    s("fw", ["fw"], "Сверху — фреймворки: PyTorch, JAX, vLLM. Они вызывают библиотеки, поэтому код модели почти не меняется при переходе на AMD.", "On top are the frameworks: PyTorch, JAX, vLLM. They call the libraries, so model code barely changes when moving to AMD.", "Arriba están los frameworks: PyTorch, JAX, vLLM. Llaman a las bibliotecas, así que el código del modelo apenas cambia al pasar a AMD."),
  ],
};
export function build(F) {
  F.base({ x: -20, y: -76, w: 200, d: 152, r: 8 }, 7);
  chip(F, "gpu", "gpu", 40, -36, 80, 72, 0, { name: "gpu", hbm: true });
  F.part("drv", "drv", { x: 30, y: -46, w: 100, d: 92, r: 2 }, 7, 5, { steps: 2, tone: "lo", crease: "lo", name: "driver.slab" });
  F.part("rocr", "rocr", { x: 30, y: -46, w: 100, d: 92, r: 2 }, 12, 5, { steps: 2, tone: "mid", crease: "lo", name: "rocr.slab" });
  F.part("hip", "hip", { x: 30, y: -46, w: 100, d: 92, r: 2 }, 17, 6, { steps: 2, tint: "gold", crease: "lo", name: "hip.slab" });
  for (let i = 0; i < 4; i++) F.part("lib" + i, "lib", { x: 34 + (i % 2) * 48, y: -42 + Math.floor(i / 2) * 44, w: 44, d: 40, r: 1.5 }, 23, 8, { steps: 2, tone: i % 2 ? "mid" : "hi", tint: "cu", crease: "lo", name: "library" });
  srv(F, "fw0", "fw", 44, -30, 30, 26, 16, { z: 31, name: "framework", ports: 1, bays: 1 });
  srv(F, "fw1", "fw", 86, 4, 30, 26, 16, { z: 31, name: "framework", ports: 1, bays: 1 });
}
