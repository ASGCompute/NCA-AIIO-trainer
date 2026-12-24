// 8.1 · PUE as a stack of yearly energy: the IT block at the bottom, cooling, power losses and lighting on top; two stacks compare a legacy site (PUE 1.6) with a modern one (PUE 1.2).
import { L, s } from "./_kit.mjs";
export const spec = { id: "dcb-8-1", width: 600, height: 460, azimuth: 34, elevation: 26 };
const K = 1.1; // drawing units per 1% of IT energy
export const meta = {
  id: spec.id, topic: "8.1",
  title: L("PUE: энергия IT и всё остальное", "PUE: IT energy and everything else", "PUE: energía de TI y todo lo demás"),
  cap: L("Высота — энергия за год. Нижний блок — IT (100 %), сверху охлаждение, потери в питании и освещение. Серое — охлаждение, медное — потери, золотое — свет. Слева старый ЦОД (PUE 1,6), справа современный (PUE 1,2).", "Height is energy over a year. The bottom block is IT (100%), with cooling, power losses and lighting on top. Grey is cooling, copper is losses, gold is lighting. Left: a legacy site (PUE 1.6); right: a modern one (PUE 1.2).", "La altura es la energía de un año. El bloque inferior es TI (100 %), encima refrigeración, pérdidas eléctricas e iluminación. Gris: refrigeración; cobre: pérdidas; dorado: luz. Izquierda: un sitio antiguo (PUE 1,6); derecha: uno moderno (PUE 1,2)."),
  nodes: [
    { id: "it", kw: "IT energy|энергия IT|energía de TI|IT load|IT-нагрузк|divid|делённ", name: L("Энергия IT", "IT energy", "Energía de TI"), read: L("Знаменатель PUE: серверы, сеть, хранилища", "The PUE denominator: servers, network, storage", "El denominador del PUE: servidores, red, almacenamiento") },
    { id: "cool", kw: "cooling|охлажд|refrigeración|chiller|чиллер|free cooling", name: L("Охлаждение", "Cooling", "Refrigeración"), read: L("Главная добавка: 40 % → 13 %", "The biggest overhead: 40% → 13%", "El mayor extra: 40 % → 13 %") },
    { id: "loss", kw: "loss|потер|pérdida|UPS|ИБП|transformer|трансформ", name: L("Потери в питании", "Power losses", "Pérdidas eléctricas"), read: L("ИБП, трансформаторы, кабели: 15 % → 5 %", "UPS, transformers, cables: 15% → 5%", "SAI, transformadores, cables: 15 % → 5 %") },
    { id: "light", kw: "lighting|освещ|iluminación|office|офис", name: L("Свет и прочее", "Lighting and other", "Luz y otros"), read: L("Освещение, охрана, офисы: 5 % → 2 %", "Lighting, security, offices: 5% → 2%", "Iluminación, seguridad, oficinas: 5 % → 2 %") },
    { id: "pue", kw: "PUE|total|вся энергия|energía total|1\\.2|1\\.6", name: L("PUE = вся ÷ IT", "PUE = total ÷ IT", "PUE = total ÷ TI"), read: L("160 ÷ 100 = 1,6 · 120 ÷ 100 = 1,2", "160 ÷ 100 = 1.6 · 120 ÷ 100 = 1.2", "160 ÷ 100 = 1,6 · 120 ÷ 100 = 1,2") },
  ],
  steps: [
    s("it", ["it"], "PUE считают по энергии за год. Знаменатель — энергия, которую потребило само IT-оборудование.", "PUE is computed from a year of energy. The denominator is the energy the IT equipment itself used.", "El PUE se calcula con la energía de un año. El denominador es la energía que usó el propio equipo de TI."),
    s("cool", ["cool"], "Самая большая добавка — охлаждение. Free cooling и тёплый зал сокращают её в разы.", "The biggest overhead is cooling. Free cooling and a warmer hall cut it several times over.", "El mayor extra es la refrigeración. El free cooling y una sala más cálida lo reducen varias veces."),
    s("loss", ["loss"], "Потери в ИБП, трансформаторах и кабелях. Эффективные ИБП и режим ECO их уменьшают.", "Losses in UPS, transformers and cables. Efficient UPS and ECO mode reduce them.", "Pérdidas en SAI, transformadores y cables. Los SAI eficientes y el modo ECO las reducen."),
    s("light", ["light"], "Освещение, охрана, офисы — небольшая, но постоянная доля.", "Lighting, security and offices are a small but constant share.", "Iluminación, seguridad y oficinas: una parte pequeña pero constante."),
    s("pue", ["pue"], "PUE = вся энергия ÷ энергия IT. Слева 160 ÷ 100 = 1,6, справа 120 ÷ 100 = 1,2. Идеал — 1,0.", "PUE = total energy ÷ IT energy. Left 160 ÷ 100 = 1.6, right 120 ÷ 100 = 1.2. The ideal is 1.0.", "PUE = energía total ÷ energía de TI. Izquierda 160 ÷ 100 = 1,6; derecha 120 ÷ 100 = 1,2. Lo ideal es 1,0."),
  ],
};
function stack(F, x, y, parts) {
  let z = 0;
  for (const [sel, pct, tint, tone] of parts) {
    F.part(sel, sel, { x, y, w: 48, d: 48, r: 1.5 }, z, pct * K, { steps: 2, tint, tone, crease: "lo", name: sel + ".block" }, F.seam({ x, y, w: 48, d: 48 }, z + pct * K));
    z += pct * K;
  }
  return z;
}
export function build(F) {
  F.base({ x: -20, y: -80, w: 200, d: 130, r: 8 }, 7);
  const a = stack(F, 0, -60, [["it", 100, "ghost", "mid"], ["cool", 40, "hbm", "hi"], ["loss", 15, "cu", "hi"], ["light", 5, "gold", "hi"]]);
  const b = stack(F, 100, -60, [["it", 100, "ghost", "mid"], ["cool", 13, "hbm", "hi"], ["loss", 5, "cu", "hi"], ["light", 2, "gold", "hi"]]);
  F.part("pue", "pue", { x: 0, y: -2, w: 148, d: 4, r: 0.6 }, 0, 2, { steps: 1, bevel: 0, tone: "hi", name: "ruler" });
}
