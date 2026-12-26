// 4.1 · Scale-up inside a node (Infinity Fabric) and scale-out between nodes (a NIC per GPU, leaf and spine switches).
import { L, s, chip, srv, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "p4-1", width: 640, height: 440, azimuth: 34, elevation: 32 };
export const meta = {
  id: spec.id, topic: "4.1",
  title: L("Scale-up и scale-out", "Scale-up and scale-out", "Scale-up y scale-out"),
  cap: L("Два узла с GPU, связанными Infinity Fabric внутри. Сетевые карты каждого узла идут в leaf-коммутаторы, а leaf связаны через spine.", "Two nodes with GPUs joined by Infinity Fabric inside. Each node's NICs go to leaf switches, and the leaves link through a spine.", "Dos nodos con GPU unidas por Infinity Fabric por dentro. Las NIC de cada nodo van a switches leaf, y los leaf se unen por un spine."),
  nodes: [
    { id: "up", kw: "scale-up|Infinity Fabric|UALink|UALoE", name: L("Scale-up", "Scale-up", "Scale-up"), read: L("Infinity Fabric в узле · UALoE в стойке Helios · сотни ГБ/с", "Infinity Fabric in a node · UALoE in a Helios rack · hundreds of GB/s", "Infinity Fabric en el nodo · UALoE en el rack Helios · cientos de GB/s") },
    { id: "nic", kw: "NIC|Pollara|RDMA|RoCE", name: L("Сетевые карты", "NICs", "NIC"), read: L("По одной на GPU · 400G · GPUDirect RDMA", "One per GPU · 400G · GPUDirect RDMA", "Una por GPU · 400G · GPUDirect RDMA") },
    { id: "leaf", kw: "leaf|rail", name: L("Leaf (рельсы)", "Leaves (rails)", "Leaf (rieles)"), read: L("GPU с одинаковым номером из разных узлов — на одном leaf", "Same-index GPUs from different nodes share a leaf", "Las GPU con el mismo índice de distintos nodos comparten leaf") },
    { id: "spine", kw: "spine|scale-out|fabric", name: L("Spine", "Spine", "Spine"), read: L("Связывает все leaf · RoCE v2 или InfiniBand", "Links all leaves · RoCE v2 or InfiniBand", "Une todos los leaf · RoCE v2 o InfiniBand") },
  ],
  steps: [
    s("up", ["up"], "Внутри узла GPU связаны Infinity Fabric напрямую. Это scale-up: самая быстрая связь, туда кладут тензорный параллелизм.", "Inside a node the GPUs link directly over Infinity Fabric. This is scale-up, the fastest link, where tensor parallelism goes.", "Dentro del nodo las GPU se unen directamente por Infinity Fabric. Esto es scale-up, el enlace más rápido, donde va el paralelismo tensorial."),
    s("nic", ["nic"], "У каждой GPU своя сетевая карта на 400G. GPUDirect RDMA даёт ей читать HBM без копий через CPU.", "Each GPU has its own 400G NIC. GPUDirect RDMA lets it read HBM without copies through the CPU.", "Cada GPU tiene su propia NIC de 400G. GPUDirect RDMA le deja leer la HBM sin copias por la CPU."),
    s("leaf", ["leaf"], "Rail-оптимизированная схема: GPU с одинаковым номером из разных узлов подключены к одному leaf, и коллективы идут в один переход.", "A rail-optimized layout: same-index GPUs from different nodes connect to one leaf, so collectives take one hop.", "Un diseño por rieles: las GPU con el mismo índice de distintos nodos van al mismo leaf, y las colectivas dan un solo salto."),
    s("spine", ["spine"], "Spine связывает все leaf. Это scale-out — сеть между узлами на RoCE v2 или InfiniBand, медленнее scale-up, но растёт до тысяч GPU.", "The spine links all leaves. This is scale-out, the network between nodes on RoCE v2 or InfiniBand, slower than scale-up but growing to thousands of GPUs.", "El spine une todos los leaf. Esto es scale-out, la red entre nodos sobre RoCE v2 o InfiniBand, más lenta que scale-up pero que crece a miles de GPU."),
  ],
};
export function build(F) {
  F.base({ x: -24, y: -92, w: 260, d: 184, r: 8 }, 7);
  const nics = [];
  for (let n = 0; n < 2; n++) {
    const y0 = -78 + n * 92;
    F.part("node" + n, "up", { x: -10, y: y0, w: 132, d: 64, r: 2 }, 0, 3, { steps: 2, tint: "pcb", name: "node.board" });
    const c = [];
    for (let i = 0; i < 4; i++) c.push(chip(F, "g" + n + i, "up", -4 + i * 31, y0 + 6, 26, 34, 3, { name: "gpu", hbm: true }));
    for (let i = 0; i < 3; i++) cable(F, "w", "up", c[i], c[i + 1], 14, { tone: "mid", width: 1.4, name: "if.link" });
    for (let i = 0; i < 4; i++) { F.part("nic" + n + i, "nic", { x: -1 + i * 31, y: y0 + 46, w: 20, d: 12, r: 1 }, 3, 5, { steps: 2, tone: "hi", crease: "lo", name: "nic" }); nics.push([9 + i * 31, y0 + 52, 8, i]); }
  }
  const leaf = [];
  for (let i = 0; i < 4; i++) { srv(F, "leaf" + i, "leaf", 152, -78 + i * 40, 30, 28, 8, { name: "leaf", ports: 4, bays: 0, vents: 0 }); leaf.push([167, -64 + i * 40, 8]); }
  srv(F, "spine", "spine", 204, -40, 26, 80, 10, { name: "spine", ports: 4, bays: 0, vents: 0 });
  for (const [x, y, z, i] of nics) cable(F, "w", "leaf", [x, y, z], leaf[i], 20 + i * 2, { name: "rail" });
  for (let i = 0; i < 4; i++) cable(F, "w", "spine", leaf[i], [217, -20 + i * 12, 10], 30, { tone: "mid", name: "uplink" });
}
