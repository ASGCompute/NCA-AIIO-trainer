const NV = {
  h100: { href: 'https://docs.nvidia.com/reference-architectures/hgx-ai-factory-h100-h200-b200/components', label: 'NVIDIA HGX H100/H200/B200 reference architecture' },
  h200: { href: 'https://www.nvidia.com/en-us/data-center/h200/', label: 'NVIDIA H200 product page' },
  gb200: { href: 'https://www.nvidia.com/en-us/data-center/gb200-nvl72/', label: 'NVIDIA GB200 NVL72 product page' },
  hgx: { href: 'https://www.nvidia.com/en-us/data-center/hgx/', label: 'NVIDIA HGX platform page' },
  b300: { href: 'https://docs.nvidia.com/reference-architectures/hgx-ai-factory/components', label: 'NVIDIA HGX B300 reference architecture' },
  rubin: { href: 'https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/', label: 'NVIDIA Vera Rubin NVL72 product page' },
  mi300x: { href: 'https://www.amd.com/en/products/accelerators/instinct/mi300/mi300x.html', label: 'AMD Instinct MI300X product page' },
  mi325x: { href: 'https://www.amd.com/en/products/accelerators/instinct/mi300/mi325x.html', label: 'AMD Instinct MI325X product page' },
  ib: { href: 'https://www.nvidia.com/en-us/networking/products/infiniband/quantum-x800/', label: 'NVIDIA Quantum-X800 InfiniBand' },
  sx: { href: 'https://www.nvidia.com/en-us/networking/spectrumx/', label: 'NVIDIA Spectrum-X Ethernet' },
};

function cmp(p) {
  return {
    kind: 'comparison',
    path: `/reference/${p.slug}/`,
    kicker: 'Comparison',
    ...p,
  };
}

