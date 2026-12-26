// 6.1 · Commissioning an AI hall: pressure test, flushing with temporary bypasses, filling and venting, chemistry; water load banks on the
// manifolds plus air load banks and failure scenarios (IST); burn-in of the real racks at peak with synchronized power swings.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "dcai-6-1", topic: "6.1",
  title: L("Пусконаладка AI-зала", "Commissioning an AI hall", "Puesta en marcha de una sala de IA"),
  cap: L("Сначала контур: опрессовка, промывка через временные байпасы, заполнение и химия. Потом водяные нагрузочные модули на коллекторах и сценарии отказов. В конце — прогон настоящих стоек на пике.",
    "First the loop: pressure test, flushing through temporary bypasses, filling and chemistry. Then water load banks on the manifolds and failure scenarios. Last, burn-in of the real racks at peak.",
    "Primero el circuito: prueba de presión, lavado por bypass temporales, llenado y química. Luego bancos de carga de agua en los colectores y escenarios de fallo. Al final, el rodaje de los racks reales a pico."),
  nodes: [
    n("flush", "pressure|опрессов|presión|hydrostatic|гидро|flush|промыв|lavado|bypass|байпас|fill|заполн|llenado|vent|воздух|purga|chemistry|хими|química", L("Опрессовка и промывка", "Pressure test and flushing", "Prueba y lavado"), L("До подключения стоек: чистота, воздух, химия", "Before racks: cleanliness, air, chemistry", "Antes de los racks: limpieza, aire, química")),
    n("bank", "load bank|нагрузочн|banco de carga|IST|integrated|интегр|integrad|failure|отказ|fallo|scenario|сценари|escenario", L("Нагрузочные модули и IST", "Load banks and IST", "Bancos de carga e IST"), L("Реальное тепло в воду и воздух, отказ насоса и CDU", "Real heat into water and air, pump and CDU failures", "Calor real al agua y al aire, fallos de bomba y CDU")),
    n("burn", "burn.in|прогон|rodaje|peak|пик|pico|swing|колебан|oscila|telemetry|телеметр|telemetría", L("Прогон стоек", "Rack burn-in", "Rodaje de racks"), L("Синхронные скачки мощности проверяют весь зал", "Synchronized power swings test the whole hall", "Las oscilaciones sincronizadas prueban toda la sala")),
  ],
  steps: [
    s("flush", ["flush"], "Порядок: гидроиспытание давлением, промывка (часто через временные байпасы вместо стоек) до чистых фильтров, заполнение рабочим теплоносителем с удалением воздуха, проверка химии: pH, проводимость, ингибиторы, бактерии.", "Sequence: hydrostatic pressure test, flushing (often through temporary bypasses instead of racks) until filters are clean, filling with the working coolant while venting air, then chemistry: pH, conductivity, inhibitors, bacteria.", "Secuencia: prueba hidrostática de presión, lavado (a menudo por bypass temporales en lugar de racks) hasta filtros limpios, llenado con el refrigerante de trabajo purgando el aire, y química: pH, conductividad, inhibidores, bacterias."),
    s("bank", ["heat", "air"], "Водяные нагрузочные модули подключают к коллекторам вместо стоек: они проверяют CDU, расход, температуры и автоматику на реальном тепле. Воздушные модули дают остаточное тепло. IST добавляет отказы: насос, CDU, питание.", "Water load banks connect to the manifolds in place of racks: they test CDUs, flow, temperatures and controls at real heat. Air load banks add the residual heat. IST adds failures: a pump, a CDU, power.", "Los bancos de carga de agua se conectan a los colectores en lugar de los racks: prueban CDU, caudal, temperaturas y control con calor real. Los de aire aportan el calor residual. El IST añade fallos: una bomba, una CDU, la energía."),
    s("burn", ["swing"], "На прогоне стойки работают на пике, а синхронные задачи дают реальные скачки мощности. Это проверяет полки питания, шинопровод, селективность, CDU и сглаживание так, как нагрузочные модули не могут.", "During burn-in racks run at peak and synchronized jobs create real power swings. That tests power shelves, busway, selectivity, CDUs and smoothing in ways load banks cannot.", "En el rodaje los racks funcionan a pico y los trabajos sincronizados crean oscilaciones reales de potencia. Eso prueba estantes de energía, barra, selectividad, CDU y suavizado como no pueden los bancos de carga."),
  ],
};
