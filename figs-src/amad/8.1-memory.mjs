// 8.1 · Sizing GPU memory for a 70B model on 80 GB GPUs: FP16 needs two GPUs, FP8 fits on one with a little room for the KV cache.
import { L, s, chip, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a8-1", width: 620, height: 440, azimuth: 34, elevation: 26 };
const K = 0.6; // drawing units per GB
export const meta = {
  id: spec.id, topic: "8.1",
  title: L("Влезет ли 70B в GPU на 80 ГБ", "Will 70B fit on 80 GB GPUs", "¿Cabe un 70B en GPU de 80 GB?"),
  cap: L("Высота столбика — память одной GPU (80 ГБ). Серое — веса, золотое — место под KV-кэш. Слева FP16 на двух GPU, справа FP8 на одной.", "Column height is one GPU's memory (80 GB). Grey is weights, gold is room for the KV cache. Left: FP16 on two GPUs; right: FP8 on one.", "La altura de la columna es la memoria de una GPU (80 GB). Gris: pesos; dorado: espacio para la caché KV. Izquierda: FP16 en dos GPU; derecha: FP8 en una."),
  nodes: [
    { id: "fp16", kw: "FP16|BF16|2 bytes|140", name: L("FP16: 140 ГБ", "FP16: 140 GB", "FP16: 140 GB"), read: L("70B × 2 байта · не влезает в одну GPU", "70B × 2 bytes · does not fit on one GPU", "70B × 2 bytes · no cabe en una GPU") },
    { id: "tp", kw: "tensor parallel|TP|NVLink", name: L("TP = 2 по NVLink", "TP = 2 over NVLink", "TP = 2 por NVLink"), read: L("По ~70 ГБ весов на каждую GPU", "About 70 GB of weights on each GPU", "Unos 70 GB de pesos en cada GPU") },
    { id: "fp8", kw: "FP8|1 byte|quantiz", name: L("FP8: 70 ГБ", "FP8: 70 GB", "FP8: 70 GB"), read: L("70B × 1 байт · влезает в одну GPU", "70B × 1 byte · fits on one GPU", "70B × 1 byte · cabe en una GPU") },
    { id: "kv", kw: "KV cache|headroom|overhead", name: L("Запас под KV-кэш", "Room for the KV cache", "Espacio para la caché KV"), read: L("~10 ГБ · мало для длинных контекстов", "About 10 GB · little for long contexts", "Unos 10 GB · poco para contextos largos") },
  ],
  steps: [
    s("fp16", ["fp16"], "Память весов ≈ параметры × байты. 70B в FP16 (2 байта) = 140 ГБ. В одну GPU на 80 ГБ это не влезет.", "Weight memory ≈ parameters × bytes. 70B in FP16 (2 bytes) = 140 GB. That does not fit on one 80 GB GPU.", "Memoria de pesos ≈ parámetros × bytes. 70B en FP16 (2 bytes) = 140 GB. No cabe en una GPU de 80 GB."),
    s("tp", ["tp"], "Решение — тензорный параллелизм на 2 GPU, связанных NVLink: по ~70 ГБ весов на каждую.", "The fix is tensor parallelism over 2 GPUs linked by NVLink: about 70 GB of weights on each.", "La solución es paralelismo tensorial en 2 GPU unidas por NVLink: unos 70 GB de pesos en cada una."),
    s("fp8", ["fp8"], "Или квантизация в FP8 (1 байт): ~70 ГБ. Модель помещается в одну GPU. INT4 (0,5 байта) — ~35 ГБ.", "Or quantize to FP8 (1 byte): about 70 GB. The model fits on one GPU. INT4 (0.5 bytes) is about 35 GB.", "O cuantizar a FP8 (1 byte): unos 70 GB. El modelo cabe en una GPU. INT4 (0,5 bytes) son unos 35 GB."),
    s("kv", ["kv"], "Остаток ~10 ГБ уходит под KV-кэш, активации и накладные расходы. Для длинных контекстов и большого батча этого мало — тогда берут 2 GPU и в FP8.", "The remaining ~10 GB goes to the KV cache, activations and overhead. For long contexts and big batches that is little, so teams use 2 GPUs even in FP8.", "Los ~10 GB restantes van a la caché KV, activaciones y extras. Para contextos largos y batches grandes es poco, así que se usan 2 GPU incluso en FP8."),
    s("", ["fp16", "fp8", "kv", "tp"], "Правило: память ≈ параметры × байты + KV-кэш + запас 10–20 %.", "Rule of thumb: memory ≈ parameters × bytes + KV cache + 10–20% headroom.", "Regla: memoria ≈ parámetros × bytes + caché KV + 10–20 % de margen."),
  ],
};
function gpu(F, key, wsel, x, y) {
  const c = chip(F, key, wsel, x, y, 44, 44, 0, { name: "gpu", hbm: true });
  F.part(key, wsel, { x: c[0] - 8, y: c[1] - 8, w: 16, d: 16, r: 0.6 }, 7, 70 * K, { steps: 2, tint: "ghost", tone: "mid", crease: "lo", name: "weights" });
  F.part(key + "kv", "kv", { x: c[0] - 8, y: c[1] - 8, w: 16, d: 16, r: 0.6 }, 7 + 70 * K, 10 * K, { steps: 2, tint: "gold", tone: "hi", crease: "lo", name: "kv" });
  return [x + 4, y + 22, 3];
}
export function build(F) {
  F.base({ x: -14, y: -70, w: 230, d: 120, r: 8 }, 7);
  const a = gpu(F, "g0", "fp16", 0, -56), b = gpu(F, "g1", "fp16", 60, -56);
  gpu(F, "g2", "fp8", 156, -56);
  cable(F, "w", "tp", [a[0] + 18, -56 + 40, 3], [b[0] + 18, -56 + 40, 3], 8, { tone: "mid", width: 1.6 });
}
