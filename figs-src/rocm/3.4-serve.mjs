// 3.4 · Inference and other frameworks: vLLM and SGLang servers from rocm images answering chat requests on Instinct GPUs, with TensorFlow, JAX and ONNX Runtime also on ROCm.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r3-4", topic: "3.4",
  title: L("Инференс и другие фреймворки", "Inference and other frameworks", "Inferencia y otros frameworks"),
  cap: L("LLM на ROCm обслуживают vLLM и SGLang из готовых образов rocm/*. TensorFlow, JAX и ONNX Runtime тоже работают на ROCm.", "LLMs on ROCm are served by vLLM and SGLang from ready rocm/* images. TensorFlow, JAX and ONNX Runtime also run on ROCm.", "Los LLM en ROCm se sirven con vLLM y SGLang desde imágenes rocm/* listas. TensorFlow, JAX y ONNX Runtime también funcionan en ROCm."),
  nodes: [
    n("vllm", "vLLM", L("vLLM", "vLLM", "vLLM"), L("Сервер LLM · образ rocm/vllm", "LLM server · rocm/vllm image", "Servidor LLM · imagen rocm/vllm")),
    n("sglang", "SGLang", L("SGLang", "SGLang", "SGLang"), L("Сервер LLM с быстрым планировщиком", "LLM server with a fast scheduler", "Servidor LLM con planificador rápido")),
    n("api", "API|OpenAI|request", L("API", "API", "API"), L("OpenAI-совместимые запросы", "OpenAI-compatible requests", "Peticiones compatibles con OpenAI")),
    n("other", "TensorFlow|JAX|ONNX Runtime", L("Другие фреймворки", "Other frameworks", "Otros frameworks"), L("TensorFlow · JAX · ONNX Runtime", "TensorFlow · JAX · ONNX Runtime", "TensorFlow · JAX · ONNX Runtime")),
  ],
  steps: [
    s("vllm", ["tok"], "vLLM — популярный сервер LLM. Для AMD есть готовый образ rocm/vllm, который запускается одной командой.", "vLLM is a popular LLM server. AMD has a ready rocm/vllm image that starts with one command.", "vLLM es un servidor de LLM popular. AMD tiene una imagen rocm/vllm lista que arranca con un comando."),
    s("sglang", [], "SGLang — другой сервер LLM, сильный в планировании запросов и повторном использовании префиксов.", "SGLang is another LLM server, strong at scheduling requests and reusing prefixes.", "SGLang es otro servidor de LLM, fuerte en planificar peticiones y reutilizar prefijos."),
    s("api", ["req"], "Оба сервера принимают OpenAI-совместимые запросы, так что приложение не знает, на каком GPU работает модель.", "Both servers accept OpenAI-compatible requests, so the app does not care which GPU runs the model.", "Ambos servidores aceptan peticiones compatibles con OpenAI, así que la app no depende de qué GPU ejecuta el modelo."),
    s("other", [], "Кроме PyTorch, на ROCm работают TensorFlow, JAX и ONNX Runtime.", "Besides PyTorch, TensorFlow, JAX and ONNX Runtime run on ROCm.", "Además de PyTorch, en ROCm funcionan TensorFlow, JAX y ONNX Runtime."),
  ],
};
