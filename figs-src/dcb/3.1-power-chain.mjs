// 3.1 · The power chain of a data center: utility → MV switchgear → transformer → main board with ATS ← generator → UPS with batteries → PDU → racks.
import { L, s } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "dcb-3-1", topic: "3.1",
  title: L("Цепочка питания ЦОД", "The data center power chain", "La cadena eléctrica del centro de datos"),
  cap: L("Энергия идёт слева направо: ввод СН, трансформатор, ГРЩ с ATS, ИБП с батареями, PDU и стойки. ДГУ подключается к ГРЩ через ATS.", "Power flows left to right: MV intake, transformer, main board with ATS, UPS with batteries, PDU and racks. The genset joins the main board through the ATS.", "La energía va de izquierda a derecha: acometida de MT, transformador, cuadro general con ATS, SAI con baterías, PDU y racks. El grupo entra al cuadro por el ATS."),
  nodes: [
    { id: "mv", kw: "utility|MV|medium voltage|сеть|ввод|СН|substation|подстанц", name: L("Ввод СН", "MV intake", "Acometida de MT"), read: L("Сеть 6–35 кВ и ячейки среднего напряжения", "The 6–35 kV grid and MV switchgear", "La red de 6–35 kV y las celdas de MT") },
    { id: "xf", kw: "transformer|трансформатор", name: L("Трансформатор", "Transformer", "Transformador"), read: L("Понижает до 0,4 кВ (или 480 В)", "Steps down to 0.4 kV (or 480 V)", "Reduce a 0,4 kV (o 480 V)") },
    { id: "ats", kw: "ATS|switchboard|ГРЩ|transfer|ввод резерва", name: L("ГРЩ и ATS", "Main board and ATS", "Cuadro general y ATS"), read: L("Выбирает источник: сеть или генератор", "Picks the source: grid or generator", "Elige la fuente: red o generador") },
    { id: "gen", kw: "generator|genset|ДГУ|генератор|diesel|дизел", name: L("ДГУ", "Genset", "Grupo electrógeno"), read: L("Запуск и приём нагрузки за 10–15 секунд", "Starts and takes load in 10–15 seconds", "Arranca y toma carga en 10–15 segundos") },
    { id: "ups", kw: "UPS|ИБП|SAI|double conversion|двойн", name: L("ИБП", "UPS", "SAI"), read: L("Двойное преобразование, нагрузка без разрыва", "Double conversion, no break for the load", "Doble conversión, sin corte para la carga") },
    { id: "bat", kw: "battery|батаре|Li-ion|VRLA|литий", name: L("Батареи", "Batteries", "Baterías"), read: L("5–10 минут, пока не примет генератор", "5–10 minutes until the generator takes over", "5–10 minutos hasta que entre el generador") },
    { id: "pdu", kw: "PDU|busway|шинопровод|distribution", name: L("PDU", "PDU", "PDU"), read: L("Раздаёт питание по стойкам", "Feeds power to the racks", "Reparte energía a los racks") },
    { id: "rack", kw: "rack|стойк|IT load|IT-нагрузк|server", name: L("Стойки IT", "IT racks", "Racks de TI"), read: L("Конечный потребитель: 1 кВт IT = 1 кВт тепла", "The end load: 1 kW of IT = 1 kW of heat", "La carga final: 1 kW de TI = 1 kW de calor") },
  ],
  steps: [
    s("mv", ["mv"], "Сеть приходит средним напряжением 6–35 кВ на ячейки СН. Часто два ввода от разных подстанций.", "The grid arrives at 6–35 kV medium voltage on MV switchgear, often as two feeds from different substations.", "La red llega en media tensión de 6–35 kV a las celdas de MT, a menudo con dos acometidas de subestaciones distintas."),
    s("xf", ["xf"], "Трансформатор понижает напряжение до 0,4 кВ для оборудования.", "The transformer steps the voltage down to 0.4 kV for the equipment.", "El transformador baja la tensión a 0,4 kV para los equipos."),
    s("ats", ["ats"], "ГРЩ распределяет питание. ATS следит за сетью и при пропаже переключает на генератор.", "The main board distributes power. The ATS watches the grid and switches to the generator when it fails.", "El cuadro general distribuye la energía. El ATS vigila la red y cambia al generador si falla."),
    s("gen", ["gen"], "ДГУ запускается и принимает нагрузку за 10–15 секунд. Топлива — на 12+ часов.", "The genset starts and takes load in 10–15 seconds, with fuel for 12+ hours.", "El grupo arranca y toma carga en 10–15 segundos, con combustible para más de 12 horas."),
    s("bat", ["bat"], "Эти секунды нагрузку держат батареи ИБП: запас обычно 5–10 минут.", "UPS batteries carry the load during those seconds; they usually hold 5–10 minutes.", "Las baterías del SAI sostienen la carga esos segundos; suelen durar 5–10 minutos."),
    s("ups", ["ups"], "ИБП с двойным преобразованием даёт чистое напряжение без разрыва при любом переключении.", "A double-conversion UPS gives clean power with no break during any transfer.", "Un SAI de doble conversión da energía limpia sin corte en cualquier conmutación."),
    s("pdu", ["pdu"], "PDU или шинопроводы раздают питание по рядам и стойкам.", "PDUs or busway feed power to rows and racks.", "Las PDU o barras reparten la energía por filas y racks."),
    s("rack", ["rack"], "Стойки IT — конечный потребитель. Каждый ватт IT превращается в ватт тепла.", "IT racks are the end load. Every watt of IT becomes a watt of heat.", "Los racks de TI son la carga final. Cada vatio de TI se vuelve un vatio de calor."),
    s("", ["mv", "xf", "ats", "ups", "pdu", "rack"], "Вся цепочка последовательна: каждый элемент — потенциальная точка отказа, поэтому её резервируют.", "The whole chain is in series: each element is a potential point of failure, so it gets redundancy.", "Toda la cadena está en serie: cada elemento es un posible punto de falla, por eso se hace redundante."),
  ],
};
