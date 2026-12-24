// 3.2 · The liquid cooling chain of an AI hall: cold plates on GPUs → rack manifolds → CDU (heat exchanger, pumps, filter) → facility water → dry coolers outside; CRAH units take the remaining air heat.
import { L, s, cab, itrack, pipe, chip } from "./_kit.mjs";
export const spec = { id: "dcai-3-2", width: 680, height: 460, azimuth: 34, elevation: 26 };
export const meta = {
  id: spec.id, topic: "3.2",
  title: L("Жидкостный контур AI-зала", "The liquid loop of an AI hall", "El circuito líquido de una sala de IA"),
  cap: L("Синее — подача, красное — возврат. Холодные пластины на GPU отдают тепло в контур TCS, CDU передаёт его в воду здания FWS, сухие охладители — наружу. Остаток тепла в воздухе снимает CRAH.", "Blue is supply, red is return. Cold plates on the GPUs pass heat to the TCS loop, the CDU hands it to the building's FWS water, and dry coolers reject it outside. A CRAH takes the heat left in the air.", "Azul es impulsión, rojo es retorno. Las placas frías de las GPU pasan el calor al circuito TCS, la CDU lo entrega al agua FWS del edificio y los aerorrefrigeradores lo expulsan. Un CRAH retira el calor que queda en el aire."),
  nodes: [
    { id: "plate", kw: "cold plate|холодн.* пластин|placa|DLC|direct.to.chip|chip", name: L("Холодные пластины", "Cold plates", "Placas frías"), read: L("На GPU и CPU: ~85–90 % тепла в жидкость", "On GPUs and CPUs: ~85–90% of the heat into liquid", "Sobre GPU y CPU: ~85–90 % del calor al líquido") },
    { id: "rack", kw: "manifold|коллектор|colector|rack|стойк|quick", name: L("Стойки и коллекторы", "Racks and manifolds", "Racks y colectores"), read: L("~1,5 л/мин на кВт при ΔT 10 К", "About 1.5 L/min per kW at ΔT 10 K", "Unos 1,5 L/min por kW con ΔT 10 K") },
    { id: "tcs", kw: "TCS|secondary|вторичн|technology cooling|PG25", name: L("Контур TCS", "TCS loop", "Circuito TCS"), read: L("Чистый теплоноситель, фильтрация 25–50 мкм", "Clean coolant, 25–50 µm filtration", "Refrigerante limpio, filtrado de 25–50 µm") },
    { id: "cdu", kw: "CDU|coolant distribution|heat exchanger|теплообмен|intercambiador|approach|pump|насос", name: L("CDU", "CDU", "CDU"), read: L("Теплообменник, насосы, фильтры, датчики", "Heat exchanger, pumps, filters, sensors", "Intercambiador, bombas, filtros, sensores") },
    { id: "fws", kw: "FWS|facility water|вода здания|primary|первичн|agua", name: L("Контур FWS", "FWS loop", "Circuito FWS"), read: L("Вода здания до 45 °C (W45)", "Building water up to 45 °C (W45)", "Agua del edificio hasta 45 °C (W45)") },
    { id: "dry", kw: "dry cooler|сухой|сухие|aerorrefrig|chiller|чиллер|heat rejection|отвод", name: L("Сухие охладители", "Dry coolers", "Aerorrefrigeradores"), read: L("Тёплая вода охлаждается воздухом без чиллеров", "Warm water is cooled by air without chillers", "El agua templada se enfría con aire sin enfriadoras") },
    { id: "crah", kw: "CRAH|air|воздух|aire|RDHx|residual|остат", name: L("CRAH для остатка", "CRAH for the rest", "CRAH para el resto"), read: L("10–15 % тепла всё ещё уходит в воздух", "10–15% of the heat still goes to air", "El 10–15 % del calor aún va al aire") },
  ],
  steps: [
    s("plate", ["plate"], "Холодные пластины стоят прямо на GPU и CPU. Жидкость забирает ~85–90 % тепла стойки.", "Cold plates sit right on the GPUs and CPUs. The liquid takes ~85–90% of the rack's heat.", "Las placas frías van directo sobre GPU y CPU. El líquido se lleva ~85–90 % del calor del rack."),
    s("rack", ["rack"], "Коллекторы стойки раздают подачу по лоткам и собирают возврат. На стойку 130 кВт нужно ~200 л/мин.", "Rack manifolds share supply across trays and collect the return. A 130 kW rack needs about 200 L/min.", "Los colectores reparten la impulsión por bandejas y recogen el retorno. Un rack de 130 kW necesita unos 200 L/min."),
    s("tcs", ["tcs"], "Контур TCS — чистый теплоноситель (часто PG25) с тонкой фильтрацией: микроканалы пластин легко забиваются.", "The TCS loop is clean coolant (often PG25) with fine filtration: plate microchannels clog easily.", "El circuito TCS es refrigerante limpio (a menudo PG25) con filtrado fino: los microcanales se tapan con facilidad."),
    s("cdu", ["cdu"], "CDU отделяет контур стоек от воды здания: теплообменник, резервные насосы, фильтры и датчики.", "The CDU separates the rack loop from building water: heat exchanger, redundant pumps, filters and sensors.", "La CDU separa el circuito de racks del agua del edificio: intercambiador, bombas redundantes, filtros y sensores."),
    s("fws", ["fws"], "Контур FWS несёт тепло к улице. Подача до 45 °C позволяет обойтись без чиллеров.", "The FWS loop carries heat outside. Supply up to 45 °C lets you skip chillers.", "El circuito FWS lleva el calor afuera. Una impulsión de hasta 45 °C permite prescindir de enfriadoras."),
    s("dry", ["dry"], "Сухие охладители отдают тепло воздуху без испарения: почти без расхода воды.", "Dry coolers reject heat to air without evaporation, using almost no water.", "Los aerorrefrigeradores ceden calor al aire sin evaporar, casi sin gastar agua."),
    s("crah", ["crah"], "Оставшиеся 10–15 % тепла (память, диски, блоки питания) уходят в воздух — их снимают CRAH или RDHx.", "The remaining 10–15% (memory, drives, power supplies) goes to air and is removed by CRAHs or RDHx.", "El 10–15 % restante (memoria, discos, fuentes) va al aire y lo retiran CRAH o RDHx."),
  ],
};
export function build(F) {
  F.base({ x: -20, y: -104, w: 300, d: 176, r: 8 }, 7);
  // a GPU tray pulled out in front, with two chips and cold plates
  F.part("plate", "", { x: -4, y: 18, w: 72, d: 42, r: 1 }, 0, 3, { steps: 2, tone: "lo", name: "tray" });
  for (const x of [-2, 32]) { chip(F, "plate", "plate", x, 22, 34, 34, 3, { name: "gpu", hbm: true }); F.part("plate", "plate", { x: x + 10, y: 32, w: 14, d: 14, r: 0.6 }, 10, 3, { steps: 2, tint: "cu", tone: "hi", name: "coldplate" }); }
  pipe(F, "wplate", "plate", [[15, 39, 13], [15, 39, 20], [49, 39, 20], [49, 39, 13]], { tone: "blue", width: 1.2 });
  // three GPU racks with manifolds
  const R = [];
  for (let i = 0; i < 3; i++) R.push(itrack(F, "rack", "rack", 0 + i * 26, -70, 24, 30, 70, { name: "gpu.rack", rows: 9 }));
  // CDU
  const c = cab(F, "cdu", "cdu", 100, -70, 28, 30, 60, { bays: 2, vents: 3, name: "cdu" });
  // TCS supply / return over the racks to the CDU
  R.forEach((r, i) => { pipe(F, "wtcs", "tcs", [[r[0] - 3, r[1], r[2]], [r[0] - 3, r[1], 80], [c[0] - 4, r[1], 80], [c[0] - 4, c[1], 80], [c[0] - 4, c[1], c[2]]].filter((p, k) => i === 0 || k < 3).concat(i === 0 ? [] : [[c[0] - 4, r[1], 80]]).filter((p, k, a) => k === 0 || p.some((v, j) => v !== a[k - 1][j])), { tone: "blue", width: 1.6 }); });
  R.forEach((r, i) => { pipe(F, "wtcs", "tcs", [[r[0] + 3, r[1], r[2]], [r[0] + 3, r[1], 88], [c[0] + 4, r[1], 88], [c[0] + 4, c[1], 88], [c[0] + 4, c[1], c[2]]].filter((p, k) => i === 0 || k < 3).concat(i === 0 ? [] : [[c[0] + 4, r[1], 88]]).filter((p, k, a) => k === 0 || p.some((v, j) => v !== a[k - 1][j])), { tone: "red", width: 1.6 }); });
  // facility water to the dry coolers on a deck at the right
  F.part("deck", "", { x: 170, y: -96, w: 96, d: 60, r: 2 }, 0, 24, { steps: 2, tone: "lo", name: "deck" });
  const dc = [];
  for (let i = 0; i < 2; i++) { F.part("dry", "dry", { x: 178 + i * 44, y: -88, w: 38, d: 44, r: 1.5 }, 24, 14, { steps: 2, tone: "mid", name: "drycooler" }, F.faceLines("y", { x: 178 + i * 44, y: -88, w: 38, d: 44 }, 26, 36, 2.5)); for (const dy of [10, 32]) F.cyl("dry", "dry", 197 + i * 44, -88 + dy, 8, 38, 2, { steps: 24, tone: "hi", name: "fan" }); dc.push([197 + i * 44, -44, 30]); }
  pipe(F, "wfws", "fws", [[c[0] + 14, c[1] - 6, 30], [150, c[1] - 6, 30], [150, -30, 30], [dc[0][0], -30, 30], [dc[0][0], -44, 30]], { tone: "red", width: 2 });
  pipe(F, "wfws", "fws", [[c[0] + 14, c[1] + 6, 20], [158, c[1] + 6, 20], [158, -24, 20], [dc[1][0], -24, 20], [dc[1][0], -36, 20]], { tone: "blue", width: 2 });
  // CRAH for the residual air heat
  F.unit("crah", "crah", { x: 100, y: 10, w: 26, d: 40, r: 1.5 }, 0, 44, { face: "x", ports: 0, bays: 0, vents: 4, name: "crah" });
}
