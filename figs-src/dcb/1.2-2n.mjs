// 1.2 · 2N: two independent paths A and B, each able to carry the whole load, meet only at the dual-corded rack.
import { L, s, cab, batt, itrack, xfmr } from "./_kit.mjs";
export const spec = { id: "dcb-1-2", width: 640, height: 440, azimuth: 34, elevation: 26 };
export const meta = {
  id: spec.id, topic: "1.2",
  title: L("2N: два независимых пути", "2N: two independent paths", "2N: dos rutas independientes"),
  cap: L("Путь A (дальний ряд) и путь B (ближний ряд) — каждый со своим трансформатором, ИБП и PDU. Они встречаются только в стойке с двумя блоками питания.", "Path A (back row) and path B (front row) each have their own transformer, UPS and PDU. They meet only in the rack with two power supplies.", "La ruta A (fila del fondo) y la B (fila delantera) tienen cada una su transformador, SAI y PDU. Solo se juntan en el rack con dos fuentes."),
  nodes: [
    { id: "a", kw: "path A|путь A|ruta A|2N|independent|независим", name: L("Путь A", "Path A", "Ruta A"), read: L("Трансформатор → ИБП → PDU, 100 % нагрузки", "Transformer → UPS → PDU, 100% of the load", "Transformador → SAI → PDU, 100 % de la carga") },
    { id: "b", kw: "path B|путь B|ruta B", name: L("Путь B", "Path B", "Ruta B"), read: L("Зеркало пути A, тоже 100 % нагрузки", "A mirror of path A, also 100% of the load", "Espejo de la ruta A, también 100 % de la carga") },
    { id: "spare", kw: "N\\+1|spare|запасн|reserva|module", name: L("Модуль N+1", "N+1 module", "Módulo N+1"), read: L("Запасной модуль ИБП внутри одного пути", "A spare UPS module inside one path", "Un módulo de SAI de reserva dentro de una ruta") },
    { id: "rack", kw: "dual.corded|два блока|dual power|PSU|блок питания|rack|стойк", name: L("Стойка с двумя БП", "Dual-corded rack", "Rack con doble fuente"), read: L("Каждый БП от своего пути; потеря пути не страшна", "Each PSU on its own path; losing one path is fine", "Cada fuente en su ruta; perder una ruta no importa") },
    { id: "sts", kw: "STS|single.corded|один блок|static transfer", name: L("STS для однокорпусных", "STS for single-corded", "STS para equipos de una fuente"), read: L("Переключает одиночный БП между путями", "Switches a single PSU between the paths", "Conmuta una fuente única entre las rutas") },
  ],
  steps: [
    s("a", ["a"], "Путь A — полная цепочка: трансформатор, ИБП, PDU. Он один может нести всю IT-нагрузку.", "Path A is a full chain: transformer, UPS, PDU. It alone can carry the whole IT load.", "La ruta A es una cadena completa: transformador, SAI, PDU. Sola puede llevar toda la carga de TI."),
    s("b", ["b"], "Путь B — такой же, независимый: свои кабели, свои помещения, своё оборудование.", "Path B is the same and independent: its own cables, rooms and equipment.", "La ruta B es igual e independiente: sus propios cables, salas y equipos."),
    s("rack", ["a", "b"], "Пути встречаются только в стойке: у сервера два блока питания, каждый от своего пути.", "The paths meet only in the rack: the server has two power supplies, one per path.", "Las rutas solo se juntan en el rack: el servidor tiene dos fuentes, una por ruta."),
    s("spare", ["spare"], "N+1 — другое: запасной модуль внутри одного пути. Он спасает от отказа модуля, но не от аварии всего пути.", "N+1 is different: a spare module inside one path. It covers a module failure, not the loss of a whole path.", "N+1 es otra cosa: un módulo de reserva dentro de una ruta. Cubre la falla de un módulo, no la pérdida de toda la ruta."),
    s("sts", ["sts"], "Оборудование с одним блоком питания подключают через STS или rack ATS, иначе оно станет единой точкой отказа.", "Single-corded equipment goes through an STS or rack ATS, otherwise it becomes a single point of failure.", "Los equipos de una sola fuente van por un STS o ATS de rack; si no, son un punto único de falla."),
    s("", ["a", "b"], "Отключили путь A на обслуживание — всё работает от B. Это и есть обслуживание без остановки.", "Take path A down for maintenance and everything runs on B. That is concurrent maintainability.", "Si la ruta A se apaga para mantenimiento, todo sigue con la B. Eso es mantenimiento sin parada."),
  ],
};
function path(F, sel, y) {
  const xf = xfmr(F, sel, sel, 0, y, 26, { name: sel + ".xfmr" });
  const u = cab(F, sel, sel, 48, y - 2, 22, 30, 32, { bays: 2, vents: 3, name: sel + ".ups" });
  const bt = batt(F, sel, sel, 76, y - 2, 14, 30, 26);
  const pd = cab(F, sel, sel, 112, y, 16, 26, 28, { bays: 1, name: sel + ".pdu" });
  const W = (pts) => F.wire("w" + sel, sel, pts, { name: sel + ".feed", tone: "mid", width: 1.4 });
  W([[xf[0], xf[1], xf[2]], [xf[0], xf[1], 44], [u[0], xf[1], 44], [u[0], u[1], u[2]]]);
  W([[u[0] + 4, u[1], u[2]], [u[0] + 4, u[1], 46], [pd[0], u[1], 46], [pd[0], pd[1], pd[2]]]);
  return pd;
}
export function build(F) {
  F.base({ x: -16, y: -100, w: 260, d: 156, r: 8 }, 7);
  const pa = path(F, "a", -86), pb = path(F, "b", 8);
  F.part("spare", "spare", { x: 48, y: -54, w: 22, d: 12, r: 1 }, 0, 18, { steps: 2, tone: "hi", crease: "lo", name: "ups.spare" }, F.faceRows("x", { x: 48, y: -54, w: 22, d: 12 }, [6, 12]));
  const racks = [];
  for (let i = 0; i < 3; i++) racks.push(itrack(F, "rack", "rack", 168, -66 + i * 22, 22, 18, 48, { name: "rack" }));
  racks.forEach((r, i) => {
    F.wire("wa", "a", [[pa[0], pa[1] + i * 3, pa[2]], [pa[0], pa[1] + i * 3, 58 + i * 2], [r[0] - 4, pa[1] + i * 3, 58 + i * 2], [r[0] - 4, r[1], r[2]]], { name: "a.cord", tone: "mid", width: 1.2 });
    F.wire("wb", "b", [[pb[0], pb[1] - i * 3, pb[2]], [pb[0], pb[1] - i * 3, 52 + i * 2], [r[0] + 4, pb[1] - i * 3, 52 + i * 2], [r[0] + 4, r[1], r[2]]], { name: "b.cord", tone: "mid", width: 1.2 });
  });
  F.part("sts", "sts", { x: 206, y: 10, w: 16, d: 20, r: 1 }, 0, 22, { steps: 2, tone: "mid", name: "sts" }, F.faceRows("x", { x: 206, y: 10, w: 16, d: 20 }, [8, 15]));
  F.wire("wsts", "sts", [[214, 20, 22], [214, 20, 62], [racks[2][0], 20, 62], [racks[2][0], racks[2][1], 62], [racks[2][0], racks[2][1], racks[2][2]]], { name: "sts.out", tone: "mid", width: 1.2 });
}
