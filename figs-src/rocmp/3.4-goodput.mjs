// 3.4 · Benchmarks and goodput: requests as balls against two SLO gates (TTFT and ITL), goodput as the share passing both, a concurrency sweep with throughput rising and latency bending up, and a benchmark rig with real prompt lengths and warm-up.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p3-4", topic: "3.4",
  title: L("Бенчмарки и goodput", "Benchmarks and goodput", "Benchmarks y goodput"),
  cap: L("Goodput — доля запросов, уложившихся в SLO по TTFT и ITL. Честный бенчмарк использует реальные длины, перебирает concurrency и делает прогрев.", "Goodput is the share of requests that meet the TTFT and ITL SLOs. An honest benchmark uses real lengths, sweeps concurrency and warms up first.", "El goodput es la parte de las peticiones que cumplen los SLO de TTFT e ITL. Un benchmark honesto usa longitudes reales, recorre la concurrencia y calienta antes."),
  nodes: [
    n("slo", "SLO|TTFT|ITL", L("SLO", "SLO", "SLO"), L("Пороги по TTFT и ITL", "Thresholds for TTFT and ITL", "Umbrales de TTFT e ITL")),
    n("good", "goodput", L("Goodput", "Goodput", "Goodput"), L("Доля запросов внутри SLO", "Share of requests inside the SLO", "Parte de peticiones dentro del SLO")),
    n("sweep", "concurrency|sweep|throughput", L("Развёртка concurrency", "Concurrency sweep", "Barrido de concurrencia"), L("Пропускная способность растёт, задержка тоже", "Throughput rises, and so does latency", "Sube el rendimiento y también la latencia")),
    n("real", "real lengths|warm-up|benchmark", L("Честный бенчмарк", "Honest benchmark", "Benchmark honesto"), L("Реальные длины · прогрев", "Real lengths · warm-up", "Longitudes reales · calentamiento")),
  ],
  steps: [
    s("slo", [], "SLO задаёт пороги: например, первый токен не позже X и токены не реже Y.", "An SLO sets thresholds: for example, first token no later than X and tokens no slower than Y.", "Un SLO fija umbrales: por ejemplo, el primer token antes de X y los tokens no más lentos que Y."),
    s("good", ["pass"], "Goodput считает только запросы, прошедшие оба порога. Высокая пропускная способность с плохим хвостом goodput не даёт.", "Goodput counts only requests that pass both thresholds. High throughput with a bad tail does not give goodput.", "El goodput cuenta solo las peticiones que pasan ambos umbrales. Un rendimiento alto con una cola mala no da goodput."),
    s("sweep", ["up"], "Развёртка concurrency показывает, где пропускная способность ещё растёт, а задержка уже выходит за SLO.", "A concurrency sweep shows where throughput still rises but latency already breaks the SLO.", "Un barrido de concurrencia muestra dónde el rendimiento aún sube pero la latencia ya rompe el SLO."),
    s("real", [], "Бенчмарк гоняют на реальных длинах запросов и ответов и после прогрева, иначе цифры будут слишком хорошими.", "Run the benchmark on real prompt and answer lengths and after a warm-up, or the numbers look too good.", "El benchmark se hace con longitudes reales de petición y respuesta y tras calentar; si no, las cifras salen demasiado buenas."),
  ],
};
