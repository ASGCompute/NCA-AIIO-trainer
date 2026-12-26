// 5.3 · Pathways and labeling: tiers above the racks (power/busway separate from data trays), tray fill 40–50%, TIA-606 labels on racks, panels, ports and both cable ends.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "dcb-5-3", topic: "5.3",
  title: L("Трассы и маркировка", "Pathways and labeling", "Canalizaciones y etiquetado"),
  cap: L("Над рядом стоек кабели идут ярусами: силовые и шинопровод отдельно от слаботочных лотков. Лотки заполняют на старте на 40–50 %, а стойки, панели, порты и оба конца каждого кабеля маркируют по TIA-606.",
    "Above a rack row, cables run in tiers: power and busway apart from the data trays. Trays start at 40–50% fill, and racks, panels, ports and both ends of every cable are labeled under TIA-606.",
    "Sobre una fila de racks los cables van en niveles: energía y busway aparte de las bandejas de datos. Las bandejas empiezan al 40–50 % y los racks, paneles, puertos y ambos extremos de cada cable se etiquetan según TIA-606."),
  nodes: [
    n("sep", "separat|разнос|separaci|power|силов|energía|busway|шинопровод|EN 50174|TIA-569|tier|ярус|nivel", L("Разделение силы и данных", "Power and data apart", "Energía y datos separados"), L("Разные ярусы или перегородки (TIA-569, EN 50174-2)", "Different tiers or dividers (TIA-569, EN 50174-2)", "Niveles distintos o separadores (TIA-569, EN 50174-2)")),
    n("fill", "fill|заполн|llenado|40|50 %|tray|лоток|bandeja|bend|изгиб|curvatura", L("Заполнение лотка", "Tray fill", "Llenado de bandeja"), L("~40–50 % на старте, радиусы изгиба, нагрузка на опоры", "~40–50% at start, bend radii, support loads", "~40–50 % al inicio, radios de curvatura, carga de soportes")),
    n("label", "label|маркир|etiquet|TIA-606|606|identifier|идентифик|grid|сетк|cuadrícula", L("Маркировка TIA-606", "TIA-606 labels", "Etiquetas TIA-606"), L("Стойки по сетке зала, панели, порты, оба конца кабеля", "Racks by floor grid, panels, ports, both cable ends", "Racks por cuadrícula, paneles, puertos, ambos extremos")),
    n("records", "record|документ|document|registro|outage|авари|caída", L("Документация", "Records", "Documentación"), L("Без меток и записей замена порта превращается в поиск", "Without labels and records a port swap becomes a hunt", "Sin etiquetas ni registros cambiar un puerto es una búsqueda")),
  ],
  steps: [
    s("sep", ["pw", "data"], "Силовые кабели и шинопровод идут отдельно от медных информационных: на разных ярусах или с перегородкой в лотке (TIA-569, EN 50174-2). Меньше наводок, проще и безопаснее работы.", "Power cables and busway run apart from copper data cables: on different tiers or with a divider in the tray (TIA-569, EN 50174-2). Less interference, easier and safer work.", "Los cables de energía y el busway van aparte de los cables de datos de cobre: en niveles distintos o con separador en la bandeja (TIA-569, EN 50174-2). Menos interferencias, trabajos más fáciles y seguros."),
    s("fill", ["data"], "Лоток «под крышку» нельзя обслуживать: кабели давят друг на друга и некуда расти. На старте закладывают ~40–50 % заполнения, соблюдают радиусы изгиба и нагрузку на опоры.", "A tray stuffed to the lid can't be maintained: cables crush each other and there is no room to grow. Designs start at ~40–50% fill, keep bend radii and respect support loads.", "Una bandeja llena hasta la tapa no se puede mantener: los cables se aplastan y no hay sitio para crecer. Se empieza con ~40–50 % de llenado, respetando radios de curvatura y cargas de soportes."),
    s("label", [], "TIA-606 задаёт идентификаторы: стойка — по координатам сетки зала (например AB12), дальше панель, порт и метка на обоих концах кабеля.", "TIA-606 sets identifiers: a rack by floor-grid coordinates (AB12, for example), then panel, port and a label at both cable ends.", "TIA-606 define identificadores: el rack por coordenadas de la cuadrícula (AB12, por ejemplo), luego panel, puerto y etiqueta en ambos extremos del cable."),
    s("records", [], "Метки дополняют записи о каждом соединении. Без них замена порта превращается в поиск, а ошибки при работах — частая причина аварий.", "Labels go with records of every connection. Without them a port swap becomes a hunt, and mistakes during work are a frequent cause of outages.", "Las etiquetas van con registros de cada conexión. Sin ellos cambiar un puerto se vuelve una búsqueda, y los errores en los trabajos son una causa frecuente de caídas."),
  ],
};
