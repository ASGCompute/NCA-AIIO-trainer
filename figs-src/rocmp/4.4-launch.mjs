// 4.4 · Launch and resilience: Slurm with srun/torchrun starting training across nodes, Ray spreading a multi-node vLLM server, frequent async checkpoints, and automatic restart without a failed node.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p4-4", topic: "4.4",
  title: L("Запуск и устойчивость", "Launch and resilience", "Lanzamiento y resiliencia"),
  cap: L("Обучение запускают через Slurm и srun или torchrun, многоузловой vLLM — через Ray. Частые асинхронные чекпоинты и автоперезапуск спасают от сбоев.", "Training launches with Slurm and srun or torchrun, multi-node vLLM with Ray. Frequent async checkpoints and automatic restart survive failures.", "El entrenamiento se lanza con Slurm y srun o torchrun, y vLLM multinodo con Ray. Checkpoints asíncronos frecuentes y el reinicio automático resisten los fallos."),
  nodes: [
    n("slurm", "Slurm|srun|torchrun", L("Slurm + torchrun", "Slurm + torchrun", "Slurm + torchrun"), L("Обучение на многих узлах", "Training on many nodes", "Entrenamiento en muchos nodos")),
    n("ray", "Ray|multi-node vLLM", L("Ray", "Ray", "Ray"), L("Многоузловой vLLM", "Multi-node vLLM", "vLLM multinodo")),
    n("ckpt", "checkpoint|async", L("Чекпоинты", "Checkpoints", "Checkpoints"), L("Часто и асинхронно", "Often and asynchronously", "A menudo y asíncronos")),
    n("auto", "restart|drain", L("Автоперезапуск", "Auto restart", "Reinicio automático"), L("Без сбойного узла", "Without the failed node", "Sin el nodo que falla")),
  ],
  steps: [
    s("slurm", ["launch"], "Slurm выделяет узлы, srun запускает на каждом torchrun, а torchrun — процессы для всех GPU.", "Slurm allocates nodes, srun starts torchrun on each, and torchrun starts processes for every GPU.", "Slurm asigna los nodos, srun lanza torchrun en cada uno y torchrun lanza procesos para cada GPU."),
    s("ray", ["spread"], "Для vLLM на нескольких узлах используют Ray: он собирает GPU разных серверов в один кластер.", "For vLLM across several nodes, Ray gathers the GPUs of different servers into one cluster.", "Para vLLM en varios nodos se usa Ray: reúne las GPU de distintos servidores en un clúster."),
    s("ckpt", ["save"], "Чекпоинты пишут часто и в фоне — сбой не уносит много работы.", "Checkpoints are written often and in the background — a failure does not lose much work.", "Los checkpoints se escriben a menudo y en segundo plano: un fallo no se lleva mucho trabajo."),
    s("auto", ["load"], "При сбое узел выводят, задача перезапускается с последнего чекпоинта на оставшихся.", "On failure the node is drained and the job restarts from the last checkpoint on the rest.", "Ante un fallo se retira el nodo y el trabajo se reinicia desde el último checkpoint en los demás."),
  ],
};
