// 3.2 · AI libraries: MIOpen (like cuDNN), MIGraphX (graph compiler), Composable Kernel (fused kernels), RCCL (like NCCL), rocWMMA and AITER, and the first-run tuning cache.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r3-2", topic: "3.2",
  title: L("Библиотеки для AI", "AI libraries", "Bibliotecas de IA"),
  cap: L("Под фреймворками работают MIOpen, MIGraphX, Composable Kernel и RCCL. Первый прогон медленнее: библиотеки ищут лучшие ядра и кэшируют выбор.", "Under the frameworks run MIOpen, MIGraphX, Composable Kernel and RCCL. The first run is slower: libraries search for the best kernels and cache the choice.", "Bajo los frameworks trabajan MIOpen, MIGraphX, Composable Kernel y RCCL. La primera ejecución es más lenta: las bibliotecas buscan los mejores kernels y guardan la elección."),
  nodes: [
    n("miopen", "MIOpen|cuDNN|convolution", L("MIOpen", "MIOpen", "MIOpen"), L("Свёртки и слои · как cuDNN", "Convolutions and layers · like cuDNN", "Convoluciones y capas · como cuDNN")),
    n("graph", "MIGraphX|graph", L("MIGraphX", "MIGraphX", "MIGraphX"), L("Графовый компилятор для инференса", "Graph compiler for inference", "Compilador de grafos para inferencia")),
    n("ck", "Composable Kernel|CK|AITER|rocWMMA", L("CK и AITER", "CK and AITER", "CK y AITER"), L("Слитые ядра · быстрые операторы LLM", "Fused kernels · fast LLM operators", "Kernels fusionados · operadores rápidos de LLM")),
    n("rccl", "RCCL|NCCL|all-reduce", L("RCCL", "RCCL", "RCCL"), L("Обмен между GPU · как NCCL", "Communication between GPUs · like NCCL", "Comunicación entre GPU · como NCCL")),
    n("tune", "TunableOp|tuning|cache|first run", L("Поиск и кэш", "Search and cache", "Búsqueda y caché"), L("Первый прогон ищет лучшие ядра", "The first run searches for the best kernels", "La primera ejecución busca los mejores kernels")),
  ],
  steps: [
    s("miopen", ["conv"], "MIOpen — библиотека слоёв нейросетей, как cuDNN: свёртки, нормализация, активации.", "MIOpen is the neural-network layer library, like cuDNN: convolutions, normalization, activations.", "MIOpen es la biblioteca de capas de redes neuronales, como cuDNN: convoluciones, normalización, activaciones."),
    s("graph", [], "MIGraphX берёт граф модели целиком, сливает операции и компилирует его для инференса.", "MIGraphX takes the whole model graph, fuses operations and compiles it for inference.", "MIGraphX toma el grafo completo del modelo, fusiona operaciones y lo compila para inferencia."),
    s("ck", [], "Composable Kernel собирает слитые ядра, rocWMMA даёт доступ к Matrix Cores из своих ядер, AITER — быстрые операторы для LLM.", "Composable Kernel builds fused kernels, rocWMMA reaches Matrix Cores from your own kernels, and AITER has fast LLM operators.", "Composable Kernel construye kernels fusionados, rocWMMA accede a los Matrix Cores desde tus kernels y AITER tiene operadores rápidos para LLM."),
    s("rccl", ["ring"], "RCCL — коллективные операции между GPU, как NCCL: all-reduce, all-gather, broadcast.", "RCCL handles collective operations between GPUs, like NCCL: all-reduce, all-gather, broadcast.", "RCCL hace las operaciones colectivas entre GPU, como NCCL: all-reduce, all-gather, broadcast."),
    s("tune", ["search"], "Первый прогон медленнее: MIOpen и TunableOp перебирают ядра, выбирают лучшее и кэшируют выбор для следующих запусков.", "The first run is slower: MIOpen and TunableOp try kernels, pick the best and cache the choice for later runs.", "La primera ejecución es más lenta: MIOpen y TunableOp prueban kernels, eligen el mejor y guardan la elección para las siguientes."),
  ],
};
