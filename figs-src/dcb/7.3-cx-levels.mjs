// 7.3 · Commissioning levels L1–L5 as a staircase: factory test, delivery check, installation check, functional test of each system, integrated systems test with load banks and a utility failure.
import { L, s } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "dcb-7-3", topic: "7.3",
  title: L("Пусконаладка: уровни L1–L5", "Commissioning levels L1–L5", "Puesta en marcha: niveles L1–L5"),
  cap: L("Каждая ступень — уровень проверки. От заводских испытаний (L1) до интегрированного теста всех систем под нагрузкой с отключением сети (L5).", "Each step is a level of testing, from factory tests (L1) to the integrated test of all systems under load with a utility failure (L5).", "Cada escalón es un nivel de prueba, desde las pruebas en fábrica (L1) hasta la prueba integrada de todos los sistemas con carga y corte de red (L5)."),
  nodes: [
    { id: "l1", kw: "L1|factory|FAT|завод|fábrica", name: L("L1: заводские испытания", "L1: factory tests", "L1: pruebas en fábrica"), read: L("FAT у производителя, при заказчике", "FAT at the maker, witnessed by the owner", "FAT en el fabricante, con el cliente presente") },
    { id: "l2", kw: "L2|delivery|поставк|entrega|receipt|приёмк", name: L("L2: приёмка поставки", "L2: delivery check", "L2: recepción"), read: L("Комплектность, повреждения, документы", "Completeness, damage, documents", "Integridad, daños, documentos") },
    { id: "l3", kw: "L3|installation|монтаж|instalación|pre.functional|start.up", name: L("L3: монтаж и пуск", "L3: installation and start-up", "L3: montaje y arranque"), read: L("Смонтировано по проекту, первый пуск", "Installed per design, first start", "Instalado según proyecto, primer arranque") },
    { id: "l4", kw: "L4|functional|функционал|funcional|FPT|each system|каждой систем", name: L("L4: функциональные тесты", "L4: functional tests", "L4: pruebas funcionales"), read: L("Каждая система отдельно во всех режимах", "Each system alone in every mode", "Cada sistema por separado en todos los modos") },
    { id: "l5", kw: "L5|IST|integrated|интегрир|integrada|load bank|нагрузочн|pull the plug", name: L("L5: IST", "L5: IST", "L5: IST"), read: L("Все системы вместе под нагрузкой, отключение сети", "All systems together under load, a utility failure", "Todos los sistemas juntos con carga y corte de red") },
  ],
  steps: [
    s("l1", ["l1"], "L1: оборудование испытывают на заводе (FAT) до отгрузки. Проблему дешевле найти там, чем на объекте.", "L1: equipment is tested at the factory (FAT) before shipping. A problem is cheaper to find there than on site.", "L1: los equipos se prueban en fábrica (FAT) antes del envío. Un problema es más barato allí que en obra."),
    s("l2", ["l2"], "L2: на площадке проверяют поставку — комплектность, повреждения при перевозке, паспорта.", "L2: on site, the delivery is checked for completeness, transport damage and documents.", "L2: en obra se revisa la entrega: integridad, daños del transporte y documentos."),
    s("l3", ["l3"], "L3: проверяют монтаж по проекту и делают первый пуск с наладчиками производителя.", "L3: installation is checked against the design and the first start is done with the vendor's engineers.", "L3: se revisa el montaje según el proyecto y se hace el primer arranque con el fabricante."),
    s("l4", ["l4"], "L4: каждую систему испытывают отдельно во всех режимах: ИБП, ДГУ, чиллеры, BMS.", "L4: each system is tested alone in every mode: UPS, gensets, chillers, BMS.", "L4: cada sistema se prueba solo en todos los modos: SAI, grupos, enfriadoras, BMS."),
    s("l5", ["l5"], "L5 — IST: нагрузочные модули греют зал как настоящие серверы, затем отключают сеть. Всё должно отработать вместе.", "L5, the IST: load banks heat the hall like real servers, then the utility is cut. Everything must work together.", "L5, la IST: los bancos de carga calientan la sala como servidores reales y luego se corta la red. Todo debe funcionar junto."),
  ],
};
