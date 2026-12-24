// Tap-to-explain terms in ROCm Certified Associate figure captions (regex source, whole word, case-sensitive), ru / en / es.
const g = (re, ru, en, es) => ({ re, t: { ru, en, es } });
export const GLOSSARY = [
  g("ROCm", "Открытая программная платформа AMD для вычислений и AI на GPU.", "AMD's open software platform for GPU computing and AI.", "La plataforma de software abierta de AMD para cómputo e IA en GPU."),
  g("HIP", "C++ API и язык ядер ROCm; один исходник для GPU AMD и NVIDIA.", "ROCm's C++ API and kernel language; one source for AMD and NVIDIA GPUs.", "La API en C++ y lenguaje de kernels de ROCm; un código para GPU AMD y NVIDIA."),
  g("HBM|HBM3", "Сверхбыстрая память рядом с кристаллом GPU.", "Very fast memory beside the GPU die.", "Memoria muy rápida junto al chip de la GPU."),
  g("XCD", "Вычислительный кристалл MI300: 38 активных CU и свой L2.", "An MI300 compute die: 38 active CUs and its own L2.", "Un die de cómputo de MI300: 38 CU activas y su propio L2."),
  g("IOD", "Кристалл ввода-вывода MI300: Infinity Cache, контроллеры памяти и связь чиплетов.", "An MI300 I/O die: Infinity Cache, memory controllers and chiplet links.", "Un die de E/S de MI300: Infinity Cache, controladores de memoria y enlaces entre chiplets."),
  g("OAM", "Открытый формат модуля ускорителя (OCP); 8 модулей ставят на плату UBB.", "An open accelerator module format (OCP); 8 modules go on a UBB board.", "Formato abierto de módulo acelerador (OCP); 8 módulos van en una placa UBB."),
  g("Infinity Cache", "Общий кэш последнего уровня в IOD: 256 МБ у MI300X.", "The shared last-level cache in the IODs: 256 MB on MI300X.", "La caché de último nivel compartida en los IOD: 256 MB en MI300X."),
  g("Infinity Fabric", "Шина AMD между чиплетами и между GPU в узле.", "AMD's link between chiplets and between GPUs in a node.", "El enlace de AMD entre chiplets y entre GPU de un nodo."),
  g("CU", "Compute Unit: блок из 4 SIMD, регистров и LDS, исполняет wavefront.", "Compute Unit: a block of 4 SIMDs, registers and LDS that runs wavefronts.", "Compute Unit: un bloque de 4 SIMD, registros y LDS que ejecuta wavefronts."),
  g("CPX", "Режим, в котором каждый XCD виден как отдельная GPU.", "A mode where each XCD shows up as a separate GPU.", "Un modo en el que cada XCD aparece como una GPU aparte."),
  g("LDS", "Local Data Share: быстрая общая память блока внутри CU (__shared__).", "Local Data Share: fast memory shared by a block inside a CU (__shared__).", "Local Data Share: memoria rápida compartida por un bloque dentro de una CU (__shared__)."),
  g("wavefront", "64 потока, которые исполняются в ногу на одном SIMD.", "64 threads that run in lockstep on one SIMD.", "64 hilos que se ejecutan al unísono en un SIMD."),
  g("RCCL", "Библиотека коллективных операций ROCm (аналог NCCL).", "ROCm's collective communication library (NCCL counterpart).", "La biblioteca de comunicaciones colectivas de ROCm (equivalente a NCCL)."),
  g("NIC", "Сетевая карта сервера.", "A server's network card.", "La tarjeta de red de un servidor."),
  g("PCIe", "Шина между CPU и GPU или сетевой картой; намного медленнее HBM.", "The bus between the CPU and a GPU or NIC; much slower than HBM.", "El bus entre la CPU y una GPU o NIC; mucho más lento que la HBM."),
];
