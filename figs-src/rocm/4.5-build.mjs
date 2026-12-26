// 4.5 · Build and debug: hipcc compiling one source into a code object for gfx942, CMake with enable_language(HIP), rocgdb stepping into a kernel, and AMD_LOG_LEVEL=4 printing every runtime call.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r4-5", topic: "4.5",
  title: L("Сборка и отладка", "Build and debug", "Compilación y depuración"),
  cap: L("hipcc собирает код под нужную архитектуру через --offload-arch, CMake понимает HIP как язык. Отлаживают в rocgdb и смотрят лог вызовов через AMD_LOG_LEVEL.", "hipcc builds code for the right architecture with --offload-arch, and CMake treats HIP as a language. Debug with rocgdb and read the call log with AMD_LOG_LEVEL.", "hipcc compila para la arquitectura correcta con --offload-arch y CMake trata HIP como un lenguaje. Se depura con rocgdb y se lee el registro de llamadas con AMD_LOG_LEVEL."),
  nodes: [
    n("hipcc", "hipcc|offload-arch|amdclang", L("hipcc", "hipcc", "hipcc"), L("hipcc --offload-arch=gfx942", "hipcc --offload-arch=gfx942", "hipcc --offload-arch=gfx942")),
    n("cmake", "CMake|enable_language", L("CMake", "CMake", "CMake"), L("enable_language(HIP)", "enable_language(HIP)", "enable_language(HIP)")),
    n("gdb", "rocgdb|debug|breakpoint", L("rocgdb", "rocgdb", "rocgdb"), L("Точка останова внутри ядра", "A breakpoint inside a kernel", "Un punto de parada dentro del kernel")),
    n("log", "AMD_LOG_LEVEL|log", L("AMD_LOG_LEVEL", "AMD_LOG_LEVEL", "AMD_LOG_LEVEL"), L("=4 · печатает каждый вызов runtime", "=4 · prints every runtime call", "=4 · imprime cada llamada del runtime")),
  ],
  steps: [
    s("hipcc", ["build"], "hipcc — обёртка над amdclang++. Флаг --offload-arch=gfx942 собирает код именно для MI300X.", "hipcc wraps amdclang++. The --offload-arch=gfx942 flag builds code specifically for MI300X.", "hipcc envuelve a amdclang++. La opción --offload-arch=gfx942 compila el código para la MI300X."),
    s("cmake", [], "В CMake достаточно enable_language(HIP) и указать архитектуры — файлы .hip соберутся как обычный язык.", "In CMake, enable_language(HIP) and the target architectures are enough — .hip files build like any language.", "En CMake bastan enable_language(HIP) y las arquitecturas objetivo: los archivos .hip se compilan como cualquier lenguaje."),
    s("gdb", ["step"], "rocgdb — отладчик, который ставит точки останова внутри ядра и показывает переменные потоков GPU.", "rocgdb is a debugger that sets breakpoints inside kernels and shows the variables of GPU threads.", "rocgdb es un depurador que pone puntos de parada dentro de los kernels y muestra las variables de los hilos de la GPU."),
    s("log", ["lines"], "AMD_LOG_LEVEL=4 печатает каждый вызов runtime: видно, где программа упала или что она копирует.", "AMD_LOG_LEVEL=4 prints every runtime call: you see where the program failed or what it copies.", "AMD_LOG_LEVEL=4 imprime cada llamada del runtime: se ve dónde falló el programa o qué copia."),
  ],
};
