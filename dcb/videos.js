// DC-BUILD videos: focused YouTube searches per topic.
const YT = (id, s) => 'https://www.youtube.com/watch?v=' + id + (s ? '&t=' + s + 's' : '');
const YTL = id => 'https://www.youtube.com/playlist?list=' + id;
const YTQ = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const VIDEOS = {
  courses: [],
  prep: [],
  domain: {},
  topic: {
    "1.1": { q: "Uptime Institute Tier I II III IV explained data center" },
    "1.2": { q: "data center redundancy N+1 2N explained" },
    "1.3": { q: "data center availability MTBF MTTR outage causes" },
    "2.1": { q: "data center site selection criteria power fiber" },
    "2.2": { q: "data center building design floor loading raised floor vs slab" },
    "2.3": { q: "data center white space grey space meet me room" },
    "3.1": { q: "data center power distribution switchgear ATS STS busway" },
    "3.2": { q: "double conversion UPS explained lithium ion vs VRLA data center" },
    "3.3": { q: "data center generator ISO 8528 ratings fuel load bank" },
    "3.4": { q: "selective coordination arc flash data center grounding bonding" },
    "4.1": { q: "ASHRAE thermal guidelines data center inlet temperature" },
    "4.2": { q: "data center chiller plant CRAH free cooling economizer" },
    "4.3": { q: "hot aisle containment cold aisle containment airflow management" },
    "5.1": { q: "TIA-942 data center cabling topology MDA HDA EDA" },
    "5.2": { q: "OM4 OS2 MPO fiber data center explained" },
    "5.3": { q: "data center cable management labeling TIA-606" },
    "6.1": { q: "VESDA aspirating smoke detection data center" },
    "6.2": { q: "data center fire suppression inert gas pre-action sprinkler" },
    "6.3": { q: "data center physical security layers mantrap" },
    "7.1": { q: "data center construction project delivery design build long lead" },
    "7.2": { q: "prefabricated modular data center construction" },
    "7.3": { q: "data center commissioning levels L1 L5 integrated systems test" },
    "8.1": { q: "PUE WUE data center metrics explained" },
    "8.2": { q: "data center MOP SOP EOP maintenance DCIM" },
    "8.3": { q: "data center waste heat reuse district heating EU energy efficiency directive" },
  },
};
