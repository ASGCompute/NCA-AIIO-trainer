// 4.3 · Hot aisle containment: two rows of racks back to back, a closed hot aisle with a roof and doors, cold air from the room, hot air to a ceiling plenum and back to the CRAH.
import { L, s } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "dcb-4-3", topic: "4.3",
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
