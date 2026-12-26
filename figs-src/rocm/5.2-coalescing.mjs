// 5.2 · Coalesced versus strided access: one wavefront reads one contiguous run of memory, or scattered lines.
import { L, s, tokens, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "r5-2", width: 620, height: 420, azimuth: 34, elevation: 32 };
export const meta = {
  id: spec.id, topic: "5.2",
  title: L("Слитный и разбросанный доступ", "Coalesced and strided access", "Acceso agrupado y disperso"),
  cap: L("Два wavefront читают HBM. Слева соседние потоки берут соседние адреса — одна широкая транзакция. Справа адреса разбросаны — много транзакций.", "Two wavefronts read HBM. On the left, neighboring threads take neighboring addresses: one wide transaction. On the right the addresses are scattered: many transactions.", "Dos wavefronts leen la HBM. A la izquierda, hilos vecinos toman direcciones vecinas: una transacción ancha. A la derecha las direcciones están dispersas: muchas transacciones."),
  nodes: [
    { id: "ok", kw: "coalesc|contiguous|neighbor", name: L("Слитный доступ", "Coalesced access", "Acceso agrupado"), read: L("Поток i читает адрес i · линии кэша используются целиком", "Thread i reads address i · cache lines are fully used", "El hilo i lee la dirección i · las líneas de caché se usan enteras") },
    { id: "bad", kw: "strid|scatter|transpose", name: L("Разбросанный доступ", "Strided access", "Acceso disperso"), read: L("Шаг между адресами · каждая линия почти пустая", "A stride between addresses · each line is almost empty", "Un salto entre direcciones · cada línea casi vacía") },
    { id: "mem", kw: "HBM|cache line|transaction|memory", name: L("Память и линии кэша", "Memory and cache lines", "Memoria y líneas de caché"), read: L("Данные идут блоками · читаются и ненужные байты", "Data moves in blocks · unused bytes are read too", "Los datos viajan en bloques · también se leen bytes que sobran") },
    { id: "lds", kw: "LDS|tile|padding|bank", name: L("Тайл в LDS", "A tile in LDS", "Un tile en LDS"), read: L("Прочитать слитно, переставить в LDS · padding против bank conflicts", "Read coalesced, rearrange in LDS · padding against bank conflicts", "Leer agrupado, reordenar en LDS · padding contra conflictos de banco") },
  ],
  steps: [
    s("mem", ["mem"], "Память отдаёт данные не по байту, а линиями кэша. Если из линии нужен один элемент, остальное прочитано зря.", "Memory hands out data in cache lines, not single bytes. If only one element of a line is needed, the rest is read for nothing.", "La memoria entrega datos por líneas de caché, no byte a byte. Si solo se necesita un elemento de la línea, el resto se lee para nada."),
    s("ok", ["ok"], "Слитный доступ: поток i читает элемент i. 64 потока берут один непрерывный кусок — несколько полных линий.", "Coalesced access: thread i reads element i. 64 threads take one contiguous run, a few full lines.", "Acceso agrupado: el hilo i lee el elemento i. 64 hilos toman un tramo continuo, unas pocas líneas completas."),
    s("bad", ["bad"], "Разбросанный доступ: между соседними потоками большой шаг, например чтение столбца матрицы. Каждая линия почти пустая, полоса HBM тратится впустую.", "Strided access: a large stride between neighboring threads, for example reading a matrix column. Each line is almost empty and HBM bandwidth is wasted.", "Acceso disperso: un salto grande entre hilos vecinos, por ejemplo al leer una columna de matriz. Cada línea va casi vacía y se desperdicia ancho de banda de HBM."),
    s("lds", ["lds"], "Решение: прочитать тайл слитно в LDS, переставить там и уже из LDS брать в нужном порядке. Padding на один элемент убирает конфликты банков.", "The fix: read a tile coalesced into LDS, rearrange it there, and take it from LDS in the order you need. One element of padding removes bank conflicts.", "La solución: leer un tile agrupado en LDS, reordenarlo ahí y tomarlo de LDS en el orden necesario. Un elemento de padding quita los conflictos de banco."),
  ],
};
export function build(F) {
  F.base({ x: -20, y: -80, w: 236, d: 160, r: 8 }, 7);
  for (let i = 0; i < 8; i++) F.part("line" + i, "mem", { x: -6 + i * 27, y: 30, w: 24, d: 36, r: 1 }, 0, 5, { steps: 2, tint: "hbm", crease: "lo", name: "cache.line" });
  const a = [], b = [];
  for (let t = 0; t < 4; t++) { a.push([2 + t * 12, -56, 0]); b.push([122 + t * 12, -56, 0]); }
  tokens(F, "wa", "ok", a, 8, { name: "thread" });
  tokens(F, "wb", "bad", b, 8, { name: "thread" });
  for (let t = 0; t < 4; t++) cable(F, "w", "ok", [6 + t * 12, -52, 8], [6 + t * 6, 48, 5], 20 + t * 3, { tone: "mid", name: "read" });
  for (let t = 0; t < 4; t++) cable(F, "w", "bad", [126 + t * 12, -52, 8], [33 + t * 54, 48, 5], 34 + t * 3, { name: "read" });
  F.part("lds", "lds", { x: 60, y: -20, w: 40, d: 30, r: 1.5 }, 0, 8, { steps: 2, tint: "gold", crease: "lo", name: "lds.tile" });
}
