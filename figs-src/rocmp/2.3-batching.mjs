// 2.3 · Batching and prefill: static batching waiting for the slowest request, continuous batching adding requests at every step, chunked prefill slicing a long prompt between decode steps, and disaggregated prefill/decode on separate GPUs.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p2-3", topic: "2.3",
  title: L("Батчинг и prefill", "Batching and prefill", "Batching y prefill"),
  cap: L("Continuous batching добавляет новые запросы на каждом шаге, chunked prefill не даёт длинному запросу тормозить decode, а disaggregated P/D разносит фазы по разным GPU.", "Continuous batching adds new requests at every step, chunked prefill stops a long prompt from stalling decode, and disaggregated P/D puts the phases on different GPUs.", "El continuous batching añade peticiones en cada paso, el chunked prefill evita que un prompt largo frene el decode y el P/D desagregado pone las fases en GPU distintas."),
  nodes: [
    n("static", "static batching", L("Статический батч", "Static batching", "Batching estático"), L("Все ждут самый длинный запрос", "Everyone waits for the longest request", "Todos esperan a la petición más larga")),
    n("cont", "continuous batching", L("Continuous batching", "Continuous batching", "Continuous batching"), L("Новые запросы входят на каждом шаге", "New requests join at every step", "Las peticiones nuevas entran en cada paso")),
    n("chunk", "chunked prefill", L("Chunked prefill", "Chunked prefill", "Chunked prefill"), L("Длинный prefill порциями между decode", "A long prefill in chunks between decodes", "Un prefill largo en trozos entre decodes")),
    n("pd", "disaggregated|prefill/decode|P/D", L("Disaggregated P/D", "Disaggregated P/D", "P/D desagregado"), L("Prefill и decode на разных GPU", "Prefill and decode on different GPUs", "Prefill y decode en GPU distintas")),
  ],
  steps: [
    s("static", [], "В статическом батче GPU ждёт, пока закончит самый длинный ответ, и только потом берёт новые запросы.", "In static batching, the GPU waits for the longest answer to finish before taking new requests.", "En el batching estático, la GPU espera a que termine la respuesta más larga antes de tomar peticiones nuevas."),
    s("cont", ["join"], "Continuous batching добавляет и убирает запросы на каждом шаге decode — GPU всегда загружена.", "Continuous batching adds and removes requests at every decode step — the GPU stays busy.", "El continuous batching añade y quita peticiones en cada paso de decode: la GPU siempre está ocupada."),
    s("chunk", ["slice"], "Chunked prefill режет длинный запрос на порции и смешивает их с шагами decode, чтобы остальные не ждали.", "Chunked prefill cuts a long prompt into chunks and mixes them with decode steps so others do not wait.", "El chunked prefill corta un prompt largo en trozos y los mezcla con los pasos de decode para que los demás no esperen."),
    s("pd", ["kv"], "Disaggregated P/D отдаёт prefill одним GPU, decode — другим и передаёт между ними KV-кэш.", "Disaggregated P/D gives prefill to some GPUs and decode to others, passing the KV cache between them.", "El P/D desagregado da el prefill a unas GPU y el decode a otras, pasando la caché KV entre ellas."),
  ],
};
