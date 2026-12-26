// 3.1 · Math libraries: shelves of roc* libraries (rocBLAS, hipBLASLt, rocFFT, rocRAND, rocSPARSE, rocSOLVER), hip* wrappers routing to roc* on AMD or cu* on NVIDIA, and rocPRIM with hipCUB and rocThrust.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r3-1", topic: "3.1",
  title: L("Математические библиотеки", "Math libraries", "Bibliotecas matemáticas"),
  cap: L("Готовые roc*-библиотеки дают быстрые GEMM, FFT, случайные числа и решатели. hip*-обёртки делают один код переносимым между AMD и NVIDIA.", "Ready roc* libraries give fast GEMM, FFT, random numbers and solvers. hip* wrappers make one codebase portable between AMD and NVIDIA.", "Las bibliotecas roc* listas ofrecen GEMM, FFT, números aleatorios y solvers rápidos. Los envoltorios hip* hacen el mismo código portable entre AMD y NVIDIA."),
  nodes: [
    n("blas", "rocBLAS|hipBLASLt|GEMM|BLAS", L("rocBLAS и hipBLASLt", "rocBLAS and hipBLASLt", "rocBLAS y hipBLASLt"), L("Умножение матриц · GEMM с эпилогом и FP8", "Matrix multiply · GEMM with epilogue and FP8", "Multiplicación de matrices · GEMM con epílogo y FP8")),
    n("more", "rocFFT|rocRAND|rocSPARSE|rocSOLVER", L("FFT, RAND, SPARSE, SOLVER", "FFT, RAND, SPARSE, SOLVER", "FFT, RAND, SPARSE, SOLVER"), L("Преобразования, случайные числа, разреженные матрицы, решатели", "Transforms, random numbers, sparse matrices, solvers", "Transformadas, números aleatorios, matrices dispersas, solvers")),
    n("hip", "hipBLAS|hipFFT|wrapper|portable", L("hip*-обёртки", "hip* wrappers", "Envoltorios hip*"), L("roc* на AMD, cu* на NVIDIA", "roc* on AMD, cu* on NVIDIA", "roc* en AMD, cu* en NVIDIA")),
    n("prim", "rocPRIM|hipCUB|rocThrust", L("Примитивы", "Primitives", "Primitivas"), L("rocPRIM · hipCUB · rocThrust", "rocPRIM · hipCUB · rocThrust", "rocPRIM · hipCUB · rocThrust")),
  ],
  steps: [
    s("blas", ["call"], "Умножение матриц не пишут сами: rocBLAS даёт BLAS, а hipBLASLt — GEMM со слитым эпилогом и FP8.", "Nobody writes matrix multiply by hand: rocBLAS provides BLAS, and hipBLASLt provides GEMM with a fused epilogue and FP8.", "Nadie escribe la multiplicación de matrices a mano: rocBLAS ofrece BLAS y hipBLASLt ofrece GEMM con epílogo fusionado y FP8."),
    s("more", [], "Рядом лежат rocFFT, rocRAND, rocSPARSE и rocSOLVER — для преобразований, случайных чисел, разреженных матриц и систем уравнений.", "Next to them sit rocFFT, rocRAND, rocSPARSE and rocSOLVER — for transforms, random numbers, sparse matrices and equation systems.", "Junto a ellas están rocFFT, rocRAND, rocSPARSE y rocSOLVER: para transformadas, números aleatorios, matrices dispersas y sistemas de ecuaciones."),
    s("hip", ["route"], "hip*-библиотеки — переносимые обёртки: на AMD они вызывают roc*, на NVIDIA — cu*. Один код работает на обоих.", "hip* libraries are portable wrappers: on AMD they call roc*, on NVIDIA they call cu*. One codebase runs on both.", "Las bibliotecas hip* son envoltorios portables: en AMD llaman a roc*, en NVIDIA a cu*. Un solo código funciona en ambas."),
    s("prim", [], "rocPRIM даёт примитивы вроде сортировки и редукции; hipCUB и rocThrust — переносы CUB и Thrust.", "rocPRIM provides primitives such as sort and reduce; hipCUB and rocThrust are ports of CUB and Thrust.", "rocPRIM ofrece primitivas como ordenar y reducir; hipCUB y rocThrust son versiones de CUB y Thrust."),
  ],
};
