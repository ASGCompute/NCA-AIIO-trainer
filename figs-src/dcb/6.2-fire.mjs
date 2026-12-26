// 6.2 · Fire protection of a data hall: aspirating detection (VESDA) pipes, a fire panel with double knock, an inert gas cylinder bank with nozzles, and a pre-action sprinkler valve.
import { L, s } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "dcb-6-2", topic: "6.2",
  title: L("Пожарная защита машинного зала", "Fire protection of a data hall", "Protección contra incendios de la sala"),
  cap: L("Трубы VESDA всасывают воздух над стойками, пульт ждёт двух сигналов, баллоны инертного газа выпускают его через сопла. Трубы pre-action остаются сухими до двух условий.", "VESDA pipes draw air above the racks, the panel waits for two signals, and the inert gas cylinders release through nozzles. Pre-action pipes stay dry until two conditions are met.", "Los tubos VESDA aspiran aire sobre los racks, el panel espera dos señales y las botellas de gas inerte descargan por las boquillas. Los tubos de preacción siguen secos hasta dos condiciones."),
  nodes: [
    { id: "vesda", kw: "VESDA|aspirat|аспирац|aspiración|early|ранн|smoke|дым|humo", name: L("VESDA", "VESDA", "VESDA"), read: L("Пробы воздуха по трубам: самая ранняя тревога", "Air samples through pipes: the earliest alarm", "Muestras de aire por tubos: la alarma más temprana") },
    { id: "panel", kw: "panel|пульт|double knock|два сигнал|dos señales|cross.zon", name: L("Пульт и два сигнала", "Panel and double knock", "Panel y doble confirmación"), read: L("Газ — только при двух независимых сигналах", "Gas only on two independent signals", "Gas solo con dos señales independientes") },
    { id: "gas", kw: "inert|инертн|IG.541|IG.55|argon|cylinder|баллон|botella|FK.5|clean agent", name: L("Баллоны газа", "Gas cylinders", "Botellas de gas"), read: L("Инертный газ снижает O₂ до ~12–14 %", "Inert gas lowers O₂ to ~12–14%", "El gas inerte baja el O₂ a ~12–14 %") },
    { id: "noz", kw: "nozzle|сопл|boquilla|discharge|выпуск|vent|сброс", name: L("Сопла и сброс давления", "Nozzles and pressure relief", "Boquillas y alivio"), read: L("Газ заполняет зал, клапан сбрасывает давление", "Gas fills the room, a vent relieves pressure", "El gas llena la sala, una compuerta alivia la presión") },
    { id: "pre", kw: "pre.action|предварит|preacción|sprinkler|спринклер|rociador|dry pipe|сух", name: L("Pre-action", "Pre-action", "Preacción"), read: L("Вода в трубы — только после тревоги и вскрытия спринклера", "Water enters only after an alarm and a sprinkler opening", "El agua entra solo tras alarma y apertura de rociador") },
  ],
  steps: [
    s("vesda", ["vesda"], "VESDA постоянно всасывает воздух через отверстия в трубах и ловит дым задолго до огня.", "VESDA constantly draws air through holes in its pipes and catches smoke long before flames.", "El VESDA aspira aire sin parar por los orificios de sus tubos y detecta humo mucho antes de las llamas."),
    s("panel", ["panel"], "Пульт запускает тушение только по двум независимым сигналам (double knock), чтобы не было ложного выпуска.", "The panel triggers suppression only on two independent signals (double knock) to avoid a false discharge.", "El panel activa la extinción solo con dos señales independientes (doble confirmación) para evitar descargas falsas."),
    s("gas", ["gas"], "Баллоны инертного газа (IG-541, IG-55) выпускают его в зал. Кислород падает до ~12–14 % — огонь гаснет, люди успевают выйти.", "Inert gas cylinders (IG-541, IG-55) discharge into the room. Oxygen drops to ~12–14%: the fire goes out and people can still leave.", "Las botellas de gas inerte (IG-541, IG-55) descargan en la sala. El oxígeno baja a ~12–14 %: el fuego se apaga y las personas pueden salir."),
    s("noz", ["noz"], "Газ выходит через сопла под потолком. Клапан сброса давления защищает стены и двери зала.", "Gas leaves through ceiling nozzles. A pressure relief vent protects the room's walls and doors.", "El gas sale por boquillas en el techo. Una compuerta de alivio protege muros y puertas."),
    s("pre", ["pre"], "Спринклеры pre-action держат трубы сухими: вода пойдёт только после тревоги и вскрытия спринклера от жара.", "Pre-action sprinklers keep their pipes dry: water flows only after an alarm and a sprinkler opening from heat.", "Los rociadores de preacción mantienen secos los tubos: el agua solo fluye tras una alarma y la apertura de un rociador por calor."),
  ],
};
