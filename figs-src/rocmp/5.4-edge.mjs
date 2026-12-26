// 5.4 · Edge and robots: a laptop with a Ryzen AI NPU running ONNX Runtime with Vitis AI, a compact workstation with Ryzen AI Max and large shared memory, and a robot arm with a Versal or Kria board for deterministic control.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p5-4", topic: "5.4",
  title: L("Edge и роботы", "Edge and robots", "Edge y robots"),
  cap: L("AI работает не только в ЦОД: NPU в Ryzen AI запускает модели через ONNX Runtime и Vitis AI, Ryzen AI Max даёт много общей памяти, Versal и Kria управляют роботами.", "AI does not run only in data centers: the Ryzen AI NPU runs models through ONNX Runtime and Vitis AI, Ryzen AI Max offers large shared memory, and Versal and Kria control robots.", "La IA no solo corre en centros de datos: la NPU de Ryzen AI ejecuta modelos con ONNX Runtime y Vitis AI, Ryzen AI Max ofrece mucha memoria compartida y Versal y Kria controlan robots."),
  nodes: [
    n("npu", "Ryzen AI|NPU|Vitis AI|ONNX Runtime", L("NPU Ryzen AI", "Ryzen AI NPU", "NPU Ryzen AI"), L("ONNX Runtime + Vitis AI на ноутбуке", "ONNX Runtime + Vitis AI on a laptop", "ONNX Runtime + Vitis AI en un portátil")),
    n("max", "Ryzen AI Max|shared memory|128", L("Ryzen AI Max", "Ryzen AI Max", "Ryzen AI Max"), L("До 128 ГБ общей памяти", "Up to 128 GB of shared memory", "Hasta 128 GB de memoria compartida")),
    n("robot", "Versal|Kria|robot|deterministic", L("Versal и Kria", "Versal and Kria", "Versal y Kria"), L("Детерминированное управление роботом", "Deterministic robot control", "Control determinista del robot")),
  ],
  steps: [
    s("npu", ["run"], "NPU в процессорах Ryzen AI запускает небольшие модели прямо на ноутбуке через ONNX Runtime и Vitis AI — тихо и экономно.", "The NPU in Ryzen AI processors runs small models right on a laptop through ONNX Runtime and Vitis AI — quietly and efficiently.", "La NPU de los procesadores Ryzen AI ejecuta modelos pequeños en el portátil con ONNX Runtime y Vitis AI, de forma silenciosa y eficiente."),
    s("max", [], "Ryzen AI Max делит до 128 ГБ памяти между CPU и GPU — на компактной машине помещаются довольно большие модели.", "Ryzen AI Max shares up to 128 GB of memory between CPU and GPU — fairly large models fit on a compact machine.", "Ryzen AI Max comparte hasta 128 GB de memoria entre CPU y GPU: modelos bastante grandes caben en una máquina compacta."),
    s("robot", ["ctl"], "Платы Versal и Kria дают детерминированные, предсказуемые по времени вычисления — то, что нужно роботу.", "Versal and Kria boards give deterministic computing with predictable timing — what a robot needs.", "Las placas Versal y Kria dan cálculo determinista con tiempos predecibles: lo que necesita un robot."),
  ],
};
