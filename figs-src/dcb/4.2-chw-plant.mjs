// 4.2 · A chilled water plant: CRAH units in the hall, chilled water pumps, chillers, cooling towers or dry coolers on the roof, a free-cooling heat exchanger and a storage tank.
import { L, s, cab, pipe } from "./_kit.mjs";
export const spec = { id: "dcb-4-2", width: 660, height: 460, azimuth: 34, elevation: 26 };
export const meta = {
  id: spec.id, topic: "4.2",
  title: L("Холодильный центр на охлаждённой воде", "A chilled water plant", "Una planta de agua fría"),
  cap: L("Тепло из зала уходит через CRAH в воду, чиллеры переносят его в контур конденсатора и наружу через градирни. Теплообменник free cooling работает в холодную погоду.", "Heat leaves the hall through CRAHs into water; chillers move it to the condenser loop and out through towers. The free-cooling heat exchanger works in cold weather.", "El calor sale de la sala por los CRAH al agua; las enfriadoras lo pasan al circuito de condensación y fuera por las torres. El intercambiador de free cooling trabaja con frío exterior."),
  nodes: [
    { id: "crah", kw: "CRAH|CRAC|air handler|кондиционер|climatizador|coil", name: L("CRAH в зале", "CRAHs in the hall", "CRAH en la sala"), read: L("Вентилятор + теплообменник на воде", "A fan plus a chilled water coil", "Ventilador + batería de agua") },
    { id: "pump", kw: "pump|насос|bomba|chilled water|охлаждённ", name: L("Насосы ОВ", "Chilled water pumps", "Bombas de agua fría"), read: L("Гоняют воду 12–18 °C по контуру", "Move 12–18 °C water around the loop", "Mueven agua a 12–18 °C por el circuito") },
    { id: "chiller", kw: "chiller|чиллер|enfriadora|compressor|компрессор", name: L("Чиллеры N+1", "Chillers N+1", "Enfriadoras N+1"), read: L("Компрессорный цикл переносит тепло", "A compressor cycle moves the heat", "Un ciclo de compresor traslada el calor") },
    { id: "tower", kw: "tower|градирн|torre|dry cooler|сухой|condenser|конденсатор", name: L("Градирни / сухие охладители", "Towers / dry coolers", "Torres / aerorrefrigeradores"), read: L("Отдают тепло наружному воздуху", "Reject heat to outdoor air", "Ceden el calor al aire exterior") },
    { id: "hx", kw: "free cooling|economizer|экономайзер|economizador|plate heat", name: L("Free cooling", "Free cooling", "Free cooling"), read: L("Зимой охлаждает воду без компрессоров", "Cools the water without compressors in winter", "En invierno enfría el agua sin compresores") },
    { id: "tes", kw: "storage|tank|бак|tanque|TES|thermal", name: L("Бак холода", "Chilled water tank", "Tanque de agua fría"), read: L("Держит охлаждение, пока перезапускаются чиллеры", "Keeps cooling while chillers restart", "Mantiene el frío mientras rearrancan las enfriadoras") },
  ],
  steps: [
    s("crah", ["crah"], "CRAH забирают горячий воздух из зала и отдают тепло воде в теплообменнике.", "CRAHs take hot air from the hall and pass the heat to water in their coils.", "Los CRAH toman aire caliente de la sala y pasan el calor al agua en su batería."),
    s("pump", ["pump"], "Насосы гоняют охлаждённую воду: подача 12–18 °C, возврат на 6–10 градусов теплее.", "Pumps move the chilled water: supply at 12–18 °C, return 6–10 degrees warmer.", "Las bombas mueven el agua fría: impulsión a 12–18 °C, retorno 6–10 grados más caliente."),
    s("chiller", ["chiller"], "Чиллеры компрессорным циклом переносят тепло из воды в контур конденсатора. Их ставят по схеме N+1.", "Chillers use a compressor cycle to move heat from the water into the condenser loop. They are installed N+1.", "Las enfriadoras usan un ciclo de compresor para pasar el calor al circuito de condensación. Se instalan N+1."),
    s("tower", ["tower"], "Градирни (испарением) или сухие охладители (без воды) отдают тепло наружу.", "Towers (by evaporation) or dry coolers (no water) reject the heat outside.", "Las torres (por evaporación) o los aerorrefrigeradores (sin agua) expulsan el calor."),
    s("hx", ["hx"], "Когда на улице холодно, вода охлаждается через теплообменник free cooling, а компрессоры отдыхают. Так падает PUE.", "When it is cold outside, the water is cooled through the free-cooling heat exchanger and compressors rest. That lowers PUE.", "Con frío exterior, el agua se enfría por el intercambiador de free cooling y los compresores descansan. Así baja el PUE."),
    s("tes", ["tes"], "Бак холодной воды даёт минуты охлаждения, пока чиллеры перезапускаются после перехода на генератор.", "A chilled water tank gives minutes of cooling while chillers restart after a switch to generator.", "Un tanque de agua fría da minutos de frío mientras las enfriadoras rearrancan tras pasar al generador."),
  ],
};
export function build(F) {
  F.base({ x: -16, y: -104, w: 290, d: 170, r: 8 }, 7);
  // hall with CRAH units (front left)
  F.part("hall", "", { x: -4, y: -4, w: 96, d: 58, r: 2 }, 0, 3, { steps: 2, tone: "lo", name: "hall.floor" }, F.grid({ x: -4, y: -4, w: 96, d: 58 }, 3, 12));
  const cr = [];
  for (let k = 0; k < 3; k++) { F.unit("crah", "crah", { x: 4 + k * 30, y: 30, w: 22, d: 16, r: 1 }, 3, 34, { face: "y", ports: 0, bays: 0, vents: 4, name: "crah" }); cr.push([15 + k * 30, 38, 37]); }
  // plant room: pumps, chillers, heat exchanger, tank
  const pumps = [];
  for (let k = 0; k < 2; k++) { F.cyl("pump", "pump", 116 + k * 16, 30, 5, 0, 10, { steps: 20, tone: "mid", name: "pump.motor" }); pumps.push([116 + k * 16, 30, 10]); }
  const ch = [];
  for (let k = 0; k < 2; k++) { F.unit("chiller", "chiller", { x: 104 + k * 50, y: -40, w: 42, d: 24, r: 1.5 }, 0, 24, { face: "y", ports: 0, bays: 2, vents: 4, name: "chiller" }); F.cyl("chiller", "chiller", 114 + k * 50, -46, 5, 0, 18, { steps: 20, tone: "lo", name: "chiller.shell" }); ch.push([125 + k * 50, -28, 24]); }
  F.part("hx", "hx", { x: 160, y: 14, w: 10, d: 26, r: 1 }, 0, 26, { steps: 2, tone: "hi", crease: "lo", name: "plate.hx" }, F.faceLines("y", { x: 160, y: 14, w: 10, d: 26 }, 2, 24, 1.6));
  F.cyl("tes", "tes", 220, 22, 16, 0, 52, { steps: 36, tone: "mid", name: "tank" }, F.line(F.k.sideArc(220, 22, 16, 26, F.P, 32), { tone: "lo" }));
  // roof: towers / dry coolers on a deck at the back
  F.part("roof", "", { x: 40, y: -96, w: 200, d: 30, r: 2 }, 0, 30, { steps: 2, tone: "lo", name: "deck" });
  const tw = [];
  for (let k = 0; k < 3; k++) { F.part("tower", "tower", { x: 52 + k * 62, y: -92, w: 46, d: 22, r: 1.5 }, 30, 22, { steps: 2, tone: "mid", name: "tower" }, F.faceLines("y", { x: 52 + k * 62, y: -92, w: 46, d: 22 }, 33, 49, 3)); for (const dx of [12, 34]) F.cyl("tower", "tower", 52 + k * 62 + dx, -81, 7, 52, 3, { steps: 24, tone: "hi", name: "fan" }); tw.push([75 + k * 62, -70, 30]); }
  // chilled water loop (blue) and condenser loop (red)
  pipe(F, "wpump", "pump", [[cr[0][0], cr[0][1] - 8, 30], [cr[0][0], 20, 30], [pumps[0][0], 20, 30], [pumps[0][0], 20, 18], [pumps[0][0], pumps[0][1], 18], [pumps[0][0], pumps[0][1], pumps[0][2]]], { tone: "blue" });
  pipe(F, "wpump", "pump", [[pumps[1][0], 25, 5], [pumps[1][0], 4, 5], [ch[0][0], 4, 5], [ch[0][0], -16, 5]], { tone: "blue" });
  pipe(F, "wcrah", "crah", [[cr[2][0], cr[2][1] - 8, 30], [cr[2][0], 12, 30], [cr[0][0], 12, 30]], { tone: "blue" });
  pipe(F, "wtower", "tower", [[ch[0][0] - 8, -34, 24], [ch[0][0] - 8, -34, 32], [ch[0][0] - 8, -58, 32], [tw[0][0], -58, 32], [tw[0][0], -58, 40], [tw[0][0], -70, 40]], { tone: "red" });
  pipe(F, "wtower", "tower", [[ch[1][0] + 8, -34, 24], [ch[1][0] + 8, -34, 32], [ch[1][0] + 8, -58, 32], [tw[2][0], -58, 32], [tw[2][0], -58, 40], [tw[2][0], -70, 40]], { tone: "red" });
  pipe(F, "whx", "hx", [[165, 14, 20], [165, -8, 20], [150, -8, 20], [150, -8, 46], [150, -70, 46]], { tone: "blue" });
  pipe(F, "wtes", "tes", [[204, 22, 12], [170, 22, 12]], { tone: "blue" });
}
