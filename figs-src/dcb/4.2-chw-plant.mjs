// 4.2 · A chilled water plant: CRAH units in the hall, chilled water pumps, chillers, cooling towers or dry coolers on the roof, a free-cooling heat exchanger and a storage tank.
import { L, s } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "dcb-4-2", topic: "4.2",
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
