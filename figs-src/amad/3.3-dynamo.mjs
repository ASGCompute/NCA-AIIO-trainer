// 3.3 · NVIDIA Dynamo: disaggregated serving with separate prefill and decode pools, KV-aware routing, NIXL transfer, KV offload and a planner.
import { L, s, srv, db, chip, gate, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a3-3", width: 620, height: 440, azimuth: 34, elevation: 32 };
export const meta = {
  id: spec.id, topic: "3.3",
  title: L("Dynamo: раздельный сервинг", "Dynamo: disaggregated serving", "Dynamo: servicio desagregado"),
  cap: L("Запрос идёт через KV-aware router на пул prefill-GPU, KV-кэш по NIXL переходит в пул decode-GPU. Planner двигает GPU между пулами.", "A request goes through the KV-aware router to the prefill GPU pool; its KV cache moves over NIXL to the decode GPU pool. The planner moves GPUs between pools.", "La petición pasa por el router KV-aware al grupo de GPU de prefill; su caché KV pasa por NIXL al grupo de decode. El planner mueve GPU entre grupos."),
  nodes: [
    { id: "req", kw: "frontend|OpenAI-compatible|request", name: L("Фронтенд", "Frontend", "Frontend"), read: L("OpenAI-совместимый API принимает запросы", "An OpenAI-compatible API takes the requests", "Una API compatible con OpenAI recibe las peticiones") },
    { id: "router", kw: "router|KV-aware|routing|prefix", name: L("KV-aware router", "KV-aware router", "Router KV-aware"), read: L("Шлёт запрос туда, где префикс уже в кэше", "Sends a request where its prefix is already cached", "Envía la petición donde su prefijo ya está en caché") },
    { id: "pre", kw: "prefill worker|prefill", name: L("Prefill-воркеры", "Prefill workers", "Workers de prefill"), read: L("Свой пул GPU и свой параллелизм", "Their own GPU pool and parallelism", "Su propio grupo de GPU y su paralelismo") },
    { id: "nixl", kw: "NIXL|transfer|RDMA", name: L("NIXL", "NIXL", "NIXL"), read: L("Быстрая передача KV-кэша между GPU (NVLink, InfiniBand, RDMA)", "Fast KV-cache transfer between GPUs (NVLink, InfiniBand, RDMA)", "Transferencia rápida de caché KV entre GPU (NVLink, InfiniBand, RDMA)") },
    { id: "dec", kw: "decode worker|decode", name: L("Decode-воркеры", "Decode workers", "Workers de decode"), read: L("Генерируют токены без помех от prefill", "Generate tokens without prefill getting in the way", "Generan tokens sin que el prefill estorbe") },
    { id: "kvbm", kw: "KV Block Manager|KVBM|offload", name: L("KV Block Manager", "KV Block Manager", "KV Block Manager"), read: L("Выгружает KV-кэш в CPU, SSD или сетевое хранилище", "Offloads the KV cache to CPU memory, SSD or network storage", "Descarga la caché KV a memoria de CPU, SSD o almacenamiento en red") },
    { id: "planner", kw: "Planner|SLO|autoscal", name: L("Planner", "Planner", "Planner"), read: L("Следит за нагрузкой и SLO, перераспределяет GPU", "Watches load and SLOs, reassigns GPUs", "Vigila la carga y los SLO y reasigna GPU") },
  ],
  steps: [
    s("req", ["req"], "Запрос приходит во фронтенд Dynamo через OpenAI-совместимый API.", "A request reaches the Dynamo frontend through an OpenAI-compatible API.", "Una petición llega al frontend de Dynamo por una API compatible con OpenAI."),
    s("router", ["router"], "KV-aware router смотрит, у какого воркера уже есть KV-кэш для этого префикса (например, общий системный промпт), и шлёт туда. Повторный prefill не нужен.", "The KV-aware router checks which worker already holds the KV cache for this prefix (for example a shared system prompt) and sends it there. No repeated prefill.", "El router KV-aware mira qué worker ya tiene la caché KV de ese prefijo (por ejemplo, un system prompt común) y envía allí la petición. No se repite el prefill."),
    s("pre", ["pre"], "Prefill-воркеры обрабатывают промпт. Это отдельный пул GPU со своим параллелизмом: prefill упирается в вычисления.", "Prefill workers process the prompt. They are a separate GPU pool with their own parallelism: prefill is compute-bound.", "Los workers de prefill procesan el prompt. Son un grupo de GPU aparte con su propio paralelismo: el prefill depende del cómputo."),
    s("nixl", ["nixl"], "Готовый KV-кэш передаётся на decode-воркер через NIXL — библиотеку быстрой передачи данных по NVLink, InfiniBand или RDMA.", "The finished KV cache is sent to a decode worker via NIXL, a fast data-transfer library over NVLink, InfiniBand or RDMA.", "La caché KV lista se envía a un worker de decode con NIXL, una biblioteca de transferencia rápida por NVLink, InfiniBand o RDMA."),
    s("dec", ["dec"], "Decode-воркеры генерируют токены. Длинные промпты других пользователей им не мешают, поэтому ITL ровнее.", "Decode workers generate tokens. Other users' long prompts do not interrupt them, so ITL is steadier.", "Los workers de decode generan tokens. Los prompts largos de otros usuarios no los interrumpen, así que el ITL es más estable."),
    s("kvbm", ["kvbm"], "KV Block Manager выгружает редко нужный KV-кэш из HBM в память CPU, на SSD или в сетевое хранилище и возвращает его при повторе.", "The KV Block Manager offloads rarely used KV cache from HBM to CPU memory, SSD or network storage and brings it back when reused.", "El KV Block Manager descarga la caché KV poco usada de la HBM a memoria de CPU, SSD o almacenamiento en red y la recupera cuando se reutiliza."),
    s("planner", ["planner"], "Planner следит за очередями и SLO (TTFT, ITL) и перераспределяет GPU между prefill и decode.", "The planner watches queues and SLOs (TTFT, ITL) and reassigns GPUs between prefill and decode.", "El planner vigila colas y SLO (TTFT, ITL) y reasigna GPU entre prefill y decode."),
  ],
};
export function build(F) {
  F.base({ x: -30, y: -100, w: 270, d: 186, r: 8 }, 7);
  srv(F, "fe", "req", -18, 34, 26, 26, 20, { name: "frontend", ports: 1, bays: 1 });
  const q = [-5, 47, 20];
  gate(F, "rt", "router", 46, 33, 28, 18, { tint: "gold" });
  const r = [48, 47, 22];
  const p1 = chip(F, "p1", "pre", 96, -92, 36, 36, 0, { name: "prefill", hbm: true });
  const p2 = chip(F, "p2", "pre", 96, -44, 36, 36, 0, { name: "prefill", hbm: true });
  const d1 = chip(F, "d1", "dec", 180, -92, 36, 36, 0, { name: "decode", hbm: true });
  const d2 = chip(F, "d2", "dec", 180, -44, 36, 36, 0, { name: "decode", hbm: true });
  const k = db(F, "kv", "kvbm", 198, 44, 13, 0, 2, { name: "kvbm" });
  srv(F, "pl", "planner", 100, 34, 28, 24, 16, { name: "planner", ports: 1, bays: 1 });
  const pl = [114, 46, 16];
  cable(F, "w", "req", q, [r[0], r[1] + 6, 22], 28);
  cable(F, "w", "router", [r[0], r[1] - 6, 22], [p1[0] - 3, p1[1], 7], 30);
  cable(F, "w", "router", [r[0], r[1] - 2, 22], [p2[0] - 3, p2[1], 7], 26);
  cable(F, "w", "nixl", [p1[0] + 3, p1[1], 7], [d1[0] - 3, d1[1], 7], 16, { tone: "mid", width: 1.4 });
  cable(F, "w", "nixl", [p2[0] + 3, p2[1], 7], [d2[0] - 3, d2[1], 7], 16, { tone: "mid", width: 1.4 });
  cable(F, "w", "kvbm", [d2[0] + 3, d2[1] + 3, 7], k, 20);
  cable(F, "w", "planner", pl, [p2[0], p2[1] + 3, 7], 34);
  cable(F, "w", "planner", pl, [d2[0], d2[1] + 3, 7], 38);
}
