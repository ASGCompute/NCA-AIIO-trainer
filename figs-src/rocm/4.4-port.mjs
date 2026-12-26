// 4.4 · Porting from CUDA: CUDA source passing through hipify-perl (text) or hipify-clang (parsed) into HIP, the warp-32 vs wavefront-64 trap with 64-bit masks, and a library map cuBLAS→hipBLAS, cuDNN→MIOpen, NCCL→RCCL.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r4-4", topic: "4.4",
  title: L("Перенос с CUDA", "Porting from CUDA", "Portar desde CUDA"),
  cap: L("hipify переводит код CUDA в HIP. Главная ловушка — wavefront из 64 потоков вместо warp из 32; библиотеки меняются на аналоги ROCm.", "hipify translates CUDA code into HIP. The main trap is the 64-thread wavefront instead of a 32-thread warp; libraries map to their ROCm counterparts.", "hipify traduce código CUDA a HIP. La trampa principal es el wavefront de 64 hilos en lugar del warp de 32; las bibliotecas se cambian por sus equivalentes de ROCm."),
  nodes: [
    n("perl", "hipify-perl", L("hipify-perl", "hipify-perl", "hipify-perl"), L("Замена текста · CUDA не нужна", "Text replacement · no CUDA needed", "Sustitución de texto · sin CUDA")),
    n("clang", "hipify-clang", L("hipify-clang", "hipify-clang", "hipify-clang"), L("Разбор кода · нужны заголовки CUDA", "Parses code · needs CUDA headers", "Analiza el código · necesita cabeceras CUDA")),
    n("warp", "warpSize|warp|wavefront|mask", L("32 → 64", "32 → 64", "32 → 64"), L("warpSize и 64-битные маски", "warpSize and 64-bit masks", "warpSize y máscaras de 64 bits")),
    n("libs", "cuBLAS|cuDNN|NCCL|Thrust|CUB", L("Карта библиотек", "Library map", "Mapa de bibliotecas"), L("cuBLAS → hipBLAS · cuDNN → MIOpen · NCCL → RCCL", "cuBLAS → hipBLAS · cuDNN → MIOpen · NCCL → RCCL", "cuBLAS → hipBLAS · cuDNN → MIOpen · NCCL → RCCL")),
  ],
  steps: [
    s("perl", ["txt"], "hipify-perl заменяет cuda* на hip* как текст. Быстро и без CUDA на машине, но сложный код может пропустить.", "hipify-perl swaps cuda* for hip* as plain text. Fast and needs no CUDA installed, but it can miss tricky code.", "hipify-perl cambia cuda* por hip* como texto. Rápido y sin CUDA instalado, pero puede saltarse código complicado."),
    s("clang", ["ast"], "hipify-clang разбирает код как компилятор и переводит точнее, но ему нужны заголовки CUDA.", "hipify-clang parses the code like a compiler and translates more precisely, but it needs the CUDA headers.", "hipify-clang analiza el código como un compilador y traduce con más precisión, pero necesita las cabeceras de CUDA."),
    s("warp", [], "Главная ловушка: warp NVIDIA — 32 потока, wavefront AMD — 64. Пишите warpSize вместо 32 и используйте 64-битные маски.", "The main trap: an NVIDIA warp is 32 threads, an AMD wavefront is 64. Use warpSize instead of 32 and 64-bit masks.", "La trampa principal: un warp de NVIDIA son 32 hilos, un wavefront de AMD son 64. Usa warpSize en lugar de 32 y máscaras de 64 bits."),
    s("libs", ["map"], "Библиотеки меняются по карте: cuBLAS → hipBLAS, cuDNN → MIOpen, NCCL → RCCL, Thrust → rocThrust, CUB → hipCUB.", "Libraries follow a map: cuBLAS → hipBLAS, cuDNN → MIOpen, NCCL → RCCL, Thrust → rocThrust, CUB → hipCUB.", "Las bibliotecas siguen un mapa: cuBLAS → hipBLAS, cuDNN → MIOpen, NCCL → RCCL, Thrust → rocThrust, CUB → hipCUB."),
  ],
};
