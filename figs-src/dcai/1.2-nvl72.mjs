// 1.2 · Anatomy of a GB200 NVL72 rack: 18 compute trays, 9 NVLink switch trays in the middle, power shelves top and bottom, a copper NVLink spine and liquid manifolds at the back, and a busbar.
import { L, s, pipe } from "./_kit.mjs";
export const spec = { id: "dcai-1-2", width: 600, height: 520, azimuth: 34, elevation: 24 };
export const meta = {
  id: spec.id, topic: "1.2",
  title: L("Анатомия стойки GB200 NVL72", "Anatomy of a GB200 NVL72 rack", "Anatomía de un rack GB200 NVL72"),
  cap: L("Сверху и снизу — вычислительные лотки по 4 GPU, в середине — 9 коммутаторов NVLink. Слева вынесено то, что стоит сзади: медный NVLink-спайн, шина питания и коллекторы жидкости.", "Compute trays with 4 GPUs each sit above and below, 9 NVLink switch trays in the middle. Pulled out on the left is what sits at the back: the copper NVLink spine, the power busbar and the liquid manifolds.", "Las bandejas de cómputo con 4 GPU cada una van arriba y abajo, 9 bandejas de switch NVLink en medio. A la izquierda, fuera del rack, lo que va detrás: la columna NVLink de cobre, la barra de energía y los colectores de líquido."),
  nodes: [
    { id: "compute", kw: "compute tray|вычислит|cómputo|72 GPU|GPU|Grace|CPU", name: L("18 вычислительных лотков", "18 compute trays", "18 bandejas de cómputo"), read: L("В каждом 4 GPU Blackwell + 2 CPU Grace", "Each has 4 Blackwell GPUs + 2 Grace CPUs", "Cada una con 4 GPU Blackwell + 2 CPU Grace") },
    { id: "switch", kw: "switch tray|NVLink switch|коммутатор|switch", name: L("9 коммутаторов NVLink", "9 NVLink switch trays", "9 bandejas de switch NVLink"), read: L("Связывают все 72 GPU в один домен", "Join all 72 GPUs into one domain", "Unen las 72 GPU en un dominio") },
    { id: "spine", kw: "spine|спайн|copper|медн|cobre|5.184|cable cartridge", name: L("Медный NVLink-спайн", "Copper NVLink spine", "Columna NVLink de cobre"), read: L("~5 000 медных кабелей: стойку нельзя разделить", "About 5,000 copper cables: the rack cannot be split", "Unos 5.000 cables de cobre: el rack no se divide") },
    { id: "power", kw: "power shelf|полк|estante|PSU|блок питания|54|48", name: L("Полки питания", "Power shelves", "Estantes de energía"), read: L("AC → 48–54 В DC, резерв N+N", "AC → 48–54 V DC, N+N redundant", "CA → 48–54 V CC, redundancia N+N") },
    { id: "bus", kw: "busbar|шина|barra", name: L("Вертикальная шина", "Vertical busbar", "Barra vertical"), read: L("Раздаёт постоянный ток всем лоткам", "Feeds DC to every tray", "Reparte CC a todas las bandejas") },
    { id: "man", kw: "manifold|коллектор|colector|liquid|жидк|líquid|cold plate|пластин|quick.disconnect", name: L("Коллекторы жидкости", "Liquid manifolds", "Colectores de líquido"), read: L("Подача и возврат к холодным пластинам каждого лотка", "Supply and return to every tray's cold plates", "Impulsión y retorno a las placas de cada bandeja") },
  ],
  steps: [
    s("compute", ["compute"], "18 вычислительных лотков: в каждом 4 GPU Blackwell и 2 CPU Grace. Всего 72 GPU и 36 CPU.", "18 compute trays, each with 4 Blackwell GPUs and 2 Grace CPUs: 72 GPUs and 36 CPUs in total.", "18 bandejas de cómputo, cada una con 4 GPU Blackwell y 2 CPU Grace: 72 GPU y 36 CPU en total."),
    s("switch", ["switch"], "9 коммутаторов NVLink в середине стойки связывают все GPU так, будто это один огромный ускоритель.", "9 NVLink switch trays in the middle join all GPUs as if they were one huge accelerator.", "9 bandejas de switch NVLink en el centro unen todas las GPU como si fueran un gran acelerador."),
    s("spine", ["spine"], "Связь идёт по медному спайну сзади — тысячи коротких кабелей. Поэтому NVL72 нельзя разнести на две стойки.", "The links run over a copper spine at the back, thousands of short cables. That is why an NVL72 cannot be split over two racks.", "Los enlaces van por una columna de cobre detrás, miles de cables cortos. Por eso un NVL72 no se reparte en dos racks."),
    s("power", ["power"], "Полки питания сверху и снизу превращают переменный ток в 48–54 В постоянного, с резервом N+N.", "Power shelves at the top and bottom turn AC into 48–54 V DC, with N+N redundancy.", "Los estantes de energía arriba y abajo convierten CA en 48–54 V CC, con redundancia N+N."),
    s("bus", ["bus"], "Вертикальная шина сзади раздаёт этот ток всем лоткам. Около 130 кВт на одну стойку.", "A vertical busbar at the back feeds that current to every tray: about 130 kW per rack.", "Una barra vertical detrás reparte esa corriente a todas las bandejas: unos 130 kW por rack."),
    s("man", ["man"], "Коллекторы подачи и возврата жидкости подключены к холодным пластинам каждого лотка через быстроразъёмы.", "Supply and return manifolds connect to every tray's cold plates through quick disconnects.", "Los colectores de impulsión y retorno se conectan a las placas de cada bandeja con conexiones rápidas."),
    s("", ["compute", "switch", "power", "man"], "Итог для здания: ~130 кВт, ~1,4 т и жидкость в одной стойке шириной 600 мм.", "What it means for the building: about 130 kW, 1.4 t and liquid in one 600 mm wide rack.", "Lo que implica para el edificio: unos 130 kW, 1,4 t y líquido en un rack de 600 mm."),
  ],
};
export function build(F) {
  F.base({ x: -24, y: -40, w: 104, d: 120, r: 8 }, 7);
  const X = 0, Y = -24, W = 50, D = 46;
  const inner = F.rack("frame", "", { x: X, y: Y, w: W, d: D, r: 1 }, 177, { name: "nvl72" });
  let z = 3;
  const put = (sel, n, h, o) => { for (let i = 0; i < n; i++) { F.unit(sel, sel, { x: inner.x + 6, y: inner.y, w: inner.w - 6, d: inner.d, r: 0.4 }, z, h, { face: "x", ports: o.ports, bays: o.bays, vents: 0, name: sel, tint: o.tint, tone: o.tone }); z += h; } };
  put("power", 3, 4, { ports: 0, bays: 3, tone: "lo" });
  put("compute", 8, 6.2, { ports: 4, bays: 2 });
  put("switch", 9, 3.6, { ports: 6, bays: 0, tone: "hi" });
  put("compute", 10, 6.2, { ports: 4, bays: 2 });
  put("power", 3, 4, { ports: 0, bays: 3, tone: "lo" });
  // the parts that live at the back of the rack, pulled out beside it so they can be seen: spine, busbar, two manifolds
  const by = Y + D + 10, top = z;
  F.part("spine", "spine", { x: X + 4, y: by, w: 14, d: 6, r: 0.4 }, 0, top, { steps: 1, bevel: 0, tint: "cu", tone: "mid", name: "spine" }, F.faceLines("x", { x: X + 4, y: by, w: 14, d: 6 }, 2, top - 2, 1.2) + F.faceLines("y", { x: X + 4, y: by, w: 14, d: 6 }, 2, top - 2, 1.4));
  F.part("bus", "bus", { x: X + 24, y: by, w: 4, d: 6, r: 0.3 }, 0, top, { steps: 1, bevel: 0, tint: "cu", tone: "hi", name: "busbar" });
  const mx = [X + 36, X + 44];
  mx.forEach((x) => F.cyl("man", "man", x, by + 3, 2.4, 0, top, { steps: 16, tone: "mid", tint: "hbm", name: "manifold" }));
  [[mx[0], "blue", top + 12], [mx[1], "red", top + 18]].forEach(([x, tone, zz]) => pipe(F, "wman", "man", [[x, by + 3, top], [x, by + 3, zz], [x, by + 22, zz], [x, by + 22, 0]], { tone, width: 1.8, ends: "none" }));
}
