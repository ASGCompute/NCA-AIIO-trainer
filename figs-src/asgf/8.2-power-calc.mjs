// 8.2 · Power for a config: nodes × kW = IT, × PUE = grid; network and storage too; rack budget; NVL72 checks.
import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "asgf-8-2", topic: "8.2",
  title: L("Расчёт мощности конфигурации", "Power for a config", "Potencia de una configuración"),
  cap: L("Слева: 4 узла по ~14,5 кВт дают ~58 кВт IT, с PUE 1,35 — ~78 кВт от сети. В центре: стойка на 40 кВт вмещает 2 узла. Справа: проверки для 3 стоек NVL72. Цифры — учебный пример.",
    "Left: 4 nodes at ~14.5 kW give ~58 kW IT, and with PUE 1.35 ~78 kW from the grid. Centre: a 40 kW rack holds 2 nodes. Right: checks for 3 NVL72 racks. Numbers are a teaching example.",
    "Izquierda: 4 nodos de ~14,5 kW dan ~58 kW de TI y, con PUE 1,35, ~78 kW de la red. Centro: un rack de 40 kW admite 2 nodos. Derecha: comprobaciones para 3 racks NVL72. Cifras de ejemplo didáctico."),
  nodes: [
    n("it", "IT load|IT-нагрузк|carga de TI|nodes × kW|узлы × кВт|14.5|14,5|58", L("IT-нагрузка", "IT load", "Carga de TI"), L("4 узла × ~14,5 кВт ≈ 58 кВт", "4 nodes × ~14.5 kW ≈ 58 kW", "4 nodos × ~14,5 kW ≈ 58 kW")),
    n("grid", "grid|сет|red eléctrica|PUE|1.35|1,35|78", L("От сети", "From the grid", "De la red"), L("58 кВт × PUE 1,35 ≈ 78 кВт", "58 kW × PUE 1.35 ≈ 78 kW", "58 kW × PUE 1,35 ≈ 78 kW")),
    n("netsto", "switch|коммутатор|conmutador|optics|оптик|óptica|disks|диск|discos", L("Сеть и хранилище", "Network and storage", "Red y almacenamiento"), L("Коммутаторы, оптика и диски тоже берут киловатты", "Switches, optics and disks also draw kilowatts", "Conmutadores, óptica y discos también consumen kilovatios")),
    n("rack", "rack budget|бюджет стойки|presupuesto del rack|40 kW|40 кВт", L("Бюджет стойки", "Rack budget", "Presupuesto del rack"), L("40 кВт на стойку с воздухом — только 2 узла по ~14 кВт", "40 kW per air-cooled rack fits only 2 nodes of ~14 kW", "40 kW por rack con aire admite solo 2 nodos de ~14 kW")),
    n("nvl", "NVL72|400|CDU|1.4 t|1,4 т|floor|перекрыт|forjado", L("3 стойки NVL72", "3 NVL72 racks", "3 racks NVL72"), L("~400 кВт, жидкостный контур с CDU, перекрытие под ~1,4 т на стойку", "~400 kW, a liquid loop with a CDU, a floor for ~1.4 t per rack", "~400 kW, circuito líquido con CDU y forjado para ~1,4 t por rack")),
  ],
  steps: [
    s("it", ["pw"], "Когда понятны узлы, считают мощность: узлы × кВт = IT-нагрузка. 4 узла HGX B300 по ~14,5 кВт — это около 58 кВт IT.",
      "Once the nodes are known, compute power: nodes × kW = IT load. 4 HGX B300 nodes at ~14.5 kW is about 58 kW IT.",
      "Con los nodos definidos, se calcula la potencia: nodos × kW = carga de TI. 4 nodos HGX B300 de ~14,5 kW son unos 58 kW de TI."),
    s("grid", ["pw"], "Затем × PUE = мощность от сети: при PUE 1,35 это около 78 кВт.",
      "Then × PUE = power from the grid: with PUE 1.35 that's about 78 kW.",
      "Luego × PUE = potencia de la red: con PUE 1,35 son unos 78 kW."),
    s("netsto", [], "Не забывают сеть и хранилище: коммутаторы, оптика и диски тоже берут заметные киловатты.",
      "Don't forget network and storage: switches, optics and disks also draw noticeable kilowatts.",
      "No olvide la red y el almacenamiento: conmutadores, óptica y discos también consumen kilovatios notables."),
    s("rack", [], "Затем сверяют с бюджетом стойки. При 40 кВт на стойку с воздухом поместятся только 2 узла по ~14 кВт, третий уже не влезет по мощности.",
      "Then check the rack budget. At 40 kW per air-cooled rack only 2 nodes of ~14 kW fit; a third won't fit on power.",
      "Después se compara con el presupuesto del rack. Con 40 kW por rack con aire solo caben 2 nodos de ~14 kW; un tercero no cabe por potencia."),
    s("nvl", [], "Для 3 стоек GB300 NVL72 проверяют ~400 кВт, жидкостный контур с CDU и перекрытие под ~1,4 т на стойку.",
      "For 3 GB300 NVL72 racks, check ~400 kW, a liquid loop with a CDU and a floor rated for ~1.4 t per rack.",
      "Para 3 racks GB300 NVL72 se comprueban ~400 kW, un circuito líquido con CDU y un forjado para ~1,4 t por rack."),
  ],
};
