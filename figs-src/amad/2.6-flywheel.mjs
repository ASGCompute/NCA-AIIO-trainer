// 2.6 · The data flywheel: production logs and feedback are curated, used to customize a smaller model, evaluated and deployed.
import { L, s, srv, db, docs, chip, gate } from "./_kit.mjs";
export const d3 = true;
export const spec = { id: "a2-6", width: 620, height: 460, azimuth: 36, elevation: 34 };
export const meta = {
  id: spec.id, topic: "2.6",
  title: L("Data flywheel", "The data flywheel", "El data flywheel"),
  cap: L("Пять станций по кругу: приложение, логи и оценки, курирование, дообучение, оценка. Каждый оборот даёт модель лучше или дешевле.", "Five stations in a loop: the app, logs and feedback, curation, customization, evaluation. Each turn yields a better or cheaper model.", "Cinco estaciones en círculo: la app, logs y valoraciones, curación, personalización, evaluación. Cada vuelta da un modelo mejor o más barato."),
  nodes: [
    { id: "app", kw: "production|application|deploy", name: L("Приложение", "App", "App"), read: L("Модель в продакшене обслуживает пользователей", "The model serves users in production", "El modelo atiende a los usuarios en producción") },
    { id: "logs", kw: "log|feedback|rating|correction", name: L("Логи и оценки", "Logs and feedback", "Logs y valoraciones"), read: L("Запрос, контекст, ответ и оценка — вместе", "Request, context, answer and rating, linked together", "Petición, contexto, respuesta y valoración, juntos") },
    { id: "cur", kw: "Curator|curation|dedup|PII|clean", name: L("NeMo Curator", "NeMo Curator", "NeMo Curator"), read: L("Чистит, убирает дубли и PII, отбирает примеры", "Cleans, removes duplicates and PII, selects examples", "Limpia, quita duplicados y PII, selecciona ejemplos") },
    { id: "cust", kw: "Customizer|fine-tun|LoRA|distill|smaller", name: L("NeMo Customizer", "NeMo Customizer", "NeMo Customizer"), read: L("Дообучает меньшую модель (LoRA, SFT)", "Fine-tunes a smaller model (LoRA, SFT)", "Ajusta un modelo más pequeño (LoRA, SFT)") },
    { id: "eval", kw: "Evaluator|evaluat|judge|quality", name: L("NeMo Evaluator", "NeMo Evaluator", "NeMo Evaluator"), read: L("Сравнивает кандидата с текущей моделью", "Compares the candidate with the current model", "Compara al candidato con el modelo actual") },
  ],
  steps: [
    s("app", ["app"], "Приложение работает в продакшене, например ассистент поддержки на большой модели.", "The app runs in production, for example a support assistant on a large model.", "La app funciona en producción, por ejemplo un asistente de soporte con un modelo grande."),
    s("logs", ["logs"], "Каждый запрос, контекст, ответ и оценка пользователя сохраняются вместе. Без этой связи данные бесполезны.", "Every request, context, answer and user rating is stored together. Without that link the data is useless.", "Cada petición, contexto, respuesta y valoración se guardan juntos. Sin ese vínculo, los datos no sirven."),
    s("cur", ["cur"], "NeMo Curator чистит данные, убирает дубли и PII и отбирает хорошие примеры.", "NeMo Curator cleans the data, removes duplicates and PII, and picks good examples.", "NeMo Curator limpia los datos, quita duplicados y PII y elige buenos ejemplos."),
    s("cust", ["cust"], "NeMo Customizer дообучает меньшую модель на этих примерах.", "NeMo Customizer fine-tunes a smaller model on those examples.", "NeMo Customizer ajusta un modelo más pequeño con esos ejemplos."),
    s("eval", ["eval"], "NeMo Evaluator сравнивает её с текущей. Если качество то же, а цена ниже, модель меняют.", "NeMo Evaluator compares it with the current one. If quality holds and cost drops, the model is swapped.", "NeMo Evaluator la compara con la actual. Si la calidad se mantiene y el costo baja, se cambia el modelo."),
    s("", ["app", "logs", "cur", "cust", "eval"], "Круг повторяется: больше пользователей → больше данных → модель лучше и дешевле.", "The loop repeats: more users → more data → a better, cheaper model.", "El ciclo se repite: más usuarios → más datos → un modelo mejor y más barato."),
  ],
};
export function build(F) {
  F.base({ x: -110, y: -110, w: 220, d: 220, r: 8 }, 7);
  const R = 72, pos = [0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [Math.round(R * Math.cos(a)), Math.round(R * Math.sin(a))]; });
  const [a, l, c, u, e] = pos, top = [];
  srv(F, "app", "app", a[0] - 15, a[1] - 15, 30, 30, 26, { name: "app.server" }); top.push([a[0], a[1], 26]);
  docs(F, "logs", "logs", l[0] - 12, l[1] - 9, 24, 18, 6, 0); top.push([l[0], l[1], 13.2]);
  gate(F, "cur", "cur", c[0] - 2, c[1] - 14, 28, 18, { tint: "pcb" }); top.push([c[0], c[1], 22]);
  chip(F, "cust", "cust", u[0] - 18, u[1] - 18, 36, 36, 0, { name: "customizer", hbm: true }); top.push([u[0], u[1], 7]);
  F.cyl("eval", "eval", e[0], e[1], 3, 0, 18, { steps: 16, name: "gauge.post" });
  F.cyl("eval", "eval", e[0], e[1], 12, 18, 5, { steps: 40, tone: "hi", crease: "lo", name: "gauge" }); top.push([e[0], e[1], 23]);
  const sel = ["logs", "cur", "cust", "eval", "app"];
  for (let i = 0; i < 5; i++) { const p = top[i], q = top[(i + 1) % 5]; F.wire("w", sel[i], [p, [p[0], p[1], 40], [q[0], q[1], 40], q], { name: "loop", tone: "faint", width: 1.3 }); }
}
