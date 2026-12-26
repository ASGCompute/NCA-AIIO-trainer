// 5.3 · Occupancy and launch size: a CU with slots for wavefronts, limited by VGPRs, SGPRs and LDS (three gauges); many workgroups spread over 304 CUs grouped into XCDs, each with its own L2.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r5-3", topic: "5.3",
  title: L("Occupancy и размер запуска", "Occupancy and launch size", "Occupancy y tamaño de lanzamiento"),
  cap: L("Occupancy — сколько wavefront одновременно живёт на CU. Её ограничивают регистры и LDS; высокая occupancy не цель сама по себе, а запуск должен загрузить все CU.", "Occupancy is how many wavefronts live on a CU at once. Registers and LDS limit it; high occupancy is not a goal in itself, and the launch must fill every CU.", "La occupancy es cuántos wavefronts viven a la vez en una CU. La limitan los registros y la LDS; una occupancy alta no es un fin en sí, y el lanzamiento debe llenar todas las CU."),
  nodes: [
    n("slots", "occupancy|wavefront|slot", L("Слоты CU", "CU slots", "Ranuras de la CU"), L("Сколько wavefront живёт одновременно", "How many wavefronts live at once", "Cuántos wavefronts viven a la vez")),
    n("vgpr", "VGPR|SGPR|register", L("Регистры", "Registers", "Registros"), L("Больше VGPR на поток → меньше wavefront", "More VGPRs per thread → fewer wavefronts", "Más VGPR por hilo → menos wavefronts")),
    n("lds", "LDS|shared", L("LDS", "LDS", "LDS"), L("Большой тайл в LDS → меньше блоков на CU", "A big LDS tile → fewer blocks per CU", "Un tile grande en LDS → menos bloques por CU")),
    n("grid", "304|CU|workgroups|launch", L("Размер запуска", "Launch size", "Tamaño del lanzamiento"), L("Несколько workgroup на каждый из 304 CU", "Several workgroups for each of 304 CUs", "Varios workgroups para cada una de las 304 CU")),
    n("xcd", "XCD|L2", L("XCD и L2", "XCDs and L2", "XCD y L2"), L("У каждого XCD свой L2", "Each XCD has its own L2", "Cada XCD tiene su propia L2")),
  ],
  steps: [
    s("slots", ["fill"], "На CU одновременно живут несколько wavefront. Пока один ждёт память, другой считает — так скрывается задержка.", "Several wavefronts live on a CU at once. While one waits for memory, another computes — that hides latency.", "En una CU viven varios wavefronts a la vez. Mientras uno espera a la memoria, otro calcula: así se oculta la latencia."),
    s("vgpr", [], "Если ядру нужно много VGPR на поток, на CU помещается меньше wavefront. Высокая occupancy не самоцель, но слишком низкая вредит.", "If a kernel needs many VGPRs per thread, fewer wavefronts fit on a CU. High occupancy is not the goal, but too low hurts.", "Si un kernel necesita muchos VGPR por hilo, caben menos wavefronts en la CU. La occupancy alta no es el objetivo, pero demasiado baja perjudica."),
    s("lds", [], "То же с LDS: большой тайл на блок означает меньше блоков на CU одновременно.", "The same goes for LDS: a big tile per block means fewer blocks on a CU at once.", "Lo mismo con la LDS: un tile grande por bloque significa menos bloques a la vez en una CU."),
    s("grid", ["spread"], "Запуск должен дать работу всем CU: у MI300X их 304, и на каждый нужно несколько workgroup.", "A launch must give work to every CU: MI300X has 304, and each needs several workgroups.", "Un lanzamiento debe dar trabajo a todas las CU: la MI300X tiene 304, y cada una necesita varios workgroups."),
    s("xcd", [], "CU сгруппированы по XCD, и у каждого XCD свой L2. Соседние блоки на разных XCD не делят кэш.", "CUs are grouped into XCDs, and each XCD has its own L2. Neighboring blocks on different XCDs do not share cache.", "Las CU se agrupan en XCD, y cada XCD tiene su L2. Bloques vecinos en XCD distintos no comparten caché."),
  ],
};
