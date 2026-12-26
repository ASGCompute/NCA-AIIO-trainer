// 6.3 · Physical security: defense in depth as nested rings: fence and barriers, gatehouse, badge entry, mantrap, cage and rack lock; cameras and logs everywhere.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "dcb-6-3", topic: "6.3",
  title: L("Физическая безопасность", "Physical security", "Seguridad física"),
  cap: L("Защита в глубину: забор и противотаранные барьеры, КПП с охраной, вход в здание по картам, шлюз в машинный зал, клетка и замок стойки. На каждом слое — видео и журнал доступа.",
    "Defense in depth: fence and anti-ram barriers, a gatehouse with guards, badge entry to the building, a mantrap into the hall, a cage and a rack lock. Every layer has video and an access log.",
    "Defensa en profundidad: valla y barreras antiembestida, control de entrada con vigilantes, acceso al edificio con tarjeta, esclusa a la sala, jaula y cerradura del rack. Cada capa tiene vídeo y registro de acceso."),
  nodes: [
    n("perim", "perimeter|периметр|perímetro|fence|забор|valla|anti.ram|противотаран|antiembestida|bollard", L("Периметр", "Perimeter", "Perímetro"), L("Забор, барьеры от тарана, освещение", "Fence, anti-ram barriers, lighting", "Valla, barreras antiembestida, iluminación")),
    n("gate", "gatehouse|КПП|control de entrada|guard|охран|vigilan", L("КПП и охрана", "Gatehouse and guards", "Control y vigilantes"), L("Проверка людей и машин на въезде", "People and vehicles checked at the gate", "Control de personas y vehículos en la entrada")),
    n("mantrap", "mantrap|шлюз|esclusa|interlock|взаимоблок|enclavad|tailgat|biometr|биометр", L("Шлюз (mantrap)", "Mantrap", "Esclusa (mantrap)"), L("Две двери, одна открыта; карта + биометрия, один человек", "Two doors, one open at a time; badge + biometrics, one person", "Dos puertas, una abierta a la vez; tarjeta + biometría, una persona")),
    n("cage", "cage|клетк|jaula|rack lock|замок|cerradura", L("Клетка и стойка", "Cage and rack", "Jaula y rack"), L("Клетки клиентов и замки стоек — последний слой", "Customer cages and rack locks: the last layer", "Jaulas de clientes y cerraduras de rack: la última capa")),
    n("cctv", "CCTV|video|видео|vídeo|camera|камер|cámara|log|журнал|registro|EN 50600|27001|SOC 2", L("Видео и журналы", "Video and logs", "Vídeo y registros"), L("На каждом слое; требования — EN 50600-2-5, ISO/IEC 27001, SOC 2", "At every layer; requirements: EN 50600-2-5, ISO/IEC 27001, SOC 2", "En cada capa; requisitos: EN 50600-2-5, ISO/IEC 27001, SOC 2")),
  ],
  steps: [
    s("perim", [], "Первый слой — периметр: забор, противотаранные барьеры у въездов и освещение по всей границе.", "The first layer is the perimeter: a fence, anti-ram barriers at the entrances and lighting along the whole line.", "La primera capa es el perímetro: valla, barreras antiembestida en las entradas e iluminación en todo el borde."),
    s("gate", ["in"], "На КПП охрана проверяет людей и машины. Дальше — вход в здание только по картам доступа.", "At the gatehouse guards check people and vehicles. Next, building entry by access badge only.", "En el control los vigilantes revisan personas y vehículos. Después, acceso al edificio solo con tarjeta."),
    s("mantrap", ["in"], "Шлюз из двух взаимоблокированных дверей пропускает одного человека после проверки: карта + биометрия, иногда весы или датчики против прохода «хвостом» (tailgating).", "A mantrap of two interlocked doors lets one person through after checks: badge + biometrics, sometimes scales or anti-tailgating sensors.", "Una esclusa de dos puertas enclavadas deja pasar a una persona tras los controles: tarjeta + biometría, a veces básculas o sensores anti tailgating."),
    s("cage", [], "Внутри зала — клетки клиентов и замки на стойках. Это последний слой: периметр → здание → зал → клетка → стойка.", "Inside the hall come customer cages and rack locks. That's the last layer: perimeter → building → hall → cage → rack.", "Dentro de la sala hay jaulas de clientes y cerraduras de rack. Es la última capa: perímetro → edificio → sala → jaula → rack."),
    s("cctv", [], "На каждом слое — камеры и журналы доступа. Требования формализуют, например, EN 50600-2-5 (классы защиты), ISO/IEC 27001 и SOC 2.", "Every layer has cameras and access logs. Requirements are formalized in EN 50600-2-5 (protection classes), ISO/IEC 27001 and SOC 2, for example.", "Cada capa tiene cámaras y registros de acceso. Los requisitos se formalizan en EN 50600-2-5 (clases de protección), ISO/IEC 27001 y SOC 2, por ejemplo."),
  ],
};
