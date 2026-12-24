// 4.3 · Hot aisle containment: two rows of racks back to back, a closed hot aisle with a roof and doors, cold air from the room, hot air to a ceiling plenum and back to the CRAH.
import { L, s, itrack, pipe } from "./_kit.mjs";
export const spec = { id: "dcb-4-3", width: 640, height: 460, azimuth: 34, elevation: 26 };
export const meta = {
  id: spec.id, topic: "4.3",
  title: L("Изоляция горячего коридора", "Hot aisle containment", "Confinamiento de pasillo caliente"),
  cap: L("Два ряда стоек стоят задними сторонами друг к другу. Горячий коридор между ними закрыт крышей и дверями, горячий воздух уходит в потолок к CRAH. Остальной зал — холодный.", "Two rows of racks stand back to back. The hot aisle between them is closed by a roof and doors, and hot air goes up to the ceiling and back to the CRAH. The rest of the room is cold.", "Dos filas de racks quedan espalda con espalda. El pasillo caliente entre ellas se cierra con techo y puertas, y el aire caliente sube al techo y vuelve al CRAH. El resto de la sala es frío."),
  nodes: [
    { id: "cold", kw: "cold aisle|холодн|frío|inlet|вход|supply", name: L("Холодный воздух", "Cold air", "Aire frío"), read: L("Входит спереди стоек при 18–27 °C", "Enters the rack fronts at 18–27 °C", "Entra por el frente de los racks a 18–27 °C") },
    { id: "racks", kw: "rack|стойк|front.to.back|спереди назад", name: L("Ряды стоек", "Rack rows", "Filas de racks"), read: L("Забор спереди, выброс сзади", "Intake at the front, exhaust at the back", "Toma por delante, expulsión por detrás") },
    { id: "hot", kw: "hot aisle|горяч|caliente|HAC|containment|изоляц|confinam", name: L("Горячий коридор", "Hot aisle", "Pasillo caliente"), read: L("Закрыт крышей и дверями: потоки не смешиваются", "Closed by a roof and doors so the streams never mix", "Cerrado con techo y puertas: las corrientes no se mezclan") },
    { id: "blank", kw: "blanking|заглушк|panel ciego|brush|щётк", name: L("Заглушки", "Blanking panels", "Paneles ciegos"), read: L("Закрывают пустые юниты, чтобы горячий воздух не шёл назад", "Close empty U so hot air cannot come back", "Cierran los U vacíos para que el aire caliente no regrese") },
    { id: "plenum", kw: "plenum|потол|techo|ceiling|return|возврат", name: L("Потолочный пленум", "Ceiling plenum", "Pleno de techo"), read: L("Возвращает горячий воздух к CRAH", "Returns hot air to the CRAH", "Devuelve el aire caliente al CRAH") },
    { id: "crah", kw: "CRAH|CRAC|кондиционер|climatizador|cooling unit", name: L("CRAH", "CRAH", "CRAH"), read: L("Охлаждает воздух и подаёт его обратно в зал", "Cools the air and sends it back to the room", "Enfría el aire y lo devuelve a la sala") },
  ],
  steps: [
    s("cold", ["cold"], "Холодный воздух заполняет зал. Его температуру мерят на входе серверов: 18–27 °C по ASHRAE.", "Cold air fills the room. Its temperature is measured at server inlets: 18–27 °C per ASHRAE.", "El aire frío llena la sala. Su temperatura se mide en la entrada de los servidores: 18–27 °C según ASHRAE."),
    s("racks", ["racks"], "Серверы берут воздух спереди и выбрасывают горячий сзади.", "Servers take air at the front and blow hot air out the back.", "Los servidores toman aire por delante y expulsan aire caliente por detrás."),
    s("hot", ["hot"], "Задние стороны рядов смотрят в один коридор. Крыша и двери закрывают его — горячий воздух не смешивается с холодным.", "The row backs face one aisle. A roof and doors close it, so hot air never mixes with cold air.", "Las traseras de las filas dan a un pasillo. Techo y puertas lo cierran, así el aire caliente no se mezcla con el frío."),
    s("blank", ["blank"], "Заглушки в пустых юнитах и щётки в кабельных вводах закрывают утечки — без них изоляция бесполезна.", "Blanking panels in empty U and brushes in cable cutouts stop leaks; without them containment fails.", "Los paneles ciegos en U vacíos y los cepillos en pasacables cortan fugas; sin ellos el confinamiento falla."),
    s("plenum", ["plenum"], "Горячий воздух поднимается в потолочный пленум и идёт к CRAH.", "Hot air rises into the ceiling plenum and travels to the CRAH.", "El aire caliente sube al pleno del techo y va al CRAH."),
    s("crah", ["crah"], "CRAH охлаждает воздух и выдаёт его обратно в зал. Чем горячее возврат, тем эффективнее охлаждение.", "The CRAH cools the air and sends it back into the room. The hotter the return, the more efficient the cooling.", "El CRAH enfría el aire y lo devuelve a la sala. Cuanto más caliente el retorno, más eficiente el frío."),
  ],
};
export function build(F) {
  F.base({ x: -20, y: -92, w: 250, d: 170, r: 8 }, 7);
  // row 1 faces -y (back toward +y), row 2 faces +y (back toward -y); hot aisle between y = -18 and y = 2
  for (let i = 0; i < 5; i++) itrack(F, "racks", "racks", 20 + i * 22, -42, 20, 24, 50, { face: "x", name: "rack.a", rows: 6 });
  for (let i = 0; i < 5; i++) itrack(F, "racks", "racks", 20 + i * 22, 6, 20, 24, 50, { face: "y", name: "rack.b", rows: 6 });
  F.part("hot", "hot", { x: 20, y: -18, w: 108, d: 24, r: 1 }, 50, 3, { steps: 2, tone: "hi", crease: "lo", name: "aisle.roof" }, F.grid({ x: 20, y: -18, w: 108, d: 24 }, 53, 12));
  F.part("hot", "hot", { x: 128, y: -18, w: 3, d: 24, r: 0.4 }, 2, 48, { steps: 1, bevel: 0, tone: "hi", name: "aisle.door" }, F.faceLines("x", { x: 128, y: -18, w: 3, d: 24 }, 4, 48, 12));
  F.part("blank", "blank", { x: 108, y: 30, w: 20, d: 1.6, r: 0.3 }, 20, 8, { steps: 1, bevel: 0, tone: "hi", name: "blank.panel" }, "", 0.5);
  // ceiling plenum duct above the aisle to the CRAH at the far end
  const cz = 70;
  F.part("plenum", "plenum", { x: 30, y: -14, w: 150, d: 16, r: 1 }, cz, 6, { steps: 2, tone: "mid", name: "plenum.duct" });
  F.part("plenum", "plenum", { x: 64, y: -10, w: 8, d: 8, r: 0.6 }, 53, cz - 53, { steps: 2, tone: "lo", name: "plenum.riser" });
  F.unit("crah", "crah", { x: 172, y: -36, w: 24, d: 60, r: 1.5 }, 2, cz - 2, { face: "x", ports: 0, bays: 0, vents: 5, name: "crah" });
  pipe(F, "wcold", "cold", [[184, 24, 14], [184, 44, 14], [64, 44, 14], [64, 30, 14]], { tone: "blue", width: 1.6, ends: "to" });
  pipe(F, "wcold", "cold", [[184, -36, 14], [184, -58, 14], [64, -58, 14], [64, -42, 14]], { tone: "blue", width: 1.6, ends: "to" });
  pipe(F, "whot", "hot", [[90, 6, 30], [90, -6, 30], [90, -6, 50]], { tone: "red", width: 1.6, ends: "to" });
  pipe(F, "wplenum", "plenum", [[120, -6, cz + 6], [120, -6, cz + 14], [184, -6, cz + 14], [184, -6, cz]], { tone: "red", width: 1.6, ends: "to" });
}
