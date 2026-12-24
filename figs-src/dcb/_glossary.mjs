// Tap-to-explain terms in the DC-BUILD figure captions (regex source, whole word, case-sensitive), ru / en / es.
const g = (re, ru, en, es) => ({ re, t: { ru, en, es } });
export const GLOSSARY = [
  g("ИБП|UPS|SAI", "Источник бесперебойного питания: держит нагрузку от батарей, пока не запустится генератор.", "Uninterruptible power supply: carries the load on batteries until the generator starts.", "Sistema de alimentación ininterrumpida: sostiene la carga con baterías hasta que arranca el generador."),
  g("ATS", "Автоматический ввод резерва: переключает нагрузку с сети на генератор и обратно.", "Automatic transfer switch: moves the load from the grid to the generator and back.", "Conmutador automático: pasa la carga de la red al generador y de vuelta."),
  g("STS", "Статический переключатель: за миллисекунды переводит нагрузку между двумя ИБП.", "Static transfer switch: moves the load between two UPS in milliseconds.", "Conmutador estático: pasa la carga entre dos SAI en milisegundos."),
  g("PDU", "Блок распределения питания: раздаёт питание на стойки.", "Power distribution unit: feeds power to the racks.", "Unidad de distribución: reparte la energía a los racks."),
  g("ДГУ|genset|grupo", "Дизель-генераторная установка.", "Diesel generator set.", "Grupo electrógeno diésel."),
  g("ГРЩ", "Главный распределительный щит низкого напряжения.", "The main low-voltage switchboard.", "El cuadro general de baja tensión."),
  g("СН|MV|MT", "Среднее напряжение: 6–35 кВ.", "Medium voltage: 6–35 kV.", "Media tensión: 6–35 kV."),
  g("2N", "Два полностью независимых пути, каждый держит всю нагрузку.", "Two fully independent paths, each carrying the whole load.", "Dos rutas independientes, cada una lleva toda la carga."),
  g("N\\+1", "Нужное число элементов плюс один запасной.", "The needed number of units plus one spare.", "Las unidades necesarias más una de reserva."),
  g("CRAH", "Кондиционер зала на охлаждённой воде: вентилятор и теплообменник.", "Computer room air handler on chilled water: a fan and a coil.", "Climatizador de sala con agua fría: ventilador y batería."),
  g("PUE", "Вся энергия ЦОД, делённая на энергию IT.", "Total data center energy divided by IT energy.", "Energía total dividida por la energía de TI."),
  g("MDA", "Главная зона распределения: ядро сети и главный кросс.", "Main distribution area: the network core and main cross-connect.", "Área de distribución principal: núcleo de red y repartidor principal."),
  g("HDA", "Горизонтальная зона распределения: кросс ряда или зоны.", "Horizontal distribution area: the row or zone cross-connect.", "Área de distribución horizontal: repartidor de fila o zona."),
  g("EDA", "Зона оборудования: стойки с серверами.", "Equipment distribution area: the server racks.", "Área de equipos: los racks de servidores."),
  g("ER", "Ввод операторов связи.", "Entrance room for carriers.", "Sala de entrada de operadores."),
  g("VESDA", "Аспирационный дымовой извещатель: всасывает воздух по трубам и ловит дым очень рано.", "Aspirating smoke detector: draws air through pipes and catches smoke very early.", "Detector por aspiración: aspira aire por tubos y detecta humo muy pronto."),
  g("IST", "Integrated systems test: все системы вместе под нагрузкой с отключением сети.", "Integrated systems test: all systems together under load with a utility failure.", "Prueba integrada: todos los sistemas juntos con carga y corte de red."),
  g("IT", "Серверы, сеть и хранилища: полезная нагрузка ЦОД.", "Servers, network and storage: the useful load.", "Servidores, red y almacenamiento: la carga útil."),
];
