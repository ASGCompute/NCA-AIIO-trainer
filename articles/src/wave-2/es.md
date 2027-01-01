<!--
Language: es
Suggested slug: escasez-ingenieros-infraestructura-ia-2027-nvidia-nca-aiio-amd
SEO title: Por qué la escasez de ingenieros de infraestructura de IA será el cuello de botella de los centros de datos en 2027
Meta description: Los clústeres de GPU son cada vez más densos y difíciles de operar, y no hay suficientes ingenieros para hacerlo. Por qué el talento será el principal cuello de botella de los centros de datos en 2027 y por qué el mercado necesita estándares de certificación como NVIDIA NCA-AIIO y las rutas de AMD.
Tags: ai, datacenter, gpu, career
Canonical URL: https://learn.asgcompute.com
Byline: ASG Academy
-->

# Por qué la escasez de ingenieros de infraestructura de IA será el principal cuello de botella de los centros de datos en 2027

*Por ASG Academy*

## Respuesta corta

La industria de la IA lleva años discutiendo sobre chips, energía y capital. Esos límites son reales, pero cada GPU entregada todavía necesita personas que la instalen, la alimenten, la refrigeren, la conecten y la mantengan en marcha. Y no hay suficientes personas así.

El hardware es cada vez más denso. Un rack empresarial estándar está diseñado para unos 8 kW y se refrigera por aire. Un rack NVIDIA GB200 NVL72 con refrigeración líquida y 72 GPU consume más de 120 kW y pesa alrededor de 1,4 toneladas métricas. Cada salto de densidad exige más al equipo de la sala.

Nuestra visión: en 2027, la escasez de ingenieros de infraestructura de IA probablemente se convierta en el principal cuello de botella de los centros de datos. Y un mercado que depende de una habilidad necesita una forma común de definirla y medirla: los estándares de certificación, tanto específicos de fabricante, como NVIDIA NCA-AIIO y las rutas de AMD, como neutrales, basados en los fundamentos comunes a todas las plataformas.

## El cuello de botella pasa del hardware a las personas

Durante un tiempo, lo más escaso fue el propio acelerador: asignaciones, plazos y entregas. Luego la atención pasó a la energía y los megavatios por sitio. Después llegó el capital.

Esas limitaciones se pueden aliviar con dinero y tiempo: pedir antes, firmar un contrato de energía, cerrar una ronda.

Con las personas no funciona igual. Un ingeniero que entiende los clústeres de GPU, sus instalaciones y su red tarda años en formarse. Esa experiencia no se puede pedir por catálogo.

Por eso se mueve el cuello de botella. Con más capacidad en servicio, el factor limitante pasa a ser quién puede ponerla en marcha y mantenerla funcionando. Los racks pueden llegar y aun así esperar a quien sepa qué hacer con ellos.

> "La industria mide el progreso en gigavatios y GPU, y entiendo por qué. Pero la computación solo existe cuando alguien sabe cómo operarla. Estoy convencido de que la escasez que definirá esta era será la de talento: personas capaces de convertir el hardware entregado en computación fiable a escala global. Por eso la educación debe estar en el centro de la conversación sobre infraestructura de IA, y no en sus márgenes."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Por qué los racks más densos amplían la brecha de habilidades

La sala de servidores cambió rápido:

| | Rack empresarial estándar | Rack NVIDIA GB200 NVL72 |
|---|---|---|
| Potencia por rack | Unos 8 kW | Más de 120 kW |
| Refrigeración | Aire | Líquida |
| GPU | Servidores de propósito general | 72 GPU |
| Peso | Cargas de servidor estándar | Unas 1,4 toneladas métricas |

Lee la tabla como un cambio en el trabajo, no solo en el equipo.

Con 8 kW bastan el aire y las cargas de suelo habituales. Con más de 120 kW, la refrigeración líquida suma a la operación diaria los circuitos de refrigerante, el control de caudal y temperatura y la respuesta ante fugas. Con unas 1,4 toneladas métricas, también importan la carga del suelo y la ruta de entrada.

La red también cambió. NVLink conecta las 72 GPU dentro de un rack NVL72, e InfiniBand o Ethernet con RoCEv2 conectan los racks. Como el entrenamiento distribuido es síncrono, un enlace degradado puede dejar esperando a muchas GPU sanas.

Así, el rol abarca instalaciones, sistemas y redes. Quien solo conoce una interpretará mal un problema que empezó en otra. Esa combinación es difícil de contratar, y el hardware sigue subiendo el listón.

## Lo que paga el mercado por estas habilidades

El salario indica cuánto se valora una habilidad. Datos de EE. UU. de Levels.fyi, compensación total mediana a diciembre de 2026:

