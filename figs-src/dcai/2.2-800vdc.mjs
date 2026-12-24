// 2.2 · Today's AC chain versus NVIDIA's 800 VDC: the back row has five conversion stages and thick 54 V copper in the rack; the front row converts MV straight to 800 VDC at the perimeter and needs far less copper.
import { L, s, cab, xfmr, itrack } from "./_kit.mjs";
export const spec = { id: "dcai-2-2", width: 660, height: 440, azimuth: 34, elevation: 26 };
export const meta = {
  id: spec.id, topic: "2.2",
  title: L("AC сегодня и 800 VDC завтра", "AC today and 800 VDC tomorrow", "CA hoy y 800 VCC mañana"),
  cap: L("Дальний ряд — классическая цепочка переменного тока: трансформатор, ИБП, PDU и полки питания в стойке. Ближний — 800 VDC: твердотельный трансформатор на периметре и тонкая шина к стойкам.", "The back row is the classic AC chain: transformer, UPS, PDU and power shelves in the rack. The front row is 800 VDC: a solid-state transformer at the perimeter and a slim busway to the racks.", "La fila del fondo es la cadena clásica de CA: transformador, SAI, PDU y estantes en el rack. La delantera es 800 VCC: un transformador de estado sólido en el perímetro y una barra delgada hasta los racks."),
  nodes: [
    { id: "ac", kw: "AC|переменн|alterna|415|480|stage|ступен|etapa|UPS|PDU", name: L("Цепочка AC", "AC chain", "Cadena de CA"), read: L("4–5 преобразований, у каждого свои потери", "4–5 conversions, each with its own losses", "4–5 conversiones, cada una con sus pérdidas") },
    { id: "cu", kw: "copper|медь|меди|cobre|54 ?V|200 kg|busbar|шин", name: L("Медь на 54 В", "Copper at 54 V", "Cobre a 54 V"), read: L("Большой ток: на 1 МВт стойки ~200 кг шин", "High current: ~200 kg of busbar for a 1 MW rack", "Mucha corriente: ~200 kg de barras para un rack de 1 MW") },
    { id: "sst", kw: "SST|solid.state|твердотельн|estado sólido|13\\.8|perimeter|периметр", name: L("SST на периметре", "SST at the perimeter", "SST en el perímetro"), read: L("13,8 кВ AC → 800 VDC одним шагом", "13.8 kV AC → 800 VDC in one step", "13,8 kV CA → 800 VCC en un paso") },
    { id: "dc", kw: "800 ?V|800 VDC|постоянн|continua|DC bus|45 ?%|85 ?%", name: L("Шина 800 VDC", "800 VDC busway", "Barra de 800 VCC"), read: L("+85 % мощности по тому же проводнику, −45 % меди", "85% more power on the same conductor, 45% less copper", "85 % más potencia por el mismo conductor, 45 % menos cobre") },
    { id: "rack", kw: "rack|стойк|Kyber|Rubin|DC.DC|1 MW|МВт", name: L("Стойка 800 VDC", "800 VDC rack", "Rack de 800 VCC"), read: L("DC/DC в стойке, путь к 1 МВт (Kyber)", "DC/DC in the rack, a path to 1 MW (Kyber)", "CC/CC en el rack, camino a 1 MW (Kyber)") },
  ],
  steps: [
    s("ac", ["ac"], "Сегодня: СН → трансформатор → ИБП (двойное преобразование) → PDU → полки питания в стойке. 4–5 ступеней, каждая теряет энергию.", "Today: MV → transformer → UPS (double conversion) → PDU → power shelves in the rack. 4–5 stages, each losing energy.", "Hoy: MT → transformador → SAI (doble conversión) → PDU → estantes en el rack. 4–5 etapas, cada una pierde energía."),
    s("cu", ["cu"], "В стойке ток идёт на 54 В — для сотен киловатт это огромные медные шины. Для стойки на 1 МВт — около 200 кг меди.", "Inside the rack the current runs at 54 V; for hundreds of kilowatts that means huge copper busbars, about 200 kg for a 1 MW rack.", "Dentro del rack la corriente va a 54 V; para cientos de kilovatios son barras de cobre enormes, unos 200 kg para un rack de 1 MW."),
    s("sst", ["sst"], "800 VDC: твердотельный трансформатор на периметре сразу делает из 13,8 кВ переменного 800 В постоянного.", "800 VDC: a solid-state transformer at the perimeter turns 13.8 kV AC straight into 800 V DC.", "800 VCC: un transformador de estado sólido en el perímetro convierte 13,8 kV CA directamente en 800 V CC."),
    s("dc", ["dc"], "По тому же проводнику идёт на 85 % больше мощности, меди нужно на 45 % меньше. Накопители ставят прямо на DC-шину.", "The same conductor carries 85% more power and needs 45% less copper. Storage connects right to the DC bus.", "El mismo conductor lleva un 85 % más de potencia con un 45 % menos de cobre. El almacenamiento se conecta directo al bus de CC."),
    s("rack", ["rack"], "В стойке остаётся DC/DC-преобразование. По оценке NVIDIA — до 5 % выше КПД и путь к стойкам на 1 МВт (Kyber, 2027).", "Only a DC/DC stage remains in the rack. NVIDIA estimates up to 5% better efficiency and a path to 1 MW racks (Kyber, 2027).", "En el rack queda solo una etapa CC/CC. NVIDIA estima hasta un 5 % más de eficiencia y un camino a racks de 1 MW (Kyber, 2027)."),
    s("", ["ac", "dc"], "Цена перехода — новые автоматы, разъёмы и правила работы: дуга постоянного тока гаснет хуже.", "The cost of the switch: new breakers, connectors and work rules, because a DC arc is harder to extinguish.", "El precio del cambio: nuevos interruptores, conectores y reglas de trabajo, porque un arco de CC se apaga peor."),
  ],
};
export function build(F) {
  F.base({ x: -16, y: -100, w: 290, d: 160, r: 8 }, 7);
  // back row: AC chain
  const y1 = -86;
  const m1 = cab(F, "ac", "ac", 0, y1, 22, 28, 32, { bays: 3, name: "mv" });
  const x1 = xfmr(F, "ac", "ac", 34, y1 + 1, 26, { name: "xfmr" });
  const u1 = cab(F, "ac", "ac", 74, y1, 22, 28, 34, { bays: 2, vents: 3, name: "ups" });
  const p1 = cab(F, "ac", "ac", 110, y1 + 2, 16, 24, 30, { bays: 1, name: "pdu" });
  const r1 = [];
  for (let i = 0; i < 3; i++) r1.push(itrack(F, "ac", "ac", 196 + i * 24, y1, 22, 26, 56, { name: "rack.ac", rows: 8 }));
  const W = (sel, pts, w = 1.4) => F.wire("w" + sel, sel, pts, { name: sel + ".feed", tone: "mid", width: w });
  W("ac", [[m1[0], m1[1], m1[2]], [m1[0], m1[1], 44], [x1[0], m1[1], 44], [x1[0], x1[1], x1[2]]]);
  W("ac", [[x1[0] + 6, x1[1], x1[2]], [x1[0] + 6, x1[1], 46], [u1[0], x1[1], 46], [u1[0], u1[1], u1[2]]]);
  W("ac", [[u1[0] + 4, u1[1], u1[2]], [u1[0] + 4, u1[1], 48], [p1[0], u1[1], 48], [p1[0], p1[1], p1[2]]]);
  // thick 54 V copper: wide bars from the PDU over to the racks (drawn heavy)
  r1.forEach((r, i) => F.wire("wcu", "cu", [[p1[0], p1[1] - 6 + i * 6, p1[2]], [p1[0], p1[1] - 6 + i * 6, 64 + i * 3], [r[0], p1[1] - 6 + i * 6, 64 + i * 3], [r[0], r[1], 64 + i * 3], [r[0], r[1], r[2]]], { name: "copper", tone: "mid", width: 3.2 }));
  // front row: 800 VDC
  const y2 = -4;
  const m2 = cab(F, "sst", "sst", 0, y2, 22, 28, 32, { bays: 3, name: "mv" });
  const s2 = cab(F, "sst", "sst", 40, y2, 30, 28, 30, { bays: 4, vents: 4, name: "sst", tint: "cu" });
  W("sst", [[m2[0], m2[1], m2[2]], [m2[0], m2[1], 42], [s2[0], m2[1], 42], [s2[0], s2[1], s2[2]]]);
  F.part("dc", "dc", { x: 60, y: y2 + 10, w: 166, d: 6, r: 0.8 }, 66, 5, { steps: 2, tone: "hi", crease: "lo", name: "dc.busway" });
  F.part("dc", "dc", { x: 62, y: y2 + 11, w: 4, d: 4, r: 0.4 }, 30, 36, { steps: 1, bevel: 0, tone: "mid", name: "dc.riser" });
  const r2 = [];
  for (let i = 0; i < 3; i++) r2.push(itrack(F, "rack", "rack", 160 + i * 24, y2, 22, 26, 66, { name: "rack.dc", rows: 9 }));
}
