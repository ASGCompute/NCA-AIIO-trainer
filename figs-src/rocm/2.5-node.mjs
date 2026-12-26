// 2.5 · An 8× MI300X node: eight OAMs on a UBB, Infinity Fabric links from one GPU to all seven others, a NIC per GPU, EPYC hosts.
import { L, s, chip, srv, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "r2-5", width: 640, height: 440, azimuth: 34, elevation: 34 };
export const meta = {
  id: spec.id, topic: "2.5",
  title: L("Узел 8× MI300X", "An 8× MI300X node", "Un nodo 8× MI300X"),
  cap: L("Плата UBB с восемью модулями OAM, ссылки Infinity Fabric от одной GPU ко всем семи другим, сетевая карта на каждую GPU и CPU EPYC.", "A UBB board with eight OAM modules, Infinity Fabric links from one GPU to all seven others, a NIC for each GPU and EPYC CPUs.", "Una placa UBB con ocho módulos OAM, enlaces Infinity Fabric de una GPU a las otras siete, una NIC por GPU y CPU EPYC."),
  nodes: [
    { id: "oam", kw: "OAM|UBB|GPU|MI300X", name: L("8 модулей OAM на UBB", "8 OAMs on a UBB", "8 OAM en una UBB"), read: L("8 × 192 ГБ = 1,5 ТБ HBM в узле", "8 × 192 GB = 1.5 TB of HBM per node", "8 × 192 GB = 1,5 TB de HBM por nodo") },
    { id: "if", kw: "Infinity Fabric|xGMI|link|mesh", name: L("Infinity Fabric", "Infinity Fabric", "Infinity Fabric"), read: L("Каждая GPU связана с каждой: 7 ссылок по 128 ГБ/с", "Every GPU links to every other: 7 links at 128 GB/s", "Cada GPU se une a todas: 7 enlaces de 128 GB/s") },
    { id: "nic", kw: "NIC|RoCE|InfiniBand|scale-out", name: L("Сетевые карты", "NICs", "NIC"), read: L("По одной на GPU для связи между узлами", "One per GPU for links between nodes", "Una por GPU para enlazar nodos") },
    { id: "cpu", kw: "EPYC|CPU|host|PCIe", name: L("Хост EPYC", "EPYC host", "Host EPYC"), read: L("Два CPU EPYC и PCIe к GPU и NIC", "Two EPYC CPUs and PCIe to the GPUs and NICs", "Dos CPU EPYC y PCIe hacia las GPU y NIC") },
  ],
  steps: [
    s("oam", ["oam"], "Восемь MI300X стоят модулями OAM на одной плате UBB. Вместе это 1,5 ТБ HBM — модель на сотни миллиардов параметров помещается в один узел.", "Eight MI300X sit as OAM modules on one UBB board. Together that is 1.5 TB of HBM, so a model with hundreds of billions of parameters fits in one node.", "Ocho MI300X van como módulos OAM en una placa UBB. Juntas suman 1,5 TB de HBM, así que un modelo de cientos de miles de millones de parámetros cabe en un nodo."),
    s("if", ["if"], "Infinity Fabric соединяет GPU «каждый с каждым»: у каждой по 7 прямых ссылок. Поэтому коллективы RCCL на всех 8 GPU работают лучше, чем на 2 или 4.", "Infinity Fabric connects the GPUs all to all: each has 7 direct links. So RCCL collectives on all 8 GPUs work better than on 2 or 4.", "Infinity Fabric une las GPU todas con todas: cada una tiene 7 enlaces directos. Por eso las colectivas de RCCL en las 8 GPU funcionan mejor que en 2 o 4."),
    s("nic", ["nic"], "Для обмена с другими узлами у каждой GPU своя сетевая карта (RoCE или InfiniBand).", "For exchange with other nodes, each GPU has its own NIC (RoCE or InfiniBand).", "Para intercambiar con otros nodos, cada GPU tiene su propia NIC (RoCE o InfiniBand)."),
    s("cpu", ["cpu"], "Два CPU EPYC запускают программу и связаны с GPU и сетевыми картами по PCIe. Пропускная способность PCIe намного ниже HBM.", "Two EPYC CPUs run the program and connect to the GPUs and NICs over PCIe. PCIe bandwidth is far below HBM.", "Dos CPU EPYC ejecutan el programa y se conectan a las GPU y NIC por PCIe. El ancho de banda de PCIe es muy inferior al de la HBM."),
  ],
};
export function build(F) {
  F.base({ x: -24, y: -90, w: 260, d: 180, r: 8 }, 7);
  F.part("ubb", "oam", { x: -10, y: -76, w: 176, d: 152, r: 3 }, 0, 3, { steps: 2, tint: "pcb", name: "ubb" });
  const c = [];
  for (let i = 0; i < 8; i++) {
    const x = (i % 4) * 42, y = -64 + Math.floor(i / 4) * 76;
    c.push(chip(F, "g" + i, "oam", x, y, 34, 52, 3, { name: "oam", hbm: true }));
  }
  for (let i = 1; i < 8; i++) cable(F, "w", "if", [c[0][0], c[0][1], c[0][2]], [c[i][0], c[i][1], c[i][2]], 14 + i * 2, { tone: "mid", width: 1.3, name: "if.link" });
  for (let i = 0; i < 8; i++) F.part("nic" + i, "nic", { x: 182, y: -76 + i * 19, w: 18, d: 14, r: 1 }, 0, 6, { steps: 2, tone: "hi", crease: "lo", name: "nic" });
  srv(F, "cpu0", "cpu", 208, -70, 22, 60, 12, { name: "epyc", ports: 1, bays: 1 });
  srv(F, "cpu1", "cpu", 208, 10, 22, 60, 12, { name: "epyc", ports: 1, bays: 1 });
}
