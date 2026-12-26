// 2.2 · The memory hierarchy as a staircase: registers, LDS, L2, Infinity Cache, HBM, each larger and slower than the last.
import { L, s } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "r2-2", width: 620, height: 420, azimuth: 30, elevation: 30 };
export const meta = {
  id: spec.id, topic: "2.2",
  title: L("Иерархия памяти", "The memory hierarchy", "La jerarquía de memoria"),
  cap: L("Лестница уровней памяти MI300X: регистры, LDS, L2, Infinity Cache и HBM. Чем ниже ступень, тем больше объём и выше задержка.", "A staircase of MI300X memory levels: registers, LDS, L2, Infinity Cache and HBM. The lower the step, the larger and slower it is.", "Una escalera de niveles de memoria de la MI300X: registros, LDS, L2, Infinity Cache y HBM. Cuanto más baja la escalera, más grande y lenta."),
  nodes: [
    { id: "reg", kw: "register|VGPR|SGPR", name: L("Регистры", "Registers", "Registros"), read: L("Свои у каждого потока · самые быстрые · 512 КБ VGPR на CU", "Private to each thread · fastest · 512 KB of VGPRs per CU", "Propios de cada hilo · los más rápidos · 512 KB de VGPR por CU") },
    { id: "lds", kw: "LDS|shared memory|__shared__", name: L("LDS", "LDS", "LDS"), read: L("64 КБ на CU (160 КБ у MI355X) · общая для блока", "64 KB per CU (160 KB on MI355X) · shared by a block", "64 KB por CU (160 KB en MI355X) · compartida por un bloque") },
    { id: "l2", kw: "L2|L1|cache", name: L("L1 и L2", "L1 and L2", "L1 y L2"), read: L("L1 в каждом CU · 4 МБ L2 на каждый XCD", "L1 in each CU · 4 MB of L2 per XCD", "L1 en cada CU · 4 MB de L2 por XCD") },
    { id: "ic", kw: "Infinity Cache|MALL", name: L("Infinity Cache", "Infinity Cache", "Infinity Cache"), read: L("256 МБ, общий для всех XCD", "256 MB shared by all XCDs", "256 MB compartida por todos los XCD") },
    { id: "hbm", kw: "HBM|HBM3|global memory|bandwidth", name: L("HBM", "HBM", "HBM"), read: L("192 ГБ · 5,3 ТБ/с · глобальная память ядер", "192 GB · 5.3 TB/s · global memory for kernels", "192 GB · 5,3 TB/s · memoria global de los kernels") },
  ],
  steps: [
    s("reg", ["reg"], "Наверху — регистры: они у каждого потока свои и отвечают за такт. Если потоку их не хватает, данные уходят в медленную память.", "At the top are registers: private to each thread and answering within a cycle. If a thread runs out, data spills to slow memory.", "Arriba están los registros: propios de cada hilo y responden en un ciclo. Si un hilo se queda sin ellos, los datos se desbordan a memoria lenta."),
    s("lds", ["lds"], "LDS — быстрая память внутри CU, общая для потоков одного блока. В неё кладут тайлы, которые читают много раз.", "LDS is fast memory inside a CU, shared by the threads of one block. Tiles that are read many times go here.", "LDS es memoria rápida dentro de una CU, compartida por los hilos de un bloque. Aquí van los tiles que se leen muchas veces."),
    s("l2", ["l2"], "Дальше кэши: L1 в каждом CU и L2 на каждом XCD. Соседние потоки, читающие соседние адреса, лучше всего попадают в кэш.", "Next come caches: L1 in each CU and L2 on each XCD. Neighboring threads reading neighboring addresses hit the cache best.", "Luego vienen las cachés: L1 en cada CU y L2 en cada XCD. Los hilos vecinos que leen direcciones vecinas aprovechan mejor la caché."),
    s("ic", ["ic"], "Infinity Cache на 256 МБ лежит в IOD и общая для всех XCD. Она снимает часть нагрузки с HBM.", "The 256 MB Infinity Cache sits in the IODs and is shared by all XCDs. It takes some load off the HBM.", "La Infinity Cache de 256 MB está en los IOD y la comparten todos los XCD. Quita parte de la carga a la HBM."),
    s("hbm", ["hbm"], "Внизу — HBM: 192 ГБ и 5,3 ТБ/с. Это самый большой и самый медленный уровень; многие ядра упираются именно в него.", "At the bottom is HBM: 192 GB at 5.3 TB/s. It is the largest and slowest level, and many kernels are limited by it.", "Abajo está la HBM: 192 GB a 5,3 TB/s. Es el nivel más grande y lento, y muchos kernels dependen de él."),
  ],
};
export function build(F) {
  F.base({ x: -20, y: -70, w: 232, d: 140, r: 8 }, 7);
  // registers at the back are the smallest and highest step, HBM at the front the widest and lowest
  const lv = [["reg", 0, 16, "pcb"], ["lds", 16, 24, "gold"], ["l2", 40, 34, "cu"], ["ic", 74, 56, "die"], ["hbm", 130, 82, "hbm"]];
  lv.forEach(([sel, x, w, tint], i) => {
    const h = 58 - i * 12;
    F.part(sel, sel, { x: -6 + x, y: -56, w: w - 2, d: 112, r: 2 }, 0, h, { steps: 3, tint, crease: "lo", name: sel + ".step" });
  });
  for (let i = 0; i < 6; i++) F.part("cell" + i, "hbm", { x: 132 + (i % 3) * 25, y: -40 + Math.floor(i / 3) * 44, w: 18, d: 30, r: 0.8 }, 10, 3, { steps: 1, tone: "hi", name: "hbm.stack" });
}
