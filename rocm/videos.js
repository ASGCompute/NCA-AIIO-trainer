// ROCm Certified Associate videos: focused YouTube searches per topic (helpers YT, YTL, YTQ come from this file, as in videos.js).
const YT = (id, s) => 'https://www.youtube.com/watch?v=' + id + (s ? '&t=' + s + 's' : '');
const YTL = id => 'https://www.youtube.com/playlist?list=' + id;
const YTQ = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const VIDEOS = {
  courses: [],
  prep: [],
  domain: {},
  topic: {
    "1.1": { q: "GPU vs CPU parallel computing explained SIMT" },
    "1.2": { q: "AMD ROCm software stack explained HIP" },
    "1.3": { q: "install ROCm Ubuntu rocminfo amd-smi" },
    "1.4": { q: "ROCm docker container PyTorch /dev/kfd" },
    "2.1": { q: "AMD CDNA compute unit wavefront explained", v: [["amdarch", YT("uydsGeL7wKI"), "Introduction to the Architecture", "AMD", tr("лекция AMD")]] },
    "2.2": { q: "AMD MI300X memory hierarchy Infinity Cache HBM3", v: [["amdmem", YT("bId8zw7eN-0"), "AMD Node Memory Model", "AMD", tr("лекция AMD")]] },
    "2.3": { q: "AMD Instinct MI300X chiplet architecture XCD" },
    "2.4": { q: "AMD MI355X CDNA 4 MXFP4 matrix cores" },
    "2.5": { q: "AMD Instinct MI300X platform Infinity Fabric 8 GPU", v: [["amdaff", YT("L9rAgcO33NY"), "AFFINITY – Placement, Order, and Binding", "AMD", tr("лекция AMD")]] },
    "3.1": { q: "rocBLAS hipBLASLt tutorial" },
    "3.2": { q: "MIOpen MIGraphX Composable Kernel ROCm" },
    "3.3": { q: "PyTorch on ROCm AMD GPU tutorial", v: [["amdml", YT("bpa-k5WIFT4"), "Introduction to ML Frameworks", "AMD", tr("лекция AMD")]] },
    "3.4": { q: "vLLM on AMD MI300X ROCm" },
    "4.1": { q: "HIP programming tutorial kernel launch" },
    "4.2": { q: "HIP memory management hipMalloc hipMemcpy pinned memory" },
    "4.3": { q: "HIP streams events asynchronous" },
    "4.4": { q: "hipify CUDA to HIP porting tutorial", v: [["amdport", YT("GaorvRq46CM"), "Porting Applications to HIP", "AMD", tr("лекция AMD")]] },
    "4.5": { q: "hipcc offload-arch CMake HIP rocgdb", v: [["amdgdb", YT("NbuyIMMH7VM"), "AMD Debugger: ROCgdb", "AMD", tr("лекция AMD")]] },
    "5.1": { q: "roofline model arithmetic intensity explained GPU", v: [["amdroof", YT("c2IZD6vKgbc"), "Hierarchical Roofline on AMD Instinct MI200 GPUs", "AMD", tr("лекция AMD")]] },
    "5.2": { q: "GPU memory coalescing shared memory bank conflicts" },
    "5.3": { q: "GPU occupancy registers explained AMD" },
    "5.4": { q: "rocprofv3 rocprof-compute omniperf tutorial", v: [["amdprof", YT("inPgd6NWra0"), "Introduction to Rocprof", "AMD", tr("лекция AMD")], ["amdopl", YT("RV_1au3Ye3U"), "Omniperf (rocprof-compute) Code Lab #1", "AMD", tr("лекция AMD")]] },
    "5.5": { q: "PyTorch ROCm performance tuning TunableOp" },
  },
};
