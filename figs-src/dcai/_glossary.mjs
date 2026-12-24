// Tap-to-explain terms in the DC-AI figure captions (regex source, whole word, case-sensitive), ru / en / es.
const g = (re, ru, en, es) => ({ re, t: { ru, en, es } });
export const GLOSSARY = [
  g("NVL72", "Стойка NVIDIA с 72 GPU, связанными NVLink в один домен.", "An NVIDIA rack with 72 GPUs joined by NVLink into one domain.", "Un rack de NVIDIA con 72 GPU unidas por NVLink en un dominio."),
  g("NVLink", "Быстрая прямая связь GPU с GPU; в NVL72 идёт по медному спайну стойки.", "A fast direct GPU-to-GPU link; in an NVL72 it runs over the rack's copper spine.", "Enlace directo y rápido entre GPU; en un NVL72 va por la columna de cobre del rack."),
  g("CDU", "Узел распределения теплоносителя: теплообменник, насосы и фильтры между контуром стоек и водой здания.", "Coolant distribution unit: heat exchanger, pumps and filters between the rack loop and the building water.", "Unidad de distribución de refrigerante: intercambiador, bombas y filtros entre el circuito de racks y el agua del edificio."),
  g("TCS", "Technology cooling system: чистый контур от CDU к холодным пластинам.", "Technology cooling system: the clean loop from the CDU to the cold plates.", "Technology cooling system: el circuito limpio de la CDU a las placas frías."),
  g("FWS", "Facility water system: контур воды здания от CDU к сухим охладителям.", "Facility water system: the building water loop from the CDU to the dry coolers.", "Facility water system: el circuito de agua del edificio de la CDU a los aerorrefrigeradores."),
  g("DLC", "Прямое жидкостное охлаждение: холодные пластины на чипах.", "Direct liquid cooling: cold plates on the chips.", "Refrigeración líquida directa: placas frías sobre los chips."),
  g("SST", "Твердотельный трансформатор: силовая электроника вместо медно-стального трансформатора.", "Solid-state transformer: power electronics instead of a copper-and-steel transformer.", "Transformador de estado sólido: electrónica de potencia en lugar de cobre y acero."),
  g("BESS", "Аккумуляторная система объекта.", "A battery energy storage system on site.", "Un sistema de baterías en el sitio."),
  g("UPS|ИБП|SAI", "Источник бесперебойного питания.", "Uninterruptible power supply.", "Sistema de alimentación ininterrumpida."),
  g("PDU", "Блок распределения питания для стоек.", "Power distribution unit for racks.", "Unidad de distribución de energía para racks."),
  g("CRAH", "Кондиционер зала на воде.", "A water-cooled room air handler.", "Climatizador de sala con agua."),
  g("ΔT", "Разница температур подачи и возврата.", "The difference between supply and return temperature.", "La diferencia entre impulsión y retorno."),
];
