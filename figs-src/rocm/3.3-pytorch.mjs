// 3.3 · PyTorch on ROCm: a script using device "cuda" landing on an Instinct GPU through HIP, torch.version.hip, torch.compile generating Triton kernels through TorchInductor, and TunableOp choosing GEMMs.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r3-3", topic: "3.3",
  title: L("PyTorch на ROCm", "PyTorch on ROCm", "PyTorch en ROCm"),
  cap: L("В PyTorch на ROCm код не меняют: устройство по-прежнему «cuda». torch.compile генерирует ядра Triton, а TunableOp подбирает лучшие GEMM.", "PyTorch on ROCm needs no code changes: the device is still \"cuda\". torch.compile generates Triton kernels, and TunableOp picks the best GEMMs.", "PyTorch en ROCm no requiere cambios: el dispositivo sigue siendo «cuda». torch.compile genera kernels Triton y TunableOp elige los mejores GEMM."),
  nodes: [
    n("dev", "cuda|device|torch.cuda", L("Устройство «cuda»", "Device \"cuda\"", "Dispositivo «cuda»"), L("Тот же API torch.cuda на AMD", "Same torch.cuda API on AMD", "La misma API torch.cuda en AMD")),
    n("ver", "torch.version.hip|HIP", L("torch.version.hip", "torch.version.hip", "torch.version.hip"), L("Показывает, что сборка на HIP", "Shows the build uses HIP", "Muestra que la compilación usa HIP")),
    n("comp", "torch.compile|Inductor|Triton", L("torch.compile", "torch.compile", "torch.compile"), L("TorchInductor → ядра Triton", "TorchInductor → Triton kernels", "TorchInductor → kernels Triton")),
    n("tune", "TunableOp|PYTORCH_TUNABLEOP_ENABLED|GEMM", L("TunableOp", "TunableOp", "TunableOp"), L("PYTORCH_TUNABLEOP_ENABLED=1", "PYTORCH_TUNABLEOP_ENABLED=1", "PYTORCH_TUNABLEOP_ENABLED=1")),
  ],
  steps: [
    s("dev", ["run"], "Код PyTorch на ROCm тот же: tensor.to(\"cuda\") и torch.cuda работают, а под ними — HIP и GPU AMD.", "PyTorch code on ROCm stays the same: tensor.to(\"cuda\") and torch.cuda work, with HIP and an AMD GPU underneath.", "El código PyTorch en ROCm es el mismo: tensor.to(\"cuda\") y torch.cuda funcionan, con HIP y una GPU AMD debajo."),
    s("ver", [], "Как понять, что это сборка ROCm: torch.version.hip возвращает версию HIP, а torch.version.cuda — None.", "How to tell it is a ROCm build: torch.version.hip returns a HIP version, and torch.version.cuda is None.", "Cómo saber que es una compilación ROCm: torch.version.hip devuelve una versión de HIP y torch.version.cuda es None."),
    s("comp", ["gen"], "torch.compile передаёт граф в TorchInductor, который генерирует слитые ядра Triton под GPU AMD.", "torch.compile hands the graph to TorchInductor, which generates fused Triton kernels for the AMD GPU.", "torch.compile pasa el grafo a TorchInductor, que genera kernels Triton fusionados para la GPU AMD."),
    s("tune", ["pick"], "С PYTORCH_TUNABLEOP_ENABLED=1 PyTorch пробует варианты GEMM и запоминает самый быстрый.", "With PYTORCH_TUNABLEOP_ENABLED=1, PyTorch tries GEMM variants and remembers the fastest.", "Con PYTORCH_TUNABLEOP_ENABLED=1, PyTorch prueba variantes de GEMM y recuerda la más rápida."),
  ],
};
