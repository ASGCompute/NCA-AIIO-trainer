function g(p) {
  return { kind: 'glossary', path: `/reference/${p.slug}/`, kicker: p.kicker || 'Glossary', ...p };
}

const S = {
  h100: { href: 'https://docs.nvidia.com/reference-architectures/hgx-ai-factory-h100-h200-b200/components', label: 'NVIDIA HGX reference architecture' },
  gb200: { href: 'https://www.nvidia.com/en-us/data-center/gb200-nvl72/', label: 'NVIDIA GB200 NVL72' },
  rubin: { href: 'https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/', label: 'NVIDIA Vera Rubin NVL72' },
  ndr: { href: 'https://www.nvidia.com/en-us/networking/quantum2/', label: 'NVIDIA Quantum-2 InfiniBand' },
  xdr: { href: 'https://www.nvidia.com/en-us/networking/products/infiniband/quantum-x800/', label: 'NVIDIA Quantum-X800' },
  sx: { href: 'https://www.nvidia.com/en-us/networking/spectrumx/', label: 'NVIDIA Spectrum-X' },
  mi300x: { href: 'https://www.amd.com/en/products/accelerators/instinct/mi300/mi300x.html', label: 'AMD Instinct MI300X' },
};

export const glossary = [
  g({
    slug: 'nvlink-5',
    title: 'NVLink 5',
    seoTitle: 'NVLink 5 Bandwidth and Blackwell Scale-Up Explained | ASG Academy',
    description: 'NVLink 5 gives Blackwell GPUs 1.8 TB/s of GPU-to-GPU bandwidth and feeds NVSwitch domains in HGX and NVL72 systems.',
    lede: 'NVLink 5 is the fifth-generation NVIDIA scale-up link. On Blackwell it carries 1.8 TB/s per GPU, double NVLink 4 on Hopper.',
    related: ['nvswitch', 'nvlink-vs-infiniband-vs-rocev2', 'b200-vs-gb200-nvl72', 'gb200-nvl72'],
    sections: [
      { h: 'Where it sits', p: [
        'NVLink is not the cluster network. It connects GPUs inside an HGX baseboard or across an NVL72 rack through NVSwitch. InfiniBand or Ethernet takes over when traffic leaves that domain.',
        'H100 and H200 use NVLink 4 at 900 GB/s. Blackwell B200, B300, and GB200 use NVLink 5 at 1.8 TB/s. Rubin moves to NVLink 6 at 3.6 TB/s.',
      ] },
      { h: 'Why operators care', p: [
        'Tensor parallel all-reduce is sensitive to this link. If a job spans more GPUs than the NVLink domain, NCCL falls back to the NIC path and step time jumps.',
      ] },
    ],
    faqs: [
      { q: 'Is NVLink 5 the same as PCIe Gen5?', a: 'No. PCIe Gen5 x16 is about 128 GB/s. NVLink 5 is 1.8 TB/s per GPU.' },
      { q: 'Does every Blackwell product use NVLink 5?', a: 'SXM and NVL products do. Confirm PCIe card SKUs separately, because some rely on bridges rather than a full NVSwitch domain.' },
    ],
    sources: [S.h100, S.gb200],
  }),

  g({
    slug: 'nvswitch',
    title: 'NVSwitch',
    seoTitle: 'NVSwitch: all-to-all NVLink inside GPU nodes and NVL72 | ASG Academy',
    description: 'NVSwitch turns NVLink into an all-to-all fabric so every GPU in an HGX node or NVL72 rack can talk at full bandwidth.',
    lede: 'NVSwitch is the switch chip for NVLink. Without it, GPUs would sit on a partial mesh. With it, each pair in the domain can use the full NVLink budget.',
    related: ['nvlink-5', 'gb200-nvl72', 'nccl-allreduce', 'rail-optimized-fabric'],
    sections: [
      { h: 'Node vs rack', p: [
        'HGX H100 and H200 use third-generation NVSwitch with NVLink 4. HGX B200 and B300 use NVLink 5 switches and 14.4 TB/s aggregate bandwidth on the 8-GPU board.',
        'GB200 NVL72 uses NVLink Switch trays so 72 GPUs share one domain at 130 TB/s. That is a rack fabric, not a PCIe switch.',
      ] },
    ],
    faqs: [
      { q: 'Does NVSwitch replace InfiniBand?', a: 'No. NVSwitch stays inside the NVLink domain. InfiniBand or Ethernet connects domains.' },
      { q: 'What fails if NVSwitch is down?', a: 'GPU pairs lose the fast path. Jobs may hang in NCCL init or fall back to a slower topology.' },
    ],
    sources: [S.h100, S.gb200],
  }),

  g({
    slug: 'infiniband-ndr',
    title: 'InfiniBand NDR',
    seoTitle: 'InfiniBand NDR 400 Gb/s for GPU clusters | ASG Academy',
    description: 'NDR InfiniBand runs at 400 Gb/s per port on Quantum-2 switches and ConnectX-7 adapters, a common Hopper and early Blackwell scale-out fabric.',
    lede: 'NDR is NVIDIA InfiniBand at 400 Gb/s per port. Quantum-2 switches and ConnectX-7 adapters are the usual Hopper-era pairing.',
    related: ['infiniband-xdr', 'nvlink-vs-infiniband-vs-rocev2', 'sharp-in-network', 'rail-optimized-fabric'],
    sections: [
      { h: 'What NDR gives a cluster', p: [
        'Quantum-2 switches provide 64 ports of 400 Gb/s, RDMA, adaptive routing, and SHARP in-network reductions. ConnectX-7 adapters bring that fabric to each GPU server.',
        'NDR remains a solid choice for H100 and H200 fleets. New Blackwell halls often step to XDR at 800 Gb/s.',
      ] },
    ],
    faqs: [
      { q: 'Can NDR talk to HDR gear?', a: 'InfiniBand generations can negotiate down. Design the fabric for the speed you paid for, and use a multi-speed switch if you must bridge.' },
      { q: 'Is NDR Ethernet?', a: 'No. InfiniBand is its own fabric. Ethernet RDMA is RoCE.' },
    ],
    sources: [S.ndr],
  }),

  g({
    slug: 'infiniband-xdr',
    title: 'InfiniBand XDR',
    seoTitle: 'InfiniBand XDR 800 Gb/s Quantum-X800 | ASG Academy',
    description: 'XDR InfiniBand is the 800 Gb/s Quantum-X800 generation used with ConnectX-8 and large Blackwell and Rubin clusters.',
    lede: 'XDR doubles NDR port speed to 800 Gb/s. NVIDIA Quantum-X800 switches, ConnectX-8 SuperNICs, and SHARP v4 are the platform pieces.',
    related: ['infiniband-ndr', 'connectx-nics', 'b200-vs-b300', 'vera-rubin'],
    sections: [
      { h: 'When XDR shows up', p: [
        'HGX B300 and GB300 designs lean on 800 Gb/s class networking. Quantum-X800 Q3400 switches list 144 ports of 800 Gb/s.',
        'If the compute refresh lands before the fabric refresh, GPUs will wait on 400 Gb/s NICs. Plan optics, cables, and UFM with the GPU order.',
      ] },
    ],
    faqs: [
      { q: 'Is XDR required for B200?', a: 'No. Many B200 clusters still run 400 Gb/s. XDR is the headroom path as GPU bandwidth climbs.' },
      { q: 'What manages an XDR fabric?', a: 'UFM remains the NVIDIA InfiniBand fabric manager, with telemetry for congestion and link health.' },
    ],
    sources: [S.xdr],
  }),

  g({
    slug: 'spectrum-x',
    title: 'Spectrum-X',
    seoTitle: 'NVIDIA Spectrum-X Ethernet for AI clusters | ASG Academy',
    description: 'Spectrum-X is NVIDIA Ethernet for AI: Spectrum switches, SuperNICs, RoCE, and congestion control aimed at GPU collectives.',
    lede: 'Spectrum-X is NVIDIA end-to-end Ethernet for AI factories. It pairs Spectrum switches with SuperNICs so RoCE traffic behaves more like a tuned AI fabric.',
    related: ['nvlink-vs-infiniband-vs-rocev2', 'gpudirect-rdma', 'leaf-spine', 'bluefield-3'],
    sections: [
      { h: 'Why not plain Ethernet', p: [
        'GPU collectives hate jitter and incast. Spectrum-X adds adaptive routing and congestion control on top of standards-based Ethernet and RoCE.',
        'Later Spectrum-6 parts target Vera Rubin factories, with 800 Gb/s class ports and multi-plane designs that keep a two-tier fabric flat at large GPU counts.',
      ] },
    ],
    faqs: [
      { q: 'Does Spectrum-X replace NVLink?', a: 'No. It is a scale-out Ethernet fabric.' },
      { q: 'Can Spectrum-X run SONiC?', a: 'NVIDIA documents support for open Ethernet stacks including SONiC on Spectrum-X.' },
    ],
    sources: [S.sx],
  }),

  g({
    slug: 'gpudirect-rdma',
    title: 'GPUDirect RDMA',
    seoTitle: 'GPUDirect RDMA Explained: NIC Access to GPU Memory | ASG Academy',
    description: 'What GPUDirect RDMA is, how a NIC reads and writes GPU memory over PCIe without host memory, requirements, and how it differs from NVLink and GDS.',
    bodyFile: 'gpudirect-rdma.md',
    updated: '2027-01-01',
    updatedLabel: 'January 1, 2027',
    lede: 'GPUDirect RDMA is the path that lets InfiniBand or RoCE adapters DMA directly to GPU memory. Host DRAM stays out of the data plane.',
    related: ['nccl-allreduce', 'nvlink-vs-infiniband-vs-rocev2', 'connectx-nics', 'bluefield-3', 'rail-optimized-fabric', 'nca-aiio'],
    relatedLinks: [{ href: '/articles/en/', label: 'GPU cluster architecture and networks' }],
    sections: [
      { h: 'What has to line up', p: [
        'The GPU, NIC, PCIe topology, and driver must all support peer memory. A NIC hanging off the wrong CPU root complex adds latency and can disable the fast path.',
        'Rail-optimized designs place each GPU near its own NIC so GPUDirect RDMA stays local.',
      ] },
    ],
    faqs: [
      { q: 'What is GPU Direct RDMA?', a: 'GPU Direct RDMA, written GPUDirect RDMA, is an NVIDIA technology that lets a network adapter or another PCIe peer device read and write GPU memory directly, without a bounce buffer in host memory.' },
      { q: 'Is GPUDirect the same as NVLink?', a: 'No. GPUDirect RDMA is a path between a peer device such as a NIC and GPU memory over PCI Express. NVLink connects GPUs to each other inside a node or an NVL rack domain.' },
      { q: 'What is the difference between GPUDirect RDMA and GPUDirect Storage?', a: 'GPUDirect RDMA is the direct path between a GPU and a peer device such as a network adapter. GPUDirect Storage uses direct DMA between storage and GPU memory, and for remote storage it runs over an RDMA-capable network.' },
      { q: 'Do I need nvidia-peermem for GPUDirect RDMA?', a: 'Not necessarily. GPU memory can be registered through DMA-BUF or through the legacy nvidia-peermem module. NVIDIA recommends DMA-BUF when it is supported; it needs an open kernel module driver, CUDA 11.7 or later in the workload, and Linux kernel 5.12 or later.' },
      { q: 'Why does PCIe topology matter for GPUDirect RDMA?', a: 'The GPU and the peer device must share the same upstream PCI Express root complex. A NIC on a different root complex adds latency and can prevent the direct path from being used.' },
      { q: 'Does ROCm have a similar idea?', a: 'AMD platforms also use peer DMA from NICs to GPU memory. The Linux and driver names differ from NVIDIA GPUDirect.' },
    ],
    sources: [S.ndr],
  }),

  g({
    slug: 'slurm-vs-kubernetes-gpu',
    title: 'Slurm vs Kubernetes for GPU clusters',
    seoTitle: 'Slurm vs Kubernetes for GPU cluster scheduling | ASG Academy',
    description: 'Compare Slurm and Kubernetes for GPU training clusters: batch queues, MPI jobs, device plugins, MIG, and day-2 operations.',
    lede: 'Slurm is still the default batch scheduler in many training halls. Kubernetes wins when the same GPUs also serve inference services.',
    related: ['mig-vs-mps', 'dcgm', 'base-command-manager', 'mission-control'],
    sections: [
      { h: 'Slurm strengths', p: [
        'Slurm models a job as an allocation of nodes, GPUs, and time. MPI and NCCL training jobs fit that model. Accounting, partitions, and fairshare are mature.',
      ] },
      { h: 'Kubernetes strengths', p: [
        'Kubernetes schedules containers, services, and rolling updates. The NVIDIA GPU Operator installs drivers, the container toolkit, device plugin, DCGM exporter, and MIG manager.',
        'Inference, notebooks, and multi-tenant platforms usually land here. Large tightly coupled training can still run, but gang scheduling and topology need extra work.',
      ] },
      { h: 'Many halls run both', p: [
        'A common split is Slurm for pretraining and Kubernetes for inference. Keep GPU labels, MIG profiles, and health checks consistent so a bad GPU leaves both pools.',
      ] },
    ],
    faqs: [
      { q: 'Can Slurm launch containers?', a: 'Yes, with Pyxis, Enroot, or similar plugins. That does not make Slurm a service mesh.' },
      { q: 'Does Kubernetes replace Base Command Manager?', a: 'No. BCM still provisions and manages DGX nodes. Kubernetes can sit on top of those nodes.' },
    ],
  }),

  g({
    slug: 'dcgm',
    title: 'DCGM',
    seoTitle: 'NVIDIA DCGM GPU telemetry and health | ASG Academy',
    description: 'DCGM collects NVIDIA GPU health, utilization, ECC, and NVLink metrics and exports them for cluster monitoring.',
    lede: 'NVIDIA Data Center GPU Manager, DCGM, is the host agent and library for GPU telemetry, diagnostics, and policy on data center GPUs.',
    related: ['mig-vs-mps', 'slurm-vs-kubernetes-gpu', 'base-command-manager', 'mission-control'],
    sections: [
      { h: 'What to watch', p: [
        'Useful signals include SM activity, memory copy utilization, XID errors, ECC counts, NVLink CRC errors, power, and temperature. A GPU that still answers nvidia-smi can already be failing collectives.',
        'On Kubernetes, dcgm-exporter turns those fields into Prometheus metrics. On Slurm, node health checks can drain a GPU before the next job lands.',
      ] },
    ],
    faqs: [
      { q: 'Is DCGM a replacement for nvidia-smi?', a: 'nvidia-smi is a CLI for many of the same counters. DCGM adds grouping, policies, diagnostics, and a long-running host engine.' },
      { q: 'Does DCGM run on AMD GPUs?', a: 'No. DCGM is NVIDIA. AMD fleets need their own telemetry stack.' },
    ],
  }),

  g({
    slug: 'base-command-manager',
    title: 'Base Command Manager',
    seoTitle: 'NVIDIA Base Command Manager for DGX clusters | ASG Academy',
    description: 'What NVIDIA Base Command Manager does in a DGX cluster: provisioning GPU nodes, managing images, and running cluster lifecycle tasks.',
    lede: 'Base Command Manager, often called BCM, is NVIDIA cluster management software for provisioning OS images, firmware, and node groups on DGX and certified systems.',
    related: ['mission-control', 'slurm-vs-kubernetes-gpu', 'dcgm', 'cuda-stack'],
    sections: [
      { h: 'What BCM is for', p: [
        'BCM handles PXE or image based bring-up, software images, and node categories. SuperPOD designs often list BCM next to the compute, fabric, and storage pieces.',
        'It is not the job scheduler. Slurm or Kubernetes still decide which job gets which GPUs.',
      ] },
    ],
    faqs: [
      { q: 'Is BCM the same as Base Command Platform?', a: 'No. Base Command Platform is the older cloud control plane name. Base Command Manager is the cluster manager installed with many DGX deployments.' },
      { q: 'Does BCM replace Mission Control?', a: 'Mission Control is the newer operations layer NVIDIA pairs with DGX and NVL systems. BCM still appears in many installed clusters.' },
    ],
  }),

  g({
    slug: 'rack-power-120kw-cdu',
    title: '120 kW rack power and CDU sizing',
    seoTitle: '120 kW GPU rack power and CDU sizing | ASG Academy',
    description: 'How a 120 kW class GPU rack changes busway, PDUs, CDU capacity, liquid flow, and residual air cooling in an AI hall.',
    lede: 'A 120 kW rack is a facilities problem first. Power delivery, liquid loops, and leak detection have to be designed with the GPU order.',
    related: ['rack-power-calculator', 'cdu', 'busway', '800vdc', 'liquid-cooling-vs-air-cooling', 'gb200-nvl72'],
    sections: [
      { h: 'Power path', p: [
        'At 120 kW, a rack can draw hundreds of amps depending on voltage. Busway, whip sizing, and dual cord feeds need a load study. Some new halls move toward 415 V AC or 800 V DC to cut copper.',
        'NVL72 class racks sit in this density band. The landing page for this site uses 130 kW as a planning figure for that class. Always take the vendor rack datasheet for the order.',
      ] },
      { h: 'CDU and flow', p: [
        'If 80 percent of 120 kW leaves through liquid, the CDU must reject about 96 kW per rack, plus spare. At a 10 C water rise, that is roughly 138 L/min per rack.',
        'Use the rack power calculator for a first pass, then hand the numbers to mechanical design.',
      ] },
    ],
    faqs: [
      { q: 'Can a 120 kW rack stay on room air?', a: 'Not with classic CRAH cooling alone. You need liquid, rear doors, or a purpose-built high-density air design.' },
      { q: 'How many CDUs for eight 120 kW racks?', a: 'Depends on CDU nameplate and liquid capture share. The calculator estimates count from those inputs and reminds you to add N+1.' },
    ],
  }),

  g({
    slug: 'pue-wue',
    title: 'PUE and WUE',
    seoTitle: 'PUE and WUE for AI data centers | ASG Academy',
    description: 'PUE measures facility energy overhead. WUE measures water use. Both matter when GPU halls add liquid cooling and high rack density.',
    lede: 'PUE is total facility energy divided by IT energy. WUE is water used per unit of IT energy. AI halls can improve one metric and worsen the other.',
    related: ['rack-power-calculator', 'liquid-cooling-vs-air-cooling', 'cdu', 'rack-power-120kw-cdu'],
    sections: [
      { h: 'How to read the ratios', p: [
        'A PUE of 1.2 means the facility uses 0.2 kWh of overhead for every 1 kWh delivered to IT. Cooling plant, UPS losses, and lighting all sit in that overhead.',
        'WUE rises if evaporative towers reject heat with water. Dry coolers can cut WUE and raise PUE because fans work harder. Liquid cooling does not automatically win both metrics.',
      ] },
    ],
    faqs: [
      { q: 'Is a lower PUE always better for GPUs?', a: 'Lower PUE helps the utility bill. It does not prove the GPUs are healthy or that the SLA is met.' },
      { q: 'Does the calculator compute WUE?', a: 'No. It estimates power, flow, and CDU count. Water use depends on the heat rejection plant.' },
    ],
  }),

  g({
    slug: 'nccl-allreduce',
    title: 'NCCL AllReduce',
    seoTitle: 'NCCL AllReduce on NVLink and cluster fabrics | ASG Academy',
    description: 'NCCL AllReduce sums gradients across GPUs. Performance depends on NVLink domain size, NIC topology, and message size.',
    lede: 'NCCL is the NVIDIA collective library. AllReduce is the gradient sync that training jobs run every step.',
    related: ['nvlink-5', 'gpudirect-rdma', 'sharp-in-network', 'tensor-parallelism', 'nvlink-vs-infiniband-vs-rocev2'],
    sections: [
      { h: 'Topology decides the algorithm', p: [
        'Inside an NVSwitch node, NCCL can use NVLink rings or trees at high bandwidth. Across nodes it uses the NIC and GPUDirect RDMA.',
        'A bad rail mapping or a NIC on the wrong PCIe root shows up as slow AllReduce long before the GPUs look idle in a coarse dashboard.',
      ] },
    ],
    faqs: [
      { q: 'Does NCCL run on AMD GPUs?', a: 'NCCL is NVIDIA. AMD uses RCCL.' },
      { q: 'What is SHARP doing during AllReduce?', a: 'On InfiniBand, SHARP can reduce data in the switch so fewer bytes cross the fabric.' },
    ],
  }),

  g({
    slug: 'fp8-vs-fp4',
    title: 'FP8 vs FP4',
    seoTitle: 'FP8 vs FP4 Tensor Core formats | ASG Academy',
    description: 'FP8 is the Hopper and Blackwell training workhorse. FP4 and NVFP4 arrive on Blackwell and Rubin for denser inference math.',
    lede: 'FP8 cut transformer memory traffic versus FP16. FP4 goes further on Blackwell and Rubin, with more care needed around scaling and accuracy.',
    related: ['transformer-engine', 'h100-vs-b200', 'b300-vs-vera-rubin', 'kv-cache'],
    sections: [
      { h: 'Where each format shows up', p: [
        'H100 Transformer Engine made FP8 practical for many training runs. Blackwell adds FP4 Tensor Core paths. NVIDIA publishes sparse and dense peaks, so read the footnote before you compare PFLOPS.',
        'Inference stacks may keep weights in FP4 or FP8 and accumulate in higher precision. Accuracy checks belong in the serving pipeline, not only in a datasheet.',
      ] },
    ],
    faqs: [
      { q: 'Is FP4 always twice as fast as FP8?', a: 'Peak TOPS can double, but achieved speed depends on kernels, memory, and whether the model tolerates the format.' },
      { q: 'Does MI300X use FP8?', a: 'CDNA 3 supports FP8 matrix math. The software path is ROCm, not NVIDIA Transformer Engine.' },
    ],
    sources: [S.h100, S.gb200],
  }),

  g({
    slug: 'mig-vs-mps',
    title: 'MIG vs MPS',
    seoTitle: 'MIG vs MPS GPU sharing | ASG Academy',
    description: 'MIG partitions an NVIDIA GPU into isolated instances. MPS lets processes share a GPU with less isolation. Pick based on tenancy and QoS.',
    lede: 'MIG is hardware partitioning. MPS is software multiplexing. They solve different sharing problems.',
    related: ['dcgm', 'slurm-vs-kubernetes-gpu', 'h100-vs-h200', 'cuda-stack'],
    sections: [
      { h: 'MIG', p: [
        'Multi-Instance GPU splits SMs, memory, and engines into isolated instances. H100 SXM supports up to seven MIGs. H200 SXM lists seven MIGs at 18 GB each. Tenants cannot see each other memory.',
      ] },
      { h: 'MPS', p: [
        'Multi-Process Service lets several CUDA processes share a GPU context. It improves occupancy for small jobs and gives weaker isolation than MIG. A fault can still hit neighbors.',
      ] },
    ],
    faqs: [
      { q: 'Can MIG and MPS run together?', a: 'MPS can run inside a MIG instance in supported stacks, but keep the policy simple unless you have a measured need.' },
      { q: 'Does Kubernetes understand MIG?', a: 'Yes, with the MIG manager and device plugin advertising MIG resources.' },
    ],
    sources: [S.h100],
  }),

  g({
    slug: 'hbm3e',
    title: 'HBM3e',
    seoTitle: 'HBM3e memory on H200, B200, and MI325X | ASG Academy',
    description: 'HBM3e is the stacked memory on H200, Blackwell, and MI325X. Capacity and bandwidth often limit LLM inference more than peak TFLOPS.',
    lede: 'HBM sits next to the GPU die. HBM3e raises pin speed and capacity over HBM3, which is why H200 kept Hopper compute and still moved inference.',
    related: ['h100-vs-h200', 'b200-vs-b300', 'mi300x-vs-mi325x', 'kv-cache', 'vera-rubin'],
    sections: [
      { h: 'Capacity vs bandwidth', p: [
        'H100 uses 80 GB HBM3 at 3.35 TB/s. H200 uses 141 GB HBM3e at 4.8 TB/s. B200 uses 180 GB HBM3e. B300 uses 288 GB HBM3e. MI325X uses 256 GB HBM3E at 6 TB/s.',
        'Rubin moves to HBM4. Do not mix those generation names in a bill of materials.',
      ] },
    ],
    faqs: [
      { q: 'Is HBM the same as GDDR?', a: 'No. HBM is stacked memory with a wide interface. GDDR is the discrete memory on many graphics cards and on Rubin CPX.' },
      { q: 'Why does KV cache care about HBM?', a: 'Long context inference stores keys and values in GPU memory. Capacity and bandwidth both show up in tokens per second.' },
    ],
    sources: [S.h100],
  }),

  g({
    slug: 'nvlink-c2c',
    title: 'NVLink-C2C',
    seoTitle: 'NVLink-C2C Grace and Blackwell CPU-GPU link | ASG Academy',
    description: 'NVLink-C2C connects Grace or Vera CPUs to NVIDIA GPUs with coherent high bandwidth, used in GH200, GB200, and Vera Rubin modules.',
    lede: 'NVLink-C2C is the chip-to-chip link between an NVIDIA CPU and GPU. It is not the same as GPU-to-GPU NVLink on an HGX baseboard.',
    related: ['grace-cpu', 'gb200-nvl72', 'vera-rubin', 'nvlink-5'],
    sections: [
      { h: 'Where it appears', p: [
        'GH200 pairs Grace and Hopper over NVLink-C2C at 900 GB/s. GB200 pairs one Grace with two Blackwell GPUs. Vera Rubin raises CPU-GPU NVLink-C2C bandwidth again.',
        'The coherent link lets the CPU and GPU share a memory model that x86 plus PCIe does not match.',
      ] },
    ],
    faqs: [
      { q: 'Does HGX B200 use NVLink-C2C?', a: 'HGX B200 is an x86 platform. NVLink-C2C belongs to Grace or Vera superchip modules.' },
      { q: 'Is C2C a cluster fabric?', a: 'No. It is on-module CPU to GPU connectivity.' },
    ],
    sources: [S.gb200, S.rubin],
  }),

  g({
    slug: 'grace-cpu',
    title: 'Grace CPU',
    seoTitle: 'NVIDIA Grace CPU in GH200 and GB200 systems | ASG Academy',
    description: 'Grace is the Arm Neoverse CPU NVIDIA pairs with Hopper and Blackwell GPUs over NVLink-C2C in superchip and NVL72 designs.',
    lede: 'Grace is NVIDIA Arm CPU silicon. In GB200 NVL72, 36 Grace CPUs sit beside 72 Blackwell GPUs.',
    related: ['nvlink-c2c', 'gb200-nvl72', 'vera-rubin', 'b200-vs-gb200-nvl72'],
    sections: [
      { h: 'Why it is not just another host CPU', p: [
        'Grace uses LPDDR5X and talks to the GPU over NVLink-C2C. Memory capacity and bandwidth on the CPU side matter for data loading, KV offload, and retrieval.',
        'Vera is the follow-on CPU in the Rubin platform, with NVIDIA Olympus cores.',
      ] },
    ],
    faqs: [
      { q: 'Can I run x86 containers on Grace?', a: 'Grace is Arm. Images must be built for arm64 or run through a translation layer you have actually tested.' },
      { q: 'How many Grace CPUs are in NVL72?', a: 'GB200 NVL72 and GB300 NVL72 both list 36 Grace CPUs.' },
    ],
    sources: [S.gb200],
  }),

  g({
    slug: 'connectx-nics',
    title: 'ConnectX NICs and SuperNICs',
    seoTitle: 'ConnectX-7, ConnectX-8, and ConnectX-9 SuperNICs | ASG Academy',
    description: 'ConnectX adapters carry InfiniBand or Ethernet scale-out traffic. Generation usually tracks the GPU platform: CX-7, CX-8, then CX-9.',
    lede: 'ConnectX is the NVIDIA NIC family on GPU servers. SuperNIC variants add AI-oriented RDMA and offload features.',
    related: ['infiniband-ndr', 'infiniband-xdr', 'spectrum-x', 'gpudirect-rdma', 'bluefield-3'],
    sections: [
      { h: 'Generation map', p: [
        'ConnectX-7 is common on H100, H200, and many B200 nodes at 400 Gb/s. ConnectX-8 appears on B300 and XDR designs at 800 Gb/s class. ConnectX-9 is listed for Vera Rubin NVL72.',
        'A GPU refresh that keeps old NICs leaves the scale-out fabric behind the NVLink domain.',
      ] },
    ],
    faqs: [
      { q: 'Is a SuperNIC a DPU?', a: 'Not always. BlueField is the DPU line. ConnectX SuperNICs focus on network acceleration for GPU traffic.' },
      { q: 'Can one ConnectX speak InfiniBand and Ethernet?', a: 'VPI adapters can. The cable, firmware, and switch still have to match the chosen fabric.' },
    ],
    sources: [S.ndr, S.xdr, S.sx],
  }),

  g({
    slug: 'bluefield-3',
    title: 'BlueField-3 DPU',
    seoTitle: 'NVIDIA BlueField-3 DPU in GPU clusters | ASG Academy',
    description: 'BlueField-3 offloads networking, storage, and security from the host CPU and appears in DGX, HGX, and NVL designs.',
    lede: 'BlueField-3 is an NVIDIA DPU: a NIC plus Arm cores that can run infrastructure software beside the host.',
    related: ['connectx-nics', 'spectrum-x', 'gpudirect-rdma', 'mission-control'],
    sections: [
      { h: 'Role in a GPU node', p: [
        'DGX B200 lists BlueField-3 DPUs next to ConnectX-7 adapters. The DPU can isolate tenant networks, accelerate storage, and keep the host CPU on application work.',
        'BlueField-4 is the Rubin generation DPU in NVIDIA 2026 platform materials.',
      ] },
    ],
    faqs: [
      { q: 'Does every HGX node need a BlueField?', a: 'No. Some designs use ConnectX only. Follow the OEM and NVIDIA reference for that SKU.' },
      { q: 'Is DOCA required?', a: 'DOCA is the BlueField software stack. You need it if you run services on the DPU.' },
    ],
  }),

  g({
    slug: 'rail-optimized-fabric',
    title: 'Rail-optimized fabric',
    seoTitle: 'Rail-Optimized GPU Cluster Fabrics Explained | ASG Academy',
    description: 'Rail-optimized designs give each GPU a matching NIC and leaf path so NCCL traffic stays balanced across the cluster.',
    lede: 'A rail is the set of NICs with the same index on every node. Rail-optimized fabrics keep GPU 0 traffic on rail 0, GPU 1 on rail 1, and so on.',
    related: ['leaf-spine', 'gpudirect-rdma', 'nccl-allreduce', 'nvlink-vs-infiniband-vs-rocev2'],
    sections: [
      { h: 'Why rails exist', p: [
        'If every GPU shares one fat NIC, AllReduce collides. Matching one NIC to one GPU, and wiring those NICs to the same leaf rail, keeps paths equal.',
        'NCCL topology files and Kubernetes topology managers need to see that mapping, or jobs will pick a slower path.',
      ] },
    ],
    faqs: [
      { q: 'Is rail optimization only for InfiniBand?', a: 'No. Ethernet GPU fabrics use the same idea.' },
      { q: 'Does NVL72 still need rails?', a: 'Inside the rack, NVLink carries scale-up. Scale-out NICs still need a clean rail or plane mapping across racks.' },
    ],
  }),

  g({
    slug: 'leaf-spine',
    title: 'Leaf-spine fabrics',
    seoTitle: 'Leaf-spine networks for GPU training clusters | ASG Academy',
    description: 'Leaf-spine, or Clos, fabrics give GPU nodes equal hop counts. AI clusters add rail mapping, RDMA, and congestion control on top.',
    lede: 'Leaf switches connect servers. Spine switches connect leaves. A well built Clos gives every GPU node the same path length to every other node.',
    related: ['rail-optimized-fabric', 'infiniband-ndr', 'spectrum-x', 'sharp-in-network'],
    sections: [
      { h: 'AI twists on a classic Clos', p: [
        'Oversubscription that is fine for web traffic can stall AllReduce. Many training fabrics aim for 1:1 from GPU NIC to leaf.',
        'Spectrum-X multi-plane designs try to stay two-tier even at very large GPU counts, which avoids an extra switching tier.',
      ] },
    ],
    faqs: [
      { q: 'Is fat tree the same idea?', a: 'Yes. Fat tree and Clos are the usual names for this leaf-spine pattern.' },
      { q: 'Where does NVLink fit?', a: 'NVLink stays inside the node or NVL rack. Leaf-spine starts at the NIC.' },
    ],
  }),

  g({
    slug: 'direct-to-chip-cooling',
    title: 'Direct-to-chip cooling',
    seoTitle: 'Direct-to-chip liquid cooling for GPUs | ASG Academy',
    description: 'Direct-to-chip cooling puts cold plates on GPUs and CPUs and moves heat through a secondary loop to a CDU.',
    lede: 'Direct-to-chip, or DTC, cooling uses cold plates on the hottest chips. It is the usual liquid method for modern GPU servers and NVL racks.',
    related: ['cdu', 'liquid-cooling-vs-air-cooling', 'rack-power-120kw-cdu', 'rear-door-heat-exchanger'],
    sections: [
      { h: 'Loops', p: [
        'The technology cooling loop runs through the rack. The CDU isolates it from facility water so chemistry and pressure stay under control.',
        'Quick disconnects, drip trays, and leak sensors are part of the design, not accessories.',
      ] },
    ],
    faqs: [
      { q: 'Is immersion the same as DTC?', a: 'No. Immersion baths the server in dielectric fluid. DTC keeps fluid in plates and hoses.' },
      { q: 'Does DTC remove all rack heat?', a: 'Usually not. Plan residual air for parts without cold plates.' },
    ],
  }),

  g({
    slug: 'rear-door-heat-exchanger',
    title: 'Rear door heat exchangers (RDHx)',
    seoTitle: 'Rear Door Heat Exchangers (RDHx) for GPU Racks Explained | ASG Academy',
    description: 'What a rear door heat exchanger is, how passive and active RDHx units cool rack exhaust, typical 20 to 80 kW rack range, and when to use one.',
    bodyFile: 'rear-door-heat-exchanger.md',
    updated: '2027-01-01',
    updatedLabel: 'January 1, 2027',
    lede: 'A rear-door heat exchanger, RDHx, sits on the back of the rack and pulls heat out of exhaust air with a water coil.',
    related: ['liquid-cooling-vs-air-cooling', 'direct-to-chip-cooling', 'cdu', 'rack-power-120kw-cdu', 'rack-power-calculator'],
    relatedLinks: [{ href: '/articles/en/', label: 'GPU cluster architecture and rack physics, from 8 kW to 120+ kW' }, { href: '/app/?course=dcai', label: 'AI Factory Design and Build course' }],
    sections: [
      { h: 'When RDHx is enough', p: [
        'RDHx helps retrofit halls that cannot yet plumb cold plates to every GPU. It still needs facility water and leak awareness.',
        'At 120 kW class density, most new GPU racks skip straight to direct-to-chip. RDHx remains useful for mixed rows and network racks.',
      ] },
    ],
    faqs: [
      { q: 'What is a rear door heat exchanger in a data center?', a: 'It is a water-cooled coil that replaces the rear door of a server rack. It removes heat from the servers\' exhaust air before the air returns to the room, so air-cooled servers can run in denser racks.' },
      { q: 'What is the difference between passive and active rear door heat exchangers?', a: 'A passive RDHx has no fans and relies on the server fans to push air through the coil. An active RDHx adds its own fans, which helps overcome the coil\'s airflow resistance and can support higher cooling capacity.' },
      { q: 'How many kW can a rear door heat exchanger cool?', a: 'Vendors typically quote about 20 to 80 kW per rack for water-based RDHx units. Actual capacity depends on server airflow, exhaust air temperature, water supply temperature and flow, and the coil design.' },
      { q: 'Does a rear door heat exchanger replace room cooling units?', a: 'Not always. It can remove most of the rack heat, but the hall still needs air movement and humidity control, and room units may compensate when the air leaving the door is warmer than the target inlet temperature.' },
      { q: 'Is a rear door heat exchanger the same as a CDU?', a: 'No. A CDU serves a liquid loop that feeds cold plates. An RDHx is an air-to-water coil on the rack door, and the servers behind it stay air-cooled.' },
      { q: 'Can a rear door heat exchanger work with direct-to-chip cooling?', a: 'Yes. Direct-to-chip cooling removes heat from CPUs and GPUs, and an RDHx can capture residual heat from other components, often 20% to 30% of rack heat.' },
    ],
  }),

  g({
    slug: '800vdc',
    title: '800 VDC rack power',
    seoTitle: '800 VDC power for high density GPU racks | ASG Academy',
    description: '800 VDC distribution is a proposed path for 100 kW class GPU racks, cutting current and copper versus low-voltage AC.',
    lede: 'As racks pass 100 kW, low-voltage AC needs huge current. 800 VDC is one industry path to feed those racks with less copper.',
    related: ['busway', 'rack-power-120kw-cdu', 'gb200-nvl72', 'rack-power-calculator'],
    sections: [
      { h: 'What changes in the hall', p: [
        'Higher voltage means new PDUs, protection, and safety practice. Technicians need training before they open a live 800 VDC row.',
        'Not every 2026 hall will convert. Many NVL72 deployments still use high-current AC busway. Read the rack vendor power spec before you redesign the room.',
      ] },
    ],
    faqs: [
      { q: 'Is 800 VDC required for GB200?', a: 'No. Follow the rack datasheet. 800 VDC is a density strategy, not a universal GB200 requirement.' },
      { q: 'Does higher voltage change cooling?', a: 'It changes the power path. Heat rejection still follows IT kilowatts.' },
    ],
  }),

  g({
    slug: 'busway',
    title: 'Busway for GPU halls',
    seoTitle: 'Busway and rack power distribution for GPU halls | ASG Academy',
    description: 'Overhead busway feeds GPU racks without a forest of floor whips. High density rows need tap-off boxes sized for the rack current.',
    lede: 'Busway is the overhead power rail above a GPU row. Tap-off boxes drop power to each rack PDU.',
    related: ['800vdc', 'rack-power-120kw-cdu', 'rack-power-calculator', 'gb200-nvl72'],
    sections: [
      { h: 'Sizing notes', p: [
        'Count continuous rack load, diversity if the vendor allows it, and spare tap-offs for the next SKU. A busway sized for 40 kW racks will not feed a 120 kW refresh.',
        'Keep A and B feeds independent all the way to the rack if the SLA needs concurrent maintainability.',
      ] },
    ],
    faqs: [
      { q: 'Can I reuse enterprise busway for NVL72?', a: 'Only if ampacity, tap-offs, and fault rating match the new rack. Most 20 kW designs cannot.' },
      { q: 'Where do PDUs sit?', a: 'Often in-rack or as sidecar power shelves on liquid-cooled GPU racks. Follow the OEM drawing.' },
    ],
  }),

  g({
    slug: 'mission-control',
    title: 'NVIDIA Mission Control',
    seoTitle: 'NVIDIA Mission Control for DGX and NVL Operations | ASG Academy',
    description: 'Mission Control is NVIDIA operations software for DGX and rack-scale systems, covering cluster health, automation, and lifecycle tasks.',
    lede: 'Mission Control is the NVIDIA operations layer named on current DGX B200, GB200, and GB300 pages. It sits above node bring-up and beside telemetry.',
    related: ['base-command-manager', 'dcgm', 'slurm-vs-kubernetes-gpu', 'gb200-nvl72'],
    sections: [
      { h: 'How it relates to older names', p: [
        'Installed clusters may still run Base Command Manager. New NVIDIA datasheets for DGX B200 and GB200 list Mission Control as recommended software.',
        'Neither product replaces DCGM metrics or the job scheduler. They orchestrate cluster operations around those tools.',
      ] },
    ],
    faqs: [
      { q: 'Is Mission Control required to run CUDA jobs?', a: 'No. Jobs run on the OS, driver, and scheduler. Mission Control is an operations product.' },
      { q: 'Does it manage AMD nodes?', a: 'It is an NVIDIA stack. Mixed halls keep a separate AMD operations path.' },
    ],
    sources: [S.gb200],
  }),

  g({
    slug: 'cuda-stack',
    title: 'CUDA software stack',
    seoTitle: 'CUDA stack: driver, toolkit, NCCL, and containers | ASG Academy',
    description: 'The NVIDIA GPU stack runs from driver and CUDA toolkit through NCCL, frameworks, and NGC containers. The driver stays on the host.',
    lede: 'A working NVIDIA node needs a host driver, CUDA user libraries, and a container or module set that matches the GPU generation.',
    related: ['nccl-allreduce', 'dcgm', 'mig-vs-mps', 'rocm', 'transformer-engine'],
    sections: [
      { h: 'Layer order', p: [
        'Hardware, then driver, then CUDA and CUDA-X libraries such as NCCL and cuDNN, then the framework, then the app. NGC containers ship matched library sets. They do not replace the host driver.',
      ] },
    ],
    faqs: [
      { q: 'Can I install the driver inside the container?', a: 'No. The driver stays on the host. The container carries user-space CUDA libraries.' },
      { q: 'Why do Blackwell nodes need new images?', a: 'Kernels and libraries must know the new architecture. An H100-only image will not use B200 well, if it runs at all.' },
    ],
  }),

  g({
    slug: 'rocm',
    title: 'ROCm',
    seoTitle: 'AMD ROCm Software Stack for Instinct GPUs Explained | ASG Academy',
    description: 'ROCm is the AMD GPU compute stack: drivers, HIP, RCCL, and libraries used on Instinct MI300X and MI325X platforms. Versions and components explained.',
    lede: 'ROCm is to Instinct what CUDA is to NVIDIA data center GPUs. HIP is the programming path many PyTorch builds use on AMD.',
    related: ['infinity-fabric', 'h200-vs-mi300x', 'b200-vs-mi325x', 'cuda-stack', 'mi300x-vs-mi325x'],
    sections: [
      { h: 'Operations notes', p: [
        'Pin the ROCm version to the Instinct SKU and the framework wheel. RCCL replaces NCCL for collectives. Container images must be ROCm builds, not CUDA builds.',
      ] },
    ],
    faqs: [
      { q: 'Can a CUDA container run on MI300X?', a: 'Not as a CUDA container. You need a ROCm or HIP build of the same framework.' },
      { q: 'Is ROCm Linux only?', a: 'Data center Instinct deployments are Linux. Treat that as the supported operations path.' },
    ],
    sources: [S.mi300x],
  }),

  g({
    slug: 'infinity-fabric',
    title: 'AMD Infinity Fabric',
    seoTitle: 'AMD Infinity Fabric on Instinct platforms | ASG Academy',
    description: 'Infinity Fabric links Instinct GPUs on a UBB platform. MI300X and MI325X list 128 GB/s bidirectional links between OAMs.',
    lede: 'Infinity Fabric is the AMD scale-up interconnect on Instinct platforms. It is the counterpart to NVLink, with different topology and bandwidth.',
    related: ['rocm', 'h200-vs-mi300x', 'mi300x-vs-mi325x', 'nvlink-5'],
    sections: [
      { h: 'Platform shape', p: [
        'MI300X and MI325X OAMs expose seven scale-up Infinity Fabric links at 128 GB/s plus PCIe Gen5 to the host. Eight GPUs sit on a UBB.',
        'Do not quote NVLink bandwidth numbers when you describe an Instinct node.',
      ] },
    ],
    faqs: [
      { q: 'Is Infinity Fabric InfiniBand?', a: 'No. InfiniBand is a scale-out NIC fabric. Infinity Fabric is on-platform GPU interconnect.' },
      { q: 'What bandwidth should I remember?', a: 'Public MI300X and MI325X datasheets list 128 GB/s per link.' },
    ],
    sources: [S.mi300x],
  }),

  g({
    slug: 'tensor-parallelism',
    title: 'Tensor parallelism',
    seoTitle: 'Tensor parallelism on NVLink GPU domains | ASG Academy',
    description: 'Tensor parallelism splits matrix math across GPUs. It wants the fastest scale-up fabric, usually NVLink or Infinity Fabric.',
    lede: 'Tensor parallel jobs shard weights inside a layer. Every step needs a fast all-reduce or all-gather, so the NVLink domain size matters.',
    related: ['pipeline-parallelism', 'nccl-allreduce', 'nvlink-5', 'gb200-nvl72'],
    sections: [
      { h: 'Placement rule', p: [
        'Keep a tensor parallel group inside one NVLink domain when you can. Crossing to InfiniBand or Ethernet works, but step time usually grows.',
        'That is a core reason NVL72 exists: a 72-GPU domain can hold wider tensor or expert parallel groups.',
      ] },
    ],
    faqs: [
      { q: 'Is tensor parallel the same as data parallel?', a: 'No. Data parallel copies the model and splits the batch. Tensor parallel splits the weights.' },
      { q: 'Does inference use tensor parallel?', a: 'Yes, when a model does not fit or does not meet latency on one GPU.' },
    ],
  }),

  g({
    slug: 'pipeline-parallelism',
    title: 'Pipeline parallelism',
    seoTitle: 'Pipeline parallelism for large model training | ASG Academy',
    description: 'Pipeline parallelism places different layers on different GPUs and streams microbatches. It trades bubble time for memory fit.',
    lede: 'Pipeline parallel training cuts the model by layers. Activations move to the next stage instead of sharding every matmul.',
    related: ['tensor-parallelism', 'nccl-allreduce', 'hbm3e', 'leaf-spine'],
    sections: [
      { h: 'When to use it', p: [
        'Use pipeline parallel when the model is too deep or too large for tensor parallel alone. Microbatch count and stage balance decide how much of the GPU sits idle in the bubble.',
        'Pipeline traffic is often point to point, so NIC latency and rail mapping still matter even if NVLink handles the tensor parallel group.',
      ] },
    ],
    faqs: [
      { q: 'Can I mix pipeline and tensor parallel?', a: 'Yes. Most large training runs do. Tensor parallel stays inside the fast domain. Pipeline stages can span nodes.' },
      { q: 'Does inference use pipeline parallel?', a: 'Sometimes, for huge models. Many serving stacks prefer tensor parallel or expert parallel instead.' },
    ],
  }),

  g({
    slug: 'kv-cache',
    title: 'KV cache',
    seoTitle: 'KV cache memory on GPU inference servers | ASG Academy',
    description: 'The KV cache stores attention keys and values for each token. Long context and large batches fill HBM quickly.',
    lede: 'During decode, the model reuses stored keys and values instead of recomputing the whole prefix. That cache often dominates GPU memory.',
    related: ['hbm3e', 'h100-vs-h200', 'fp8-vs-fp4', 'tensor-parallelism'],
    sections: [
      { h: 'Why H200 and MI300X exist in inference talks', p: [
        'More HBM holds longer context or more concurrent sessions. Bandwidth decides how fast the cache can be read each token.',
        'Paged attention and cache quantization reduce the footprint. They do not remove the need to size memory before you buy GPUs.',
      ] },
    ],
    faqs: [
      { q: 'Does training store a KV cache?', a: 'Training usually recomputes or checkpoints activations. The large persistent KV cache is an inference serving issue.' },
      { q: 'Can the cache live in CPU memory?', a: 'Yes, with a latency cost. NVLink-C2C and Grace memory make that offload less painful on superchips.' },
    ],
  }),

  g({
    slug: 'transformer-engine',
    title: 'Transformer Engine',
    seoTitle: 'NVIDIA Transformer Engine and FP8 training | ASG Academy',
    description: 'Transformer Engine chooses FP8 or newer formats per tensor when it is safe, raising throughput on Hopper, Blackwell, and Rubin GPUs.',
    lede: 'Transformer Engine is the NVIDIA library path that applies low-precision Tensor Core math to transformer layers with scaling factors.',
    related: ['fp8-vs-fp4', 'cuda-stack', 'h100-vs-b200', 'vera-rubin'],
    sections: [
      { h: 'Generations', p: [
        'Hopper introduced the first Transformer Engine with FP8. Blackwell adds a second generation and FP4 paths. Rubin describes a third generation with adaptive compression.',
      ] },
    ],
    faqs: [
      { q: 'Is Transformer Engine a separate GPU?', a: 'No. It is software plus Tensor Core hardware on NVIDIA data center GPUs.' },
      { q: 'Does every layer run in FP8?', a: 'No. The engine keeps sensitive tensors in higher precision when the scaling check fails.' },
    ],
  }),

  g({
    slug: 'sharp-in-network',
    title: 'SHARP in-network computing',
    seoTitle: 'NVIDIA SHARP in-network reductions | ASG Academy',
    description: 'SHARP runs aggregation and reduction inside InfiniBand or NVLink switches so collectives move fewer bytes across the fabric.',
    lede: 'SHARP is NVIDIA Scalable Hierarchical Aggregation and Reduction Protocol. Switches add or reduce values instead of only forwarding packets.',
    related: ['nccl-allreduce', 'infiniband-ndr', 'infiniband-xdr', 'nvswitch'],
    sections: [
      { h: 'Where it runs', p: [
        'Quantum InfiniBand switches have offered SHARP for years. Quantum-X800 lists SHARP v4. NVLink Switch on Blackwell also advertises SHARP support, including FP8 reductions.',
        'NCCL can use SHARP when the fabric, firmware, and job settings allow it.',
      ] },
    ],
    faqs: [
      { q: 'Does Ethernet Spectrum-X use SHARP?', a: 'SHARP is an InfiniBand and NVLink switch feature. Spectrum-X uses other congestion and offload tools.' },
      { q: 'Is SHARP required for NCCL?', a: 'No. NCCL runs without it. SHARP is an acceleration path.' },
    ],
    sources: [S.xdr, S.gb200],
  }),

  g({
    slug: 'cdu',
    title: 'CDU coolant distribution unit',
    seoTitle: 'CDU sizing for GPU liquid cooling | ASG Academy',
    description: 'A CDU isolates the rack liquid loop from facility water and sets flow, temperature, and pressure for direct-to-chip GPU cooling.',
    lede: 'The coolant distribution unit is the heart of a direct-to-chip hall. It pumps the secondary loop and exchanges heat with facility water.',
    related: ['direct-to-chip-cooling', 'rack-power-120kw-cdu', 'rack-power-calculator', 'liquid-cooling-vs-air-cooling'],
    sections: [
      { h: 'Sizing inputs', p: [
        'Start with liquid heat load, approach temperature, and redundancy. A 300 kW CDU cannot honestly cover four 120 kW racks if each rack sends 100 kW to liquid.',
        'Place CDUs so hose runs stay short and service aisles stay clear. Plan N+1 pumps and heat exchangers.',
      ] },
    ],
    faqs: [
      { q: 'Is facility water the same fluid as the rack loop?', a: 'Usually not. The CDU keeps a cleaner secondary loop on the IT side.' },
      { q: 'Can one CDU feed a whole hall?', a: 'Sometimes a large CDU feeds several racks. Count kilowatts, pressure drop, and failure domains before you centralize.' },
    ],
  }),

  g({
    slug: 'gb200-nvl72',
    title: 'GB200 NVL72',
    seoTitle: 'NVIDIA GB200 NVL72 Rack Architecture Explained | ASG Academy',
    description: 'GB200 NVL72 packs 36 Grace CPUs and 72 Blackwell GPUs into one liquid-cooled NVLink domain with 130 TB/s of GPU fabric.',
    lede: 'GB200 NVL72 is a rack-scale computer: 72 Blackwell GPUs, 36 Grace CPUs, NVLink 5 switches, and liquid cooling.',
    related: ['b200-vs-gb200-nvl72', 'gb200-nvl72-vs-gb300-nvl72', 'nvswitch', 'grace-cpu', 'rack-power-120kw-cdu'],
    sections: [
      { h: 'Published rack figures', p: [
        'NVIDIA lists 13.4 TB of HBM3e, 576 TB/s of GPU memory bandwidth, and 130 TB/s of NVLink bandwidth for the rack. FP4 peaks are published with sparse and dense footnotes.',
        'Treat the rack as one NVLink domain. Scale-out still uses ConnectX and BlueField adapters into InfiniBand or Ethernet.',
      ] },
    ],
    faqs: [
      { q: 'How many GPUs are in NVL72?', a: '72 Blackwell GPUs, paired with 36 Grace CPUs.' },
      { q: 'Is it air cooled?', a: 'No. NVIDIA describes it as liquid-cooled.' },
    ],
    sources: [S.gb200],
  }),

  g({
    slug: 'vera-rubin',
    title: 'Vera Rubin platform',
    seoTitle: 'NVIDIA Vera Rubin GPU, CPU, and NVL72 | ASG Academy',
    description: 'Vera Rubin pairs Rubin GPUs with HBM4, Vera CPUs, NVLink 6, ConnectX-9, and BlueField-4 in NVL72 racks shipping in the second half of 2026.',
    lede: 'Vera Rubin is the NVIDIA platform after Blackwell Ultra. Public 2026 pages list Rubin GPUs with HBM4, NVLink 6, and a new rack-scale NVL72.',
    related: ['b300-vs-vera-rubin', 'nvlink-5', 'grace-cpu', 'connectx-nics', 'gb200-nvl72'],
    sections: [
      { h: 'Published platform pieces', p: [
        'NVIDIA lists the Vera CPU, Rubin GPU, NVLink 6 Switch, ConnectX-9, BlueField-4, and Spectrum-6 as the platform chips. Vera Rubin NVL72 combines 72 Rubin GPUs and 36 Vera CPUs.',
        'The Rubin GPU is listed with up to 288 GB HBM4. NVLink 6 is listed at 3.6 TB/s per GPU. Confirm the shipping SKU, because NVIDIA also describes CPX and Ultra variants.',
      ] },
    ],
    faqs: [
      { q: 'Is Rubin the same as B300?', a: 'No. B300 is Blackwell Ultra. Rubin is the next architecture with HBM4 and NVLink 6.' },
      { q: 'When did NVIDIA say Rubin products ship?', a: 'NVIDIA said Rubin-based partner products would be available in the second half of 2026.' },
    ],
    sources: [S.rubin],
  }),

  g({
    slug: 'nca-aiio',
    title: 'NVIDIA NCA-AIIO exam map',
    seoTitle: 'NCA-AIIO exam topics mapped to infrastructure terms | ASG Academy',
    description: 'Map NCA-AIIO study topics to GPU stack, DGX hardware, InfiniBand, DCGM, and operations terms used in this reference hub.',
    lede: 'NCA-AIIO is the NVIDIA AI Infrastructure and Operations associate exam. The questions stay close to the software stack, DGX systems, networking, and day-2 operations.',
    related: ['cuda-stack', 'dcgm', 'nvlink-5', 'infiniband-ndr', 'slurm-vs-kubernetes-gpu', 'base-command-manager'],
    sections: [
      { h: 'How to use this hub with the exam', p: [
        'Use glossary pages to lock terms such as NVLink, NVSwitch, MIG, DCGM, and NCCL. Use comparison pages when a question contrasts SXM and PCIe, or H100 and H200 memory.',
        'The interactive trainer at /app/ still holds the lessons, flashcards, and 50-question practice exam. This hub is the public reference beside that course.',
      ] },
    ],
    faqs: [
      { q: 'Is ASG Academy affiliated with NVIDIA?', a: 'No. ASG Academy is an independent educational platform. NVIDIA names are used only to describe the exam and the systems.' },
      { q: 'Are exam questions published here?', a: 'No. These pages teach the systems. Practice questions live in the trainer.' },
    ],
  }),
];
