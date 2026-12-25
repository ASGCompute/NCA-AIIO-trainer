// Tap-to-explain terms in the ASG-CF figure captions and steps (regex source, whole word), ru / en / es.
const g = (re, ru, en, es) => ({ re, t: { ru, en, es } });
export const GLOSSARY = [
  g("HBM", "Память стопками прямо у кристалла GPU: очень высокая скорость.", "Memory stacked right next to the GPU die: very high bandwidth.", "Memoria apilada junto al chip de la GPU: ancho de banda muy alto."),
  g("HGX", "Плата NVIDIA с 8 GPU, связанными NVLink; на ней собирают серверы.", "An NVIDIA board with 8 GPUs joined by NVLink; servers are built around it.", "Una placa de NVIDIA con 8 GPU unidas por NVLink; sobre ella se arman servidores."),
  g("NVLink", "Быстрая прямая связь GPU с GPU внутри сервера или стойки.", "A fast direct GPU-to-GPU link inside a server or rack.", "Un enlace directo y rápido entre GPU dentro de un servidor o rack."),
  g("NVL72", "Стойка NVIDIA с 72 GPU в одном домене NVLink.", "An NVIDIA rack with 72 GPUs in one NVLink domain.", "Un rack de NVIDIA con 72 GPU en un dominio NVLink."),
  g("UPS|ИБП|SAI", "Источник бесперебойного питания: батареи держат нагрузку без разрыва.", "Uninterruptible power supply: batteries carry the load without a break.", "Sistema de alimentación ininterrumpida: las baterías sostienen la carga sin cortes."),
  g("ATS", "Автоматический переключатель между сетью и генератором.", "An automatic transfer switch between the grid and the generator.", "Un conmutador automático entre la red y el generador."),
  g("CDU", "Узел с теплообменником и насосами между контуром стоек и водой здания.", "A unit with a heat exchanger and pumps between the rack loop and building water.", "Una unidad con intercambiador y bombas entre el circuito de racks y el agua del edificio."),
  g("CRAH", "Кондиционер зала: охлаждает воздух водой.", "A room air handler that cools air with water.", "Un climatizador de sala que enfría el aire con agua."),
  g("DLC", "Прямое жидкостное охлаждение: холодные пластины на чипах.", "Direct liquid cooling: cold plates on the chips.", "Refrigeración líquida directa: placas frías sobre los chips."),
  g("SM", "Вычислительный блок GPU: в нём ядра CUDA и тензорные ядра.", "A GPU compute block holding CUDA cores and tensor cores.", "Un bloque de cómputo de la GPU con núcleos CUDA y tensoriales."),
  g("FP16|FP8|FP4", "Формат числа: сколько бит занимает одно число (16, 8 или 4).", "A number format: how many bits one number takes (16, 8 or 4).", "Un formato numérico: cuántos bits ocupa un número (16, 8 o 4)."),
];
