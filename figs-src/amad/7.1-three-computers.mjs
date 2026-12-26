// 7.1 · Physical AI's three computers: DGX trains, Omniverse + Cosmos simulate, Jetson AGX Thor runs on the robot.
import { L, s, srv, chip, cable } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a7-1", width: 620, height: 420, azimuth: 34, elevation: 32 };
export const meta = {
  id: spec.id, topic: "7.1",
  title: L("Три компьютера физического AI", "Physical AI's three computers", "Las tres computadoras de la IA física"),
  cap: L("Сервер обучения, сервер симуляции и бортовой компьютер робота. Данные и модели ходят между ними по кругу.", "A training server, a simulation server and the robot's onboard computer. Data and models go around between them.", "Un servidor de entrenamiento, uno de simulación y el computador a bordo del robot. Datos y modelos circulan entre ellos."),
  nodes: [
    { id: "dgx", kw: "DGX|train", name: L("DGX: обучение", "DGX: training", "DGX: entrenamiento"), read: L("Обучение моделей роботов и мировых моделей", "Trains robot models and world models", "Entrena modelos de robots y modelos del mundo") },
    { id: "sim", kw: "Omniverse|Cosmos|simulat|RTX PRO|OVX|Isaac Sim", name: L("Omniverse и Cosmos: симуляция", "Omniverse and Cosmos: simulation", "Omniverse y Cosmos: simulación"), read: L("На RTX PRO-серверах · синтетические данные и проверка", "On RTX PRO servers · synthetic data and testing", "En servidores RTX PRO · datos sintéticos y pruebas") },
    { id: "robot", kw: "Jetson|Thor|edge|onboard|runtime", name: L("Jetson AGX Thor: робот", "Jetson AGX Thor: the robot", "Jetson AGX Thor: el robot"), read: L("Модель работает на борту в реальном времени", "The model runs onboard in real time", "El modelo corre a bordo en tiempo real") },
  ],
  steps: [
    s("dgx", ["dgx"], "Компьютер 1 — DGX. На нём обучают модели: базовые модели роботов вроде GR00T и мировые модели Cosmos.", "Computer 1 is DGX. It trains the models: robot foundation models such as GR00T and Cosmos world models.", "La computadora 1 es DGX. Entrena los modelos: modelos fundacionales de robots como GR00T y modelos del mundo Cosmos."),
    s("sim", ["sim"], "Компьютер 2 — Omniverse и Cosmos на RTX PRO-серверах (раньше OVX). Здесь цифровой двойник в OpenUSD, Isaac Sim, синтетические данные и проверка политики до реального мира.", "Computer 2 is Omniverse and Cosmos on RTX PRO servers (formerly OVX). Here live the OpenUSD digital twin, Isaac Sim, synthetic data and policy testing before the real world.", "La computadora 2 es Omniverse y Cosmos en servidores RTX PRO (antes OVX). Aquí están el gemelo digital en OpenUSD, Isaac Sim, los datos sintéticos y las pruebas de la política antes del mundo real."),
    s("robot", ["robot"], "Компьютер 3 — Jetson AGX Thor на самом роботе. Модель работает локально и в реальном времени, без облака.", "Computer 3 is Jetson AGX Thor on the robot itself. The model runs locally in real time, without the cloud.", "La computadora 3 es Jetson AGX Thor en el propio robot. El modelo corre en local y en tiempo real, sin la nube."),
    s("", ["dgx", "sim", "robot"], "Круг: симуляция даёт данные → DGX обучает → политику проверяют в симуляции → она едет на робота → реальные данные возвращаются на обучение.", "The loop: simulation makes data → DGX trains → the policy is tested in simulation → it goes onto the robot → real data comes back for training.", "El ciclo: la simulación genera datos → DGX entrena → la política se prueba en simulación → pasa al robot → los datos reales vuelven al entrenamiento."),
  ],
};
export function build(F) {
  F.base({ x: -30, y: -90, w: 250, d: 170, r: 8 }, 7);
  for (let i = 0; i < 3; i++) srv(F, "dgx", "dgx", -14, -76 + i * 0, 40, 40, 12, { z: i * 12, name: "dgx.node", ports: 4, bays: 3 });
  const dg = [6, -56, 36];
  srv(F, "sim", "sim", 90, -76, 40, 40, 20, { name: "sim.server", ports: 3, bays: 2 });
  F.part("sim", "sim", { x: 96, y: -70, w: 28, d: 28, r: 1 }, 20, 3, { steps: 2, tone: "lo", name: "plate" });
  F.part("twin", "sim", { x: 102, y: -64, w: 8, d: 8, r: 0.8 }, 23, 8, { steps: 2, tone: "hi", tint: "ghost", name: "twin.box" });
  F.cyl("twin", "sim", 117, -52, 4, 23, 10, { steps: 24, tone: "hi", tint: "ghost", name: "twin.can" });
  const sm = [104, -50, 23];
  // a small wheeled robot with an onboard computer and an arm
  for (const [x, y] of [[156, 18], [156, 50], [196, 18], [196, 50]]) F.cyl("rob", "robot", x, y, 6, 0, 6, { steps: 24, tone: "lo", name: "wheel" });
  F.part("rob", "robot", { x: 150, y: 14, w: 52, d: 40, r: 3 }, 6, 10, { steps: 2, tone: "mid", crease: "lo", name: "chassis" });
  const th = chip(F, "rob", "robot", 154, 20, 26, 26, 16, { name: "thor" });
  F.cyl("rob", "robot", 192, 34, 3, 16, 22, { steps: 16, name: "arm" });
  F.part("rob", "robot", { x: 189, y: 31, w: 18, d: 6, r: 1 }, 38, 4, { steps: 2, tone: "hi", name: "arm.link" });
  cable(F, "w", "sim", [dg[0], dg[1], dg[2]], sm, 44, { name: "model" });
  cable(F, "w", "robot", [sm[0] + 6, sm[1] + 4, 23], th, 40, { name: "policy" });
  cable(F, "w", "dgx", [th[0] - 4, th[1] + 4, th[2]], [dg[0] + 6, dg[1] + 6, dg[2]], 50, { name: "real.data" });
}
