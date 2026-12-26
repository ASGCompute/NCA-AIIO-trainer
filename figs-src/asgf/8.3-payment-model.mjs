// 8.3 · Payment model: short experiment = hourly, steady years = long-term/offtake, the 730-hour month, one-page summary confirmed by the team.
import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "asgf-8-3", topic: "8.3",
  title: L("Модель оплаты и итог расчёта", "Payment model and the summary", "Modelo de pago y resumen"),
  cap: L("Слева: короткий эксперимент — почасовая аренда. Справа: стабильная загрузка на годы — долгосрочный контракт. В центре: расчёт месяца и одностраничный итог для клиента. Цифры — учебный пример.",
    "Left: a short experiment is hourly rental. Right: steady use for years is a long-term contract. Centre: the monthly estimate and a one-page summary for the client. Numbers are a teaching example.",
    "Izquierda: un experimento corto es alquiler por horas. Derecha: un uso estable durante años es un contrato a largo plazo. Centro: la estimación mensual y un resumen de una página para el cliente. Cifras de ejemplo didáctico."),
  nodes: [
    n("hourly", "hourly|почасов|por horas|short|краткосроч|corto|experiment|эксперимент|experimento|2 weeks|2 недел", L("Почасовая аренда", "Hourly rental", "Alquiler por horas"), L("16 GPU на 2 недели — короткий эксперимент", "16 GPUs for 2 weeks: a short experiment", "16 GPU durante 2 semanas: un experimento corto")),
    n("longterm", "long-term|долгосроч|largo plazo|offtake|3 years|3 года|3 años|24/7|круглосуточ", L("Долгосрочный контракт", "Long-term contract", "Contrato a largo plazo"), L("64 GPU 24/7 на 3 года — ставка ниже, мощность гарантирована", "64 GPUs 24/7 for 3 years: lower rate, guaranteed capacity", "64 GPU 24/7 durante 3 años: tarifa menor y capacidad garantizada")),
    n("month", "730|month|месяц|mes|140", L("Оценка месяца", "Monthly estimate", "Estimación mensual"), L("64 GPU × $3 × 730 ч ≈ $140 000", "64 GPUs × $3 × 730 h ≈ $140,000", "64 GPU × $3 × 730 h ≈ $140.000")),
    n("summary", "summary|итог|resumen|one page|одна страниц|una página|proposal|предложен|propuesta", L("Итог на одной странице", "One-page summary", "Resumen de una página"), L("Нагрузка, GPU и узлы, кВт, охлаждение, варианты оплаты; точные цифры подтверждает команда", "Workload, GPUs and nodes, kW, cooling, payment options; the team confirms exact figures", "Carga, GPU y nodos, kW, refrigeración, opciones de pago; el equipo confirma las cifras exactas")),
  ],
  steps: [
    s("hourly", [], "Модель оплаты зависит от того, как клиент будет использовать мощность. Короткий эксперимент — 16 GPU на 2 недели — это почасовая или краткосрочная аренда.",
      "The payment model depends on how the client will use the capacity. A short experiment, 16 GPUs for 2 weeks, is hourly or short-term rental.",
      "El modelo de pago depende de cómo usará el cliente la capacidad. Un experimento corto, 16 GPU durante 2 semanas, es alquiler por horas o a corto plazo."),
    s("longterm", [], "Стабильная загрузка на годы — 64 GPU круглые сутки на 3 года — это долгосрочный контракт или offtake: ставка ниже, мощность гарантирована.",
      "Steady use for years, 64 GPUs around the clock for 3 years, is a long-term contract or offtake: a lower rate and guaranteed capacity.",
      "Un uso estable durante años, 64 GPU las 24 horas durante 3 años, es un contrato a largo plazo u offtake: tarifa menor y capacidad garantizada."),
    s("month", ["calc"], "Для оценки месяца берут ~730 часов: 64 GPU × $3 × 730 ≈ $140 000.",
      "For a monthly estimate use ~730 hours: 64 GPUs × $3 × 730 ≈ $140,000.",
      "Para estimar un mes se usan ~730 horas: 64 GPU × $3 × 730 ≈ $140.000."),
    s("summary", ["calc"], "Итог мини-расчёта — одна страница для клиента: нагрузка, GPU и узлы, кВт, охлаждение, варианты оплаты и что уточнить. Точные цифры всегда подтверждает команда в письменном предложении.",
      "The result is one page for the client: workload, GPUs and nodes, kW, cooling, payment options and open questions. The team always confirms exact figures in a written proposal.",
      "El resultado es una página para el cliente: carga, GPU y nodos, kW, refrigeración, opciones de pago y dudas abiertas. El equipo siempre confirma las cifras exactas en una propuesta escrita."),
  ],
};
