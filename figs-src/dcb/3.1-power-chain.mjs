// 3.1 · The power chain of a data center: utility → MV switchgear → transformer → main board with ATS ← generator → UPS with batteries → PDU → racks.
import { L, s, cab, xfmr, genset, batt, itrack } from "./_kit.mjs";
export const spec = { id: "dcb-3-1", width: 660, height: 440, azimuth: 34, elevation: 26 };
export const meta = {
  id: spec.id, topic: "3.1",
  title: L("Цепочка питания ЦОД", "The data center power chain", "La cadena eléctrica del centro de datos"),
  cap: L("Энергия идёт слева направо: ввод СН, трансформатор, ГРЩ с ATS, ИБП с батареями, PDU и стойки. ДГУ подключается к ГРЩ через ATS.", "Power flows left to right: MV intake, transformer, main board with ATS, UPS with batteries, PDU and racks. The genset joins the main board through the ATS.", "La energía va de izquierda a derecha: acometida de MT, transformador, cuadro general con ATS, SAI con baterías, PDU y racks. El grupo entra al cuadro por el ATS."),
  nodes: [
    { id: "mv", kw: "utility|MV|medium voltage|сеть|ввод|СН|substation|подстанц", name: L("Ввод СН", "MV intake", "Acometida de MT"), read: L("Сеть 6–35 кВ и ячейки среднего напряжения", "The 6–35 kV grid and MV switchgear", "La red de 6–35 kV y las celdas de MT") },
    { id: "xf", kw: "transformer|трансформатор", name: L("Трансформатор", "Transformer", "Transformador"), read: L("Понижает до 0,4 кВ (или 480 В)", "Steps down to 0.4 kV (or 480 V)", "Reduce a 0,4 kV (o 480 V)") },
    { id: "ats", kw: "ATS|switchboard|ГРЩ|transfer|ввод резерва", name: L("ГРЩ и ATS", "Main board and ATS", "Cuadro general y ATS"), read: L("Выбирает источник: сеть или генератор", "Picks the source: grid or generator", "Elige la fuente: red o generador") },
    { id: "gen", kw: "generator|genset|ДГУ|генератор|diesel|дизел", name: L("ДГУ", "Genset", "Grupo electrógeno"), read: L("Запуск и приём нагрузки за 10–15 секунд", "Starts and takes load in 10–15 seconds", "Arranca y toma carga en 10–15 segundos") },
    { id: "ups", kw: "UPS|ИБП|SAI|double conversion|двойн", name: L("ИБП", "UPS", "SAI"), read: L("Двойное преобразование, нагрузка без разрыва", "Double conversion, no break for the load", "Doble conversión, sin corte para la carga") },
    { id: "bat", kw: "battery|батаре|Li-ion|VRLA|литий", name: L("Батареи", "Batteries", "Baterías"), read: L("5–10 минут, пока не примет генератор", "5–10 minutes until the generator takes over", "5–10 minutos hasta que entre el generador") },
    { id: "pdu", kw: "PDU|busway|шинопровод|distribution", name: L("PDU", "PDU", "PDU"), read: L("Раздаёт питание по стойкам", "Feeds power to the racks", "Reparte energía a los racks") },
    { id: "rack", kw: "rack|стойк|IT load|IT-нагрузк|server", name: L("Стойки IT", "IT racks", "Racks de TI"), read: L("Конечный потребитель: 1 кВт IT = 1 кВт тепла", "The end load: 1 kW of IT = 1 kW of heat", "La carga final: 1 kW de TI = 1 kW de calor") },
  ],
  steps: [
    s("mv", ["mv"], "Сеть приходит средним напряжением 6–35 кВ на ячейки СН. Часто два ввода от разных подстанций.", "The grid arrives at 6–35 kV medium voltage on MV switchgear, often as two feeds from different substations.", "La red llega en media tensión de 6–35 kV a las celdas de MT, a menudo con dos acometidas de subestaciones distintas."),
    s("xf", ["xf"], "Трансформатор понижает напряжение до 0,4 кВ для оборудования.", "The transformer steps the voltage down to 0.4 kV for the equipment.", "El transformador baja la tensión a 0,4 kV para los equipos."),
    s("ats", ["ats"], "ГРЩ распределяет питание. ATS следит за сетью и при пропаже переключает на генератор.", "The main board distributes power. The ATS watches the grid and switches to the generator when it fails.", "El cuadro general distribuye la energía. El ATS vigila la red y cambia al generador si falla."),
    s("gen", ["gen"], "ДГУ запускается и принимает нагрузку за 10–15 секунд. Топлива — на 12+ часов.", "The genset starts and takes load in 10–15 seconds, with fuel for 12+ hours.", "El grupo arranca y toma carga en 10–15 segundos, con combustible para más de 12 horas."),
    s("bat", ["bat"], "Эти секунды нагрузку держат батареи ИБП: запас обычно 5–10 минут.", "UPS batteries carry the load during those seconds; they usually hold 5–10 minutes.", "Las baterías del SAI sostienen la carga esos segundos; suelen durar 5–10 minutos."),
    s("ups", ["ups"], "ИБП с двойным преобразованием даёт чистое напряжение без разрыва при любом переключении.", "A double-conversion UPS gives clean power with no break during any transfer.", "Un SAI de doble conversión da energía limpia sin corte en cualquier conmutación."),
    s("pdu", ["pdu"], "PDU или шинопроводы раздают питание по рядам и стойкам.", "PDUs or busway feed power to rows and racks.", "Las PDU o barras reparten la energía por filas y racks."),
    s("rack", ["rack"], "Стойки IT — конечный потребитель. Каждый ватт IT превращается в ватт тепла.", "IT racks are the end load. Every watt of IT becomes a watt of heat.", "Los racks de TI son la carga final. Cada vatio de TI se vuelve un vatio de calor."),
    s("", ["mv", "xf", "ats", "ups", "pdu", "rack"], "Вся цепочка последовательна: каждый элемент — потенциальная точка отказа, поэтому её резервируют.", "The whole chain is in series: each element is a potential point of failure, so it gets redundancy.", "Toda la cadena está en serie: cada elemento es un posible punto de falla, por eso se hace redundante."),
  ],
};
export function build(F) {
  F.base({ x: -16, y: -102, w: 300, d: 156, r: 8 }, 7);
  const mv = cab(F, "mv", "mv", 0, -84, 26, 34, 34, { bays: 3, name: "mv.switchgear" });
  const xf = xfmr(F, "xf", "xf", 46, -82, 30, { name: "xfmr" });
  const sb = cab(F, "ats", "ats", 98, -84, 26, 40, 36, { bays: 4, name: "mainboard" });
  const g = genset(F, "gen", "gen", 90, 16, 48, 26, 24);
  const up = cab(F, "ups", "ups", 150, -84, 24, 34, 34, { bays: 2, vents: 3, name: "ups" });
  const bt = batt(F, "bat", "bat", 150, -40, 24, 26, 28);
  const pd = cab(F, "pdu", "pdu", 198, -84, 18, 26, 30, { bays: 1, name: "pdu" });
  const racks = [];
  for (let i = 0; i < 3; i++) racks.push(itrack(F, "rack", "rack", 236, -90 + i * 22, 22, 18, 46, { name: "rack" }));
  const W = (sel, pts) => F.wire("w" + sel, sel, pts, { name: sel + ".feed", tone: "mid", width: 1.4 });
  W("mv", [[mv[0], mv[1], mv[2]], [mv[0], mv[1], 48], [xf[0], mv[1], 48], [xf[0], xf[1], xf[2]]]);
  W("xf", [[xf[0] + 6, xf[1], xf[2]], [xf[0] + 6, xf[1], 50], [sb[0], xf[1], 50], [sb[0], sb[1], sb[2]]]);
  W("gen", [[g[0], g[1], g[2]], [g[0], g[1], 44], [g[0], sb[1] + 10, 44], [sb[0] + 4, sb[1] + 10, 44], [sb[0] + 4, sb[1] + 10, sb[2]]]);
  W("ats", [[sb[0], sb[1] - 6, sb[2]], [sb[0], sb[1] - 6, 52], [up[0], sb[1] - 6, 52], [up[0], up[1], up[2]]]);
  W("bat", [[bt[0], bt[1], bt[2]], [bt[0], bt[1], 40], [up[0] + 4, bt[1], 40], [up[0] + 4, up[1], up[2]]]);
  W("ups", [[up[0], up[1] - 6, up[2]], [up[0], up[1] - 6, 50], [pd[0], up[1] - 6, 50], [pd[0], pd[1], pd[2]]]);
  racks.forEach((r, i) => W("pdu", [[pd[0] + 2, pd[1] - 4 + i * 4, pd[2]], [pd[0] + 2, pd[1] - 4 + i * 4, 56 + i * 2], [r[0], pd[1] - 4 + i * 4, 56 + i * 2], [r[0], r[1], r[2]]]));
}
