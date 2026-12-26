// 3.2 · Inside a double-conversion UPS: rectifier → DC bus with batteries → inverter → load, with a static bypass and a maintenance bypass.
import { L, s } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "dcb-3-2", topic: "3.2",
  title: L("ИБП с двойным преобразованием", "A double-conversion UPS", "Un SAI de doble conversión"),
  cap: L("Переменный ток выпрямляется в постоянный, к шине подключены батареи, инвертор снова делает переменный. Сверху — статический байпас, сбоку — сервисный.", "AC is rectified to DC, batteries sit on the DC bus, and the inverter makes AC again. Above is the static bypass, at the side the maintenance bypass.", "La CA se rectifica a CC, las baterías están en el bus de CC y el inversor vuelve a crear CA. Arriba el bypass estático, al lado el de mantenimiento."),
  nodes: [
    { id: "rect", kw: "rectifier|выпрямител|rectificador|AC.DC", name: L("Выпрямитель", "Rectifier", "Rectificador"), read: L("AC → DC, заряжает батареи", "AC → DC, charges the batteries", "CA → CC, carga las baterías") },
    { id: "bat", kw: "battery|батаре|Li-ion|VRLA|DC bus|шина", name: L("Батареи на DC-шине", "Batteries on the DC bus", "Baterías en el bus de CC"), read: L("Подхватывают без разрыва: 5–10 минут", "Take over with no break: 5–10 minutes", "Toman el relevo sin corte: 5–10 minutos") },
    { id: "inv", kw: "inverter|инвертор|inversor|double conversion|двойн|VFI", name: L("Инвертор", "Inverter", "Inversor"), read: L("DC → чистый AC для нагрузки", "DC → clean AC for the load", "CC → CA limpia para la carga") },
    { id: "byp", kw: "static bypass|статическ|bypass|байпас|eco|ECO", name: L("Статический байпас", "Static bypass", "Bypass estático"), read: L("Мгновенно на сеть при отказе инвертора", "Instantly to the grid if the inverter fails", "Al instante a la red si falla el inversor") },
    { id: "mbp", kw: "maintenance bypass|сервисн|mantenimiento", name: L("Сервисный байпас", "Maintenance bypass", "Bypass de mantenimiento"), read: L("Позволяет обслуживать ИБП без отключения нагрузки", "Lets you service the UPS without dropping the load", "Permite revisar el SAI sin cortar la carga") },
    { id: "load", kw: "load|нагрузк|carga|rack|стойк", name: L("Нагрузка", "Load", "Carga"), read: L("Стойки получают стабильные 230/400 В", "Racks get a stable 230/400 V", "Los racks reciben 230/400 V estables") },
  ],
  steps: [
    s("rect", ["rect"], "Вход: выпрямитель превращает переменный ток в постоянный и держит батареи заряженными.", "Input: the rectifier turns AC into DC and keeps the batteries charged.", "Entrada: el rectificador convierte CA en CC y mantiene cargadas las baterías."),
    s("inv", ["inv"], "Инвертор снова делает переменный ток — чистый и стабильный. Нагрузка всегда питается от него.", "The inverter makes AC again, clean and stable. The load is always fed from it.", "El inversor vuelve a crear CA, limpia y estable. La carga siempre se alimenta de él."),
    s("bat", ["bat"], "Сеть пропала — батареи уже на DC-шине и подхватывают без единой миллисекунды разрыва.", "When the grid fails, the batteries already on the DC bus take over without a single millisecond of break.", "Si cae la red, las baterías ya en el bus de CC toman el relevo sin un milisegundo de corte."),
    s("byp", ["byp"], "Если откажет сам инвертор, статический байпас переведёт нагрузку на сеть. Режим ECO держит его включённым ради КПД.", "If the inverter itself fails, the static bypass moves the load to the grid. ECO mode keeps it on for efficiency.", "Si falla el propio inversor, el bypass estático pasa la carga a la red. El modo ECO lo mantiene activo por eficiencia."),
    s("mbp", ["mbp"], "Сервисный байпас — внешний обход, чтобы вывести ИБП в ремонт без остановки нагрузки.", "The maintenance bypass is an external route to take the UPS out for service without stopping the load.", "El bypass de mantenimiento es una ruta externa para revisar el SAI sin parar la carga."),
    s("load", ["rect", "inv"], "Итог: нагрузка видит чистое напряжение при любых событиях в сети.", "The result: the load sees clean power whatever happens on the grid.", "Resultado: la carga ve energía limpia pase lo que pase en la red."),
  ],
};
