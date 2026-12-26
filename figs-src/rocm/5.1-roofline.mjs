// 5.1 · Roofline and intensity: a roofline built as a sloped memory ramp meeting a flat compute ceiling; kernels as balls placed by arithmetic intensity: elementwise ops on the ramp, big GEMMs under the roof; fusion and smaller types moving a ball right.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r5-1", topic: "5.1",
  title: L("Roofline и интенсивность", "Roofline and intensity", "Roofline e intensidad"),
  cap: L("Интенсивность — это FLOP на байт. Roofline показывает предел: min(пик, интенсивность × пропускная способность). Слева ядро упирается в память, справа — в вычисления.", "Intensity is FLOPs per byte. The roofline shows the limit: min(peak, intensity × bandwidth). On the left a kernel is memory-bound, on the right compute-bound.", "La intensidad son FLOP por byte. El roofline muestra el límite: min(pico, intensidad × ancho de banda). A la izquierda el kernel depende de la memoria, a la derecha del cálculo."),
  nodes: [
    n("ai", "intensity|FLOP|byte", L("Интенсивность", "Intensity", "Intensidad"), L("FLOP / байт", "FLOPs / byte", "FLOP / byte")),
    n("mem", "memory-bound|bandwidth|slope", L("Наклон памяти", "Memory slope", "Pendiente de memoria"), L("Интенсивность × пропускная способность HBM", "Intensity × HBM bandwidth", "Intensidad × ancho de banda HBM")),
    n("peak", "compute-bound|peak|roof", L("Потолок вычислений", "Compute ceiling", "Techo de cálculo"), L("Пиковые FLOPS", "Peak FLOPS", "FLOPS pico")),
    n("ew", "elementwise|memory-bound", L("Поэлементные операции", "Elementwise ops", "Operaciones elemento a elemento"), L("Мало счёта на байт · упираются в память", "Little math per byte · memory-bound", "Poco cálculo por byte · dependen de la memoria")),
    n("gemm", "GEMM|matrix", L("Большие GEMM", "Large GEMMs", "GEMM grandes"), L("Много счёта на байт · упираются в вычисления", "Lots of math per byte · compute-bound", "Mucho cálculo por byte · dependen del cálculo")),
    n("fuse", "fusion|fuse|smaller types", L("Слияние и типы", "Fusion and types", "Fusión y tipos"), L("Меньше трафика HBM → правее на графике", "Less HBM traffic → further right", "Menos tráfico HBM → más a la derecha")),
  ],
  steps: [
    s("ai", [], "Интенсивность ядра — сколько операций приходится на каждый прочитанный или записанный байт.", "A kernel's intensity is how many operations it does per byte read or written.", "La intensidad de un kernel es cuántas operaciones hace por cada byte leído o escrito."),
    s("mem", ["bw"], "Слева предел задаёт память: скорость = интенсивность × пропускная способность HBM. Это наклонная часть.", "On the left, memory sets the limit: speed = intensity × HBM bandwidth. That is the sloped part.", "A la izquierda manda la memoria: velocidad = intensidad × ancho de banda HBM. Es la parte inclinada."),
    s("peak", [], "Справа ядро упирается в пиковые FLOPS чипа — плоский потолок.", "On the right, a kernel hits the chip's peak FLOPS — the flat ceiling.", "A la derecha, el kernel toca los FLOPS pico del chip: el techo plano."),
    s("ew", [], "Поэлементные операции (сложение, активации) делают мало работы на байт и живут на наклоне памяти.", "Elementwise ops (adds, activations) do little work per byte and sit on the memory slope.", "Las operaciones elemento a elemento (sumas, activaciones) hacen poco trabajo por byte y están en la pendiente de memoria."),
    s("gemm", [], "Большие умножения матриц переиспользуют данные много раз и упираются в вычисления.", "Large matrix multiplies reuse data many times and are compute-bound.", "Las multiplicaciones de matrices grandes reutilizan los datos muchas veces y dependen del cálculo."),
    s("fuse", ["move"], "Слияние ядер и меньшие типы данных снижают трафик HBM, и ядро сдвигается вправо, к потолку.", "Fusing kernels and using smaller data types cut HBM traffic, so the kernel moves right, toward the ceiling.", "Fusionar kernels y usar tipos de datos más pequeños reduce el tráfico HBM, y el kernel se mueve a la derecha, hacia el techo."),
  ],
};
