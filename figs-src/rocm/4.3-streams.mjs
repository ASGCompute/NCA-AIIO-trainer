// 4.3 · Streams, events and errors: two streams as conveyor belts where copies overlap with kernels, hipEvent markers timing the GPU, and an error checker catching a failed call with HIP_CHECK and hipGetLastError.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r4-3", topic: "4.3",
  title: L("Потоки, события и ошибки", "Streams, events and errors", "Streams, eventos y errores"),
  cap: L("Stream — очередь операций по порядку. Два stream позволяют копиям и ядрам идти одновременно; hipEvent меряет время на GPU, а HIP_CHECK ловит ошибки.", "A stream is an in-order queue of operations. Two streams let copies and kernels overlap; hipEvent times work on the GPU, and HIP_CHECK catches errors.", "Un stream es una cola ordenada de operaciones. Dos streams permiten solapar copias y kernels; hipEvent mide el tiempo en la GPU y HIP_CHECK detecta errores."),
  nodes: [
    n("stream", "stream|hipStream", L("Stream", "Stream", "Stream"), L("Очередь операций по порядку", "In-order queue of operations", "Cola ordenada de operaciones")),
    n("overlap", "overlap|async|concurrent", L("Перекрытие", "Overlap", "Solapamiento"), L("Копия одного куска во время счёта другого", "Copy one chunk while computing another", "Copiar un bloque mientras se calcula otro")),
    n("event", "hipEvent|timing|elapsed", L("hipEvent", "hipEvent", "hipEvent"), L("Время между двумя метками на GPU", "Time between two marks on the GPU", "Tiempo entre dos marcas en la GPU")),
    n("err", "HIP_CHECK|hipGetLastError|error", L("Проверка ошибок", "Error checks", "Comprobación de errores"), L("HIP_CHECK · hipGetLastError после запуска", "HIP_CHECK · hipGetLastError after a launch", "HIP_CHECK · hipGetLastError tras un lanzamiento")),
  ],
  steps: [
    s("stream", ["q"], "Stream — очередь: операции в нём идут строго по порядку. Разные stream могут работать параллельно.", "A stream is a queue: its operations run strictly in order. Different streams can run in parallel.", "Un stream es una cola: sus operaciones van estrictamente en orden. Streams distintos pueden ir en paralelo."),
    s("overlap", ["q", "q2"], "Пока ядро считает один кусок данных, второй stream копирует следующий. Так GPU не простаивает.", "While a kernel computes one chunk of data, a second stream copies the next. The GPU never sits idle.", "Mientras un kernel calcula un bloque de datos, un segundo stream copia el siguiente. La GPU no se queda ociosa."),
    s("event", [], "hipEventRecord ставит метку в stream, hipEventElapsedTime показывает время между метками прямо на GPU.", "hipEventRecord places a mark in a stream; hipEventElapsedTime returns the time between marks measured on the GPU.", "hipEventRecord pone una marca en un stream; hipEventElapsedTime da el tiempo entre marcas medido en la GPU."),
    s("err", ["bad"], "Каждый вызов HIP возвращает код ошибки: его проверяют макросом HIP_CHECK, а после запуска ядра — hipGetLastError.", "Every HIP call returns an error code: check it with a HIP_CHECK macro, and after a kernel launch call hipGetLastError.", "Cada llamada HIP devuelve un código de error: se comprueba con la macro HIP_CHECK y, tras lanzar un kernel, con hipGetLastError."),
  ],
};
