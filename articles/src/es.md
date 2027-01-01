<!--
Language: es
Target platforms: DEV.to ES, Medium ES, Substack (Wave 1 also Hashnode)
SEO title: Arquitectura de clústeres GPU, física de racks de 120 kW y preparación para NVIDIA NCA-AIIO y certificaciones AMD
Meta description: Cómo encaja un clúster GPU: NVLink, InfiniBand y RoCEv2, el salto de racks de 8 kW refrigerados por aire a racks DGX H100 de 40 kW y racks GB200 NVL72 de 120+ kW con refrigeración líquida, y un plan de estudio para NVIDIA NCA-AIIO y el track de AMD.
Tags: ai, datacenter, gpu, networking, spanish
Canonical URL: https://learn.asgcompute.com
Byline: ASG Academy
-->

# Arquitectura de clústeres GPU, física de racks de 120 kW y preparación para NVIDIA NCA-AIIO y certificaciones de infraestructura de IA de AMD

*Por ASG Academy*

## Respuesta corta

Un clúster GPU son servidores con GPU conectados para actuar como una sola máquina. Dentro de un nodo o de un dominio NVL, las GPU se comunican por NVLink. Entre nodos usan InfiniBand o Ethernet con RoCEv2. El entrenamiento distribuido es síncrono, así que avanza a la velocidad de su enlace más lento.

Un rack empresarial estándar está diseñado para unos 8 kW, con refrigeración por aire. Un rack con cuatro NVIDIA DGX H100, de hasta unos 10,2 kW y unos 130 kg cada uno, llega a unos 40 kW. Un rack NVIDIA GB200 NVL72 consume unos 120+ kW, usa refrigeración líquida y pesa unas 1,4 toneladas.

El examen NVIDIA NCA-AIIO cubre tres dominios: fundamentos de IA (38%), infraestructura (40%) y operaciones (22%). ASG Academy tiene exámenes de práctica de 50 preguntas en 60 minutos y un track de certificación de infraestructura de IA de AMD en [learn.asgcompute.com](https://learn.asgcompute.com).

## Cómo está armado un clúster GPU

Conviene ver el clúster por capas. Abajo está el nodo: un servidor con varias GPU, CPU, memoria, almacenamiento local y adaptadores de red. Encima, el rack, con los nodos, la distribución eléctrica y a menudo los switches top-of-rack. Más arriba, la fabric, la red que une muchos racks en un clúster.

Cada capa falla a su manera. Un nodo puede perder una GPU o un adaptador. Un rack puede quedarse sin potencia o sin refrigeración. La fabric puede congestionarse o perder paquetes en un solo enlace. El entrenamiento lo nota todo, porque los pasos se coordinan en el clúster entero.

Por eso este trabajo queda entre las instalaciones del centro de datos, la administración de sistemas y las redes. Quien solo domina uno de esos oficios suele malinterpretar un problema que empezó en otro.

## NVLink, InfiniBand y RoCEv2: qué red hace qué

**NVLink** conecta las GPU dentro de un nodo y, en los sistemas NVL, dentro de un dominio a escala de rack. En un GB200 NVL72 une las 72 GPU del rack, que intercambian datos como un solo dominio.

**InfiniBand** y **Ethernet con RoCEv2** llevan el tráfico entre nodos y entre racks. Ambos soportan RDMA: una máquina escribe en la memoria de otra sin pasar por la CPU en cada transferencia. Eso importa en operaciones como all-reduce, donde cada GPU comparte sus gradientes con las demás en cada paso.

Un trabajo de entrenamiento avanza a la velocidad de su enlace más lento. Si un cable, un puerto o un camino por un switch está degradado, las GPU que dependen de él terminan tarde y las demás esperan. Cientos de GPU sanas pueden quedar ociosas por un enlace malo.

Así que, si un trabajo va más lento de lo esperado, revisa la fabric antes de culpar a las GPU. Busca errores de enlace, retransmisiones y puertos que negociaron una velocidad menor a la prevista.

## Física del rack: de 8 kW a 120+ kW

La densidad de potencia cambia el resto de la sala:

| | Rack empresarial estándar | Rack con 4x NVIDIA DGX H100 | Rack NVIDIA GB200 NVL72 |
|---|---|---|---|
| Potencia por rack | Unos 8 kW | Unos 40 kW (4 x hasta unos 10,2 kW) | Unos 120+ kW |
| Refrigeración | Aire | Aire, con mucha más demanda de caudal | Refrigeración líquida |
| Peso | Cargas habituales de servidores | Unos 130 kg por DGX H100 | Unas 1,4 toneladas métricas por rack |
| Red de GPU | Ethernet estándar | NVLink dentro de cada nodo; InfiniBand o RoCEv2 entre nodos | NVLink entre las 72 GPU del rack; InfiniBand o Ethernet entre racks |
| Foco operativo principal | Instalación, cableado, monitoreo básico | Salud de GPU, diagnóstico de la fabric, presupuesto de potencia del rack | Monitoreo del circuito líquido, respuesta a fugas, carga del piso y ruta de entrega |

### Refrigeración

El aire funciona bien a 8 kW y puede servir cerca de 40 kW si la sala se diseñó para eso. A 120+ kW por rack, el aire deja de ser práctico. En la refrigeración líquida directa al chip, placas frías sobre los chips llevan el calor por una CDU al circuito de agua del edificio. Aparecen tareas nuevas: vigilar caudal y temperatura, revisar fugas y mantener la CDU.

### Peso y ruta de entrega

Un DGX H100 pesa unos 130 kg. Un rack GB200 NVL72 pesa unas 1,4 toneladas métricas. Los pisos técnicos antiguos muchas veces no soportan esa carga. El camino hasta la sala también importa: rampas, ascensores y umbrales.

### Un cálculo que conviene hacer a mano

Una sala de 8 kW por rack planea meter cuatro DGX H100 en un mismo rack. Cuatro por 10,2 kW son 40,8 kW, unas cinco veces el diseño del rack. La salida es poner menos sistemas por rack, o actualizar la distribución eléctrica y la refrigeración. Hacer esta cuenta antes de que llegue el hardware es una habilidad básica del puesto.

> "Cuando un entrenamiento va más lento de lo que debería, no empiezo por las GPU. Reviso la fabric en busca de un enlace débil, y reviso si el rack está llegando a su límite de potencia o de refrigeración. Casi siempre la respuesta está en uno de esos dos sitios."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Preparación para NVIDIA NCA-AIIO y certificaciones de infraestructura de IA de AMD

NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) es de nivel inicial, y su temario se parece al trabajo descrito arriba.

