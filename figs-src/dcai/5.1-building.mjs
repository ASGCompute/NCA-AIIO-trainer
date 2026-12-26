// 5.1 · Building and pipes for an AI hall: a slab floor that carries ~2 t/m² under each NVL72 rack and a delivery route without steps;
// coolant pipes overhead on a drip tray (or underfloor), never bare over electrical gear; and why an old raised-floor air hall is hard to retrofit.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "dcai-5-1", topic: "5.1",
  title: L("Здание и трубы под AI", "Building and pipes for AI", "Edificio y tuberías para IA"),
  cap: L("Стойка NVL72 весит ~1,4 т: перекрытие и путь доставки проверяют ещё при выборе здания. Трубы идут сверху на поддоне или в подпольном канале, отдельно от электрики. Старый воздушный зал переделать трудно.",
    "An NVL72 rack weighs about 1.4 t: the floor slab and the delivery route are checked when the building is chosen. Pipes run overhead on a drip tray or in an underfloor channel, apart from power. An old air hall is hard to retrofit.",
    "Un rack NVL72 pesa unas 1,4 t: el forjado y la ruta de entrega se revisan al elegir el edificio. Las tuberías van por arriba con bandeja o en un canal bajo el suelo, separadas de la energía. Una sala antigua por aire es difícil de adaptar."),
  nodes: [
    n("floor", "weight|вес|peso|t/m|т/м|slab|перекрыт|forjado|ramp|рамп|rampa|lift|лифт|montacargas|delivery|доставк|entrega", L("Пол и доставка", "Floor and delivery", "Suelo y entrega"), L("~2 т/м² под стойкой, путь без порогов", "About 2 t/m² under a rack, a route without steps", "Unas 2 t/m² bajo el rack, ruta sin escalones")),
    n("pipes", "pipe|труб|tubería|overhead|сверху|arriba|drip|поддон|bandeja|underfloor|подполь|bajo el suelo|trench|транше|zanja", L("Трубы", "Pipes", "Tuberías"), L("Сверху на поддоне или под полом, не над щитами", "Overhead on a drip tray or underfloor, never over switchboards", "Por arriba con bandeja o bajo el suelo, nunca sobre cuadros")),
    n("retro", "retrofit|переделк|adaptar|raised floor|фальшпол|falso suelo|old|стар|antigu|air hall|воздушн|por aire", L("Переделка старого зала", "Retrofitting an old hall", "Adaptar una sala antigua"), L("Пол, вода, ток, резерв — всё сразу; новый зал часто дешевле", "Floor, water, power, backup all at once; a new hall is often cheaper", "Suelo, agua, energía, respaldo a la vez; una sala nueva suele salir más barata")),
  ],
  steps: [
    s("floor", ["load"], "1,4 т на площади около 0,6 × 1,2 м — это ~2 т/м² под стойкой, а с соседями и трубами нагрузка на перекрытие высокая. Проверяют и маршрут: рампу, лифт, пороги, настилы при монтаже.", "1.4 t on roughly 0.6 × 1.2 m is about 2 t/m² under the rack, and with neighbours and pipes the floor load is high. The route is checked too: ramp, lift, thresholds, boarding during installation.", "1,4 t sobre unos 0,6 × 1,2 m son unas 2 t/m² bajo el rack, y con vecinos y tuberías la carga del forjado es alta. También se revisa la ruta: rampa, montacargas, umbrales, entablados durante el montaje."),
    s("pipes", ["pipe"], "Трубы прокладывают сверху над рядами — с поддонами, датчиками протечки и клапанами по участкам — или в подпольном канале. Главное — не над электрооборудованием без защиты и отдельно от оптики и шинопровода.", "Pipes run overhead above the rows, with drip trays, leak sensors and valves per section, or in an underfloor channel. The key is never unprotected over electrical gear, and apart from fibre and busway.", "Las tuberías van por arriba sobre las filas, con bandejas, sensores de fuga y válvulas por tramo, o en un canal bajo el suelo. Lo clave: nunca sin protección sobre equipos eléctricos, y separadas de la fibra y la barra."),
    s("retro", [], "Переделка старого воздушного зала упирается во всё сразу: лёгкий фальшпол, нет воды в зале, нужны CDU и трубы, другие токи и шинопровод, генераторы и ИБП под новую нагрузку. Отдельный новый зал часто дешевле.", "Retrofitting an old air hall hits everything at once: a light raised floor, no water in the hall, CDUs and pipework, different currents and busway, generators and UPS for the new load. A separate new hall is often cheaper.", "Adaptar una sala antigua por aire choca con todo a la vez: falso suelo ligero, sin agua en la sala, CDU y tuberías, otras corrientes y barra, generadores y SAI para la nueva carga. Una sala nueva aparte suele salir más barata."),
  ],
};
