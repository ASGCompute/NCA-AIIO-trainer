
# GPUDirect RDMA

**Short answer:** GPUDirect RDMA, often searched as "GPU Direct RDMA", lets a network adapter or another PCIe device read and write GPU memory directly over PCI Express. Data does not pass through a bounce buffer in host memory or through the CPU, which lowers latency and CPU load for multi-node GPU communication and for storage paths that feed GPUs.

## What is GPUDirect RDMA?

GPUDirect RDMA is a technology introduced with Kepler-class GPUs and CUDA 5.0. It creates a direct path for data exchange between the GPU and a third-party peer device using standard PCI Express features. Typical peer devices are network interfaces, storage adapters and video acquisition devices ([NVIDIA GPUDirect RDMA documentation, release 13.5](https://docs.nvidia.com/cuda/gpudirect-rdma)). The network peers can be NVIDIA ConnectX SmartNICs or BlueField DPUs ([NVIDIA GPU Operator documentation](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-rdma.html)).

RDMA (remote direct memory access) lets one machine's adapter read or write another machine's memory without the remote CPU on every transfer. GPUDirect RDMA makes that memory GPU memory.

## How GPUDirect RDMA works

Without GPUDirect RDMA, data arriving from the network for a GPU is typically placed in host memory first and then copied to the GPU, which uses host memory bandwidth and CPU time.

With GPUDirect RDMA:

1. The application or communication library registers a region of GPU memory with the RDMA device.
2. The NVIDIA kernel driver provides the address mapping that lets the peer device reach that GPU memory through PCI Express BAR regions ([NVIDIA GPUDirect RDMA documentation](https://docs.nvidia.com/cuda/gpudirect-rdma)).
3. The network adapter moves data directly between the network and GPU memory over PCIe.

Registration can use DMA-BUF in the Linux kernel or the legacy `nvidia-peermem` kernel module. NVIDIA recommends DMA-BUF when it is supported. NCCL supports DMA-BUF and uses it by default when the kernel, GPU driver and network driver support it ([NVIDIA GPU Operator documentation](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-rdma.html)).

## Requirements and limits

The GPU and the peer device must share the same upstream PCI Express root complex; some limits depend on the platform and may be lifted in newer products. GPUDirect RDMA also relies on physical addresses looking the same to the different PCI devices, so it does not work with IOMMUs that translate addresses in any way other than 1:1; the IOMMU must be disabled or set to pass-through ([NVIDIA GPUDirect RDMA documentation](https://docs.nvidia.com/cuda/gpudirect-rdma)).

| Requirement | DMA-BUF | Legacy nvidia-peermem |
|---|---|---|
| GPU driver | Open kernel module driver | Any supported driver |
| CUDA in the workload | CUDA 11.7 or later | A CUDA version supported by the driver and workload |
| GPU | Turing data center, Quadro RTX and RTX GPUs or newer | All data center, Quadro RTX and RTX GPUs or newer |
| Network drivers | MLNX_OFED or DOCA-OFED optional | MLNX_OFED or DOCA-OFED required |
| Linux kernel | 5.12 or later | No minimum version |

Source: [NVIDIA GPU Operator documentation](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-rdma.html).

Topology matters as much as software. A NIC attached through the wrong CPU root complex adds latency and can disable the fast path, which is why rail-optimized designs place each GPU close to its own NIC.

## Why GPUDirect RDMA matters in a GPU cluster

- **Multi-node training.** Distributed training exchanges gradients on every step. When traffic crosses nodes over InfiniBand or RoCEv2, GPUDirect RDMA lets the NIC move that data straight to and from GPU memory.
- **Lower CPU load.** Avoiding the bounce buffer reduces CPU utilization and host memory traffic.
- **Storage feeding GPUs.** GPUDirect Storage (GDS) provides a direct data path between local or remote storage, such as NVMe, NVMe over Fabrics or NFS, and GPU memory ([NVIDIA GPU Operator documentation](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-rdma.html)).

## GPUDirect RDMA vs NVLink vs GPUDirect Storage

| Technology | What it connects | Path |
|---|---|---|
| GPUDirect RDMA | A GPU and a PCIe peer device, such as a NIC | PCI Express |
| NVLink | GPUs with each other, inside a node or an NVL rack domain | NVLink links and NVSwitch |
| GPUDirect Storage | Storage and GPU memory | Direct DMA; remote storage over an RDMA-capable network |

## FAQ

### What is GPU Direct RDMA?
GPU Direct RDMA, written GPUDirect RDMA, is an NVIDIA technology that lets a network adapter or another PCIe peer device read and write GPU memory directly, without a bounce buffer in host memory.

### Is GPUDirect the same as NVLink?
No. GPUDirect RDMA is a path between a peer device such as a NIC and GPU memory over PCI Express. NVLink connects GPUs to each other inside a node or an NVL rack domain.

### What is the difference between GPUDirect RDMA and GPUDirect Storage?
GPUDirect RDMA is the direct path between a GPU and a peer device such as a network adapter. GPUDirect Storage uses direct DMA between storage and GPU memory, and for remote storage it runs over an RDMA-capable network.

### Do I need nvidia-peermem for GPUDirect RDMA?
Not necessarily. GPU memory can be registered through DMA-BUF or through the legacy `nvidia-peermem` module. NVIDIA recommends DMA-BUF when it is supported; it needs an open kernel module driver, CUDA 11.7 or later in the workload, and Linux kernel 5.12 or later.

### Why does PCIe topology matter for GPUDirect RDMA?
The GPU and the peer device must share the same upstream PCI Express root complex. A NIC on a different root complex adds latency and can prevent the direct path from being used.

### Does ROCm have a similar idea?
AMD platforms also use peer DMA from NICs to GPU memory. The Linux and driver names differ from NVIDIA GPUDirect.

## Sources

- NVIDIA, GPUDirect RDMA documentation, release 13.5: https://docs.nvidia.com/cuda/gpudirect-rdma
- NVIDIA GPU Operator documentation, "GPUDirect RDMA and GPUDirect Storage": https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-rdma.html

Opened on 2027-01-01. Figures are planning references from public vendor documentation. Confirm driver, firmware and platform support for your systems.
