// DC-AI videos: focused YouTube searches per topic.
const YT = (id, s) => 'https://www.youtube.com/watch?v=' + id + (s ? '&t=' + s + 's' : '');
const YTL = id => 'https://www.youtube.com/playlist?list=' + id;
const YTQ = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const VIDEOS = {
  courses: [],
  prep: [],
  domain: {},
  topic: {
    "1.1": { q: "AI data center design density training cluster power" },
    "1.2": { q: "GB200 NVL72 rack explained liquid cooling" },
    "1.3": { q: "AI data center capacity planning megawatts GPUs" },
    "2.1": { q: "GB200 NVL72 power shelf busbar busway data center" },
    "2.2": { q: "NVIDIA 800 VDC architecture AI factory" },
    "2.3": { q: "AI training power fluctuations grid battery energy storage data center" },
    "3.1": { q: "direct to chip liquid cooling vs immersion data center" },
    "3.2": { q: "coolant distribution unit CDU explained" },
    "3.3": { q: "liquid cooling coolant PG25 filtration leak detection data center" },
    "3.4": { q: "dry cooler warm water cooling data center heat reuse" },
    "4.1": { q: "DGX SuperPOD GB200 scalable unit rail optimized network" },
    "4.2": { q: "AI cluster optics transceivers co-packaged optics power" },
    "5.1": { q: "AI data center floor loading overhead liquid piping" },
    "5.2": { q: "AI data hall layout liquid cooled racks CDU row" },
    "6.1": { q: "liquid cooling commissioning flushing load bank data center" },
    "6.2": { q: "liquid cooled data center operations monitoring" },
  },
};
