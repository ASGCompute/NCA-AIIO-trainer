// 1.3 · Install and check: a compatibility matrix (GPU, distro, kernel), the user added to render and video groups, rocminfo and amd-smi checks, visible-device variables, and the "no matching code object" error from a wrong gfx target.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r1-3", topic: "1.3",
  title: L("Установка и окружение", "Install and environment", "Instalación y entorno"),
  cap: L("Сначала матрица совместимости, потом группы render и video, проверка через rocminfo и amd-smi, выбор видимых GPU и сборка под нужную gfx-архитектуру.", "First the compatibility matrix, then the render and video groups, checks with rocminfo and amd-smi, choosing visible GPUs and building for the right gfx target.", "Primero la matriz de compatibilidad, luego los grupos render y video, comprobación con rocminfo y amd-smi, elegir las GPU visibles y compilar para el gfx correcto."),
  nodes: [
    n("matrix", "compatibility|matrix|distro|kernel", L("Матрица совместимости", "Compatibility matrix", "Matriz de compatibilidad"), L("GPU · дистрибутив · ядро Linux", "GPU · distro · Linux kernel", "GPU · distribución · kernel de Linux")),
    n("groups", "render|video|group|permission", L("Группы render и video", "render and video groups", "Grupos render y video"), L("Доступ к /dev/kfd и /dev/dri", "Access to /dev/kfd and /dev/dri", "Acceso a /dev/kfd y /dev/dri")),
    n("check", "rocminfo|amd-smi", L("rocminfo и amd-smi", "rocminfo and amd-smi", "rocminfo y amd-smi"), L("Видны ли GPU и их состояние", "Are GPUs visible, and how are they", "¿Se ven las GPU y cómo están?")),
    n("vis", "HIP_VISIBLE_DEVICES|ROCR_VISIBLE_DEVICES", L("Видимые GPU", "Visible GPUs", "GPU visibles"), L("HIP_VISIBLE_DEVICES · ROCR_VISIBLE_DEVICES", "HIP_VISIBLE_DEVICES · ROCR_VISIBLE_DEVICES", "HIP_VISIBLE_DEVICES · ROCR_VISIBLE_DEVICES")),
    n("gfx", "gfx942|gfx950|code object", L("Цель gfx", "gfx target", "Objetivo gfx"), L("Не та цель → «No matching code object»", "Wrong target → \"No matching code object\"", "Objetivo erróneo → «No matching code object»")),
  ],
  steps: [
    s("matrix", [], "Прежде чем ставить ROCm, сверяют матрицу совместимости: модель GPU, дистрибутив и версию ядра Linux.", "Before installing ROCm, check the compatibility matrix: GPU model, distribution and Linux kernel version.", "Antes de instalar ROCm se revisa la matriz de compatibilidad: modelo de GPU, distribución y versión del kernel de Linux."),
    s("groups", ["dev"], "Пользователя добавляют в группы render и video, иначе программы не откроют /dev/kfd и /dev/dri.", "The user is added to the render and video groups; otherwise programs cannot open /dev/kfd and /dev/dri.", "Al usuario se le añade a los grupos render y video; si no, los programas no pueden abrir /dev/kfd y /dev/dri."),
    s("check", [], "rocminfo показывает агентов HSA и их gfx-архитектуру, amd-smi — температуру, память и загрузку GPU.", "rocminfo lists the HSA agents and their gfx target; amd-smi shows GPU temperature, memory and load.", "rocminfo lista los agentes HSA y su gfx; amd-smi muestra temperatura, memoria y carga de la GPU."),
    s("vis", [], "HIP_VISIBLE_DEVICES и ROCR_VISIBLE_DEVICES задают, какие GPU увидит программа. Так задачи делят сервер.", "HIP_VISIBLE_DEVICES and ROCR_VISIBLE_DEVICES set which GPUs a program sees. This is how jobs share a server.", "HIP_VISIBLE_DEVICES y ROCR_VISIBLE_DEVICES fijan qué GPU ve un programa. Así los trabajos comparten un servidor."),
    s("gfx", ["bad"], "Ошибка «No matching code object» значит, что бинарник собран не под ту архитектуру: например, нужен gfx942 для MI300X.", "The \"No matching code object\" error means the binary was built for the wrong target: for example, MI300X needs gfx942.", "El error «No matching code object» significa que el binario se compiló para otro objetivo: por ejemplo, la MI300X necesita gfx942."),
  ],
};
