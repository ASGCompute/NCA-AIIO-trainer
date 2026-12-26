// 6.1 · NIM: a container with the model, an optimized engine and a standard API; weights come from NGC; it picks a profile for the GPU.
import { L, s, srv, db, chip, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a6-1", width: 620, height: 420, azimuth: 34, elevation: 32 };
export const meta = {
  id: spec.id, topic: "6.1",
  title: L("Что внутри NIM", "What is inside a NIM", "Qué hay dentro de un NIM"),
  cap: L("Реестр NGC, контейнер NIM на GPU, приложение-клиент и мониторинг. Один контейнер — одна модель с готовым API.", "The NGC registry, a NIM container on a GPU, a client app and monitoring. One container, one model with a ready API.", "El registro NGC, un contenedor NIM sobre una GPU, una app cliente y el monitoreo. Un contenedor, un modelo con API lista."),
  nodes: [
    { id: "nim", kw: "NIM|microservice|container", name: L("Контейнер NIM", "NIM container", "Contenedor NIM"), read: L("Модель + движок + сервер API в одном образе", "Model + engine + API server in one image", "Modelo + motor + servidor de API en una imagen") },
    { id: "ngc", kw: "NGC|registry|download|cache", name: L("NGC", "NGC", "NGC"), read: L("Откуда скачиваются образ и веса; веса кэшируются", "Where the image and weights come from; weights are cached", "De donde vienen la imagen y los pesos; los pesos se guardan en caché") },
    { id: "eng", kw: "profile|TensorRT-LLM|vLLM|SGLang|engine", name: L("Движок и профиль", "Engine and profile", "Motor y perfil"), read: L("Под GPU выбираются движок, точность и число GPU", "Engine, precision and GPU count are picked for the GPU", "Se eligen motor, precisión y número de GPU según la GPU") },
    { id: "api", kw: "OpenAI|API|endpoint|client", name: L("OpenAI-совместимый API", "OpenAI-compatible API", "API compatible con OpenAI"), read: L("/v1/chat/completions · код клиента не меняется", "/v1/chat/completions · client code stays the same", "/v1/chat/completions · el código del cliente no cambia") },
    { id: "ops", kw: "health|metrics|Prometheus|Kubernetes|Helm|Operator", name: L("Здоровье и метрики", "Health and metrics", "Salud y métricas"), read: L("/v1/health/ready, метрики Prometheus, Helm и NIM Operator", "/v1/health/ready, Prometheus metrics, Helm and the NIM Operator", "/v1/health/ready, métricas de Prometheus, Helm y NIM Operator") },
  ],
  steps: [
    s("nim", ["nim"], "NIM — готовый контейнер: модель, оптимизированный движок инференса и сервер API. Входит в NVIDIA AI Enterprise.", "A NIM is a ready container: the model, an optimized inference engine and an API server. It is part of NVIDIA AI Enterprise.", "Un NIM es un contenedor listo: el modelo, un motor de inferencia optimizado y un servidor de API. Forma parte de NVIDIA AI Enterprise."),
    s("ngc", ["ngc"], "При первом запуске NIM скачивает веса из NGC (нужен API-ключ) и кэширует их на диске. Следующий старт быстрее.", "On first start the NIM downloads the weights from NGC (an API key is needed) and caches them on disk. The next start is faster.", "Al primer arranque el NIM descarga los pesos de NGC (hace falta una API key) y los guarda en disco. El siguiente arranque es más rápido."),
    s("eng", ["eng"], "NIM смотрит, какие GPU есть, и выбирает профиль: движок (TensorRT-LLM, vLLM или SGLang), точность и число GPU.", "The NIM detects the GPUs and picks a profile: the engine (TensorRT-LLM, vLLM or SGLang), the precision and the GPU count.", "El NIM detecta las GPU y elige un perfil: el motor (TensorRT-LLM, vLLM o SGLang), la precisión y el número de GPU."),
    s("api", ["api"], "Приложение обращается к нему по OpenAI-совместимому API. Сменить модель — значит сменить адрес и имя модели, а не код.", "The app talks to it through an OpenAI-compatible API. Changing models means changing the URL and model name, not the code.", "La app le habla por una API compatible con OpenAI. Cambiar de modelo es cambiar la URL y el nombre, no el código."),
    s("ops", ["ops"], "Есть эндпоинты здоровья для Kubernetes и метрики Prometheus. Helm-чарт и NIM Operator разворачивают и масштабируют реплики.", "There are health endpoints for Kubernetes and Prometheus metrics. A Helm chart and the NIM Operator deploy and scale replicas.", "Hay endpoints de salud para Kubernetes y métricas de Prometheus. Un chart de Helm y el NIM Operator despliegan y escalan réplicas."),
  ],
};
export function build(F) {
  F.base({ x: -30, y: -90, w: 260, d: 170, r: 8 }, 7);
  const n = db(F, "ngc", "ngc", -6, -60, 14, 0, 3, { name: "registry" });
  const g = chip(F, "gpu", "eng", 60, -74, 56, 56, 0, { name: "gpu", hbm: true });
  srv(F, "nim", "nim", 80, 0, 30, 30, 24, { name: "nim.container", ports: 2, bays: 1 });
  const top = [95, 15, 24];
  srv(F, "app", "api", -14, 30, 26, 26, 20, { name: "client", ports: 1, bays: 1 });
  F.cyl("ops", "ops", 196, -50, 3, 0, 18, { steps: 16, name: "gauge.post" });
  F.cyl("ops", "ops", 196, -50, 12, 18, 5, { steps: 40, tone: "hi", crease: "lo", name: "gauge" });
  srv(F, "k8s", "ops", 180, 24, 24, 22, 14, { name: "replica", ports: 1, bays: 1 });
  srv(F, "k8s2", "ops", 180, 50, 24, 22, 14, { name: "replica", ports: 1, bays: 1 });
  cable(F, "w", "ngc", n, top, 40);
  cable(F, "w", "eng", [g[0] - 6, 15, 24], [g[0], g[1], 7], 30);
  cable(F, "w", "api", [-1, 43, 20], top, 36);
  cable(F, "w", "ops", top, [196, -50, 23], 32);
  cable(F, "w", "ops", top, [192, 35, 14], 26);
}
