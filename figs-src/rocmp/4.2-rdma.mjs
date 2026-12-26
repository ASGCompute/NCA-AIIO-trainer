// 4.2 · RDMA and the RCCL network: a NIC reading GPU HBM directly (GPUDirect RDMA) across the network into another node's HBM, environment variables selecting interfaces, and the log line NET/IB vs NET/Socket showing whether RDMA works.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p4-2", topic: "4.2",
  title: L("RDMA и сеть RCCL", "RDMA and the RCCL network", "RDMA y la red de RCCL"),
  cap: L("С GPUDirect RDMA сетевая карта читает HBM напрямую, без CPU. Переменные выбирают интерфейсы, а «NET/Socket» в логе значит, что RDMA не работает.", "With GPUDirect RDMA the NIC reads HBM directly, without the CPU. Variables choose interfaces, and \"NET/Socket\" in the log means RDMA is not working.", "Con GPUDirect RDMA la tarjeta de red lee la HBM directamente, sin la CPU. Las variables eligen interfaces, y «NET/Socket» en el registro significa que RDMA no funciona."),
  nodes: [
    n("gdr", "GPUDirect|RDMA|RCCL_NET_GDR_LEVEL", L("GPUDirect RDMA", "GPUDirect RDMA", "GPUDirect RDMA"), L("NIC читает HBM напрямую", "The NIC reads HBM directly", "La NIC lee la HBM directamente")),
    n("cpu", "CPU|bounce|host memory", L("Без RDMA", "Without RDMA", "Sin RDMA"), L("Данные идут через память CPU", "Data goes through CPU memory", "Los datos pasan por la memoria de la CPU")),
    n("env", "NCCL_SOCKET_IFNAME|NCCL_IB_HCA", L("Выбор интерфейсов", "Choosing interfaces", "Elegir interfaces"), L("NCCL_SOCKET_IFNAME · NCCL_IB_HCA", "NCCL_SOCKET_IFNAME · NCCL_IB_HCA", "NCCL_SOCKET_IFNAME · NCCL_IB_HCA")),
    n("log", "NCCL_DEBUG|NET/Socket|NET/IB", L("Проверка в логе", "Checking the log", "Revisar el registro"), L("NCCL_DEBUG=INFO · NET/IB, а не NET/Socket", "NCCL_DEBUG=INFO · NET/IB, not NET/Socket", "NCCL_DEBUG=INFO · NET/IB, no NET/Socket")),
  ],
  steps: [
    s("gdr", ["rdma"], "GPUDirect RDMA: сетевая карта читает HBM одной GPU и пишет в HBM другой на соседнем узле, не трогая CPU.", "GPUDirect RDMA: the NIC reads one GPU's HBM and writes into another GPU's HBM on the next node, without touching the CPU.", "GPUDirect RDMA: la tarjeta de red lee la HBM de una GPU y escribe en la HBM de otra en el nodo vecino, sin tocar la CPU."),
    s("cpu", ["slow"], "Без RDMA данные сначала копируются в память CPU и только потом уходят в сеть — медленнее и с нагрузкой на CPU.", "Without RDMA, data is first copied to CPU memory and only then sent — slower and loading the CPU.", "Sin RDMA, los datos se copian primero a la memoria de la CPU y luego se envían: más lento y cargando la CPU."),
    s("env", [], "NCCL_SOCKET_IFNAME и NCCL_IB_HCA говорят RCCL, какие интерфейсы и сетевые карты использовать. В PyTorch имена переменных остаются NCCL_*.", "NCCL_SOCKET_IFNAME and NCCL_IB_HCA tell RCCL which interfaces and NICs to use. The variable names stay NCCL_*.", "NCCL_SOCKET_IFNAME y NCCL_IB_HCA indican a RCCL qué interfaces y tarjetas usar. Los nombres siguen siendo NCCL_*."),
    s("log", [], "С NCCL_DEBUG=INFO в логе видно транспорт: NET/IB — RDMA работает, NET/Socket — нет.", "With NCCL_DEBUG=INFO the log shows the transport: NET/IB means RDMA works, NET/Socket means it does not.", "Con NCCL_DEBUG=INFO el registro muestra el transporte: NET/IB significa que RDMA funciona, NET/Socket que no."),
  ],
};
