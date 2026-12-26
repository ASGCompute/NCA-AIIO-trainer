// 7.3 · Cosmos and GR00T: one driving scene turned into rain, night and snow variants (Cosmos Transfer), future frames predicted from the first ones (Cosmos Predict), a reasoning VLM judging a grasp video (Cosmos Reason), and a humanoid with GR00T: a slow System 2 that plans and a fast System 1 that moves.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a7-3", topic: "7.3",
  title: L("Cosmos и GR00T", "Cosmos and GR00T", "Cosmos y GR00T"),
  cap: L("Cosmos — модели мира: Transfer меняет условия сцены, Predict продолжает видео, Reason рассуждает о физике. GR00T — модель для гуманоидов: медленная система думает, быстрая двигает.", "Cosmos is a family of world models: Transfer changes a scene's conditions, Predict continues a video, Reason reasons about physics. GR00T is a humanoid model: a slow system thinks, a fast one moves.", "Cosmos es una familia de modelos del mundo: Transfer cambia las condiciones de una escena, Predict continúa un vídeo y Reason razona sobre la física. GR00T es un modelo para humanoides: un sistema lento piensa y uno rápido mueve."),
  nodes: [
    n("cosmos", "Cosmos|world foundation|world model|физическ", L("Cosmos", "Cosmos", "Cosmos"), L("Модели мира для физического ИИ", "World foundation models for physical AI", "Modelos del mundo para la IA física")),
    n("transfer", "Cosmos Transfer|rain|night|snow|variation", L("Cosmos Transfer", "Cosmos Transfer", "Cosmos Transfer"), L("Одна сцена → дождь, ночь, снег", "One scene → rain, night, snow", "Una escena → lluvia, noche, nieve")),
    n("predict", "Cosmos Predict|future frames|predict", L("Cosmos Predict", "Cosmos Predict", "Cosmos Predict"), L("Будущие кадры по первым кадрам и тексту", "Future frames from the first frames and a text prompt", "Fotogramas futuros a partir de los primeros y un texto")),
    n("reason", "Cosmos Reason|plausible|physical-reasoning|explain why", L("Cosmos Reason", "Cosmos Reason", "Cosmos Reason"), L("VLM, которая судит о физической правдоподобности и объясняет", "A VLM that judges physical plausibility and explains why", "Un VLM que juzga la plausibilidad física y explica por qué")),
    n("groot", "GR00T|humanoid|System 1|System 2|гуманоид", L("Isaac GR00T", "Isaac GR00T", "Isaac GR00T"), L("Открытая модель гуманоида: System 2 планирует, System 1 двигает", "An open humanoid model: System 2 plans, System 1 moves", "Un modelo abierto de humanoide: System 2 planifica, System 1 mueve")),
  ],
  steps: [
    s("cosmos", [], "NVIDIA Cosmos — семейство моделей мира (world foundation models) для физического ИИ: они предсказывают, как меняется физический мир.", "NVIDIA Cosmos is a family of world foundation models for physical AI: they predict how the physical world evolves.", "NVIDIA Cosmos es una familia de modelos fundacionales del mundo para la IA física: predicen cómo evoluciona el mundo físico."),
    s("transfer", ["var"], "Из одной симулированной сцены вождения нужны фотореалистичные варианты — дождь, ночь, снег: это Cosmos Transfer.", "From one simulated driving scene you want photoreal variants (rain, night, snow): that is Cosmos Transfer.", "De una escena de conducción simulada quieres variantes fotorrealistas (lluvia, noche, nieve): eso es Cosmos Transfer."),
    s("predict", ["fut"], "Cosmos Predict генерирует правдоподобные будущие кадры по первым кадрам и текстовой подсказке.", "Cosmos Predict generates plausible future frames from the first few frames and a text prompt.", "Cosmos Predict genera fotogramas futuros plausibles a partir de los primeros y una indicación de texto."),
    s("reason", [], "Cosmos Reason — VLM с физическим рассуждением: оценивает, правдоподобен ли захват на видео, и объясняет почему.", "Cosmos Reason is a physical-reasoning VLM: it judges whether a grasp in a video looks plausible and explains why.", "Cosmos Reason es un VLM de razonamiento físico: juzga si un agarre en vídeo es plausible y explica por qué."),
    s("groot", ["act"], "Isaac GR00T — открытая базовая модель для гуманоидов. Медленная System 2 понимает задачу и планирует, быстрая System 1 в реальном времени выдаёт непрерывные движения моторов.", "Isaac GR00T is an open humanoid robot foundation model. The slow System 2 understands the task and plans; the fast System 1 outputs continuous motor actions in real time.", "Isaac GR00T es un modelo fundacional abierto para humanoides. El System 2 lento entiende la tarea y planifica; el System 1 rápido genera acciones motoras continuas en tiempo real."),
  ],
};
