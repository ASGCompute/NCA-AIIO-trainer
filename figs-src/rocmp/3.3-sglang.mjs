// 3.3 · SGLang and routing: a radix tree of shared prompt prefixes holding KV cache (RadixAttention), agent requests reusing a long shared prefix, and a cache-aware router sending each request to the replica that already has its prefix.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p3-3", topic: "3.3",
  title: L("SGLang и маршрутизация", "SGLang and routing", "SGLang y enrutamiento"),
  cap: L("RadixAttention в SGLang хранит KV-кэш общих префиксов в дереве и переиспользует его. Маршрутизатор с учётом кэша отправляет запрос туда, где его префикс уже есть.", "SGLang's RadixAttention keeps the KV cache of shared prefixes in a tree and reuses it. A cache-aware router sends each request where its prefix already lives.", "RadixAttention de SGLang guarda la caché KV de prefijos comunes en un árbol y la reutiliza. Un enrutador consciente de la caché envía cada petición donde ya está su prefijo."),
  nodes: [
    n("radix", "RadixAttention|radix tree|prefix", L("RadixAttention", "RadixAttention", "RadixAttention"), L("Дерево общих префиксов с KV-кэшем", "A tree of shared prefixes with KV cache", "Un árbol de prefijos comunes con caché KV")),
    n("agent", "agent|shared prefix|system prompt", L("Агенты", "Agents", "Agentes"), L("Длинный общий префикс · много вызовов", "A long shared prefix · many calls", "Un prefijo común largo · muchas llamadas")),
    n("router", "router|cache-aware|routing", L("Маршрутизатор", "Router", "Enrutador"), L("Запрос туда, где есть его префикс", "Request goes where its prefix is", "La petición va donde está su prefijo")),
  ],
  steps: [
    s("radix", ["hit"], "RadixAttention хранит KV-кэш в дереве префиксов. Новый запрос с тем же началом не пересчитывает его.", "RadixAttention stores the KV cache in a prefix tree. A new request with the same beginning does not recompute it.", "RadixAttention guarda la caché KV en un árbol de prefijos. Una petición nueva con el mismo inicio no la recalcula."),
    s("agent", ["calls"], "Агенты шлют много запросов с одним длинным системным промптом и историей — переиспользование префикса здесь особенно выгодно.", "Agents send many requests with the same long system prompt and history — prefix reuse pays off most here.", "Los agentes envían muchas peticiones con el mismo prompt de sistema largo e historial: reutilizar el prefijo compensa sobre todo aquí."),
    s("router", ["route"], "Маршрутизатор с учётом кэша знает, на какой реплике лежит префикс, и отправляет запрос туда.", "A cache-aware router knows which replica holds the prefix and sends the request there.", "Un enrutador consciente de la caché sabe qué réplica tiene el prefijo y envía la petición allí."),
  ],
};
