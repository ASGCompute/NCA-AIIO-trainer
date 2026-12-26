// 5.1 · TIA-942 cabling topology: carriers enter the ER, the MDA holds the core, each row has an HDA, and the EDA racks connect to it; backbone in fiber, horizontal cabling to the racks.
import { L, s } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "dcb-5-1", topic: "5.1",
  title: L("Топология TIA-942: ER → MDA → HDA → EDA", "TIA-942 topology: ER → MDA → HDA → EDA", "Topología TIA-942: ER → MDA → HDA → EDA"),
  cap: L("Операторы входят в ER, ядро и главный кросс стоят в MDA, у каждого ряда своя HDA, а серверные стойки (EDA) подключены к ней горизонтальной кабельной системой.", "Carriers enter the ER, the core and main cross-connect sit in the MDA, each row has its own HDA, and the server racks (EDA) connect to it with horizontal cabling.", "Los operadores entran en la ER, el núcleo y el repartidor principal están en la MDA, cada fila tiene su HDA y los racks de servidores (EDA) se conectan a ella con cableado horizontal."),
  nodes: [
    { id: "er", kw: "entrance room|ER\\b|ввод оператор|carrier|оператор|meet.me", name: L("ER: ввод операторов", "ER: entrance room", "ER: sala de entrada"), read: L("Сюда заходят кабели провайдеров, лучше два ввода", "Provider cables arrive here, ideally two entrances", "Aquí llegan los cables de los proveedores, mejor dos entradas") },
    { id: "mda", kw: "MDA|main distribution|главн|core|ядро|núcleo", name: L("MDA: ядро", "MDA: core", "MDA: núcleo"), read: L("Главный кросс и сетевое ядро", "The main cross-connect and network core", "El repartidor principal y el núcleo de red") },
    { id: "bb", kw: "backbone|магистрал|troncal|fiber|оптик|MPO", name: L("Магистраль", "Backbone", "Troncal"), read: L("Оптика MDA → HDA, обычно MPO", "Fiber MDA → HDA, usually MPO", "Fibra MDA → HDA, normalmente MPO") },
    { id: "hda", kw: "HDA|horizontal distribution|горизонт|EoR|MoR|end of row", name: L("HDA: кросс ряда", "HDA: row cross-connect", "HDA: repartidor de fila"), read: L("Коммутаторы и панели в конце или середине ряда", "Switches and panels at the end or middle of a row", "Switches y paneles al final o en medio de la fila") },
    { id: "eda", kw: "EDA|equipment|оборудован|ToR|top of rack|server|сервер", name: L("EDA: стойки серверов", "EDA: server racks", "EDA: racks de servidores"), read: L("Горизонтальные кабели или ToR-коммутатор", "Horizontal cables or a ToR switch", "Cables horizontales o un switch ToR") },
  ],
  steps: [
    s("er", ["er"], "Кабели операторов заходят в ER. Для надёжности — два ввода с разных сторон здания.", "Carrier cables come into the ER. For resilience, two entrances on different sides of the building.", "Los cables de operadores entran en la ER. Para resiliencia, dos entradas por lados distintos del edificio."),
    s("mda", ["mda"], "MDA — сердце кабельной системы: главный кросс, ядро сети, маршрутизаторы.", "The MDA is the heart of the cabling: main cross-connect, network core, routers.", "La MDA es el corazón del cableado: repartidor principal, núcleo de red, routers."),
    s("bb", ["bb"], "Магистраль из оптики (часто MPO-транки) идёт от MDA к каждой HDA.", "Fiber backbone, often MPO trunks, runs from the MDA to each HDA.", "La troncal de fibra, a menudo con troncales MPO, va de la MDA a cada HDA."),
    s("hda", ["hda"], "HDA обслуживает ряд или зону: коммутаторы доступа и патч-панели (EoR или MoR).", "The HDA serves a row or zone: access switches and patch panels (EoR or MoR).", "La HDA sirve una fila o zona: switches de acceso y paneles (EoR o MoR)."),
    s("eda", ["eda"], "EDA — стойки серверов. Их подключают к HDA горизонтальной кабельной системой или через свой ToR-коммутатор.", "The EDA is the server racks. They connect to the HDA with horizontal cabling or through their own ToR switch.", "La EDA son los racks de servidores. Se conectan a la HDA con cableado horizontal o con su switch ToR."),
    s("", ["er", "bb", "hda"], "Звезда с одним центром упрощает рост и замену: новый ряд — новая HDA и одна магистраль.", "A star with one centre makes growth and changes easy: a new row means a new HDA and one backbone.", "Una estrella con un centro facilita crecer y cambiar: una fila nueva es una HDA nueva y una troncal."),
  ],
};
