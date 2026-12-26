import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-3-2", topic: "3.2",
  title: L("Песочницы и изоляция", "Sandboxes and isolation", "Sandboxes y aislamiento"),
  cap: L("Код, который написала модель, не запускают на своём сервере: он идёт в стеклянную песочницу с временным диском, лимитами и закрытой сетью. Отработал — вернул результат — исчез.",
    "Code written by a model isn't run on your own server: it goes into a glass sandbox with a temporary disk, limits and a closed network. Ran, returned a result, gone.",
    "El código escrito por un modelo no se ejecuta en tu servidor: va a un sandbox de cristal con disco temporal, límites y red cerrada. Se ejecuta, devuelve el resultado y desaparece."),
  nodes: [
    n("code", "code|код|código|model|модел", L("Код от модели", "Code from the model", "Código del modelo"), L("Посчитать таблицу, обработать файл; может быть с ошибкой или чужой подсказкой", "Crunch a table, process a file; may contain a bug or someone's injected hint", "Calcular una tabla, procesar un archivo; puede tener un error o una pista ajena")),
    n("server", "server|сервер|servidor|danger|опасн|peligro", L("Свой сервер", "Your own server", "Tu servidor"), L("Запускать там напрямую опасно", "Running it there directly is dangerous", "Ejecutarlo ahí directamente es peligroso")),
    n("sandbox", "sandbox|песочниц|isolat|изоляц|aislam", L("Песочница", "Sandbox", "Sandbox"), L("Изолированная среда: временный диск, лимит времени и памяти", "An isolated environment: temporary disk, time and memory limits", "Un entorno aislado: disco temporal, límites de tiempo y memoria")),
    n("net", "internet|интернет|network|сеть|red", L("Закрытая сеть", "Closed network", "Red cerrada"), L("Выход в интернет закрыт или ограничен", "Internet access is closed or restricted", "El acceso a internet está cerrado o limitado")),
    n("result", "result|результат|resultado|disappear|исчез|desaparec", L("Результат", "Result", "Resultado"), L("Вернула результат и исчезла; при сбое страдает только песочница", "Returns the result and disappears; on failure only the sandbox suffers", "Devuelve el resultado y desaparece; si falla, solo sufre el sandbox")),
  ],
  steps: [
    s("code", [], "Агенту часто нужно выполнить код: посчитать таблицу, обработать файл, проверить гипотезу.", "An agent often needs to run code: crunch a table, process a file, test an idea.", "Un agente a menudo necesita ejecutar código: calcular una tabla, procesar un archivo, probar una idea."),
    s("server", [], "Запускать такой код прямо на своём сервере опасно: его написала модель, и в нём может быть ошибка или чужая подсказка.", "Running that code directly on your own server is dangerous: a model wrote it and it may hold a bug or someone else's hint.", "Ejecutar ese código directamente en tu servidor es peligroso: lo escribió un modelo y puede tener un error o una pista ajena."),
    s("sandbox", ["run"], "Поэтому код запускают в песочнице — изолированной среде со своим временным диском и лимитом времени и памяти.", "So code runs in a sandbox: an isolated environment with its own temporary disk and time and memory limits.", "Por eso el código se ejecuta en un sandbox: un entorno aislado con disco temporal propio y límites de tiempo y memoria."),
    s("net", [], "Выход в интернет из песочницы закрыт или ограничен.", "The sandbox's internet access is closed or restricted.", "El acceso a internet desde el sandbox está cerrado o limitado."),
    s("result", ["back"], "Код отработал, вернул результат, песочница исчезла. Если что-то пошло не так, пострадала только песочница, а не система вокруг.", "The code ran, returned a result, and the sandbox disappeared. If something went wrong, only the sandbox suffered, not the system around it.", "El código se ejecutó, devolvió el resultado y el sandbox desapareció. Si algo salió mal, solo sufrió el sandbox y no el sistema."),
  ],
};
