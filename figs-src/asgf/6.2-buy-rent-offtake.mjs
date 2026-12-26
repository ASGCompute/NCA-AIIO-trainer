// 6.2 · Buy or rent: buying = CapEx and all the risks; renting = OpEx and flexibility; on-demand vs long contracts (offtake, take-or-pay); SLA and 99.9 %.
import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "asgf-6-2", topic: "6.2",
  title: L("Купить, арендовать или offtake", "Buy, rent or offtake", "Comprar, alquilar u offtake"),
  cap: L("Слева — своя покупка и её риски. Справа — лестница аренды: чем дольше обязательство, тем ниже ставка. Спереди — SLA и что значит 99,9 %. Схема-объяснение, без реальных цен.",
    "Left: buying your own GPUs and the risks that come with it. Right: the renting ladder, where a longer commitment means a lower rate. Front: the SLA and what 99.9 % means. An explainer diagram with no real prices.",
    "A la izquierda, comprar GPU propias y sus riesgos. A la derecha, la escalera del alquiler: cuanto más largo el compromiso, menor la tarifa. Al frente, el SLA y qué significa 99,9 %. Esquema explicativo sin precios reales."),
  nodes: [
    n("buy", "buy|покуп|compra|own|свои|propio|risk|риск|riesgo|idle|простой|failure|поломк|obsolete|устар", L("Покупка", "Buying", "Compra"), L("CapEx и все риски на покупателе: простой, поломки, устаревание", "CapEx, and every risk sits with the buyer: idle time, failures, obsolescence", "CapEx, y todos los riesgos son del comprador: inactividad, fallas, obsolescencia")),
    n("ondemand", "rent|аренд|alquiler|on-demand|по часам|por hora|flexib|гибк|OpEx", L("Аренда on-demand", "On-demand rental", "Alquiler on-demand"), L("OpEx и гибкость: взял по часам без обязательств и вернул · самая дорогая ставка", "OpEx and flexibility: rent by the hour with no commitment and give it back · the highest rate", "OpEx y flexibilidad: alquilar por horas sin compromiso y devolver · la tarifa más alta")),
    n("offtake", "offtake|contract|контракт|contrato|years|годы|años|fixed|фиксир|fija|reserved|резерв", L("Offtake", "Offtake", "Offtake"), L("Долгий контракт: мощность на годы по фиксированной цене · ниже ставка и гарантия мощности", "A long contract: capacity for years at a fixed price · a lower rate and guaranteed capacity", "Un contrato largo: capacidad por años a precio fijo · tarifa menor y capacidad garantizada")),
    n("top", "take-or-pay|take or pay|плат|pagar|unused|не использ|sin usar", L("Take-or-pay", "Take-or-pay", "Take-or-pay"), L("Платят за зарезервированное, даже если не используют", "You pay for what you reserved even if you don't use it", "Se paga lo reservado aunque no se use")),
    n("sla", "SLA|99.9|99,9|uptime|доступност|disponibilidad|downtime|простой|caída|8.8|8,8|compensation|компенсац|compensación", L("SLA", "SLA", "SLA"), L("Соглашение об уровне сервиса с компенсацией · 99,9 % = до ~8,8 ч простоя в год", "A service-level agreement with compensation · 99.9 % = up to ~8.8 h of downtime a year", "Acuerdo de nivel de servicio con compensación · 99,9 % = hasta ~8,8 h de caída al año")),
  ],
  steps: [
    s("buy", [], "Клиент может купить GPU или арендовать. Покупка — это CapEx и все риски на покупателе: простой, поломки, устаревание.",
      "A client can buy GPUs or rent them. Buying is CapEx, and every risk sits with the buyer: idle time, failures, obsolescence.",
      "Un cliente puede comprar GPU o alquilarlas. Comprar es CapEx, y todos los riesgos son del comprador: inactividad, fallas, obsolescencia."),
    s("ondemand", ["rent"], "Аренда — OpEx и гибкость: взял, сколько нужно, и вернул. Аренда по часам без обязательств (on-demand) самая гибкая и самая дорогая.",
      "Renting is OpEx and flexibility: take what you need and give it back. Hourly rental with no commitment (on-demand) is the most flexible and the most expensive.",
      "Alquilar es OpEx y flexibilidad: tomar lo necesario y devolverlo. El alquiler por horas sin compromiso (on-demand) es el más flexible y el más caro."),
    s("offtake", ["commit"], "Для больших и долгих объёмов есть контракты. Offtake — долгий контракт: покупатель берёт мощность на годы по фиксированной цене. Взамен — ставка ниже и гарантия мощности.",
      "For large, long volumes there are contracts. An offtake is a long contract: the buyer takes capacity for years at a fixed price. In return, a lower rate and guaranteed capacity.",
      "Para volúmenes grandes y largos hay contratos. Un offtake es un contrato largo: el comprador toma capacidad por años a precio fijo. A cambio, tarifa menor y capacidad garantizada."),
    s("top", ["commit"], "Часто offtake устроен как take-or-pay: платят за зарезервированное, даже если не используют.",
      "An offtake is often take-or-pay: you pay for what you reserved even if you don't use it.",
      "A menudo el offtake es take-or-pay: se paga lo reservado aunque no se use."),
    s("sla", [], "Качество сервиса фиксируют в SLA — соглашении об уровне сервиса с компенсацией за нарушение. Доступность 99,9 % означает до ~8,8 часа простоя в год.",
      "Service quality is fixed in an SLA, a service-level agreement with compensation if it is broken. 99.9 % availability means up to ~8.8 hours of downtime a year.",
      "La calidad del servicio se fija en un SLA, un acuerdo de nivel de servicio con compensación si se incumple. Una disponibilidad del 99,9 % significa hasta ~8,8 horas de caída al año."),
    s("", ["rent", "commit"], "Итог: покупка — контроль и риски, on-demand — гибкость за высокую ставку, offtake — низкая ставка в обмен на долгие обязательства.",
      "In short: buying gives control and risk, on-demand gives flexibility at a high rate, offtake gives a low rate in exchange for a long commitment.",
      "En resumen: comprar da control y riesgos, on-demand da flexibilidad a tarifa alta, y offtake da tarifa baja a cambio de un compromiso largo."),
  ],
};
