// ROCm Certified Professional (prep) videos: focused YouTube searches per topic (helpers YT, YTL, YTQ come from this file, as in videos.js).
const YT = (id, s) => 'https://www.youtube.com/watch?v=' + id + (s ? '&t=' + s + 's' : '');
const YTL = id => 'https://www.youtube.com/playlist?list=' + id;
const YTQ = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const VIDEOS = {
  courses: [],
  prep: [],
  domain: {},
  topic: {
    "1.1": { q: "all-reduce collective communication explained NCCL RCCL", v: [["amdmem", YT("bId8zw7eN-0"), "AMD Node Memory Model", "AMD", tr("лекция AMD")]] },
    "1.2": { q: "PyTorch FSDP explained ZeRO memory" },
    "1.3": { q: "tensor parallelism pipeline parallelism explained" },
    "1.4": { q: "large scale LLM training MI300X FP8" },
    "2.1": { q: "LLM inference TTFT TPOT latency metrics explained" },
    "2.2": { q: "PagedAttention KV cache explained vLLM" },
    "2.3": { q: "continuous batching chunked prefill explained" },
    "2.4": { q: "speculative decoding explained LLM" },
    "3.1": { q: "vLLM AMD MI300X ROCm serving" },
    "3.2": { q: "vLLM tensor parallel pipeline parallel serving" },
    "3.3": { q: "SGLang RadixAttention explained" },
    "3.4": { q: "LLM serving benchmark goodput vLLM benchmark" },
    "4.1": { q: "AI cluster networking scale-up scale-out RoCE" },
    "4.2": { q: "GPUDirect RDMA explained RoCE", v: [["amdmpi", YT("luV4j3dM_os"), "GPU Aware MPI with ROCm", "AMD", tr("лекция AMD")]] },
    "4.3": { q: "RCCL tests MI300X tuning TransferBench", v: [["amdaff", YT("L9rAgcO33NY"), "AFFINITY – Placement, Order, and Binding", "AMD", tr("лекция AMD")]] },
    "4.4": { q: "Slurm multi node PyTorch torchrun" },
    "5.1": { q: "AMD GPU Operator Kubernetes" },
    "5.2": { q: "AMD MI300X partition CPX SPX amd-smi" },
    "5.3": { q: "AMD Helios rack MI450" },
    "5.4": { q: "AMD Ryzen AI NPU developer" },
  },
};
