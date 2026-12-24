// Tap-to-explain terms in ROCm Professional (prep) figure captions (regex source, whole word, case-sensitive), ru / en / es.
const g = (re, ru, en, es) => ({ re, t: { ru, en, es } });
export const GLOSSARY = [
  g("RCCL", "Библиотека коллективных операций ROCm (аналог NCCL).", "ROCm's collective communication library (NCCL counterpart).", "La biblioteca de comunicaciones colectivas de ROCm (equivalente a NCCL)."),
  g("all-reduce", "Сложить данные всех GPU и раздать сумму каждой.", "Sum the data of all GPUs and give the sum to each.", "Sumar los datos de todas las GPU y dar la suma a cada una."),
  g("HBM", "Сверхбыстрая память рядом с кристаллом GPU.", "Very fast memory beside the GPU die.", "Memoria muy rápida junto al chip de la GPU."),
  g("KV-кэш|KV cache|caché KV", "Ключи и значения внимания для уже прочитанных токенов; растёт с контекстом.", "Attention keys and values for tokens already read; it grows with the context.", "Claves y valores de atención de los tokens ya leídos; crece con el contexto."),
  g("PagedAttention", "Хранение KV-кэша блоками фиксированного размера, как страницы памяти.", "Storing the KV cache in fixed-size blocks, like memory pages.", "Guardar la caché KV en bloques de tamaño fijo, como páginas de memoria."),
  g("vLLM", "Открытый движок сервинга LLM; работает на ROCm.", "An open LLM serving engine; runs on ROCm.", "Un motor abierto para servir LLM; funciona en ROCm."),
  g("Infinity Fabric", "Шина AMD между GPU в узле.", "AMD's link between GPUs in a node.", "El enlace de AMD entre GPU de un nodo."),
  g("UALink|UALoE", "Открытый стандарт scale-up связи ускорителей; в Helios идёт поверх Ethernet.", "An open scale-up standard for accelerators; in Helios it runs over Ethernet.", "Un estándar abierto de scale-up para aceleradores; en Helios va sobre Ethernet."),
  g("RoCE", "RDMA поверх Ethernet: сетевая карта пишет прямо в память другого узла.", "RDMA over Ethernet: the NIC writes straight into another node's memory.", "RDMA sobre Ethernet: la NIC escribe directamente en la memoria de otro nodo."),
  g("NIC", "Сетевая карта сервера.", "A server's network card.", "La tarjeta de red de un servidor."),
  g("leaf", "Нижний уровень коммутаторов: к нему подключены серверы.", "The lower switch layer: servers plug into it.", "La capa inferior de switches: ahí se conectan los servidores."),
  g("spine", "Верхний уровень коммутаторов: связывает все leaf.", "The upper switch layer: links all leaves.", "La capa superior de switches: une todos los leaf."),
  g("CDU", "Блок распределения охлаждающей жидкости для стоек.", "A coolant distribution unit for racks.", "Una unidad de distribución de refrigerante para racks."),
  g("Helios", "Стойка AMD на 72 GPU серии MI450 с жидкостным охлаждением.", "AMD's liquid-cooled rack of 72 MI450-series GPUs.", "El rack de AMD con 72 GPU serie MI450 y refrigeración líquida."),
  g("OCP", "Open Compute Project: открытые стандарты серверов и стоек.", "Open Compute Project: open server and rack standards.", "Open Compute Project: estándares abiertos de servidores y racks."),
];
