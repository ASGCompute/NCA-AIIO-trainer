// ROCm Certified Professional (prep) videos: official AMD YouTube channel.
const YT = (id, s) => 'https://www.youtube.com/watch?v=' + id + (s ? '&t=' + s + 's' : '');
const VIDEOS = {
  courses: [],
  prep: [],
  domain: {},
  topic: {
    "1.1": { v: [["amdmem", YT("bId8zw7eN-0"), "AMD Node Memory Model", "AMD", tr("лекция AMD")]] },
    "4.2": { v: [["amdmpi", YT("luV4j3dM_os"), "GPU Aware MPI with ROCm", "AMD", tr("лекция AMD")]] },
    "4.3": { v: [["amdaff", YT("L9rAgcO33NY"), "AFFINITY – Placement, Order, and Binding", "AMD", tr("лекция AMD")]] },
  },
};
