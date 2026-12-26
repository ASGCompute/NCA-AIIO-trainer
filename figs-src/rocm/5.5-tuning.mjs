// 5.5 · Framework-level tuning: a training step timeline before and after: BF16 autocast, TunableOp, torch.compile and HIP graphs shrinking kernel blocks; more DataLoader workers closing GPU gaps; and an honest benchmark with warm-up, repeats and median.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r5-5", topic: "5.5",
  title: L("Тюнинг на уровне фреймворка", "Framework-level tuning", "Ajuste a nivel de framework"),
  cap: L("Большой выигрыш часто дают настройки фреймворка: BF16, TunableOp, torch.compile, HIP graphs и быстрая подача данных. Замер должен быть честным: прогрев, повторы, медиана.", "Big wins often come from framework settings: BF16, TunableOp, torch.compile, HIP graphs and fast data loading. The benchmark must be honest: warm-up, repeats, median.", "Las grandes mejoras suelen venir de ajustes del framework: BF16, TunableOp, torch.compile, HIP graphs y carga rápida de datos. La medición debe ser honesta: calentamiento, repeticiones, mediana."),
  nodes: [
    n("bf16", "BF16|autocast|mixed precision", L("BF16 autocast", "BF16 autocast", "BF16 autocast"), L("Матрицы в BF16 · вдвое меньше байт", "Matrices in BF16 · half the bytes", "Matrices en BF16 · la mitad de bytes")),
    n("compile", "torch.compile|TunableOp|HIP graphs", L("Компиляция и графы", "Compile and graphs", "Compilación y grafos"), L("Слитые ядра · меньше запусков", "Fused kernels · fewer launches", "Kernels fusionados · menos lanzamientos")),
    n("data", "DataLoader|workers|input pipeline", L("Подача данных", "Data loading", "Carga de datos"), L("Больше воркеров → GPU не ждёт", "More workers → the GPU does not wait", "Más workers → la GPU no espera")),
    n("bench", "benchmark|warm-up|median", L("Честный замер", "Honest benchmark", "Medición honesta"), L("Прогрев · повторы · медиана · проверка", "Warm-up · repeats · median · check", "Calentamiento · repeticiones · mediana · comprobación")),
  ],
  steps: [
    s("bf16", ["shrink"], "Autocast в BF16 считает матрицы в 2-байтовом формате: быстрее и меньше памяти почти без потери качества обучения.", "BF16 autocast runs matrices in a 2-byte format: faster and lighter, with almost no loss in training quality.", "El autocast en BF16 calcula las matrices en formato de 2 bytes: más rápido y ligero, casi sin perder calidad de entrenamiento."),
    s("compile", [], "torch.compile сливает ядра, TunableOp подбирает GEMM, HIP graphs убирают накладные расходы на тысячи запусков.", "torch.compile fuses kernels, TunableOp picks GEMMs, and HIP graphs remove the overhead of thousands of launches.", "torch.compile fusiona kernels, TunableOp elige GEMM y los HIP graphs quitan la sobrecarga de miles de lanzamientos."),
    s("data", ["feed"], "Если GPU простаивает между шагами, данные не успевают: добавьте воркеров DataLoader и pinned memory.", "If the GPU idles between steps, data cannot keep up: add DataLoader workers and pinned memory.", "Si la GPU se queda ociosa entre pasos, los datos no llegan a tiempo: añade workers al DataLoader y memoria pinned."),
    s("bench", [], "Честный замер: прогрев, несколько повторов, медиана и проверка, что результат не изменился.", "An honest benchmark: warm-up, several repeats, the median, and a check that the result has not changed.", "Una medición honesta: calentamiento, varias repeticiones, la mediana y comprobar que el resultado no cambió."),
  ],
};
