// 5.4 · ROCm profilers: rocprofv3 listing kernels and their time, rocprof-compute drawing a roofline with counters, rocprof-systems showing a CPU+GPU timeline, and amd-smi for temperature and clocks.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r5-4", topic: "5.4",
  title: L("Профилировщики ROCm", "ROCm profilers", "Perfiladores de ROCm"),
  cap: L("Сначала профиль всей программы, потом — самое дорогое ядро. rocprofv3 считает время ядер, rocprof-compute строит roofline, rocprof-systems показывает шкалу CPU и GPU.", "Profile the whole program first, then the most expensive kernel. rocprofv3 times kernels, rocprof-compute draws the roofline, rocprof-systems shows the CPU and GPU timeline.", "Primero el perfil de todo el programa y luego el kernel más caro. rocprofv3 mide los kernels, rocprof-compute dibuja el roofline y rocprof-systems muestra la línea de tiempo de CPU y GPU."),
  nodes: [
    n("v3", "rocprofv3|kernel-trace|stats", L("rocprofv3", "rocprofv3", "rocprofv3"), L("--kernel-trace --stats · время ядер", "--kernel-trace --stats · kernel times", "--kernel-trace --stats · tiempos de kernels")),
    n("comp", "rocprof-compute|roofline|counters", L("rocprof-compute", "rocprof-compute", "rocprof-compute"), L("Счётчики и roofline одного ядра", "Counters and roofline of one kernel", "Contadores y roofline de un kernel")),
    n("sys", "rocprof-systems|timeline|trace", L("rocprof-systems", "rocprof-systems", "rocprof-systems"), L("Шкала CPU + GPU · где простои", "CPU + GPU timeline · where the gaps are", "Línea de tiempo CPU + GPU · dónde hay huecos")),
    n("smi", "amd-smi|temperature|clock", L("amd-smi", "amd-smi", "amd-smi"), L("Температура, частоты, мощность", "Temperature, clocks, power", "Temperatura, frecuencias, potencia")),
  ],
  steps: [
    s("v3", ["rows"], "rocprofv3 --kernel-trace --stats показывает каждое ядро и его время. Сразу видно, что занимает больше всего.", "rocprofv3 --kernel-trace --stats lists every kernel and its time. You see at once what takes the most.", "rocprofv3 --kernel-trace --stats lista cada kernel y su tiempo. Se ve enseguida qué ocupa más."),
    s("comp", [], "rocprof-compute собирает аппаратные счётчики и рисует roofline: видно, упирается ядро в память или в вычисления.", "rocprof-compute collects hardware counters and draws the roofline: you see whether the kernel is memory- or compute-bound.", "rocprof-compute recoge contadores de hardware y dibuja el roofline: se ve si el kernel depende de la memoria o del cálculo."),
    s("sys", ["gap"], "rocprof-systems строит шкалу времени CPU и GPU вместе: видны простои GPU, пока CPU готовит данные.", "rocprof-systems builds one CPU and GPU timeline: you see the GPU idle while the CPU prepares data.", "rocprof-systems construye una línea de tiempo de CPU y GPU juntas: se ve la GPU ociosa mientras la CPU prepara datos."),
    s("smi", [], "amd-smi показывает температуру, частоты и мощность — если GPU троттлит, профиль врёт.", "amd-smi shows temperature, clocks and power — if the GPU throttles, the profile misleads.", "amd-smi muestra temperatura, frecuencias y potencia: si la GPU se estrangula, el perfil engaña."),
  ],
};