| Dominio | Peso | Qué cubre |
|---|---|---|
| Fundamentos de IA (Essential AI Knowledge) | 38% | Bases de IA, ML y aprendizaje profundo; entrenamiento frente a inferencia; GPU frente a CPU; ciclo de vida de la IA; stack de software de NVIDIA |
| Infraestructura | 40% | Hardware para entrenamiento; escalado de GPU; potencia y refrigeración; requisitos del sitio; componentes del clúster; redes para IA; DPU |
| Operaciones | 22% | Gestión y monitoreo; orquestación y planificadores; métricas de GPU; virtualización |

Orden de estudio:

1. Empieza por los fundamentos de IA.
2. Dedica más tiempo a infraestructura, el dominio más grande (40%): potencia, refrigeración, requisitos del sitio y redes para IA.
3. Termina con operaciones: monitoreo, planificadores y métricas de GPU.
4. Haz exámenes de práctica de 50 preguntas en 60 minutos y revisa el resultado por dominio, hasta que el más débil deje de serlo.

ASG Academy también tiene un track de certificación de infraestructura de IA de AMD para quienes trabajan con aceleradores AMD.

## Práctica con ASG Academy

[ASG Academy](https://learn.asgcompute.com) es un entrenador práctico de infraestructura de IA, con lecciones, preguntas tipo examen y exámenes de práctica basados en NCA-AIIO.

Equipos de centros de datos y universidades pueden escribir a [academy@asgcompute.com](mailto:academy@asgcompute.com).

ASG Academy es un recurso de formación independiente. No está afiliado a NVIDIA ni a AMD, ni cuenta con su respaldo o patrocinio.

## FAQ

### ¿Cuál es la diferencia entre NVLink e InfiniBand?

NVLink conecta GPU dentro de un nodo o de un dominio NVL, como las 72 GPU de un GB200 NVL72. InfiniBand, igual que Ethernet con RoCEv2, conecta nodos y racks. Ambos soportan RDMA.

### ¿Por qué un trabajo de entrenamiento avanza a la velocidad de su enlace más lento?

El entrenamiento distribuido es síncrono. Las GPU intercambian gradientes y se esperan. Si un enlace es lento o pierde paquetes, las GPU detrás de él llegan tarde y el resto espera.

### ¿Cuánta potencia usa un rack GB200 NVL72 frente a un rack estándar?

Un rack empresarial estándar está diseñado para unos 8 kW y usa refrigeración por aire. Un rack con cuatro DGX H100 llega a unos 40 kW. Un rack GB200 NVL72 consume unos 120+ kW, usa refrigeración líquida y pesa unas 1,4 toneladas métricas.

### ¿Qué cubre el examen NVIDIA NCA-AIIO?

Tres dominios: fundamentos de IA (38%), infraestructura (40%) y operaciones (22%). Los exámenes de práctica de ASG Academy siguen esos pesos, con 50 preguntas en 60 minutos. ASG Academy también ofrece un track de certificación de infraestructura de IA de AMD.

<aside class="more-articles" aria-labelledby="more-articles">
  <h2 id="more-articles">Más de ASG Academy</h2>
  <ul>
    <li>Empieza el año con nuestra nota: <a href="/articles/new-year-2027/es/">Feliz año nuevo: empieza 2027 aprendiendo algo nuevo</a>.</li>
  </ul>
</aside>
