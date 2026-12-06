// Tycoon map data: one data-center object per syllabus topic, plus the NVIDIA certification ladder.
const ROOMS = [
  { d: 'd1', name: tr('AI-лаборатория'), sub: tr('Essential AI Knowledge') },
  { d: 'd2', name: tr('Машинный зал'), sub: tr('AI Infrastructure') },
  { d: 'd3', name: tr('Центр управления'), sub: tr('AI Operations') },
];
// topic → object on the map. hw = the real NVIDIA product or component it depicts; pf = PFLOPS added per level.
const OBJ = {
  '1.1': { k: 'stack', name: tr('Стек ПО NVIDIA'), hw: 'CUDA · CUDA-X · NGC', pf: 2, fact: tr('Железо → драйвер → CUDA и CUDA‑X (cuDNN, NCCL) → фреймворки → NeMo, RAPIDS → TensorRT, Triton, NIM.') },
  '1.2': { k: 'train', name: tr('Плата обучения и карта инференса'), hw: 'HGX H100 8-GPU · L4', pf: 6, fact: tr('Обучение: forward + backward на многих GPU с NVLink. Инференс: только forward, важны задержка и цена запроса.') },
  '1.3': { k: 'neural', name: tr('LLM и векторная база для RAG'), hw: 'Transformer · Vector DB', pf: 3, fact: tr('AI ⊃ ML ⊃ DL. RAG ищет документы в векторной базе и добавляет их в промпт LLM.') },
  '1.4': { k: 'data', name: tr('Хранилище данных'), hw: 'All-flash NVMe storage', pf: 2, fact: tr('Рост AI держится на трёх китах: данные, вычисления на GPU и алгоритмы вроде трансформеров.') },
  '1.5': { k: 'robot', name: tr('Робот-манипулятор'), hw: 'Isaac · Jetson', pf: 2, fact: tr('Clara — медицина, Isaac — роботы, Metropolis — видео, DRIVE — авто, Riva — речь, Morpheus — кибербезопасность.') },
  '1.6': { k: 'nim', name: tr('Контейнеры NIM'), hw: 'NIM · NeMo · AI Enterprise', pf: 3, fact: tr('NIM — готовые инференс‑контейнеры с OpenAI‑совместимым API. NeMo — полный цикл генеративного AI.') },
  '1.7': { k: 'pipeline', name: tr('Конвейер MLOps'), hw: 'Data → Train → Deploy', pf: 2, fact: tr('Данные → обучение → оптимизация (TensorRT) → развёртывание (Triton, NIM) → мониторинг → снова обучение.') },
  '1.8': { k: 'gpu', name: tr('GPU и CPU'), hw: 'H100 SXM5 · Xeon', pf: 4, fact: tr('CPU: десятки мощных ядер для последовательной логики. GPU: тысячи ядер, Tensor Cores и HBM (80 ГБ на H100).') },
  '2.1': { k: 'dgx', name: tr('Сервер DGX H100'), hw: 'DGX H100 · 8× H100', pf: 12, fact: tr('DGX H100: 8 GPU, 640 ГБ HBM3, 4 NVSwitch, 8× ConnectX‑7 400G, ~10,2 кВт, ~130 кг.') },
  '2.2': { k: 'su', name: tr('Ряд Scalable Unit'), hw: tr('DGX SuperPOD · 32 узла'), pf: 16, fact: tr('SU в DGX SuperPOD — 32 узла DGX H100 = 256 GPU. Кластер растёт такими блоками.') },
  '2.3': { k: 'cooling', name: tr('Жидкостное охлаждение'), hw: 'CDU · direct-to-chip', pf: 6, fact: tr('AI‑стойки 40–130+ кВт, воздух не справляется. PUE = вся мощность / мощность IT.') },
  '2.4': { k: 'cloud', name: tr('Облачный шлюз'), hw: 'DGX Cloud · hybrid', pf: 5, fact: tr('Облако: эластично, без CapEx. On‑prem: дешевле при постоянной загрузке и контроль данных.') },
  '2.5': { k: 'head', name: tr('Управляющие узлы'), hw: 'Head nodes · BCM', pf: 3, fact: tr('4 сети SuperPOD: compute, storage, in‑band и out‑of‑band.') },
  '2.6': { k: 'power', name: tr('ИБП и питание A/B'), hw: 'UPS · PDU · 2N', pf: 4, fact: tr('N+1 — один запасной блок, 2N — два независимых пути питания A и B. Плюс вес на пол, ASHRAE.') },
  '2.7': { k: 'leaf', name: tr('Rail-коммутаторы'), hw: 'Rail-optimized leaf', pf: 6, fact: tr('Rail‑optimized: порт GPU N каждого узла идёт в один и тот же leaf «рельса» N.') },
  '2.8': { k: 'spine', name: tr('Spine-ядро сети'), hw: 'Spine-leaf · RoCE v2', pf: 5, fact: tr('RoCE v2 — RDMA поверх UDP/IP, нужен lossless Ethernet: PFC + ECN. В InfiniBand — credit‑based flow control.') },
  '2.9': { k: 'ib', name: tr('Коммутатор InfiniBand'), hw: 'Quantum-2 QM9700 · NDR', pf: 8, fact: tr('NDR — 400 Гб/с на порт, XDR — 800. Quantum‑2: 64 порта NDR. SHARP считает all‑reduce в коммутаторе.') },
  '2.10': { k: 'dpu', name: 'DPU BlueField-3', hw: 'BlueField-3 · DOCA', pf: 4, fact: tr('DPU = NIC + Arm‑ядра + ускорители. Разгружает CPU и изолирует инфраструктуру, программируется через DOCA.') },
  '3.1': { k: 'noc', name: tr('Видеостена NOC'), hw: 'BMC · Redfish · Grafana', pf: 3, fact: tr('BMC (IPMI, Redfish) через OOB‑сеть. DCGM Exporter → Prometheus → Grafana.') },
  '3.2': { k: 'sched', name: tr('Консоль планировщика'), hw: 'Slurm · Kubernetes', pf: 5, fact: tr('Slurm: sbatch, squeue, --gres=gpu:8. Kubernetes: nvidia.com/gpu через device plugin.') },
  '3.3': { k: 'dcgm', name: tr('Телеметрия GPU'), hw: 'DCGM · nvidia-smi', pf: 3, fact: tr('nvidia-smi (NVML), dcgmi diag, XID в dmesg. Рост некорректируемых ECC — выводить GPU.') },
  '3.4': { k: 'mig', name: tr('GPU с MIG-разделами'), hw: 'MIG · vGPU', pf: 5, fact: tr('MIG — до 7 изолированных экземпляров. Time‑slicing — по очереди, без изоляции памяти.') },
};