| Rol | Compensación total mediana (EE. UU.) |
|---|---|
| Infrastructure Engineer | $146K |
| Data Center Design Engineer | $180K |
| Site Reliability Engineer (SRE) | $210K |

La compensación total incluye salario base, acciones y bonos. Varía según ubicación, empleador y experiencia, y no describe otros mercados.

Estos roles están bien pagados, señal de que los empleadores compiten por pocas personas.

## Por qué el mercado necesita estándares de certificación

En una profesión joven, empleadores y candidatos a menudo no comparten un lenguaje común. El mismo puesto puede significar cosas distintas según la empresa, y la experiencia real no siempre es fácil de demostrar.

Los estándares de certificación ayudan de tres maneras.

### Una definición común del trabajo

Un buen temario dice qué abarca realmente la profesión. NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) es una certificación de nivel inicial con tres dominios:

| Dominio | Peso |
|---|---|
| AI Basics (fundamentos de IA) | 38% |
| Infrastructure (infraestructura) | 40% |
| Operations (operaciones) | 22% |

Incluso sin presentarse al examen, ese reparto muestra la estructura del trabajo: una parte de conocimiento de IA, sobre todo infraestructura (hardware, escalado, energía, refrigeración, requisitos del sitio y redes para IA) y en parte operaciones (monitorización, planificadores, métricas de GPU y virtualización).

### Una señal que el empleador puede leer

Una certificación no sustituye la experiencia, pero da a quien contrata un punto de partida, sobre todo con quienes cambian de carrera desde sistemas, redes, DevOps o instalaciones.

### Un camino para quien aprende

Para quien entra en el campo, un temario es un mapa: qué aprender primero, a qué dedicar más tiempo y cómo comprobar lo aprendido.

## Estándares específicos de fabricante y neutrales

El mercado necesita ambos tipos de estándares.

**Las certificaciones específicas de fabricante**, como NVIDIA NCA-AIIO y las rutas de infraestructura de IA de AMD, evalúan conocimientos de un ecosistema concreto: hardware, software y prácticas operativas. Esa profundidad importa, porque los clústeres se construyen sobre plataformas específicas.

**Los estándares neutrales** se centran en lo común a todas las plataformas: energía, refrigeración, densidad, redes y operaciones. Muchos ingenieros usarán aceleradores de más de un fabricante, y los fundamentos viajan con ellos.

Las rutas de fabricante aportan profundidad; una base neutral, movilidad. Juntas facilitan entrar en la profesión y contratar.

> "Quiero que la próxima generación de ingenieros tenga una puerta clara hacia esta profesión, viva donde viva y empiece en la plataforma que empiece. Los estándares lo hacen posible. Le dicen a un joven ingeniero qué aprender y le muestran a la industria cómo se ve un buen nivel. Si queremos que la computación de IA crezca en todo el mundo, tenemos que invertir en las personas que la construirán y la operarán con la misma seriedad con la que invertimos en chips y energía."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Cómo prepararse: un orden de estudio práctico

Este orden funciona bien:

1. **Empieza por los fundamentos de IA.** Domina el vocabulario: entrenamiento frente a inferencia, GPU frente a CPU y el ciclo de vida de la IA.
2. **Dedica más tiempo a la infraestructura.** Es el mayor dominio de NCA-AIIO (40%): energía, refrigeración, requisitos del sitio y redes para IA.
3. **Termina con operaciones.** Monitorización, orquestación y planificadores, métricas de GPU y virtualización.
4. **Ponte a prueba en condiciones de examen.** La práctica cronometrada muestra qué dominio es más débil. Revisa por dominio y repite.
5. **Añade la visión de un segundo fabricante.** Si trabajas con aceleradores AMD, estudia una ruta de AMD junto al material de NVIDIA.

## Practica con ASG Academy

[ASG Academy](https://learn.asgcompute.com) es un entrenador práctico de infraestructura de IA y centros de datos de GPU:

- lecciones para los 22 temas
- 235 preguntas de práctica
- 112 tarjetas de estudio
- un examen de práctica de 50 preguntas en 60 minutos, repartido 19/20/11 entre los tres dominios de NCA-AIIO

También tiene una ruta de certificación de infraestructura de IA de AMD, con la misma preparación estructurada.

Equipos de centros de datos y universidades pueden escribir a [academy@asgcompute.com](mailto:academy@asgcompute.com).

ASG Academy es un recurso de formación independiente. No está afiliado a NVIDIA ni a AMD, ni cuenta con su respaldo o patrocinio.

<aside class="more-articles" aria-labelledby="more-articles">
  <h2 id="more-articles">Más de ASG Academy</h2>
  <ul>
    <li>Empieza el año con nuestra nota: <a href="/articles/new-year-2027/es/">Feliz año nuevo: empieza 2027 aprendiendo algo nuevo</a>.</li>
  </ul>
</aside>
