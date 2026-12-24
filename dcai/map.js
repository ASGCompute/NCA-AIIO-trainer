// DC-AI map: one building per domain, one object per topic. Illustrations come from mapart.js and dc/mapart-dc.js.
const ROOMS = [
  { d: "d1", name: tr("Расчётный отдел"), sub: tr("Нагрузка AI и плотность стоек") },
  { d: "d2", name: tr("Энергоблок"), sub: tr("Электропитание AI-фабрики") },
  { d: "d3", name: tr("Жидкостный контур"), sub: tr("Жидкостное охлаждение GPU") },
  { d: "d4", name: tr("Сетевой ряд"), sub: tr("Сетевая фабрика и кабели") },
  { d: "d5", name: tr("AI-зал"), sub: tr("Машинный зал для AI") },
  { d: "d6", name: tr("Пульт эксплуатации"), sub: tr("Пусконаладка и эксплуатация AI-зала") },
];
const OBJ = {
  "1.1": { k: "su", name: tr("Кластер обучения"), hw: "Lockstep · 130 kW", pf: 3, fact: tr("Все GPU работают синхронно: тепло и мощность скачут вместе.") },
  "1.2": { k: "nvl72", name: tr("Стойка NVL72"), hw: "72 GPU · MGX · 1.4 t", pf: 5, fact: tr("72 GPU, 18 вычислительных и 9 коммутаторных лотков, ~130 кВт.") },
  "1.3": { k: "plan", name: tr("Расчёт мощности"), hw: "IT × PUE", pf: 3, fact: tr("1 000 GPU ≈ 1,8 МВт IT; от сети = IT × PUE.") },
  "2.1": { k: "busway", name: tr("Шинопровод над рядом"), hw: "Tap-off · N+N", pf: 4, fact: tr("Отводы по 2 пути A/B, полки питания N+N в стойке.") },
  "2.2": { k: "switchgear", name: tr("Преобразователь 800 VDC"), hw: "13.8 kV → 800 VDC", pf: 4, fact: tr("Меньше меди и ступеней, но новые правила защиты от дуги.") },
  "2.3": { k: "bess", name: tr("Накопитель BESS"), hw: "Smoothing · Bridge", pf: 4, fact: tr("Сглаживает скачки обучения и помогает сети.") },
  "3.1": { k: "cooling", name: tr("Холодные пластины"), hw: "DLC · RDHx · Immersion", pf: 4, fact: tr("DLC снимает ~85–90 % тепла, остальное — воздух.") },
  "3.2": { k: "cdu", name: tr("CDU"), hw: "1.5 L/min/kW · 45 °C", pf: 5, fact: tr("Теплообменник и насосы между стойками и водой здания.") },
  "3.3": { k: "gauge", name: tr("Качество теплоносителя"), hw: "PG25 · 25–50 µm", pf: 3, fact: tr("Фильтры, химия и датчики протечек.") },
  "3.4": { k: "drycooler", name: tr("Сухие охладители"), hw: "W45 · WUE ≈ 0", pf: 4, fact: tr("Тёплая вода отдаёт тепло воздуху без испарения.") },
  "4.1": { k: "spine", name: tr("Фабрика scale-out"), hw: "Rail-optimized · SU", pf: 4, fact: tr("NVLink внутри стойки, InfiniBand/Ethernet между ними.") },
  "4.2": { k: "patch", name: tr("Оптические трассы"), hw: "AOC · MPO · CPO", pf: 3, fact: tr("Тысячи трансиверов: короче кабели, меньше ватт.") },
  "5.1": { k: "crane", name: tr("Усиленное перекрытие"), hw: "1.4 t · Overhead pipes", pf: 3, fact: tr("Вес, трубы над рядами, отдельно от электрики.") },
  "5.2": { k: "aisle", name: tr("Ряд AI-зала"), hw: "GPU · CDU · Network", pf: 4, fact: tr("GPU-стойки, CDU и сетевые стойки в одном ряду.") },
  "6.1": { k: "loadbank", name: tr("Жидкостные нагрузочные модули"), hw: "Flush · Burn-in", pf: 4, fact: tr("Промывка, опрессовка, тест на проектной нагрузке.") },
  "6.2": { k: "dcgm", name: tr("Телеметрия контура"), hw: "ΔT · Flow · Power cap", pf: 3, fact: tr("BMS + DCGM в одном DCIM: тревога до аварии.") },
};
