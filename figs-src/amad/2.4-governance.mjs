// 2.4 · Governance, lineage and privacy: provenance stamps, a PII mask, a lineage chain from dataset versions to model versions, a bias scale, and a jurisdiction border.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a2-4", topic: "2.4",
  title: L("Управление данными, lineage и приватность", "Governance, lineage and privacy", "Gobierno, linaje y privacidad"),
  cap: L("Происхождение и лицензии записаны, PII замаскированы, lineage связывает версии данных с моделями, перекосы проверены, данные остаются в своей юрисдикции.", "Provenance and licenses are recorded, PII is masked, lineage ties data versions to models, bias is checked, and data stays in its jurisdiction.", "La procedencia y las licencias quedan registradas, la PII se enmascara, el linaje une versiones de datos y modelos, se revisa el sesgo y los datos quedan en su jurisdicción."),
  nodes: [
    n("prov", "provenance|license|checksum|происхожд|лиценз", L("Происхождение", "Provenance", "Procedencia"), L("Источник, лицензия, контрольные суммы", "Source, license, checksums", "Fuente, licencia, sumas de verificación")),
    n("pii", "PII|redact|mask|personal|minimi|маскир|персональ", L("PII и минимизация", "PII and minimization", "PII y minimización"), L("Найти и замаскировать · хранить только нужное", "Detect and mask · keep only what is needed", "Detectar y enmascarar · guardar solo lo necesario")),
    n("lineage", "lineage|versioning|which data trained|lineage|происхожден", L("Lineage и версии", "Lineage and versions", "Linaje y versiones"), L("Откуда данные и как менялись · версия датасета ↔ версия модели", "Where data came from and how it changed · dataset version ↔ model version", "De dónde vienen y cómo cambiaron · versión de datos ↔ versión del modelo")),
    n("bias", "bias|fair|underrepresent|смещ|предвзят", L("Справедливость", "Fairness", "Equidad"), L("Перекос в данных → несправедливая модель", "Skewed data → an unfair model", "Datos sesgados → un modelo injusto")),
    n("sov", "sovereign|jurisdiction|model risk|суверен|юрисдикц", L("Суверенитет и риски", "Sovereignty and risk", "Soberanía y riesgo"), L("Данные под законами своей страны · пересмотр рисков модели", "Data under its own country's laws · ongoing model risk review", "Datos bajo las leyes de su país · revisión continua del riesgo del modelo")),
  ],
  steps: [
    s("prov", [], "Происхождение (provenance): источник, лицензия и контрольные суммы доказывают, что данные лицензированы и не изменены.", "Provenance: source, license and checksums prove the data is licensed and unaltered.", "Procedencia: fuente, licencia y sumas de verificación prueban que los datos tienen licencia y no se alteraron."),
    s("pii", ["pii"], "Перед обучением PII (имена, телефоны, номера карт) находят и маскируют. Собирать и хранить стоит только нужные данные.", "Before training, PII (names, phone numbers, card numbers) is detected and masked. Collect and keep only the data the use case needs.", "Antes de entrenar, la PII (nombres, teléfonos, tarjetas) se detecta y se enmascara. Recoge y guarda solo los datos que el caso necesita."),
    s("lineage", ["lin"], "Lineage записывает, откуда пришли данные и как менялись. Версии датасетов, связанные с моделями, отвечают на вопрос «на чём обучена v7».", "Lineage records where the data came from and how it changed. Dataset versions tied to models answer \"what trained v7\".", "El linaje registra de dónde vienen los datos y cómo cambiaron. Las versiones de datasets ligadas a modelos responden «con qué se entrenó la v7»."),
    s("bias", [], "Перекос в данных (например, найм в основном из одной группы) ведёт к несправедливой модели: проверяйте bias.", "Skewed data (such as past hires mostly from one group) leads to an unfair model: check for bias.", "Unos datos sesgados (como contrataciones pasadas de un solo grupo) llevan a un modelo injusto: revisa el sesgo."),
    s("sov", [], "Суверенитет данных: данные остаются под законами своей юрисдикции. Управление рисками моделей постоянно пересматривает риски, ограничения и контроли.", "Data sovereignty: data stays under the laws of its jurisdiction. Model risk management keeps reviewing a model's risks, limits and controls.", "Soberanía de datos: los datos quedan bajo las leyes de su jurisdicción. La gestión de riesgos de modelos revisa de forma continua sus riesgos, límites y controles."),
  ],
};
