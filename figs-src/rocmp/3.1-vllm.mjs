// 3.1 · vLLM on Instinct: the rocm/vllm container on an 8-GPU server, AITER fast kernels switched on by VLLM_ROCM_USE_AITER=1, HBM split by --gpu-memory-utilization between weights and KV cache, and HIP graphs replaying decode steps.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p3-1", topic: "3.1",
  title: L("vLLM на ROCm", "vLLM on ROCm", "vLLM en ROCm"),
  cap: L("vLLM на Instinct запускают из образа rocm/vllm. AITER даёт быстрые ядра, --gpu-memory-utilization делит HBM между весами и KV-кэшем, HIP graphs ускоряют шаги decode.", "vLLM on Instinct runs from the rocm/vllm image. AITER provides fast kernels, --gpu-memory-utilization splits HBM between weights and KV cache, and HIP graphs speed up decode steps.", "vLLM en Instinct se lanza desde la imagen rocm/vllm. AITER da kernels rápidos, --gpu-memory-utilization reparte la HBM entre pesos y caché KV, y los HIP graphs aceleran los pasos de decode."),
  nodes: [
    n("img", "rocm/vllm|image|container", L("Образ rocm/vllm", "rocm/vllm image", "Imagen rocm/vllm"), L("Официальный, уже собранный", "Official and prebuilt", "Oficial y ya compilada")),
    n("aiter", "AITER|VLLM_ROCM_USE_AITER", L("AITER", "AITER", "AITER"), L("VLLM_ROCM_USE_AITER=1 · быстрые ядра", "VLLM_ROCM_USE_AITER=1 · fast kernels", "VLLM_ROCM_USE_AITER=1 · kernels rápidos")),
    n("util", "gpu-memory-utilization|KV cache", L("Доля HBM", "HBM share", "Parte de la HBM"), L("--gpu-memory-utilization 0.9", "--gpu-memory-utilization 0.9", "--gpu-memory-utilization 0.9")),
    n("graph", "HIP graphs|launch overhead", L("HIP graphs", "HIP graphs", "HIP graphs"), L("Меньше накладных расходов на decode", "Less overhead per decode step", "Menos sobrecarga por paso de decode")),
  ],
  steps: [
    s("img", ["pull"], "Проще всего начать с официального образа rocm/vllm: всё уже собрано под ROCm.", "The easiest start is the official rocm/vllm image: everything is already built for ROCm.", "Lo más fácil es empezar con la imagen oficial rocm/vllm: todo está ya compilado para ROCm."),
    s("aiter", ["fast"], "VLLM_ROCM_USE_AITER=1 включает ядра AITER — оптимизированные под Instinct операторы внимания и GEMM.", "VLLM_ROCM_USE_AITER=1 turns on AITER kernels — attention and GEMM operators tuned for Instinct.", "VLLM_ROCM_USE_AITER=1 activa los kernels AITER: operadores de atención y GEMM optimizados para Instinct."),
    s("util", [], "--gpu-memory-utilization 0.9 отдаёт 90 % HBM vLLM: сначала веса, остальное — под KV-кэш.", "--gpu-memory-utilization 0.9 gives vLLM 90% of HBM: weights first, the rest for the KV cache.", "--gpu-memory-utilization 0.9 da a vLLM el 90 % de la HBM: primero los pesos, el resto para la caché KV."),
    s("graph", ["replay"], "HIP graphs записывают шаг decode один раз и проигрывают его, убирая накладные расходы на запуск ядер.", "HIP graphs record a decode step once and replay it, removing kernel launch overhead.", "Los HIP graphs graban un paso de decode una vez y lo reproducen, quitando la sobrecarga de lanzar kernels."),
  ],
};
