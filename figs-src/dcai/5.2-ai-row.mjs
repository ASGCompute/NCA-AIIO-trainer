// 5.2 · A row in an AI hall: NVL72 GPU racks in liquid, a CDU at the row end, network racks mid-row, overhead busway and pipes on separate levels, and an air-cooled storage zone.
import { L, s, cab, itrack, pipe } from "./_kit.mjs";
export const spec = { id: "dcai-5-2", width: 680, height: 460, azimuth: 34, elevation: 26 };
export const meta = {
  id: spec.id, topic: "5.2",
  title: L("Ряд AI-зала", "A row in an AI hall", "Una fila de una sala de IA"),
  cap: L("GPU-стойки NVL72 на жидкости, CDU в торце ряда, сетевые стойки в середине. Над рядом — шинопровод и трубы на разных уровнях. Сзади — воздушная зона хранилища.", "NVL72 GPU racks on liquid, a CDU at the row end, network racks mid-row. Above the row: busway and pipes on separate levels. Behind: an air-cooled storage zone.", "Racks GPU NVL72 con líquido, una CDU al final de la fila, racks de red en medio. Sobre la fila: barra y tuberías a distintos niveles. Detrás: una zona de almacenamiento por aire."),
  nodes: [
    { id: "gpu", kw: "GPU rack|GPU-стойк|NVL72|racks de GPU|130 kW|кВт|density|плотн", name: L("GPU-стойки", "GPU racks", "Racks de GPU"), read: L("~130 кВт и ~1,4 т каждая, на жидкости", "About 130 kW and 1.4 t each, on liquid", "Unos 130 kW y 1,4 t cada uno, con líquido") },
    { id: "net", kw: "network|сетев|red|leaf|switch|mid.row|середин|cable length|длин", name: L("Сетевые стойки", "Network racks", "Racks de red"), read: L("В середине ряда: короче кабели и оптика", "Mid-row: shorter cables and optics", "En medio de la fila: cables y óptica más cortos") },
    { id: "cdu", kw: "CDU|coolant|теплоносит|refrigerante", name: L("CDU", "CDU", "CDU"), read: L("Обслуживает ряд, резерв N+1", "Serves the row, N+1 redundant", "Sirve a la fila, redundancia N+1") },
    { id: "bus", kw: "busway|шинопровод|barra|tap.off|отвод|power|питан", name: L("Шинопровод", "Busway", "Barra"), read: L("Верхний уровень, отводы к каждой стойке", "Upper level, a tap-off for each rack", "Nivel superior, una derivación por rack") },
    { id: "pipe", kw: "pipe|труб|tubería|overhead|над ряд|drip|поддон|leak|протеч", name: L("Трубы с поддоном", "Pipes with a drip tray", "Tuberías con bandeja"), read: L("Отдельно от электрики, с датчиками протечки", "Kept apart from power, with leak sensors", "Separadas de la energía, con sensores de fuga") },
    { id: "air", kw: "storage|хранилищ|almacenamiento|air.cooled|воздуш|aire|zone|зон", name: L("Воздушная зона", "Air-cooled zone", "Zona por aire"), read: L("Хранилище и управление: 10–30 кВт на стойку", "Storage and management: 10–30 kW per rack", "Almacenamiento y gestión: 10–30 kW por rack") },
  ],
  steps: [
    s("gpu", ["gpu"], "GPU-стойки NVL72: ~130 кВт и ~1,4 т каждая. Они стоят на жидкостном охлаждении.", "NVL72 GPU racks: about 130 kW and 1.4 t each, all on liquid cooling.", "Racks GPU NVL72: unos 130 kW y 1,4 t cada uno, todos con refrigeración líquida."),
    s("net", ["net"], "Сетевые стойки в середине ряда: кабели и оптика короче, их меньше, ниже задержка.", "Network racks sit mid-row: cables and optics are shorter and fewer, with lower latency.", "Los racks de red van en medio de la fila: cables y óptica más cortos y en menor cantidad, con menos latencia."),
    s("cdu", ["cdu"], "CDU в торце ряда обслуживает его стойки. Обычно ставят с резервом N+1.", "A CDU at the row end serves its racks, usually with N+1 redundancy.", "Una CDU al final de la fila sirve a sus racks, normalmente con redundancia N+1."),
    s("bus", ["bus"], "Шинопровод — на верхнем уровне, с отводами к каждой стойке от путей A и B.", "The busway runs on the upper level with a tap-off to each rack from paths A and B.", "La barra va en el nivel superior con una derivación a cada rack desde las rutas A y B."),
    s("pipe", ["pipe"], "Трубы — ниже и отдельно от электрики, над ними поддон с датчиками протечки.", "Pipes run lower and apart from the power, with a drip tray and leak sensors.", "Las tuberías van más abajo y separadas de la energía, con bandeja y sensores de fuga."),
    s("air", ["air"], "Хранилище и управление остаются воздушными на 10–30 кВт — отдельная зона зала.", "Storage and management stay air-cooled at 10–30 kW in a separate zone of the hall.", "El almacenamiento y la gestión siguen por aire a 10–30 kW en una zona aparte de la sala."),
  ],
};
export function build(F) {
  F.base({ x: -20, y: -104, w: 300, d: 166, r: 8 }, 7);
  const y = -24, xs = [];
  let x = 0;
  const row = [];
  for (let i = 0; i < 7; i++) {
    if (i === 3) { row.push(["net", itrack(F, "net", "net", x, y, 18, 30, 66, { name: "net.rack", rows: 12, tone: "hi" })]); x += 20; continue; }
    row.push(["gpu", itrack(F, "gpu", "gpu", x, y, 22, 30, 70, { name: "gpu.rack", rows: 9 })]); x += 24;
  }
  const c = cab(F, "cdu", "cdu", x + 6, y, 28, 30, 62, { bays: 2, vents: 3, name: "cdu" });
  // pipes: two headers just above the racks, carried on a drip tray that rests on the rack tops
  F.part("pipe", "pipe", { x: 0, y: y + 4, w: x - 2, d: 22, r: 0.6 }, 70, 2, { steps: 1, bevel: 0, tone: "lo", name: "drip.tray" });
  pipe(F, "wpipe", "pipe", [[2, y + 10, 74], [c[0] - 6, y + 10, 74], [c[0] - 6, c[1], 74], [c[0] - 6, c[1], c[2]]], { tone: "blue", width: 2 });
  pipe(F, "wpipe", "pipe", [[2, y + 20, 78], [c[0] + 6, y + 20, 78], [c[0] + 6, c[1], 78], [c[0] + 6, c[1], c[2]]], { tone: "red", width: 2 });
  for (const [k, r] of row) if (k === "gpu") pipe(F, "wpipe", "pipe", [[r[0], y + 10, 72], [r[0], y + 10, 70]], { tone: "blue", width: 1.2, ends: "none" });
  // busway on hangers well above the pipes, standing on two posts at the row ends
  for (const px of [-12, x + 40]) F.part("bus", "bus", { x: px, y: y + 2, w: 4, d: 4, r: 0.4 }, 0, 100, { steps: 1, bevel: 0, tone: "lo", name: "bus.post" });
  F.part("bus", "bus", { x: -12, y: y + 1, w: x + 56, d: 6, r: 0.8 }, 100, 5, { steps: 2, tone: "hi", crease: "lo", tint: "cu", name: "busway" });
  for (const [k, r] of row) F.wire("wbus", "bus", [[r[0], y + 4, 100], [r[0], y + 4, r[2]]], { name: "tapoff", tone: "mid", width: 1.1 });
  // air-cooled storage zone at the back
  for (let i = 0; i < 4; i++) itrack(F, "air", "air", 30 + i * 22, -92, 20, 26, 48, { name: "storage.rack", rows: 10 });
  F.unit("air", "air", { x: 140, y: -92, w: 24, d: 30, r: 1.5 }, 0, 44, { face: "x", ports: 0, bays: 0, vents: 4, name: "crah" });
}
