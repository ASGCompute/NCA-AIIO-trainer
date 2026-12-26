// 2.1 · Inference metrics: a request timeline with prefill (reading the prompt) and decode (writing token by token); TTFT up to the first token, ITL between tokens; prefill compute-bound, decode memory-bound; and a latency histogram with p50 and p99.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p2-1", topic: "2.1",
  title: L("Метрики инференса", "Inference metrics", "Métricas de inferencia"),
  cap: L("TTFT — время до первого токена, ITL — время между токенами. Prefill упирается в вычисления, decode — в память. Смотрят p50 и p99, а не среднее.", "TTFT is time to the first token, ITL is time between tokens. Prefill is compute-bound, decode is memory-bound. Watch p50 and p99, not the average.", "TTFT es el tiempo hasta el primer token e ITL el tiempo entre tokens. El prefill depende del cálculo y el decode de la memoria. Se mira p50 y p99, no la media."),
  nodes: [
    n("pre", "prefill", L("Prefill", "Prefill", "Prefill"), L("Модель читает весь запрос сразу", "The model reads the whole prompt at once", "El modelo lee todo el prompt a la vez")),
    n("ttft", "TTFT|first token", L("TTFT", "TTFT", "TTFT"), L("Время до первого токена", "Time to first token", "Tiempo hasta el primer token")),
    n("dec", "decode|ITL|TPOT", L("Decode и ITL", "Decode and ITL", "Decode e ITL"), L("По одному токену · время между токенами", "One token at a time · time between tokens", "Un token cada vez · tiempo entre tokens")),
    n("bound", "compute-bound|memory-bound|bandwidth", L("Во что упирается", "What limits it", "Qué lo limita"), L("Prefill — вычисления, decode — память", "Prefill: compute, decode: memory", "Prefill: cálculo, decode: memoria")),
    n("pct", "p50|p99|percentile", L("p50 и p99", "p50 and p99", "p50 y p99"), L("Хвост важнее среднего", "The tail matters more than the mean", "La cola importa más que la media")),
  ],
  steps: [
    s("pre", ["read"], "Сначала prefill: модель читает весь запрос за один большой проход.", "First comes prefill: the model reads the whole prompt in one big pass.", "Primero el prefill: el modelo lee todo el prompt en una gran pasada."),
    s("ttft", [], "TTFT — сколько пользователь ждёт первого токена. Его определяет в основном prefill.", "TTFT is how long the user waits for the first token. Prefill mostly decides it.", "TTFT es cuánto espera el usuario el primer token. Lo decide sobre todo el prefill."),
    s("dec", ["tok"], "Дальше decode: по одному токену за шаг. ITL (или TPOT) — время между токенами.", "Then decode: one token per step. ITL (or TPOT) is the time between tokens.", "Luego el decode: un token por paso. ITL (o TPOT) es el tiempo entre tokens."),
    s("bound", [], "Prefill упирается в вычисления, decode — в пропускную способность памяти: каждый шаг читает все веса.", "Prefill is compute-bound, decode is memory-bandwidth-bound: every step reads all the weights.", "El prefill depende del cálculo, el decode del ancho de banda de memoria: cada paso lee todos los pesos."),
    s("pct", [], "Смотрят на p50 и p99: среднее прячет медленный хвост, который замечают пользователи.", "Watch p50 and p99: the average hides the slow tail that users notice.", "Se mira p50 y p99: la media oculta la cola lenta que notan los usuarios."),
  ],
};
