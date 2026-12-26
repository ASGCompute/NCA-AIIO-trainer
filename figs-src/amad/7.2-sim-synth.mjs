// 7.2 · Simulation and synthetic data: a robot arm in a simulated cell (Isaac Sim on Omniverse), domain randomization of lights and textures, synthetic images with perfect labels, many parallel robots learning in Isaac Lab, and the sim-to-real gap closed by a flywheel.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a7-2", topic: "7.2",
  title: L("Симуляция и синтетические данные", "Simulation and synthetic data", "Simulación y datos sintéticos"),
  cap: L("Робота учат в симуляции: сцены случайно меняют, синтетические кадры размечены идеально, тысячи копий учатся параллельно. Разрыв с реальностью закрывают данными с настоящих роботов.", "Robots learn in simulation: scenes are randomized, synthetic frames come perfectly labeled, and thousands of copies learn in parallel. The gap to reality is closed with data from real robots.", "Los robots aprenden en simulación: las escenas se aleatorizan, los fotogramas sintéticos llegan perfectamente etiquetados y miles de copias aprenden en paralelo. La brecha con la realidad se cierra con datos de robots reales."),
  nodes: [
    n("sim", "Isaac Sim|Omniverse|simulat|симулят", L("Isaac Sim", "Isaac Sim", "Isaac Sim"), L("Симулятор роботов на Omniverse", "A robot simulator built on Omniverse", "Un simulador de robots sobre Omniverse")),
    n("rand", "domain random|random variation|lighting|texture|рандомиз", L("Domain randomization", "Domain randomization", "Domain randomization"), L("Случайный свет, текстуры, физика в каждой сцене", "Random lights, textures and physics in every scene", "Luz, texturas y física aleatorias en cada escena")),
    n("synth", "synthetic|perfect labels|синтетич", L("Синтетические данные", "Synthetic data", "Datos sintéticos"), L("Идеальная разметка даром", "Perfect labels for free", "Etiquetas perfectas gratis")),
    n("lab", "Isaac Lab|reinforcement|imitation|policy|политик", L("Isaac Lab", "Isaac Lab", "Isaac Lab"), L("Обучение политик RL и имитацией в масштабе", "Training policies with RL and imitation at scale", "Entrenar políticas con RL e imitación a escala")),
    n("gap", "sim-to-real|gap|flywheel|разрыв", L("Sim-to-real", "Sim-to-real", "Sim-to-real"), L("Разрыв между симуляцией и реальностью и маховик данных", "The gap between sim and reality, and the data flywheel", "La brecha entre simulación y realidad, y el volante de datos")),
  ],
  steps: [
    s("sim", [], "Isaac Sim — симулятор роботов на Omniverse: физика, сенсоры и цифровой двойник цеха.", "Isaac Sim is a robot simulator built on Omniverse: physics, sensors and a digital twin of the cell.", "Isaac Sim es un simulador de robots sobre Omniverse: física, sensores y un gemelo digital de la celda."),
    s("rand", [], "Domain randomization: свет, текстуры, положение и физику случайно меняют от сцены к сцене, чтобы модель не привыкла к одной картинке.", "Domain randomization: lights, textures, positions and physics vary randomly from scene to scene so the model doesn't get used to one picture.", "Domain randomization: luces, texturas, posiciones y física varían al azar entre escenas para que el modelo no se acostumbre a una sola imagen."),
    s("synth", ["frames"], "Главный плюс синтетики — идеальная разметка даром: рамки, маски и глубина известны точно.", "The big advantage of synthetic data: perfect labels for free. Boxes, masks and depth are known exactly.", "La gran ventaja de los datos sintéticos: etiquetas perfectas gratis. Cajas, máscaras y profundidad se conocen con exactitud."),
    s("lab", ["learn"], "Isaac Lab учит политики роботов обучением с подкреплением и имитацией: тысячи копий параллельно.", "Isaac Lab trains robot policies with reinforcement and imitation learning: thousands of copies in parallel.", "Isaac Lab entrena políticas de robots con aprendizaje por refuerzo e imitación: miles de copias en paralelo."),
    s("gap", ["real"], "Детектор с синтетики ошибается на реальных кадрах — это разрыв sim-to-real. Данные с настоящих роботов улучшают симуляцию, а она — роботов: маховик.", "A detector trained on synthetic images fails on real ones: that is the sim-to-real gap. Real-robot data improves the simulation, which trains better robots: a flywheel.", "Un detector entrenado con imágenes sintéticas falla con las reales: es la brecha sim-to-real. Los datos de robots reales mejoran la simulación, que entrena mejores robots: un volante."),
  ],
};
