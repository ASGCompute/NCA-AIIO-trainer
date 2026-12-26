// 5.4 · Model evaluation and selection: candidates scored on your own eval set, latency and cost gauges, a robustness test with blurry and dark photos, an explanation panel, and a benchmark board (MMLU, HumanEval) with a contamination warning.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a5-4", topic: "5.4",
  title: L("Оценка и выбор модели", "Model evaluation and selection", "Evaluación y selección de modelos"),
  cap: L("Модель выбирают по качеству на своём наборе, задержке, цене и ограничениям. Проверяют устойчивость к плохим данным и объяснимость, а громкие бенчмарки — с осторожностью.", "Pick a model by quality on your own eval set, latency, cost and constraints. Check robustness to bad inputs and explainability, and treat famous benchmarks with care.", "Elige el modelo por calidad en tu propio conjunto, latencia, coste y restricciones. Comprueba la robustez ante datos malos y la explicabilidad, y trata los benchmarks famosos con cuidado."),
  nodes: [
    n("pick", "choose|criteria|latency|cost|cheaper|meets the target|выбор", L("Критерии выбора", "Selection criteria", "Criterios de selección"), L("Качество на своём наборе, задержка, цена, ограничения", "Quality on your eval set, latency, cost, constraints", "Calidad en tu conjunto, latencia, coste, restricciones")),
    n("robust", "robust|blurry|dark|noisy|устойчив", L("Устойчивость", "Robustness", "Robustez"), L("Работает и на размытых, тёмных, шумных данных", "Works on blurry, dark, noisy inputs too", "Funciona también con datos borrosos, oscuros o ruidosos")),
    n("explain", "interpretab|explainab|which inputs|объясним", L("Объяснимость", "Explainability", "Explicabilidad"), L("Какие входы повлияли на решение", "Which inputs drove the decision", "Qué entradas influyeron en la decisión")),
    n("bench", "benchmark|MMLU|HumanEval|contamination|бенчмарк", L("Бенчмарки", "Benchmarks", "Benchmarks"), L("MMLU — знания, HumanEval — код · риск утечки в обучение", "MMLU for knowledge, HumanEval for code · contamination risk", "MMLU para conocimiento, HumanEval para código · riesgo de contaminación")),
  ],
  steps: [
    s("pick", ["eval"], "Модель для продакшена выбирают по качеству на своём наборе оценки, задержке, стоимости и ограничениям.", "Choose a production model by quality on your own eval set, latency, cost and constraints.", "El modelo de producción se elige por calidad en tu conjunto de evaluación, latencia, coste y restricciones."),
    s("pick", [], "Две модели одинаково точны, но одна в 4 раза дешевле и укладывается в задержку — берите её.", "Two models are equally accurate, but one is 4× cheaper and meets the latency target: take that one.", "Dos modelos son igual de precisos, pero uno es 4 veces más barato y cumple la latencia: elige ese."),
    s("robust", [], "Отлично на чистых картинках и плохо на размытых или тёмных фото пользователей — не хватает устойчивости (robustness).", "Great on clean images and poor on users' blurry or dark photos: the model lacks robustness.", "Muy bien en imágenes limpias y mal con fotos borrosas u oscuras de usuarios: le falta robustez."),
    s("explain", [], "Кредитная модель должна показать регулятору, какие входы повлияли на каждое решение — это объяснимость.", "A credit model must show regulators which inputs drove each decision: that is explainability.", "Un modelo de crédito debe mostrar al regulador qué entradas influyeron en cada decisión: eso es explicabilidad."),
    s("bench", [], "MMLU проверяет знания, HumanEval — код. 90% на известном бенчмарке и слабо на своих задачах — вероятны утечка тестов в обучение или непохожесть задач.", "MMLU tests knowledge, HumanEval tests code. 90% on a famous benchmark but weak on your own tasks likely means contamination or a benchmark unlike the real task.", "MMLU mide conocimiento y HumanEval, código. Un 90% en un benchmark famoso pero flojo en tus tareas suele indicar contaminación o un benchmark distinto de la tarea real."),
  ],
};
