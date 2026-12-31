// ROCm Certified Associate videos: official AMD YouTube channel.
const YT = (id, s) => 'https://www.youtube.com/watch?v=' + id + (s ? '&t=' + s + 's' : '');
const VIDEOS = {
  courses: [],
  prep: [],
  domain: {},
  topic: {
    "2.1": { v: [["amdarch", YT("uydsGeL7wKI"), "Introduction to the Architecture", "AMD", tr("лекция AMD")]] },
    "2.2": { v: [["amdmem", YT("bId8zw7eN-0"), "AMD Node Memory Model", "AMD", tr("лекция AMD")]] },
    "2.5": { v: [["amdaff", YT("L9rAgcO33NY"), "AFFINITY – Placement, Order, and Binding", "AMD", tr("лекция AMD")]] },
    "3.3": { v: [["amdml", YT("bpa-k5WIFT4"), "Introduction to ML Frameworks", "AMD", tr("лекция AMD")]] },
    "4.4": { v: [["amdport", YT("GaorvRq46CM"), "Porting Applications to HIP", "AMD", tr("лекция AMD")]] },
    "4.5": { v: [["amdgdb", YT("NbuyIMMH7VM"), "AMD Debugger: ROCgdb", "AMD", tr("лекция AMD")]] },
    "5.1": { v: [["amdroof", YT("c2IZD6vKgbc"), "Hierarchical Roofline on AMD Instinct MI200 GPUs", "AMD", tr("лекция AMD")]] },
    "5.4": { v: [["amdprof", YT("inPgd6NWra0"), "Introduction to Rocprof", "AMD", tr("лекция AMD")], ["amdopl", YT("RV_1au3Ye3U"), "Omniperf (rocprof-compute) Code Lab #1", "AMD", tr("лекция AMD")]] },
  },
};
