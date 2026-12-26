// 1.4 · Containers and cloud: a host with the amdgpu driver, a container started with the kfd and dri devices, ready rocm/pytorch and rocm/vllm images, a Kubernetes node with the AMD GPU Operator, and a cloud GPU.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "r1-4", topic: "1.4",
  title: L("Контейнеры и облако", "Containers and cloud", "Contenedores y nube"),
  cap: L("Драйвер всегда на хосте, а контейнер получает GPU через /dev/kfd и /dev/dri. Готовые образы, Kubernetes с GPU Operator и облако с MI300X.", "The driver always stays on the host; the container gets the GPU through /dev/kfd and /dev/dri. Ready images, Kubernetes with the GPU Operator, and a cloud with MI300X.", "El driver siempre está en el host; el contenedor recibe la GPU por /dev/kfd y /dev/dri. Imágenes listas, Kubernetes con el GPU Operator y una nube con MI300X."),
  nodes: [
    n("host", "driver|amdgpu|host", L("Драйвер на хосте", "Driver on the host", "Driver en el host"), L("amdgpu ставится вне контейнера", "amdgpu is installed outside the container", "amdgpu se instala fuera del contenedor")),
    n("run", "docker|--device|kfd|dri", L("docker run", "docker run", "docker run"), L("--device=/dev/kfd --device=/dev/dri --group-add video", "--device=/dev/kfd --device=/dev/dri --group-add video", "--device=/dev/kfd --device=/dev/dri --group-add video")),
    n("img", "rocm/pytorch|rocm/vllm|image", L("Готовые образы", "Ready images", "Imágenes listas"), L("rocm/pytorch · rocm/vllm", "rocm/pytorch · rocm/vllm", "rocm/pytorch · rocm/vllm")),
    n("k8s", "Kubernetes|GPU Operator|amd.com/gpu", L("Kubernetes", "Kubernetes", "Kubernetes"), L("AMD GPU Operator · ресурс amd.com/gpu", "AMD GPU Operator · amd.com/gpu resource", "AMD GPU Operator · recurso amd.com/gpu")),
    n("cloud", "cloud|Developer Cloud", L("Облако", "Cloud", "Nube"), L("Нет своей GPU — облако с MI300X", "No GPU of your own — a cloud with MI300X", "Sin GPU propia: una nube con MI300X")),
  ],
  steps: [
    s("host", [], "Драйвер amdgpu всегда стоит на хосте. В контейнер его не кладут: там только библиотеки ROCm.", "The amdgpu driver always lives on the host. It never goes into the container, which holds only the ROCm libraries.", "El driver amdgpu siempre vive en el host. No va dentro del contenedor, que solo lleva las bibliotecas de ROCm."),
    s("run", ["dev"], "Контейнер получает GPU через устройства /dev/kfd и /dev/dri и группу video; для PyTorch часто добавляют --ipc=host.", "The container gets the GPU through the /dev/kfd and /dev/dri devices and the video group; PyTorch often adds --ipc=host.", "El contenedor recibe la GPU por los dispositivos /dev/kfd y /dev/dri y el grupo video; con PyTorch se suele añadir --ipc=host."),
    s("img", ["pull"], "Готовые образы rocm/pytorch и rocm/vllm уже собраны и проверены — с них проще всего начать.", "Ready images such as rocm/pytorch and rocm/vllm are built and tested — the easiest place to start.", "Imágenes listas como rocm/pytorch y rocm/vllm ya están compiladas y probadas: el punto de partida más fácil."),
    s("k8s", [], "В Kubernetes AMD GPU Operator ставит драйвер и device plugin, а под просит ресурс amd.com/gpu.", "In Kubernetes, the AMD GPU Operator installs the driver and the device plugin, and a pod requests the amd.com/gpu resource.", "En Kubernetes, el AMD GPU Operator instala el driver y el device plugin, y un pod pide el recurso amd.com/gpu."),
    s("cloud", ["net"], "Нет своей GPU — можно арендовать MI300X в облаке, например в AMD Developer Cloud.", "No GPU of your own? Rent an MI300X in the cloud, for example in AMD Developer Cloud.", "¿Sin GPU propia? Alquila una MI300X en la nube, por ejemplo en AMD Developer Cloud."),
  ],
};
