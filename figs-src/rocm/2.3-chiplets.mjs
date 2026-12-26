// 2.3 · MI300X as chiplets: 4 I/O dies with Infinity Cache, 8 compute dies (XCD) on top, 8 HBM3 stacks around, on an OAM module.
import { L, s } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "r2-3", width: 620, height: 420, azimuth: 34, elevation: 34 };
export const meta = {
  id: spec.id, topic: "2.3",
  title: L("MI300X из чиплетов", "MI300X from chiplets", "MI300X en chiplets"),
  cap: L("Модуль OAM, четыре кристалла IOD с Infinity Cache, восемь вычислительных XCD сверху и восемь стопок HBM3 по краям.", "An OAM module, four IOD dies with Infinity Cache, eight compute XCDs on top and eight HBM3 stacks around the edge.", "Un módulo OAM, cuatro dies IOD con Infinity Cache, ocho XCD de cómputo encima y ocho pilas HBM3 en el borde."),
  nodes: [
    { id: "oam", kw: "OAM|module|board", name: L("Модуль OAM", "OAM module", "Módulo OAM"), read: L("Открытый формат модуля ускорителя · 750 Вт у MI300X", "Open accelerator module format · 750 W for MI300X", "Formato abierto de módulo acelerador · 750 W en MI300X") },
    { id: "iod", kw: "IOD|I/O die|Infinity Cache|Infinity Fabric", name: L("IOD и Infinity Cache", "IODs and Infinity Cache", "IOD e Infinity Cache"), read: L("4 кристалла ввода-вывода · 256 МБ Infinity Cache · связь между чиплетами", "4 I/O dies · 256 MB Infinity Cache · links between chiplets", "4 dies de E/S · 256 MB de Infinity Cache · enlaces entre chiplets") },
    { id: "xcd", kw: "XCD|compute die|CU|compute unit", name: L("XCD", "XCD", "XCD"), read: L("8 вычислительных кристаллов × 38 CU = 304 CU · у каждого свой L2", "8 compute dies × 38 CUs = 304 CUs · each has its own L2", "8 dies de cómputo × 38 CU = 304 CU · cada uno con su L2") },
    { id: "hbm", kw: "HBM|HBM3|memory", name: L("HBM3", "HBM3", "HBM3"), read: L("8 стопок · 192 ГБ · 5,3 ТБ/с", "8 stacks · 192 GB · 5.3 TB/s", "8 pilas · 192 GB · 5,3 TB/s") },
  ],
  steps: [
    s("oam", ["oam"], "MI300X собран на модуле OAM — открытом формате ускорителя. Восемь таких модулей ставят на одну плату UBB.", "MI300X sits on an OAM module, an open accelerator format. Eight such modules go on one UBB board.", "La MI300X va en un módulo OAM, un formato abierto de acelerador. Ocho módulos así van en una placa UBB."),
    s("iod", ["iod"], "Внизу — четыре кристалла IOD. В них Infinity Cache на 256 МБ и Infinity Fabric, которая связывает все чиплеты в одну GPU.", "At the bottom are four IOD dies. They hold the 256 MB Infinity Cache and the Infinity Fabric that joins all chiplets into one GPU.", "Abajo están cuatro dies IOD. Contienen la Infinity Cache de 256 MB y la Infinity Fabric que une todos los chiplets en una GPU."),
    s("xcd", ["xcd"], "Сверху — восемь XCD, по два на каждый IOD. В каждом 38 активных CU и свой L2, всего 304 CU.", "On top are eight XCDs, two per IOD. Each has 38 active CUs and its own L2, 304 CUs in all.", "Encima hay ocho XCD, dos por IOD. Cada uno tiene 38 CU activas y su propio L2, 304 CU en total."),
    s("hbm", ["hbm"], "По краям — восемь стопок HBM3: 192 ГБ и 5,3 ТБ/с. В режиме CPX каждый XCD виден отдельной GPU.", "Around the edge are eight HBM3 stacks: 192 GB at 5.3 TB/s. In CPX mode each XCD shows up as a separate GPU.", "En el borde hay ocho pilas HBM3: 192 GB a 5,3 TB/s. En modo CPX cada XCD aparece como una GPU aparte."),
  ],
};
export function build(F) {
  F.base({ x: -20, y: -80, w: 200, d: 160, r: 8 }, 7);
  F.part("board", "oam", { x: -6, y: -66, w: 172, d: 132, r: 3 }, 0, 4, { steps: 2, tint: "pcb", name: "oam.board" });
  for (let i = 0; i < 4; i++) {
    const x = 34 + (i % 2) * 48, y = -40 + Math.floor(i / 2) * 42;
    F.part("iod" + i, "iod", { x, y, w: 44, d: 38, r: 1 }, 4, 4, { steps: 2, tone: "mid", crease: "lo", name: "iod" });
    for (let j = 0; j < 2; j++) F.part("xcd" + i + j, "xcd", { x: x + 4 + j * 20, y: y + 5, w: 16, d: 28, r: 0.8 }, 8, 4, { steps: 2, tint: "die", crease: "lo", name: "xcd" });
  }
  for (let i = 0; i < 4; i++) {
    F.part("hbmL" + i, "hbm", { x: 6, y: -50 + i * 26, w: 20, d: 18, r: 0.8 }, 4, 7, { steps: 2, tint: "hbm", name: "hbm" });
    F.part("hbmR" + i, "hbm", { x: 134, y: -50 + i * 26, w: 20, d: 18, r: 0.8 }, 4, 7, { steps: 2, tint: "hbm", name: "hbm" });
  }
}
