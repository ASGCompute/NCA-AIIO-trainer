// 3.4 · Heat rejection outside: warm facility water to dry coolers on the roof most of the year (almost no water), adiabatic spray or a small trim chiller for the hottest hours, and 45–60 °C water to a heat-reuse exchanger.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "dcai-3-4", topic: "3.4",
  title: L("Отвод тепла наружу", "Heat rejection outside", "Rechazo de calor al exterior"),
  cap: L("Чем теплее вода, тем чаще хватает сухих охладителей на крыше и почти без расхода воды. В самые жаркие часы помогают адиабатика или небольшой доводочный чиллер, а горячую воду 45–60 °C можно отдать в тепловую сеть.",
    "The warmer the water, the more often roof dry coolers are enough, using almost no water. In the hottest hours adiabatic spray or a small trim chiller helps, and 45–60 °C water can go to a heating network.",
    "Cuanto más caliente el agua, más a menudo bastan los aeroenfriadores secos del tejado, casi sin agua. En las horas más calurosas ayuda la pulverización adiabática o una pequeña enfriadora de apoyo, y el agua a 45–60 °C puede ir a una red de calor."),
  nodes: [
    n("dry", "dry cooler|сух.*охладит|aeroenfriador|seco|WUE|outside air|наружн|exterior", L("Сухие охладители", "Dry coolers", "Aeroenfriadores secos"), L("Почти круглый год, WUE ≈ 0", "Almost all year, WUE ≈ 0", "Casi todo el año, WUE ≈ 0")),
    n("trim", "adiabatic|адиабат|adiabát|trim chiller|доводочн|enfriadora de apoyo|hottest|жарк|calurosas", L("Адиабатика и чиллер", "Adiabatic and trim chiller", "Adiabática y enfriadora"), L("Только в самые жаркие часы", "Only in the hottest hours", "Solo en las horas más calurosas")),
    n("reuse", "reuse|повторн|reutiliz|district heating|тепловая сеть|red de calor|greenhouse|теплиц|invernadero|ERF|heat pump|тепловой насос", L("Повторное использование", "Heat reuse", "Reutilización de calor"), L("Вода 45–60 °C — в тепловую сеть, теплицы, процесс", "45–60 °C water to heating, greenhouses, process", "Agua a 45–60 °C a calefacción, invernaderos, procesos")),
  ],
  steps: [
    s("dry", ["fws", "fan"], "Чем теплее вода, тем больше разница с наружным воздухом и тем чаще хватает сухого охладителя. Воды почти не расходуется (WUE ≈ 0), нет водоподготовки градирен.", "The warmer the water, the bigger the difference to outside air and the more often a dry cooler is enough. Almost no water is used (WUE ≈ 0) and there is no tower water treatment.", "Cuanto más caliente el agua, mayor la diferencia con el aire exterior y más a menudo basta un aeroenfriador seco. Casi no se usa agua (WUE ≈ 0) y no hay tratamiento de agua de torres."),
    s("trim", ["mist"], "В самые жаркие часы помогают адиабатическое орошение или небольшой доводочный чиллер.", "In the hottest hours, adiabatic spray or a small trim chiller helps.", "En las horas más calurosas ayudan la pulverización adiabática o una pequeña enfriadora de apoyo."),
    s("reuse", ["heat"], "От холодных пластин тепло уходит концентрированным потоком воды 45–60 °C: его можно отдать в теплообменник тепловой сети, теплицы или промышленный процесс, при необходимости подняв тепловым насосом. Это помогает выполнять требования по ERF (например, EnEfG).", "From cold plates, heat leaves as a concentrated stream of 45–60 °C water: it can feed a district heating exchanger, greenhouses or an industrial process, boosted by a heat pump if needed. This helps meet ERF requirements (the EnEfG, for example).", "De las placas frías el calor sale como un flujo concentrado de agua a 45–60 °C: puede ir a un intercambiador de red de calor, invernaderos o un proceso industrial, con bomba de calor si hace falta. Ayuda a cumplir los requisitos de ERF (por ejemplo, la EnEfG)."),
  ],
};
