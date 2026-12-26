// 8.2 · Monitoring and observability: a dashboard with p50/p95/p99 latency, a trace waterfall of one RAG request, a drift chart where production inputs move away from training data, SLI/SLO/SLA with an error-budget gauge, DCGM GPU metrics, and alerts.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a8-2", topic: "8.2",
  title: L("Мониторинг и наблюдаемость", "Monitoring and observability", "Monitorización y observabilidad"),
  cap: L("Смотрят на хвосты задержки, трассируют каждый запрос, ловят дрейф данных, сверяют SLI с SLO и тревожат по скорости сжигания бюджета ошибок, а не по каждому всплеску.", "Watch the latency tail, trace every request, catch data drift, compare SLIs to SLOs, and alert on error-budget burn rate rather than every spike.", "Se vigila la cola de latencia, se traza cada petición, se detecta la deriva de datos, se comparan SLI con SLO y se alerta por la velocidad de quema del presupuesto de errores, no por cada pico."),
  nodes: [
    n("tail", "p95|p99|tail|average|latency|хвост", L("Хвост задержки", "Latency tail", "Cola de latencia"), L("p95/p99, а не только среднее", "p95/p99, not only the average", "p95/p99, no solo la media")),
    n("trace", "tracing|OpenTelemetry|span|трассир", L("Трассировка", "Tracing", "Trazas"), L("Какой шаг запроса тормозит: поиск, реранк, LLM", "Which step of a request is slow: retrieval, rerank, LLM", "Qué paso de la petición es lento: búsqueda, reranking, LLM")),
    n("drift", "drift|shift|дрейф", L("Дрейф данных", "Data drift", "Deriva de datos"), L("Входы в продакшене уходят от обучающих", "Production inputs move away from training data", "Las entradas en producción se alejan de las de entrenamiento")),
    n("slo", "SLI|SLO|SLA|error budget|бюджет ошибок", L("SLI, SLO, SLA", "SLI, SLO, SLA", "SLI, SLO, SLA"), L("Измеряем, цель, обещание · бюджет ошибок", "Measured, target, promise · error budget", "Medido, objetivo, promesa · presupuesto de errores")),
    n("dcgm", "DCGM|GPU metrics|utilization|temperature", L("Метрики GPU", "GPU metrics", "Métricas de GPU"), L("DCGM Exporter → Prometheus", "DCGM Exporter → Prometheus", "DCGM Exporter → Prometheus")),
    n("alert", "alert|MTTD|MTTR|noisy|on-call|алерт", L("Алерты", "Alerts", "Alertas"), L("По симптомам SLO, без шума · MTTD и MTTR", "On SLO symptoms, without noise · MTTD and MTTR", "Por síntomas de SLO, sin ruido · MTTD y MTTR")),
  ],
  steps: [
    s("tail", [], "Средняя задержка прячет медленный хвост, поэтому смотрят p95 и p99.", "The average hides the slow tail, so teams track p95 and p99.", "La media oculta la cola lenta, por eso se vigilan p95 y p99."),
    s("trace", ["req"], "Распределённая трассировка (OpenTelemetry) показывает, какой шаг одного запроса тормозит: поиск, реранкинг или LLM.", "Distributed tracing (OpenTelemetry) shows which step of one request is slow: retrieval, reranking or the LLM.", "El trazado distribuido (OpenTelemetry) muestra qué paso de una petición es lento: búsqueda, reranking o el LLM."),
    s("drift", [], "Дрейф данных: входы в продакшене постепенно уходят от обучающих данных, и качество падает.", "Data drift: production inputs gradually shift away from the training data and quality drops.", "Deriva de datos: las entradas en producción se alejan poco a poco de los datos de entrenamiento y la calidad baja."),
    s("slo", [], "SLI — то, что измеряют, SLO — цель, SLA — обещание клиенту. Нарушение ловят заранее по скорости сжигания бюджета ошибок.", "The SLI is what you measure, the SLO is the target, the SLA is the promise to the customer. Catch a breach early by how fast the error budget burns.", "El SLI es lo que se mide, el SLO es el objetivo y el SLA es la promesa al cliente. Una infracción se detecta pronto por la velocidad de quema del presupuesto de errores."),
    s("dcgm", ["gpu"], "DCGM Exporter отдаёт метрики GPU — загрузку, память, температуру — в Prometheus.", "DCGM Exporter exports GPU metrics (utilization, memory, temperature) to Prometheus.", "DCGM Exporter exporta métricas de GPU (uso, memoria, temperatura) a Prometheus."),
    s("alert", [], "Сотни алертов в день — их перестают читать. Тревожьте по симптомам, связанным с SLO, и убирайте шум. MTTD и MTTR — среднее время обнаружения и устранения.", "Hundreds of alerts a day get ignored. Alert on SLO-linked symptoms and cut the noise. MTTD and MTTR are the mean time to detect and to resolve.", "Cientos de alertas al día acaban ignoradas. Alerta por síntomas ligados al SLO y elimina el ruido. MTTD y MTTR son el tiempo medio de detección y de resolución."),
  ],
};
