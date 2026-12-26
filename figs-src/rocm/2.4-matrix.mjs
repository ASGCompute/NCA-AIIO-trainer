// 2.4 · Matrix Cores and data types: an MFMA tile multiply, number formats as blocks of different widths (FP32, BF16, FP8, MXFP4), and memory per weight shrinking with smaller types.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r2-4", topic: "2.4",
  title: L("Matrix Cores и типы данных", "Matrix Cores and data types", "Matrix Cores y tipos de datos"),
  cap: L("Matrix Cores умножают блоки матриц (MFMA). Чем меньше формат числа, тем больше операций и меньше памяти, но ниже точность.", "Matrix Cores multiply matrix blocks (MFMA). The smaller the number format, the more operations and the less memory, but the lower the precision.", "Los Matrix Cores multiplican bloques de matrices (MFMA). Cuanto más pequeño el formato numérico, más operaciones y menos memoria, pero menos precisión."),
  nodes: [
    n("mfma", "MFMA|Matrix Core|GEMM", L("MFMA", "MFMA", "MFMA"), L("Блок A × блок B + C за одну инструкцию", "Block A × block B + C in one instruction", "Bloque A × bloque B + C en una instrucción")),
    n("fp32", "FP32", L("FP32", "FP32", "FP32"), L("4 байта · точный, но медленный", "4 bytes · precise but slow", "4 bytes · preciso pero lento")),
    n("bf16", "BF16|FP16", L("BF16", "BF16", "BF16"), L("2 байта · диапазон FP32 для обучения", "2 bytes · FP32 range for training", "2 bytes · rango de FP32 para entrenar")),
    n("fp8", "FP8|MXFP4|MXFP6", L("FP8 и MXFP4", "FP8 and MXFP4", "FP8 y MXFP4"), L("Вдвое и вчетверо меньше памяти", "Half and a quarter of the memory", "La mitad y la cuarta parte de memoria")),
  ],
  steps: [
    s("mfma", ["mul"], "Matrix Core выполняет MFMA: перемножает блок матрицы A на блок B и прибавляет C — одной инструкцией.", "A Matrix Core runs MFMA: it multiplies a block of matrix A by a block of B and adds C — in one instruction.", "Un Matrix Core ejecuta MFMA: multiplica un bloque de la matriz A por uno de B y suma C, en una instrucción."),
    s("fp32", [], "FP32 — 4 байта на число. Точно, но медленно и много памяти; в обучении больших моделей его почти не используют для матриц.", "FP32 is 4 bytes per number. Precise, but slow and memory-hungry; large-model training rarely uses it for matrices.", "FP32 son 4 bytes por número. Preciso, pero lento y gasta memoria; el entrenamiento de modelos grandes casi no lo usa para matrices."),
    s("bf16", [], "BF16 — 2 байта, но с тем же диапазоном, что FP32. Поэтому он стал стандартом обучения.", "BF16 is 2 bytes but has the same range as FP32. That is why it became the training standard.", "BF16 son 2 bytes pero con el mismo rango que FP32. Por eso se volvió el estándar para entrenar."),
    s("fp8", ["mem"], "FP8 и MXFP4 (у MI355X) занимают вдвое и вчетверо меньше памяти и считаются быстрее — ценой точности.", "FP8 and MXFP4 (on MI355X) take half and a quarter of the memory and compute faster — at a cost in precision.", "FP8 y MXFP4 (en la MI355X) ocupan la mitad y la cuarta parte de memoria y calculan más rápido, a costa de precisión."),
  ],
};
