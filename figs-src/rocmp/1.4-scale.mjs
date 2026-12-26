// 1.4 · Training at scale: many nodes in a training job under a launcher, frequent asynchronous checkpoints flowing to storage, a failed node drained, and the job restarting from the last checkpoint without it.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p1-4", topic: "1.4",
  title: L("Обучение в масштабе", "Training at scale", "Entrenamiento a escala"),
  cap: L("Большое обучение идёт на сотнях узлов, и сбои неизбежны. Частые асинхронные чекпоинты и автоперезапуск без сбойного узла сохраняют прогресс.", "Large training runs on hundreds of nodes, and failures are certain. Frequent async checkpoints and automatic restart without the failed node keep progress.", "El entrenamiento grande corre en cientos de nodos y los fallos son seguros. Checkpoints asíncronos frecuentes y el reinicio automático sin el nodo caído conservan el progreso."),
  nodes: [
    n("job", "Slurm|torchrun|launcher", L("Запуск задачи", "Launching the job", "Lanzar el trabajo"), L("Slurm + srun / torchrun на всех узлах", "Slurm + srun / torchrun on all nodes", "Slurm + srun / torchrun en todos los nodos")),
    n("ckpt", "checkpoint|async", L("Асинхронные чекпоинты", "Async checkpoints", "Checkpoints asíncronos"), L("Часто и в фоне, не останавливая обучение", "Often and in the background, without pausing training", "A menudo y en segundo plano, sin parar el entrenamiento")),
    n("fail", "failure|drain|ECC", L("Сбой узла", "Node failure", "Fallo de nodo"), L("Узел выводят из работы (drain)", "The node is drained", "El nodo se retira (drain)")),
    n("restart", "restart|resume", L("Перезапуск", "Restart", "Reinicio"), L("С последнего чекпоинта без сбойного узла", "From the last checkpoint without the failed node", "Desde el último checkpoint sin el nodo caído")),
  ],
  steps: [
    s("job", ["launch"], "Обучение запускают на всех узлах сразу: Slurm выделяет узлы, srun или torchrun стартуют процессы.", "Training starts on all nodes at once: Slurm allocates the nodes, and srun or torchrun start the processes.", "El entrenamiento arranca en todos los nodos a la vez: Slurm asigna los nodos y srun o torchrun lanzan los procesos."),
    s("ckpt", ["save"], "Чекпоинты пишут часто и асинхронно: GPU продолжают считать, пока состояние уходит в хранилище.", "Checkpoints are written often and asynchronously: GPUs keep computing while the state goes to storage.", "Los checkpoints se escriben a menudo y de forma asíncrona: las GPU siguen calculando mientras el estado va al almacenamiento."),
    s("fail", [], "На сотнях узлов что-то ломается регулярно. Сбойный узел выводят из работы и проверяют.", "On hundreds of nodes something breaks regularly. The failed node is drained and checked.", "En cientos de nodos algo se rompe con regularidad. El nodo que falla se retira y se revisa."),
    s("restart", ["load"], "Задача сама перезапускается с последнего чекпоинта на оставшихся узлах — теряются минуты, а не дни.", "The job restarts itself from the last checkpoint on the remaining nodes — losing minutes, not days.", "El trabajo se reinicia solo desde el último checkpoint en los nodos restantes: se pierden minutos, no días."),
  ],
};
