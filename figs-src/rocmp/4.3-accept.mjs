// 4.3 · Node tuning and acceptance: host settings (numa_balancing off, PCIe ACS checked, more RCCL channels), then acceptance tests TransferBench, rccl-tests and ROCm Validation Suite before a node joins the cluster.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p4-3", topic: "4.3",
  title: L("Тюнинг узла и приёмка", "Node tuning and acceptance", "Ajuste del nodo y aceptación"),
  cap: L("Перед работой узел настраивают и проверяют: отключают numa_balancing, проверяют PCIe ACS, затем гоняют TransferBench, rccl-tests и ROCm Validation Suite.", "Before work, a node is tuned and checked: numa_balancing off, PCIe ACS checked, then TransferBench, rccl-tests and the ROCm Validation Suite.", "Antes de trabajar, el nodo se ajusta y revisa: numa_balancing desactivado, PCIe ACS revisado, y luego TransferBench, rccl-tests y ROCm Validation Suite."),
  nodes: [
    n("tune", "numa_balancing|ACS|NCCL_MIN_NCHANNELS", L("Настройки хоста", "Host settings", "Ajustes del host"), L("numa_balancing=0 · ACS · больше каналов", "numa_balancing=0 · ACS · more channels", "numa_balancing=0 · ACS · más canales")),
    n("tb", "TransferBench", L("TransferBench", "TransferBench", "TransferBench"), L("Скорость копий между GPU и CPU", "Copy speed between GPUs and CPUs", "Velocidad de copia entre GPU y CPU")),
    n("rt", "rccl-tests|all_reduce_perf", L("rccl-tests", "rccl-tests", "rccl-tests"), L("Пропускная способность коллективов", "Collective bandwidth", "Ancho de banda de colectivas")),
    n("rvs", "RVS|ROCm Validation Suite", L("ROCm Validation Suite", "ROCm Validation Suite", "ROCm Validation Suite"), L("Стресс, память, PCIe", "Stress, memory, PCIe", "Estrés, memoria, PCIe")),
  ],
  steps: [
    s("tune", [], "Настройки хоста: kernel.numa_balancing=0, проверить PCIe ACS, для RCCL — NCCL_MIN_NCHANNELS=112.", "Host settings: kernel.numa_balancing=0, check PCIe ACS, and for RCCL set NCCL_MIN_NCHANNELS=112.", "Ajustes del host: kernel.numa_balancing=0, revisar PCIe ACS y para RCCL NCCL_MIN_NCHANNELS=112."),
    s("tb", ["copy"], "TransferBench меряет скорость копий между всеми GPU и CPU узла.", "TransferBench measures copy speed between all GPUs and CPUs of the node.", "TransferBench mide la velocidad de copia entre todas las GPU y CPU del nodo."),
    s("rt", ["ring"], "rccl-tests гоняет all-reduce и другие коллективы и сравнивает пропускную способность с ожидаемой.", "rccl-tests runs all-reduce and other collectives and compares bandwidth with what is expected.", "rccl-tests ejecuta all-reduce y otras colectivas y compara el ancho de banda con el esperado."),
    s("rvs", [], "ROCm Validation Suite нагружает GPU, проверяет память и PCIe. Только после всех тестов узел идёт в работу.", "ROCm Validation Suite stresses the GPUs and checks memory and PCIe. Only after all tests does the node go into service.", "ROCm Validation Suite somete a estrés las GPU y revisa memoria y PCIe. Solo tras todas las pruebas el nodo entra en servicio."),
  ],
};
