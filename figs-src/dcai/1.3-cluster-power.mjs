// 1.3 · Sizing cluster power: 1,000 GPUs → 14 racks × 130 kW ≈ 1.8 MW, + network/storage, × PUE 1.2 ≈ 2.2–2.4 MW from the grid; and the long poles: grid connection and big equipment take years.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "dcai-1-3", topic: "1.3",
  title: L("Расчёт мощности кластера", "Sizing cluster power", "Cálculo de potencia del clúster"),
  cap: L("1000 GPU — это 14 стоек по ~130 кВт, около 1,8 МВт только на вычисления. Плюс сеть и хранилище, умножить на PUE — и с сети нужно ~2,2–2,4 МВт. GPU покупают за месяцы, а подключение к сети и крупное оборудование занимают годы.",
    "1,000 GPUs means 14 racks at ~130 kW, about 1.8 MW for compute alone. Add network and storage, multiply by PUE, and the grid must supply ~2.2–2.4 MW. GPUs are bought in months; the grid connection and big equipment take years.",
    "1000 GPU son 14 racks de ~130 kW, unos 1,8 MW solo de cómputo. Se suman red y almacenamiento, se multiplica por el PUE y la red debe dar ~2,2–2,4 MW. Las GPU se compran en meses; la conexión a la red y los equipos grandes tardan años."),
  nodes: [
    n("racks", "1.000 GPU|1000 GPU|14 rack|14 стоек|72|racks|стойк", L("1000 GPU → 14 стоек", "1,000 GPUs → 14 racks", "1000 GPU → 14 racks"), L("1000 / 72 ≈ 14; 14 × 130 кВт ≈ 1,8 МВт", "1,000 / 72 ≈ 14; 14 × 130 kW ≈ 1.8 MW", "1000 / 72 ≈ 14; 14 × 130 kW ≈ 1,8 MW")),
    n("extra", "network|сеть|red|storage|хранилищ|almacenamiento|management|управлен|5.10 ?%", L("Сеть и хранилище", "Network and storage", "Red y almacenamiento"), L("Ещё ~5–10 % к IT", "Another ~5–10% on top of IT", "Otro ~5–10 % sobre TI")),
    n("pue", "PUE|facility|объект|instalación|grid|сеть|2\\.2|2\\.4|MW|МВт", L("× PUE = с сети", "× PUE = from the grid", "× PUE = desde la red"), L("При PUE 1,2 — ~2,2–2,4 МВт", "At PUE 1.2: ~2.2–2.4 MW", "Con PUE 1,2: ~2,2–2,4 MW")),
    n("time", "years|годы|años|lead time|сроки|plazo|substation|подстанц|subestación|bridge|мост|puente", L("Сроки", "Lead times", "Plazos"), L("GPU — месяцы, сеть и подстанция — годы", "GPUs: months; grid and substation: years", "GPU: meses; red y subestación: años")),
  ],
  steps: [
    s("racks", [], "1000 GPU / 72 на стойку ≈ 14 стоек. 14 × 130 кВт ≈ 1,8 МВт только на вычислительные стойки.", "1,000 GPUs / 72 per rack ≈ 14 racks. 14 × 130 kW ≈ 1.8 MW for compute racks alone.", "1000 GPU / 72 por rack ≈ 14 racks. 14 × 130 kW ≈ 1,8 MW solo para los racks de cómputo."),
    s("extra", [], "Добавьте сеть, хранилище и управление — часто ещё ~5–10 %.", "Add network, storage and management: often another ~5–10%.", "Sume red, almacenamiento y gestión: a menudo otro ~5–10 %."),
    s("pue", ["grid"], "Мощность объекта = IT × PUE. При PUE 1,2 с сети нужно ~2,2–2,4 МВт. И наоборот: площадка на 20 МВт при PUE 1,25 даёт 16 МВт под IT, а «продаваемая» мощность обычно чуть меньше из-за запаса на жару и скачки.", "Facility power = IT × PUE. At PUE 1.2 the grid must supply ~2.2–2.4 MW. The other way round: a 20 MW site at PUE 1.25 gives 16 MW of IT, and sellable capacity is usually a bit less, with margin for heat waves and swings.", "Potencia de la instalación = TI × PUE. Con PUE 1,2 la red debe dar ~2,2–2,4 MW. Al revés: un sitio de 20 MW con PUE 1,25 da 16 MW de TI, y la capacidad vendible suele ser algo menor por el margen para olas de calor y picos."),
    s("time", [], "GPU покупают за месяцы, а подключение к сети, подстанция, трансформаторы, РУ и генераторы занимают годы. Поэтому AI-проекты начинают с площадки «с мощностью», заранее бронируют оборудование и всё чаще думают о своей генерации как временном «мосте».", "GPUs are bought in months; grid connection, substation, transformers, switchgear and generators take years. So AI projects start from a site with power, reserve equipment early and increasingly consider on-site generation as a temporary bridge.", "Las GPU se compran en meses; la conexión a la red, la subestación, los transformadores, las celdas y los generadores tardan años. Por eso los proyectos de IA empiezan por un sitio con potencia, reservan equipos pronto y consideran la generación propia como puente temporal."),
  ],
};
