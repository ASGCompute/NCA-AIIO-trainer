// 3.1 · One request on a GPU: the prompt is processed at once (prefill), the KV cache fills, then tokens come out one by one (decode).
import { L, s, chip, tokens, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a3-1", width: 620, height: 420, azimuth: 34, elevation: 30 };
export const meta = {
  id: spec.id, topic: "3.1",
  title: L("Prefill и decode", "Prefill and decode", "Prefill y decode"),
  cap: L("Токены промпта, GPU с HBM, KV-кэш и токены ответа. Prefill упирается в вычисления, decode — в пропускную способность памяти.", "Prompt tokens, the GPU with HBM, the KV cache and answer tokens. Prefill is compute-bound, decode is bound by memory bandwidth.", "Tokens del prompt, la GPU con HBM, la caché KV y los tokens de respuesta. Prefill depende del cómputo; decode, del ancho de banda de memoria."),
  nodes: [
    { id: "prompt", kw: "prompt|input token", name: L("Промпт", "Prompt", "Prompt"), read: L("Все входные токены известны сразу", "All input tokens are known at once", "Todos los tokens de entrada se conocen de inmediato") },
    { id: "prefill", kw: "prefill|compute-bound|TTFT", name: L("Prefill", "Prefill", "Prefill"), read: L("Один параллельный проход по всему промпту · упор в вычисления", "One parallel pass over the whole prompt · compute-bound", "Una pasada paralela por todo el prompt · limitado por cómputo") },
    { id: "w", kw: "weight|HBM|memory bandwidth", name: L("Веса в HBM", "Weights in HBM", "Pesos en HBM"), read: L("Каждый шаг decode читает все веса заново", "Every decode step reads all the weights again", "Cada paso de decode vuelve a leer todos los pesos") },
    { id: "kv", kw: "KV cache|KV-cache|key|value", name: L("KV-кэш", "KV cache", "Caché KV"), read: L("Растёт на каждый токен и с числом запросов", "Grows with every token and every request", "Crece con cada token y cada petición") },
    { id: "dec", kw: "decode|ITL|output token|memory-bound|autoregress", name: L("Decode", "Decode", "Decode"), read: L("По одному токену за шаг · упор в пропускную способность памяти", "One token per step · bound by memory bandwidth", "Un token por paso · limitado por el ancho de banda de memoria") },
  ],
  steps: [
    s("prompt", ["prompt"], "Запрос приходит: все токены промпта известны сразу.", "The request arrives: all prompt tokens are known at once.", "Llega la petición: todos los tokens del prompt se conocen de inmediato."),
    s("prefill", ["prompt"], "Prefill: весь промпт проходит через модель одним параллельным проходом. Здесь работают вычислительные блоки — этап compute-bound.", "Prefill: the whole prompt goes through the model in one parallel pass. The compute units do the work: this stage is compute-bound.", "Prefill: todo el prompt pasa por el modelo en una pasada paralela. Trabajan las unidades de cómputo: esta etapa depende del cómputo."),
    s("kv", ["kv"], "Ключи и значения внимания для каждого токена ложатся в KV-кэш в HBM. Появляется первый токен — это TTFT.", "Attention keys and values for every token go into the KV cache in HBM. The first token appears: that is TTFT.", "Las claves y valores de atención de cada token van a la caché KV en HBM. Aparece el primer token: ese es el TTFT."),
    s("dec", ["dec"], "Decode: токены идут по одному. Время между ними — ITL.", "Decode: tokens come out one at a time. The gap between them is ITL.", "Decode: los tokens salen de uno en uno. El tiempo entre ellos es el ITL."),
    s("w", ["w"], "Для каждого токена GPU читает все веса и весь KV-кэш, а считает мало. Поэтому decode упирается в память, и батч из многих запросов делит это чтение.", "For every token the GPU reads all weights and the whole KV cache but computes little. So decode is memory-bound, and a batch of many requests shares that read.", "Por cada token la GPU lee todos los pesos y toda la caché KV, pero calcula poco. Por eso decode depende de la memoria, y un batch de muchas peticiones comparte esa lectura."),
    s("kv", ["kv", "dec"], "С каждым токеном KV-кэш растёт. Длинный контекст и много запросов съедают память GPU.", "The KV cache grows with every token. Long contexts and many requests eat GPU memory.", "La caché KV crece con cada token. Contextos largos y muchas peticiones consumen la memoria de la GPU."),
  ],
};
export function build(F) {
  F.base({ x: -24, y: -84, w: 268, d: 168, r: 6 }, 7);
  F.part("rail", "prompt", { x: -8, y: -66, w: 44, d: 132, r: 2 }, 0, 3, { steps: 2, tone: "lo", name: "tray" });
  const pt = []; for (let i = 0; i < 8; i++) pt.push([4 + (i % 2) * 14, -56 + Math.floor(i / 2) * 28, 3]);
  tokens(F, "tok", "prompt", pt, 9, { name: "prompt.token" });
  const c = chip(F, "gpu", "prefill", 70, -40, 80, 80, 0, { name: "gpu", hbm: true, hbmSel: "w" });
  for (let i = 0; i < 4; i++) cable(F, "w", "prompt", [26, -52 + i * 28 + 4.5, 12], [c[0] - 16 + i * 2, c[1] - 6 + i * 4, 7], 16, { name: "prefill.feed" });
  // KV cache: a growing stack of HBM blocks beside the GPU
  const kv = { x: 170, y: -64, w: 22, d: 22 };
  for (let i = 0; i < 5; i++) F.part("kv", "kv", { ...kv, r: 1 }, i * 5, 5, { steps: 2, tint: "hbm", crease: "lo", name: "kv.block" });
  cable(F, "w", "kv", [c[0] + 10, c[1] - 10, 7], [181, -42, 12], 30, { name: "kv.write" });
  F.part("rail", "dec", { x: 170, y: -10, w: 60, d: 70, r: 2 }, 0, 3, { steps: 2, tone: "lo", name: "tray" });
  tokens(F, "out", "dec", [[176, 0, 3], [176, 18, 3], [176, 36, 3]], 9, { name: "answer.token" });
  F.part("out", "dec", { x: 196, y: 0, w: 9, d: 9, r: 0.6 }, 3, 9, { steps: 2, tone: "lo", tint: "ghost", name: "next.token" });
  cable(F, "w", "dec", [c[0] + 12, c[1] + 8, 7], [180, 4, 12], 20, { name: "decode.out" });
  cable(F, "w", "w", [c[0] - 22, c[1] + 26, 7], [c[0] + 2, c[1] + 2, 7], 9, { name: "hbm.read" });
}
