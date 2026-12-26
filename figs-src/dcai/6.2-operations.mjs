// 6.2 · Operating a liquid hall: sensors on the loop (supply/return temperature, flow, pressure, filter ΔP, tank level, leak rope) feeding the
// DCIM screen; an annual PUE gauge around 1.1–1.2 (never 1.0); and the leak procedure: confirm, close the section valves, agree the rack shutdown.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "dcai-6-2", topic: "6.2",
  title: L("Эксплуатация жидкостного зала", "Operating a liquid hall", "Operar una sala con líquido"),
  cap: L("Смена следит за температурами, расходом, давлением, фильтрами, уровнем и протечками. Тёплая вода и сухие охладители дают годовой PUE около 1,1–1,2. На протечку есть заранее написанная процедура.",
    "The shift watches temperatures, flow, pressure, filters, level and leaks. Warm water and dry coolers give an annual PUE of about 1.1–1.2. A leak has a pre-written procedure.",
    "El turno vigila temperaturas, caudal, presión, filtros, nivel y fugas. El agua templada y los aeroenfriadores dan un PUE anual de 1,1–1,2. Para una fuga hay un procedimiento escrito de antemano."),
  nodes: [
    n("watch", "temperature|температур|temperatura|ΔT|flow|расход|caudal|pressure|давлен|presión|filter|фильтр|filtro|level|уровен|nivel|DCIM|BMS|sensor|датчик", L("Что видит смена", "What the shift watches", "Qué vigila el turno"), L("T подачи и обратки, расход, давление, ΔP фильтра, уровень", "Supply/return T, flow, pressure, filter ΔP, level", "T de impulsión y retorno, caudal, presión, ΔP del filtro, nivel")),
    n("pue", "PUE|1\\.1|1,1|annual|годов|anual|overhead|накладн", L("PUE", "PUE", "PUE"), L("1,1–1,2 за год реально, 1,0 — нет", "1.1–1.2 a year is realistic, 1.0 is not", "1,1–1,2 al año es realista, 1,0 no")),
    n("eop", "leak|протеч|fuga|EOP|procedure|процедур|procedimiento|isolate|отсеч|aislar|valve|клапан|válvula", L("Процедура при протечке", "Leak procedure", "Procedimiento de fuga"), L("Подтвердить, отсечь участок, согласовать отключение", "Confirm, isolate the section, agree the shutdown", "Confirmar, aislar el tramo, acordar el apagado")),
  ],
  steps: [
    s("watch", ["data"], "Ключевые сигналы: температура подачи и обратки (и ΔT), расход и давление по контуру и стойкам, перепад на фильтрах, уровень в расширительном баке, датчики протечки и периодический анализ химии. Данные CDU сводят в DCIM.", "Key signals: supply and return temperature (and ΔT), flow and pressure across the loop and racks, filter pressure drop, expansion tank level, leak sensors and periodic chemistry checks. CDU data goes into DCIM.", "Señales clave: temperatura de impulsión y retorno (y ΔT), caudal y presión en el circuito y racks, caída de presión en filtros, nivel del depósito de expansión, sensores de fuga y análisis químico periódico. Los datos de la CDU van al DCIM."),
    s("pue", [], "С тёплой водой (W40–W45), сухими охладителями и малой долей воздуха накладные расходы низкие: годовой PUE 1,1–1,2 реален в умеренном климате. 1,0 недостижим: потери есть в трансформаторах, ИБП, насосах и вентиляторах.", "With warm water (W40–W45), dry coolers and a small share of air, overhead is low: an annual PUE of 1.1–1.2 is realistic in a temperate climate. 1.0 is out of reach: transformers, UPS, pumps and fans all have losses.", "Con agua templada (W40–W45), aeroenfriadores secos y poca parte de aire, la sobrecarga es baja: un PUE anual de 1,1–1,2 es realista en clima templado. 1,0 es inalcanzable: transformadores, SAI, bombas y ventiladores tienen pérdidas."),
    s("eop", ["leak"], "По заранее написанной процедуре смена подтверждает сигнал (визуально, по давлению и уровню), отсекает участок клапанами и согласует отключение стойки с владельцем задачи, не роняя соседей. Обесточить весь зал из-за одной капли — это авария.", "Following a pre-written procedure, the shift confirms the alarm (visually, by pressure and level), isolates the section with valves and agrees the rack shutdown with the job owner without dropping neighbours. Blacking out the whole hall over one drop is an incident.", "Siguiendo un procedimiento escrito, el turno confirma la alarma (a la vista, por presión y nivel), aísla el tramo con válvulas y acuerda el apagado del rack con el dueño del trabajo sin tirar a los vecinos. Apagar toda la sala por una gota es un incidente."),
  ],
};
