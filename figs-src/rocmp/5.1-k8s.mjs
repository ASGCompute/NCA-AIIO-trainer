// 5.1 · Kubernetes and monitoring: the AMD GPU Operator installing driver, device plugin, node labeller and metrics exporter on GPU nodes; a pod requesting amd.com/gpu; metrics flowing to Prometheus and Grafana with alerts.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p5-1", topic: "5.1",
  title: L("Kubernetes и мониторинг", "Kubernetes and monitoring", "Kubernetes y monitorización"),
  cap: L("AMD GPU Operator ставит на узлы драйвер, device plugin, node labeller и экспортёр метрик. Под просит amd.com/gpu, метрики идут в Prometheus и Grafana.", "The AMD GPU Operator installs the driver, device plugin, node labeller and metrics exporter on nodes. A pod requests amd.com/gpu, and metrics go to Prometheus and Grafana.", "El AMD GPU Operator instala en los nodos el driver, el device plugin, el node labeller y el exportador de métricas. Un pod pide amd.com/gpu y las métricas van a Prometheus y Grafana."),
  nodes: [
    n("op", "GPU Operator|device plugin|labeller", L("GPU Operator", "GPU Operator", "GPU Operator"), L("Драйвер · device plugin · labeller · экспортёр", "Driver · device plugin · labeller · exporter", "Driver · device plugin · labeller · exportador")),
    n("pod", "amd.com/gpu|resources.limits|pod", L("Под с GPU", "A pod with GPUs", "Un pod con GPU"), L("resources.limits: amd.com/gpu", "resources.limits: amd.com/gpu", "resources.limits: amd.com/gpu")),
    n("mon", "Device Metrics Exporter|Prometheus|Grafana", L("Метрики", "Metrics", "Métricas"), L("Exporter → Prometheus → Grafana", "Exporter → Prometheus → Grafana", "Exporter → Prometheus → Grafana")),
    n("alert", "alert", L("Алерты", "Alerts", "Alertas"), L("Температура, ошибки, простой", "Temperature, errors, idling", "Temperatura, errores, inactividad")),
  ],
  steps: [
    s("op", ["inst"], "AMD GPU Operator сам ставит на каждый GPU-узел драйвер, device plugin, node labeller и экспортёр метрик.", "The AMD GPU Operator installs the driver, device plugin, node labeller and metrics exporter on every GPU node by itself.", "El AMD GPU Operator instala por sí solo en cada nodo con GPU el driver, el device plugin, el node labeller y el exportador de métricas."),
    s("pod", ["sched"], "Под просит resources.limits: amd.com/gpu, и планировщик ставит его на узел со свободными GPU.", "A pod asks for resources.limits: amd.com/gpu, and the scheduler places it on a node with free GPUs.", "Un pod pide resources.limits: amd.com/gpu y el planificador lo coloca en un nodo con GPU libres."),
    s("mon", ["metrics"], "Device Metrics Exporter отдаёт метрики GPU в Prometheus, а Grafana рисует панели.", "The Device Metrics Exporter sends GPU metrics to Prometheus, and Grafana draws the dashboards.", "El Device Metrics Exporter envía métricas de GPU a Prometheus y Grafana dibuja los paneles."),
    s("alert", [], "На метрики вешают алерты: перегрев, рост ошибок, простаивающие GPU.", "Alerts sit on the metrics: overheating, rising errors, idle GPUs.", "Sobre las métricas se ponen alertas: sobrecalentamiento, errores en aumento, GPU ociosas."),
  ],
};
