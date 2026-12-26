// 5.3 · A Helios-style rack: compute trays with MI450-series GPUs, scale-up switch trays, a CDU with liquid loops, NICs to the scale-out network.
import { L, s, srv, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "p5-3", width: 620, height: 460, azimuth: 34, elevation: 26 };
export const meta = {
  id: spec.id, topic: "5.3",
  title: L("Стойка уровня Helios", "A Helios-class rack", "Un rack tipo Helios"),
  cap: L("Стойка OCP с вычислительными лотками и лотками коммутаторов UALoE, рядом CDU с контурами жидкости и выход сетевых карт в scale-out сеть.", "An OCP rack with compute trays and UALoE switch trays, a CDU with liquid loops beside it, and NICs going out to the scale-out network.", "Un rack OCP con bandejas de cómputo y de switches UALoE, una CDU con circuitos de líquido al lado y las NIC saliendo a la red scale-out."),
  nodes: [
    { id: "tray", kw: "tray|MI450|MI455X|GPU|compute", name: L("Вычислительные лотки", "Compute trays", "Bandejas de cómputo"), read: L("72 GPU серии MI450 · 432 ГБ HBM4 каждая · CPU EPYC Venice", "72 MI450-series GPUs · 432 GB HBM4 each · EPYC Venice CPUs", "72 GPU serie MI450 · 432 GB HBM4 cada una · CPU EPYC Venice") },
    { id: "sw", kw: "UALink|UALoE|switch|scale-up", name: L("Коммутаторы scale-up", "Scale-up switches", "Switches scale-up"), read: L("UALink over Ethernet · все 72 GPU в одном домене", "UALink over Ethernet · all 72 GPUs in one domain", "UALink over Ethernet · las 72 GPU en un dominio") },
    { id: "liq", kw: "CDU|liquid|cooling|direct-to-chip|power", name: L("Жидкостное охлаждение", "Liquid cooling", "Refrigeración líquida"), read: L("CDU и холодные пластины на чипах · воздух не справится", "A CDU and cold plates on the chips · air cannot keep up", "CDU y placas frías en los chips · el aire no da abasto") },
    { id: "out", kw: "NIC|Vulcano|scale-out|800G", name: L("Выход в scale-out", "Scale-out uplinks", "Salida scale-out"), read: L("Сетевые карты Pensando Vulcano 800G", "Pensando Vulcano 800G NICs", "NIC Pensando Vulcano 800G") },
  ],
  steps: [
    s("tray", ["tray"], "В стойке — вычислительные лотки с GPU серии MI450 и CPU EPYC. Всего 72 GPU, у каждой 432 ГБ HBM4.", "The rack holds compute trays with MI450-series GPUs and EPYC CPUs. 72 GPUs in all, each with 432 GB of HBM4.", "El rack tiene bandejas de cómputo con GPU serie MI450 y CPU EPYC. 72 GPU en total, cada una con 432 GB de HBM4."),
    s("sw", ["sw"], "Посередине — лотки коммутаторов scale-up. UALink поверх Ethernet связывает все 72 GPU в один домен, как одну большую машину.", "In the middle are scale-up switch trays. UALink over Ethernet joins all 72 GPUs into one domain, like one big machine.", "En el medio están las bandejas de switches scale-up. UALink sobre Ethernet une las 72 GPU en un dominio, como una sola máquina grande."),
    s("liq", ["liq"], "Каждая GPU потребляет больше киловатта, поэтому тепло снимает жидкость: CDU гонит её к холодным пластинам на чипах.", "Each GPU draws more than a kilowatt, so liquid removes the heat: the CDU pumps it to cold plates on the chips.", "Cada GPU consume más de un kilovatio, así que el líquido retira el calor: la CDU lo bombea a placas frías sobre los chips."),
    s("out", ["out"], "Для связи со стойками вокруг стоят сетевые карты Vulcano 800G. Стойки объединяются в кластер по scale-out сети.", "For links to the racks around it there are Vulcano 800G NICs. Racks join into a cluster over the scale-out network.", "Para enlazar con los racks de alrededor hay NIC Vulcano 800G. Los racks se unen en un clúster por la red scale-out."),
  ],
};
export function build(F) {
  F.base({ x: -30, y: -70, w: 200, d: 140, r: 8 }, 7);
  F.part("rack", "tray", { x: 0, y: -40, w: 60, d: 80, r: 2 }, 0, 4, { steps: 2, tone: "lo", name: "rack.floor" });
  let z = 4;
  const kinds = ["tray", "tray", "tray", "sw", "sw", "tray", "tray", "tray"];
  kinds.forEach((k, i) => { srv(F, "u" + i, k, 0, -40, 60, 80, 12, { z, name: k === "sw" ? "switch.tray" : "compute.tray", ports: k === "sw" ? 4 : 2, bays: k === "sw" ? 0 : 2, vents: 2 }); z += 12; });
  srv(F, "cdu", "liq", 110, -50, 34, 40, 50, { name: "cdu", ports: 1, bays: 1 });
  for (let i = 0; i < 3; i++) { const h = 12 + i * 14; cable(F, "w", "liq", [110, -42 + i * 12, h], [60, -42 + i * 12, h], h, { tone: "mid", width: 2, name: "coolant.loop" }); }
  srv(F, "leaf", "out", 110, 20, 34, 30, 10, { name: "scaleout.switch", ports: 4, bays: 0, vents: 0 });
  for (let i = 0; i < 3; i++) cable(F, "w", "out", [60, 20 + i * 8, 10 + i * 12], [110, 28 + i * 6, 6], 24 + i * 12, { name: "uplink" });
}