export const comparisons = [
  cmp({
    slug: 'h100-vs-h200',
    title: 'H100 vs H200',
    navTitle: 'H100 vs H200',
    seoTitle: 'NVIDIA H100 vs H200: memory, bandwidth, and cluster impact | ASG Academy',
    description: 'Compare NVIDIA H100 and H200 SXM GPUs: 80 GB HBM3 vs 141 GB HBM3e, 3.35 vs 4.8 TB/s, same 700 W class TDP and NVLink 4.',
    lede: 'H200 keeps the Hopper compute die and NVLink 4 fabric of H100, then raises memory capacity and bandwidth. That is why inference and long-context jobs often move first.',
    related: ['h100-vs-b200', 'h200-vs-mi300x', 'hbm3e', 'nvlink-5', 'mig-vs-mps'],
    table: [
      { cols: ['Spec', 'H100 SXM', 'H200 SXM'] },
      { cols: ['Architecture', 'Hopper', 'Hopper'] },
      { cols: ['Memory', '80 GB HBM3', '141 GB HBM3e'] },
      { cols: ['Memory bandwidth', '3.35 TB/s', '4.8 TB/s'] },
      { cols: ['TDP', 'Up to 700 W', 'Up to 700 W'] },
      { cols: ['NVLink', 'NVLink 4, 900 GB/s', 'NVLink 4, 900 GB/s'] },
      { cols: ['8-GPU node memory', '640 GB', '1,128 GB'] },
    ],
    sections: [
      { h: 'What actually changes', p: [
        'H100 SXM ships with 80 GB of HBM3 at 3.35 TB/s. H200 SXM raises that to 141 GB of HBM3e at 4.8 TB/s. NVIDIA lists both SXM parts at up to 700 W, and both use NVLink 4 at 900 GB/s per GPU.',
        'An 8-GPU HGX node therefore moves from 640 GB to 1,128 GB of GPU memory without changing the NVSwitch generation. Tensor parallel jobs that were spilling KV cache on H100 often fit on H200 with less offload.',
      ] },
      { h: 'When H100 is still the right buy', p: [
        'If the cluster is already full of H100 and the models fit, the cheaper path is more of the same SKU, same NICs, and the same spare pool. H200 helps most when memory capacity or bandwidth is the limiter, not raw Tensor Core count.',
        'Training stacks that are already tuned on H100 CUDA and Transformer Engine builds can stay put until a memory-bound inference fleet needs the extra HBM.',
      ] },
      { h: 'Hall and operations notes', p: [
        'Power and cooling stay in the same class as H100 HGX. The operational change is software: MIG slices on H200 SXM are listed at 18 GB, and inventory, firmware, and DCGM dashboards need the new device IDs.',
      ] },
    ],
    faqs: [
      { q: 'Is H200 a new architecture?', a: 'No. H200 is Hopper with HBM3e. Compute generation stays Hopper. The jump is memory capacity and bandwidth.' },
      { q: 'Does H200 need a new NVLink fabric?', a: 'No. H200 SXM uses NVLink 4 at 900 GB/s, the same generation as H100 SXM.' },
      { q: 'Does the higher memory change rack power?', a: 'NVIDIA lists H200 SXM TDP up to 700 W, matching H100 SXM. Confirm the OEM server power supply and inlet temperature for the exact chassis.' },
    ],
    sources: [NV.h100, NV.h200],
  }),

  cmp({
    slug: 'h100-vs-b200',
    title: 'H100 vs B200',
    navTitle: 'H100 vs B200',
    seoTitle: 'NVIDIA H100 vs B200: Blackwell vs Hopper for AI clusters | ASG Academy',
    description: 'H100 vs B200 comparison covering HBM, NVLink 4 vs NVLink 5, TDP, FP8 vs FP4, and what changes in an 8-GPU HGX node.',
    lede: 'B200 is a Blackwell SXM GPU with more HBM, NVLink 5, and FP4 Tensor Cores. Moving from H100 is a platform change, not a memory refresh.',
    related: ['h100-vs-h200', 'b200-vs-b300', 'b200-vs-gb200-nvl72', 'fp8-vs-fp4', 'nvlink-5'],
    table: [
      { cols: ['Spec', 'H100 SXM', 'B200 SXM'] },
      { cols: ['Architecture', 'Hopper', 'Blackwell'] },
      { cols: ['Memory', '80 GB HBM3', '180 GB HBM3e'] },
      { cols: ['Memory bandwidth', '3.35 TB/s', 'Up to about 8 TB/s'] },
      { cols: ['TDP class', 'Up to 700 W', 'Up to 1,000 W'] },
      { cols: ['NVLink', 'NVLink 4, 900 GB/s', 'NVLink 5, 1.8 TB/s'] },
      { cols: ['8-GPU NVLink aggregate', '7.2 TB/s', '14.4 TB/s'] },
    ],
    sections: [
      { h: 'Platform jump, not a drop-in', p: [
        'H100 SXM is a 700 W class Hopper GPU with 80 GB HBM3 and NVLink 4. B200 SXM is a Blackwell GPU with 180 GB HBM3e, NVLink 5 at 1.8 TB/s, and a TDP configurable up to about 1,000 W on HGX B200.',
        'The HGX baseboard, NVSwitch generation, NIC plan, and power shelf all change. Treat a B200 refresh as a new node design.',
      ] },
      { h: 'Software and precision', p: [
        'Blackwell adds FP4 Tensor Core paths on top of FP8. Inference stacks that stay on FP8 still run, but the published peak numbers for B200 assume the newer Transformer Engine formats.',
        'NCCL, CUDA, and container images need Blackwell support. Keep a separate golden image from the H100 fleet until the soak tests pass.',
      ] },
      { h: 'Facilities', p: [
        'Eight B200 GPUs plus CPUs and NICs push an HGX node well above a typical H100 air-cooled budget. Many B200 rooms still use air, but rack density and inlet temperature need a fresh CFD pass.',
      ] },
    ],
    faqs: [
      { q: 'Can I mix H100 and B200 in one NVLink domain?', a: 'No. NVLink domains stay inside a matching baseboard or NVL rack. Scale-out across generations happens on InfiniBand or Ethernet, not NVLink.' },
      { q: 'Is B200 always liquid cooled?', a: 'HGX B200 servers exist in air-cooled designs. GB200 NVL72 is the liquid-cooled rack-scale product. Do not mix those two SKUs in one cooling plan.' },
      { q: 'What exam fact matters most?', a: 'H100 uses NVLink 4 at 900 GB/s. Blackwell NVLink 5 is 1.8 TB/s per GPU. DGX and HGX nodes still ship as 8 GPUs.' },
    ],
    sources: [NV.h100, NV.hgx],
  }),

  cmp({
    slug: 'b200-vs-b300',
    title: 'B200 vs B300',
    navTitle: 'B200 vs B300',
    seoTitle: 'NVIDIA B200 vs B300: Blackwell vs Blackwell Ultra | ASG Academy',
    description: 'Compare NVIDIA B200 and B300 GPUs: 180 GB vs 288 GB HBM3e, HGX memory totals, NVLink 5, and ConnectX generation.',
    lede: 'B300 is Blackwell Ultra. Memory per GPU rises from 180 GB to 288 GB, while NVLink 5 stays at 1.8 TB/s. The node network moves toward ConnectX-8.',
    related: ['h100-vs-b200', 'b200-vs-gb200-nvl72', 'b300-vs-vera-rubin', 'connectx-nics', 'hbm3e'],
    table: [
      { cols: ['Spec', 'B200 SXM', 'B300 SXM'] },
      { cols: ['Family', 'Blackwell', 'Blackwell Ultra'] },
      { cols: ['Memory per GPU', '180 GB HBM3e', '288 GB HBM3e'] },
      { cols: ['Memory bandwidth', 'Up to 8 TB/s', 'Up to 8 TB/s'] },
      { cols: ['8-GPU node memory', '1.44 TB', 'About 2.3 TB'] },
      { cols: ['NVLink', 'NVLink 5, 1.8 TB/s', 'NVLink 5, 1.8 TB/s'] },
      { cols: ['Typical NIC generation', 'ConnectX-7 class', 'ConnectX-8, 800 Gb/s class'] },
    ],
    sections: [
      { h: 'Memory is the headline', p: [
        'NVIDIA HGX tables list B200 at 180 GB HBM3e and B300 at 288 GB HBM3e. Bandwidth stays in the up-to-8 TB/s class. An 8-GPU node therefore grows from 1.44 TB to about 2.3 TB of GPU memory.',
        'That extra HBM helps large MoE experts and long KV caches stay on device. It does not by itself double NVLink bandwidth.',
      ] },
      { h: 'Network and baseboard', p: [
        'HGX B300 documentation points at ConnectX-8 SuperNICs and 800 Gb/s class east-west links. A B200 hall on 400 Gb/s InfiniBand or Ethernet may need a fabric refresh to feed B300.',
        'NVLink 5 and NVSwitch remain the scale-up path inside the 8-GPU node.',
      ] },
      { h: 'Who should wait', p: [
        'If the workload is already HBM-bound on B200 and the fabric can take 800 Gb/s NICs, B300 is the in-family step. If the hall is still on Hopper, skip straight to the platform that matches the power and cooling you can actually deliver.',
      ] },
    ],
    faqs: [
      { q: 'Is B300 a new NVLink generation?', a: 'No. HGX B300 still uses NVLink 5 at 1.8 TB/s per GPU. NVLink 6 arrives with Rubin.' },
      { q: 'Does B300 keep 8 GPUs per HGX node?', a: 'Yes. HGX B300 is an 8-GPU baseboard, same node shape as HGX B200.' },
      { q: 'What should inventory track?', a: 'Device memory, NIC firmware, and CUDA builds. Mixing B200 and B300 in one Slurm partition without labels will strand jobs.' },
    ],
    sources: [NV.b300, NV.hgx],
  }),

  cmp({
    slug: 'b200-vs-gb200-nvl72',
    title: 'B200 vs GB200 NVL72',
    navTitle: 'B200 vs GB200 NVL72',
    seoTitle: 'HGX B200 vs GB200 NVL72: 8-GPU node vs 72-GPU rack | ASG Academy',
    description: 'Compare an 8-GPU HGX B200 server with a GB200 NVL72 rack: NVLink domain size, Grace CPUs, liquid cooling, and scale-out networking.',
    lede: 'HGX B200 is an 8-GPU x86 server. GB200 NVL72 is a liquid-cooled rack with 72 Blackwell GPUs and 36 Grace CPUs in one NVLink domain.',
    related: ['gb200-nvl72', 'nvswitch', 'liquid-cooling-vs-air-cooling', 'rack-power-120kw-cdu', 'grace-cpu'],
    table: [
      { cols: ['Spec', 'HGX B200 node', 'GB200 NVL72'] },
      { cols: ['GPUs', '8 Blackwell', '72 Blackwell'] },
      { cols: ['CPUs', 'x86 host CPUs', '36 Grace CPUs'] },
      { cols: ['NVLink domain', '8 GPUs, 14.4 TB/s aggregate', '72 GPUs, 130 TB/s'] },
      { cols: ['GPU memory', '1.44 TB HBM3e', '13.4 TB HBM3e'] },
      { cols: ['Cooling', 'Often air-cooled chassis', 'Liquid-cooled rack'] },
      { cols: ['Scale-out', 'ConnectX per GPU', 'ConnectX and BlueField per tray'] },
    ],
    sections: [
      { h: 'Domain size is the product', p: [
        'On HGX B200, NVLink 5 and NVSwitch connect eight GPUs. Tensor parallel groups larger than eight leave the node and hit InfiniBand or Ethernet.',
        'GB200 NVL72 keeps 72 GPUs inside one NVLink domain at 130 TB/s. That is why trillion-parameter inference and wide MoE routing prefer the rack, not a pile of 8-GPU servers.',
      ] },
      { h: 'CPU and memory model', p: [
        'GB200 pairs one Grace CPU with two Blackwell GPUs on NVLink-C2C. Host memory is LPDDR5X on Grace, not a classic dual-socket x86 map.',
        'Operators coming from HGX need new firmware paths, new rack PDUs, and a liquid loop. The CUDA programming model stays familiar. The machine does not.',
      ] },
      { h: 'When 8-GPU nodes still win', p: [
        'Smaller inference fleets, mixed tenants, and halls without facility water still fit HGX B200. Buy NVL72 when the model wants a 72-GPU NVLink domain and the hall can feed a 120 kW class rack.',
      ] },
    ],
    faqs: [
      { q: 'Is GB200 NVL72 just nine HGX B200 servers?', a: 'No. The NVLink domain, Grace CPUs, liquid cooling, and rack power path are different. Scale-out networking is also designed as a rack, not as loose 8-GPU nodes.' },
      { q: 'How much HBM is in one NVL72?', a: 'NVIDIA lists 13.4 TB of HBM3e and 576 TB/s of GPU memory bandwidth for GB200 NVL72.' },
      { q: 'What cooling does NVL72 need?', a: 'NVIDIA describes GB200 NVL72 as a liquid-cooled rack-scale design. Plan CDUs, facility water, and leak detection with the rack vendor.' },
    ],
    sources: [NV.gb200, NV.hgx],
  }),

  cmp({
    slug: 'h200-vs-mi300x',
    title: 'H200 vs MI300X',
    navTitle: 'H200 vs MI300X',
    seoTitle: 'NVIDIA H200 vs AMD Instinct MI300X | ASG Academy',
    description: 'H200 vs MI300X: 141 GB HBM3e vs 192 GB HBM3, NVLink vs Infinity Fabric, CUDA vs ROCm, and 8-GPU platform shape.',
    lede: 'H200 and MI300X both target large-memory inference and training, but they sit on different software stacks and scale-up fabrics.',
    related: ['h100-vs-mi300x', 'mi300x-vs-mi325x', 'rocm', 'infinity-fabric', 'hbm3e'],
    table: [
      { cols: ['Spec', 'H200 SXM', 'MI300X'] },
      { cols: ['Vendor', 'NVIDIA', 'AMD'] },
      { cols: ['Memory', '141 GB HBM3e', '192 GB HBM3'] },
      { cols: ['Memory bandwidth', '4.8 TB/s', '5.3 TB/s'] },
      { cols: ['Board power', 'Up to 700 W', '750 W peak TBP'] },
      { cols: ['Scale-up', 'NVLink 4, 900 GB/s', 'Infinity Fabric, 128 GB/s per link'] },
      { cols: ['Software', 'CUDA, NCCL', 'ROCm, RCCL'] },
    ],
    sections: [
      { h: 'Memory vs ecosystem', p: [
        'MI300X carries 192 GB HBM3 at 5.3 TB/s and a 750 W peak board power. H200 carries 141 GB HBM3e at 4.8 TB/s and up to 700 W. On paper MI300X wins capacity. In production the stack decides more often than the datasheet.',
        'CUDA, NCCL, and NGC containers are the default path on H200. MI300X wants ROCm, RCCL, and a team that can debug HIP kernels.',
      ] },
      { h: '8-GPU platforms', p: [
        'HGX H200 uses NVSwitch for all-to-all NVLink. The MI300X platform places eight OAMs on a UBB with Infinity Fabric links at 128 GB/s bidirectional per link.',
        'Do not copy an NVIDIA rail-optimized NIC plan onto an Instinct platform without checking the AMD reference design.',
      ] },
      { h: 'Study note', p: [
        'NCA-AIIO stays on the NVIDIA stack. AMD Instinct learners should still know HBM, Infinity Fabric, and ROCm so they can compare offers without mixing the vocabularies.',
      ] },
    ],
    faqs: [
      { q: 'Can NCCL run on MI300X?', a: 'NVIDIA NCCL is for NVIDIA GPUs. AMD platforms use RCCL for collectives.' },
      { q: 'Which GPU has more memory?', a: 'MI300X has 192 GB. H200 SXM has 141 GB.' },
      { q: 'Are the 8-GPU servers interchangeable?', a: 'No. Baseboards, firmware, drivers, and fabrics differ. Treat them as separate fleets.' },
    ],
    sources: [NV.h200, NV.mi300x],
  }),

  cmp({
    slug: 'b200-vs-mi325x',
    title: 'B200 vs MI325X',
    navTitle: 'B200 vs MI325X',
    seoTitle: 'NVIDIA B200 vs AMD Instinct MI325X | ASG Academy',
    description: 'B200 vs MI325X comparison: 180 GB vs 256 GB HBM3e, NVLink 5 vs Infinity Fabric, CUDA vs ROCm, and 1,000 W class boards.',
    lede: 'Both parts sit near 1,000 W and use HBM3e. B200 brings NVLink 5 and CUDA. MI325X brings 256 GB of HBM and the ROCm stack.',
    related: ['h200-vs-mi300x', 'mi300x-vs-mi325x', 'b200-vs-b300', 'rocm', 'nvlink-5'],
    table: [
      { cols: ['Spec', 'B200 SXM', 'MI325X'] },
      { cols: ['Memory', '180 GB HBM3e', '256 GB HBM3E'] },
      { cols: ['Memory bandwidth', 'Up to about 8 TB/s', '6 TB/s'] },
      { cols: ['Power class', 'Up to 1,000 W', '1,000 W peak TBP'] },
      { cols: ['Scale-up', 'NVLink 5, 1.8 TB/s', 'Infinity Fabric, 128 GB/s links'] },
      { cols: ['8-GPU memory', '1.44 TB', '2.048 TB'] },
      { cols: ['Software', 'CUDA', 'ROCm'] },
    ],
    sections: [
      { h: 'Capacity vs bandwidth and fabric', p: [
        'MI325X lists 256 GB HBM3E at 6 TB/s. B200 lists 180 GB HBM3e at up to about 8 TB/s. If the model is capacity bound, MI325X holds more weights per GPU. If the kernel is bandwidth bound on NVIDIA libraries, B200 still has the higher HBM bandwidth.',
        'Scale-up is not close on paper. NVLink 5 is 1.8 TB/s per GPU. MI325X Infinity Fabric links are 128 GB/s each, with seven scale-up links on the OAM.',
      ] },
      { h: 'Cluster design', p: [
        'A B200 SuperPOD conversation starts with NVLink domains, NDR or XDR InfiniBand, or Spectrum-X. An MI325X conversation starts with the UBB platform, ROCm version, and the Ethernet or InfiniBand NICs AMD validated for that server.',
      ] },
    ],
    faqs: [
      { q: 'Which GPU has more HBM?', a: 'MI325X has 256 GB. B200 has 180 GB.' },
      { q: 'Which has faster GPU to GPU links?', a: 'B200 NVLink 5 is 1.8 TB/s per GPU. MI325X uses 128 GB/s Infinity Fabric links.' },
      { q: 'Can one Kubernetes cluster schedule both?', a: 'Yes, with separate node pools, device plugins, and container images. Do not share a single GPU operator config across CUDA and ROCm nodes.' },
    ],
    sources: [NV.hgx, NV.mi325x],
  }),

  cmp({
    slug: 'b300-vs-vera-rubin',
    title: 'B300 vs Vera Rubin',
    navTitle: 'B300 vs Vera Rubin',
    seoTitle: 'NVIDIA B300 vs Vera Rubin GPU platform | ASG Academy',
    description: 'B300 vs Vera Rubin: HBM3e vs HBM4, NVLink 5 vs NVLink 6, HGX 8-GPU nodes vs Vera Rubin NVL72, and what a hall must change.',
    lede: 'B300 is Blackwell Ultra on NVLink 5. Vera Rubin is the next platform: HBM4, NVLink 6, Vera CPUs, and a new NIC and switch generation.',
    related: ['b200-vs-b300', 'vera-rubin', 'nvlink-5', 'gb200-nvl72', 'connectx-nics'],
    table: [
      { cols: ['Spec', 'B300', 'Rubin GPU / Vera Rubin NVL72'] },
      { cols: ['Memory', '288 GB HBM3e', '288 GB HBM4 per GPU'] },
      { cols: ['NVLink', 'NVLink 5, 1.8 TB/s', 'NVLink 6, 3.6 TB/s'] },
      { cols: ['Scale-up shape', 'HGX 8-GPU or GB300 NVL72', 'Vera Rubin NVL72'] },
      { cols: ['CPU pairing', 'x86 on HGX, Grace on GB300', 'Vera CPU'] },
      { cols: ['NIC generation', 'ConnectX-8 class', 'ConnectX-9 class'] },
    ],
    sections: [
      { h: 'Same memory capacity, different memory generation', p: [
        'Public NVIDIA pages list B300 at 288 GB HBM3e and the Rubin GPU at up to 288 GB HBM4. Capacity can match. Bandwidth does not. NVIDIA describes Rubin HBM4 bandwidth as a large step up from Blackwell.',
        'NVLink also doubles, from 1.8 TB/s on NVLink 5 to 3.6 TB/s on NVLink 6.',
      ] },
      { h: 'Do not treat Rubin as a B300 BIOS update', p: [
        'Vera Rubin NVL72 uses 72 Rubin GPUs, 36 Vera CPUs, NVLink 6 switches, ConnectX-9, and BlueField-4. Power, cooling, and cable plant follow the Rubin rack design.',
        'If a hall is buying B300 in 2026, keep spare optics, CDUs, and firmware tracks separate from any Rubin pilot row.',
      ] },
    ],
    faqs: [
      { q: 'Is Rubin shipping as a drop-in HGX board?', a: 'NVIDIA also describes HGX Rubin NVL8, but the flagship rack is Vera Rubin NVL72. Confirm the SKU before you reuse a B300 chassis plan.' },
      { q: 'What NVLink generation is Rubin?', a: 'NVLink 6, listed at 3.6 TB/s per GPU.' },
      { q: 'Does B300 already use HBM4?', a: 'No. B300 is listed with HBM3e. HBM4 is the Rubin generation in NVIDIA public materials.' },
    ],
    sources: [NV.b300, NV.rubin],
  }),

  cmp({
    slug: 'h100-vs-mi300x',
    title: 'H100 vs MI300X',
    navTitle: 'H100 vs MI300X',
    seoTitle: 'NVIDIA H100 vs AMD Instinct MI300X | ASG Academy',
    description: 'H100 vs MI300X: 80 GB vs 192 GB memory, NVLink vs Infinity Fabric, CUDA vs ROCm, and what that means for inference fleets.',
    lede: 'H100 is the Hopper default in many NVIDIA halls. MI300X answers with 192 GB of HBM3. The comparison is as much about software as silicon.',
    related: ['h200-vs-mi300x', 'h100-vs-h200', 'rocm', 'infinity-fabric', 'nccl-allreduce'],
    table: [
      { cols: ['Spec', 'H100 SXM', 'MI300X'] },
      { cols: ['Memory', '80 GB HBM3', '192 GB HBM3'] },
      { cols: ['Memory bandwidth', '3.35 TB/s', '5.3 TB/s'] },
      { cols: ['Power', 'Up to 700 W', '750 W peak'] },
      { cols: ['Scale-up', 'NVLink 4 + NVSwitch', 'Infinity Fabric on UBB'] },
      { cols: ['Collectives', 'NCCL', 'RCCL'] },
    ],
    sections: [
      { h: 'Why MI300X shows up in H100 RFPs', p: [
        'A 70B class model that needs multi-GPU tensor parallel on H100 can sometimes sit on fewer MI300X devices because each GPU holds 192 GB. That only pays off if the serving stack is healthy on ROCm.',
        'H100 still wins when the team, the kernels, and the monitoring tools are already CUDA and DCGM.',
      ] },
      { h: 'Operations split', p: [
        'Keep driver, firmware, and exporter pipelines separate. DCGM is an NVIDIA tool. AMD fleets need their own telemetry path.',
      ] },
    ],
    faqs: [
      { q: 'Is MI300X faster than H100 on every model?', a: 'No. Memory capacity is higher. Achieved tokens per second depend on kernels, batch, and fabric.' },
      { q: 'Do both use HBM3?', a: 'H100 SXM uses HBM3. MI300X uses HBM3. H200 and MI325X move to HBM3e.' },
      { q: 'Which exam covers H100?', a: 'NCA-AIIO expects H100 memory, NVLink, and DGX 8-GPU facts. MI300X is outside that NVIDIA exam, but useful for mixed-vendor operators.' },
    ],
    sources: [NV.h100, NV.mi300x],
  }),

  cmp({
    slug: 'mi300x-vs-mi325x',
    title: 'MI300X vs MI325X',
    navTitle: 'MI300X vs MI325X',
    seoTitle: 'AMD Instinct MI300X vs MI325X | ASG Academy',
    description: 'MI300X vs MI325X: 192 GB HBM3 vs 256 GB HBM3E, 5.3 vs 6 TB/s, 750 W vs 1,000 W, same CDNA 3 platform shape.',
    lede: 'MI325X is the memory refresh of MI300X. Capacity, bandwidth, and board power rise. The UBB platform and ROCm stack stay in the same family.',
    related: ['h200-vs-mi300x', 'b200-vs-mi325x', 'rocm', 'infinity-fabric', 'hbm3e'],
    table: [
      { cols: ['Spec', 'MI300X', 'MI325X'] },
      { cols: ['Architecture', 'CDNA 3', 'CDNA 3'] },
      { cols: ['Memory', '192 GB HBM3', '256 GB HBM3E'] },
      { cols: ['Bandwidth', '5.3 TB/s', '6 TB/s'] },
      { cols: ['Peak board power', '750 W', '1,000 W'] },
      { cols: ['Infinity Fabric links', '7 x 128 GB/s scale-up', '7 x 128 GB/s scale-up'] },
      { cols: ['8-GPU platform memory', '1.5 TB', '2.048 TB'] },
    ],
    sections: [
      { h: 'Drop-in platform, hotter board', p: [
        'AMD describes the MI325X platform as a drop-in replacement for the MI300X platform on UBB 2.0. That helps mechanical reuse. It does not make 1,000 W boards free. Check PSU, inlet, and rack PDU headroom.',
      ] },
      { h: 'Who should refresh', p: [
        'If MI300X is already capacity bound on 192 GB, MI325X is the in-family step. If the limiter is ROCm kernel coverage or scale-out NICs, a memory refresh will not fix it.',
      ] },
    ],
    faqs: [
      { q: 'Is MI325X a new architecture?', a: 'No. AMD lists MI325X as CDNA 3, same family as MI300X, with HBM3E and higher power.' },
      { q: 'Does Infinity Fabric bandwidth change?', a: 'Public datasheets still list 128 GB/s per Infinity Fabric link.' },
      { q: 'Can I mix MI300X and MI325X in one 8-GPU UBB?', a: 'Treat the platform as a matched set. Mixing OAM SKUs inside one baseboard is not the supported story.' },
    ],
    sources: [NV.mi300x, NV.mi325x],
  }),

  cmp({
    slug: 'gb200-nvl72-vs-gb300-nvl72',
    title: 'GB200 NVL72 vs GB300 NVL72',
    navTitle: 'GB200 vs GB300 NVL72',
    seoTitle: 'GB200 NVL72 vs GB300 NVL72 rack comparison | ASG Academy',
    description: 'Compare GB200 NVL72 and GB300 NVL72: Blackwell vs Blackwell Ultra, liquid-cooled 72-GPU racks, and scale-out fabric options.',
    lede: 'Both are liquid-cooled 72-GPU NVLink racks with Grace CPUs. GB300 NVL72 moves the GPUs to Blackwell Ultra and raises the inference focus.',
    related: ['b200-vs-gb200-nvl72', 'b200-vs-b300', 'gb200-nvl72', 'vera-rubin', 'rack-power-120kw-cdu'],
    table: [
      { cols: ['Spec', 'GB200 NVL72', 'GB300 NVL72'] },
      { cols: ['GPUs', '72 Blackwell', '72 Blackwell Ultra'] },
      { cols: ['CPUs', '36 Grace', '36 Grace'] },
      { cols: ['Cooling', 'Liquid-cooled rack', 'Liquid-cooled rack'] },
      { cols: ['NVLink generation', 'NVLink 5', 'NVLink 5'] },
      { cols: ['Scale-out options', 'InfiniBand or Ethernet', 'Quantum-X800 or Spectrum-X'] },
    ],
    sections: [
      { h: 'Same rack idea, newer GPU', p: [
        'NVIDIA describes GB300 NVL72 as a fully liquid-cooled rack with 72 Blackwell Ultra GPUs and 36 Grace CPUs. The operational shape matches GB200 NVL72: one NVLink domain, facility water, and rack-scale power.',
        'The GPU memory step follows B300: more HBM per GPU than GB200. Confirm the exact rack datasheet for the order, because public pages emphasize platform role more than a single TDP number.',
      ] },
      { h: 'Hall reuse', p: [
        'A hall built for GB200 liquid cooling is the right starting point for GB300. Still re-check CDU capacity, busway, and NIC generation. ConnectX-8 and 800 Gb/s fabrics show up more often on Blackwell Ultra designs.',
      ] },
    ],
    faqs: [
      { q: 'Does GB300 NVL72 switch to Rubin?', a: 'No. GB300 is Blackwell Ultra. Rubin is the following platform with NVLink 6.' },
      { q: 'Is GB300 still 72 GPUs?', a: 'Yes. NVIDIA lists 72 Blackwell Ultra GPUs and 36 Grace CPUs.' },
      { q: 'Can GB200 and GB300 share one NVLink domain?', a: 'No. Each rack is its own NVLink domain. Cross-rack traffic uses the scale-out fabric.' },
    ],
    sources: [NV.gb200, NV.hgx],
  }),

  cmp({
    slug: 'nvlink-vs-infiniband-vs-rocev2',
    title: 'NVLink vs InfiniBand vs RoCEv2',
    navTitle: 'NVLink vs IB vs RoCE',
    seoTitle: 'NVLink vs InfiniBand vs RoCEv2 for GPU clusters | ASG Academy',
    description: 'When to use NVLink, InfiniBand NDR or XDR, and RoCEv2 or Spectrum-X. Scale-up vs scale-out, RDMA, and congestion control.',
    lede: 'NVLink is the scale-up fabric inside a node or NVL rack. InfiniBand and RoCEv2 carry scale-out traffic between nodes. They are not substitutes.',
    related: ['nvlink-5', 'infiniband-ndr', 'infiniband-xdr', 'spectrum-x', 'gpudirect-rdma', 'rail-optimized-fabric'],
    table: [
      { cols: ['Fabric', 'Role', 'Typical speed', 'Notes'] },
      { cols: ['NVLink 4 / 5 / 6', 'GPU to GPU scale-up', '900 GB/s to 3.6 TB/s per GPU', 'Needs NVSwitch beyond a pair'] },
      { cols: ['InfiniBand NDR', 'Scale-out RDMA', '400 Gb/s per port', 'Quantum-2, SHARP, UFM'] },
      { cols: ['InfiniBand XDR', 'Scale-out RDMA', '800 Gb/s per port', 'Quantum-X800, ConnectX-8'] },
      { cols: ['RoCEv2 / Spectrum-X', 'Ethernet RDMA', '400 to 800 Gb/s class', 'Needs lossless or AI-tuned Ethernet'] },
    ],
    sections: [
      { h: 'Scale-up first', p: [
        'Tensor parallel all-reduce inside an HGX node should stay on NVLink. Sending that traffic over the NIC wastes the fast path and loads the leaf switches.',
        'NVL72 extends the same idea to 72 GPUs. Cross-rack traffic still leaves through ConnectX adapters.',
      ] },
      { h: 'InfiniBand vs Ethernet', p: [
        'InfiniBand ships with credit-based flow control, adaptive routing, and SHARP in-network reductions. Many large training clusters still pick it for that reason.',
        'RoCEv2 runs RDMA on Ethernet. It works when PFC, ECN, and buffer design are correct. Spectrum-X is NVIDIA Ethernet built for AI, with SuperNICs and congestion control aimed at GPU collectives.',
      ] },
      { h: 'GPUDirect RDMA', p: [
        'Both InfiniBand and RoCE can use GPUDirect RDMA so the NIC reads GPU memory without a bounce through host DRAM. The fabric choice does not remove the need for a matching GPU, NIC, and PCIe or NVLink path.',
      ] },
    ],
    faqs: [
      { q: 'Can RoCE replace NVLink?', a: 'No. RoCE is a scale-out RDMA path. NVLink is the scale-up GPU fabric.' },
      { q: 'Is Spectrum-X the same as generic RoCE?', a: 'Spectrum-X uses Ethernet and RoCE, plus NVIDIA switches, SuperNICs, and congestion control tuned for AI.' },
      { q: 'What does NCA-AIIO expect?', a: 'Know that training clusters use NVLink inside the node and InfiniBand or Ethernet between nodes, and that NCCL can run over those paths.' },
    ],
    sources: [NV.ib, NV.sx, NV.h100],
  }),

  cmp({
    slug: 'liquid-cooling-vs-air-cooling',
    title: 'Liquid cooling vs air cooling',
    navTitle: 'Liquid vs air cooling',
    seoTitle: 'Liquid cooling vs air cooling for GPU racks | ASG Academy',
    description: 'Compare air cooling, rear-door heat exchangers, and direct-to-chip liquid for GPU racks from 40 kW to 120 kW class NVL72 halls.',
    lede: 'Air cooling still fits many 8-GPU servers. Direct-to-chip liquid becomes the default once rack density climbs toward 80 to 120 kW.',
    related: ['direct-to-chip-cooling', 'cdu', 'rack-power-120kw-cdu', 'rack-power-calculator', 'rear-door-heat-exchanger'],
    table: [
      { cols: ['Method', 'Typical rack density', 'Facility need'] },
      { cols: ['Room air / CRAH', 'Often up to about 20 to 40 kW', 'Raised floor or containment, high airflow'] },
      { cols: ['Rear-door heat exchanger', 'Mid density retrofit', 'Facility water to the rack door'] },
      { cols: ['Direct-to-chip liquid', '80 kW and above, NVL72 class', 'CDU, secondary loop, leak detection'] },
    ],
    sections: [
      { h: 'Heat still has to leave the building', p: [
        'Liquid cooling moves heat off the GPU with cold plates. A CDU then transfers that heat to facility water. The chiller or dry cooler plant still rejects the same kilowatts.',
        'Air cooling dumps heat into the hall air. Fans, containment, and CRAH units become the bottleneck as density rises.',
      ] },
      { h: 'Hybrid halls are normal', p: [
        'Even a direct-to-chip rack leaves some heat in DIMMs, NICs, and PSUs. Plan residual air cooling. Do not size the CDU for 100 percent of nameplate unless the vendor says the loop captures that share.',
      ] },
      { h: 'Use the calculator', p: [
        'The rack power calculator estimates liquid flow, CDU count, and leftover air load from rack count and kilowatts per rack.',
      ] },
    ],
    faqs: [
      { q: 'Is GB200 NVL72 air cooled?', a: 'No. NVIDIA describes GB200 NVL72 as a liquid-cooled rack-scale design.' },
      { q: 'Can HGX H100 stay on air?', a: 'Yes. Many HGX H100 and H200 servers ship as air-cooled chassis. Check the OEM thermal spec.' },
      { q: 'What is a CDU?', a: 'A coolant distribution unit isolates the rack loop from facility water and controls flow, temperature, and pressure.' },
    ],
    sources: [NV.gb200],
  }),
];
