// 5.2 · Partitions and GPU health: amd-smi reading power, partitions, firmware, ECC and topology; one GPU shown as SPX (one device) or CPX (8 devices by XCD) with HBM as NPS1 or NPS4; rising ECC errors leading to drain, RVS and replacement.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p5-2", topic: "5.2",
  title: L("Разделы и здоровье GPU", "Partitions and GPU health", "Particiones y salud de la GPU"),
  cap: L("amd-smi показывает мощность, разделы, прошивки и ECC. GPU можно разделить: SPX — одна GPU, CPX — восемь; память — NPS1 или NPS4. Рост ECC-ошибок — повод вывести узел.", "amd-smi shows power, partitions, firmware and ECC. A GPU can be split: SPX is one GPU, CPX is eight; memory is NPS1 or NPS4. Rising ECC errors are a reason to drain the node.", "amd-smi muestra potencia, particiones, firmware y ECC. Una GPU se puede dividir: SPX es una GPU, CPX son ocho; la memoria es NPS1 o NPS4. El aumento de errores ECC es motivo para retirar el nodo."),
  nodes: [
    n("smi", "amd-smi", L("amd-smi", "amd-smi", "amd-smi"), L("Мощность · разделы · прошивки · ECC · топология", "Power · partitions · firmware · ECC · topology", "Potencia · particiones · firmware · ECC · topología")),
    n("spx", "SPX|CPX|partition", L("SPX и CPX", "SPX and CPX", "SPX y CPX"), L("Одна GPU или 8 GPU по XCD", "One GPU or 8 GPUs by XCD", "Una GPU u 8 GPU por XCD")),
    n("nps", "NPS1|NPS4", L("NPS1 и NPS4", "NPS1 and NPS4", "NPS1 y NPS4"), L("HBM целиком или четырьмя частями", "HBM whole or in four parts", "HBM entera o en cuatro partes")),
    n("ecc", "ECC|drain|RVS", L("ECC-ошибки", "ECC errors", "Errores ECC"), L("Рост → drain → RVS → замена", "Rising → drain → RVS → replace", "Aumento → drain → RVS → reemplazo")),
  ],
  steps: [
    s("smi", [], "amd-smi — главный инструмент администратора: мощность, режимы разделения, версии прошивок, ECC и топология связей.", "amd-smi is the admin's main tool: power, partition modes, firmware versions, ECC and link topology.", "amd-smi es la herramienta principal del administrador: potencia, modos de partición, firmware, ECC y topología de enlaces."),
    s("spx", ["split"], "В режиме SPX карта — одна GPU. В CPX каждый XCD становится отдельной GPU, и карта видна как восемь.", "In SPX mode the card is one GPU. In CPX each XCD becomes its own GPU, and the card appears as eight.", "En modo SPX la tarjeta es una GPU. En CPX cada XCD se vuelve una GPU propia y la tarjeta aparece como ocho."),
    s("nps", [], "Память тоже делится: NPS1 — вся HBM общая, NPS4 — четыре части поближе к своим XCD.", "Memory splits too: NPS1 keeps all HBM shared, NPS4 gives four parts closer to their XCDs.", "La memoria también se divide: NPS1 deja toda la HBM compartida, NPS4 da cuatro partes más cerca de sus XCD."),
    s("ecc", ["drain"], "Если ECC-ошибок становится больше, узел выводят (drain), гоняют RVS и при необходимости меняют GPU.", "If ECC errors grow, the node is drained, RVS is run, and the GPU is replaced if needed.", "Si los errores ECC aumentan, se retira el nodo, se ejecuta RVS y se cambia la GPU si hace falta."),
  ],
};
