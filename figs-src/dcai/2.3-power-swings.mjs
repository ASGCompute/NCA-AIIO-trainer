// 2.3 · Training power swings and how they are tamed: a row of columns shows load over time jumping between compute and sync phases; the smoothed row shows it after GPU power smoothing and an on-site battery (BESS) between the cluster and the grid.
import { L, s, cab, xfmr, batt } from "./_kit.mjs";
export const spec = { id: "dcai-2-3", width: 660, height: 440, azimuth: 34, elevation: 26 };
const sw = [62, 14, 60, 12, 64, 16, 58, 12, 62, 14, 60, 12];
export const meta = {
  id: spec.id, topic: "2.3",
  title: L("Скачки мощности при обучении", "Training power swings", "Picos de potencia del entrenamiento"),
  cap: L("Столбики — мощность кластера во времени. Дальний ряд: обучение скачет между счётом и синхронизацией. Ближний: после сглаживания в GPU и накопителя BESS сеть видит ровную нагрузку.", "Columns are cluster power over time. Back row: training jumps between compute and sync. Front row: after GPU smoothing and a BESS battery, the grid sees a steady load.", "Las columnas son la potencia del clúster en el tiempo. Fila del fondo: el entrenamiento salta entre cálculo y sincronización. Fila delantera: tras el suavizado en la GPU y el BESS, la red ve una carga estable."),
  nodes: [
    { id: "swing", kw: "swing|скач|pico|fluctuat|колебан|synchron|синхрон|lockstep|tens of MW|десятк", name: L("Скачки обучения", "Training swings", "Picos del entrenamiento"), read: L("Тысячи GPU одновременно: десятки МВт за доли секунды", "Thousands of GPUs at once: tens of MW in fractions of a second", "Miles de GPU a la vez: decenas de MW en fracciones de segundo") },
    { id: "gpu", kw: "smoothing|сглажив|suaviz|power cap|ramp|разгон|capacitor|конденсатор|burner|GB300", name: L("Сглаживание в GPU", "GPU power smoothing", "Suavizado en la GPU"), read: L("Лимит разгона, конденсаторы, power burner", "Ramp limits, capacitors, a power burner", "Límites de rampa, condensadores, power burner") },
    { id: "bess", kw: "BESS|battery|батаре|batería|storage|накопител|almacenamiento", name: L("Накопитель BESS", "BESS battery", "Baterías BESS"), read: L("Отдаёт и принимает энергию за миллисекунды", "Gives and takes energy in milliseconds", "Entrega y absorbe energía en milisegundos") },
    { id: "flat", kw: "steady|ровн|estable|smoothed|сглаженн|30 ?%", name: L("Ровная нагрузка", "Steady load", "Carga estable"), read: L("Пики ниже до 30 %, сеть и генераторы спокойны", "Peaks up to 30% lower; grid and gensets stay calm", "Picos hasta un 30 % menores; red y grupos tranquilos") },
    { id: "grid", kw: "grid|сеть|red|utility|generator|генератор|substation|подстанц", name: L("Сеть", "Grid", "Red"), read: L("Сети и ДГУ не любят резких перепадов", "Grids and gensets dislike sudden swings", "A la red y a los grupos no les gustan los saltos") },
  ],
  steps: [
    s("swing", ["swing"], "Тысячи GPU считают и синхронизируются одновременно. Мощность всего кластера скачет на десятки мегаватт за доли секунды.", "Thousands of GPUs compute and sync at the same moment. The whole cluster's power jumps by tens of megawatts in fractions of a second.", "Miles de GPU calculan y se sincronizan a la vez. La potencia del clúster salta decenas de megavatios en fracciones de segundo."),
    s("grid", ["grid"], "Сеть и генераторы плохо переносят такие колебания: возможны резонансы и отключения защит.", "Grids and generators handle such swings badly: resonance and protection trips can follow.", "La red y los generadores toleran mal estos saltos: puede haber resonancias y disparos de protecciones."),
    s("gpu", ["gpu"], "GB300 NVL72 сглаживает сам: ограничивает скорость разгона, держит энергию в конденсаторах, а в паузах догружает GPU (power burner).", "GB300 NVL72 smooths on its own: it limits ramp rate, stores energy in capacitors and fills pauses with a power burner.", "GB300 NVL72 suaviza por sí mismo: limita la rampa, guarda energía en condensadores y rellena las pausas con un power burner."),
    s("bess", ["bess"], "Накопитель BESS на площадке быстро отдаёт и принимает энергию и закрывает оставшиеся провалы.", "An on-site BESS gives and takes energy quickly and covers the remaining dips.", "Un BESS en el sitio entrega y absorbe energía rápido y cubre los huecos restantes."),
    s("flat", ["flat"], "Итог: пиковая нагрузка ниже до 30 %, сеть видит почти ровную линию.", "The result: peak demand up to 30% lower, and the grid sees an almost flat line.", "Resultado: la demanda pico baja hasta un 30 % y la red ve una línea casi plana."),
  ],
};
export function build(F) {
  F.base({ x: -16, y: -84, w: 290, d: 140, r: 8 }, 7);
  sw.forEach((h, i) => F.part("swing", "swing", { x: i * 12, y: -66, w: 9, d: 18, r: 0.6 }, 0, h, { steps: 2, tone: "mid", crease: "lo", name: "power.sample" }));
  sw.forEach((h, i) => F.part("flat", "flat", { x: i * 12, y: -14, w: 9, d: 18, r: 0.6 }, 0, 40 + (i % 2) * 3, { steps: 2, tone: "hi", crease: "lo", name: "power.sample" }));
  cab(F, "gpu", "gpu", 160, -70, 22, 26, 58, { bays: 3, ports: 4, name: "gb300.rack" });
  F.part("gpu", "gpu", { x: 162, y: -40, w: 18, d: 12, r: 0.6 }, 0, 12, { steps: 2, tint: "gold", tone: "hi", name: "capacitor.shelf" });
  const b = batt(F, "bess", "bess", 160, -10, 44, 30, 26, { tint: "hbm" });
  const g = xfmr(F, "grid", "grid", 228, -40, 30, { name: "grid.xfmr" });
  F.wire("wbess", "bess", [[b[0], b[1], b[2]], [b[0], b[1], 40], [g[0] - 6, b[1], 40], [g[0] - 6, g[1], 40], [g[0] - 6, g[1], g[2]]], { name: "bess.link", tone: "mid", width: 1.4 });
  F.wire("wgrid", "grid", [[171, -57, 58], [171, -57, 66], [g[0], -57, 66], [g[0], g[1], 66], [g[0], g[1], g[2]]], { name: "grid.feed", tone: "mid", width: 1.4 });
}
