// 7.3 · How to talk about the company: status words by stage, what not to claim or promise, confidentiality, and passing exact questions to the team.
import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "asgf-7-3", topic: "7.3",
  title: L("Как говорить о компании", "How to talk about the company", "Cómo hablar de la empresa"),
  cap: L("Слева — лестница статусов проекта: каждое слово только для своей стадии. Справа — знаки «нельзя» и стол команды, куда уходят точные вопросы. Схема-объяснение.",
    "Left: the ladder of project status words, each used only at its own stage. Right: \"don't\" signs and the team desk where exact questions go. An explainer diagram.",
    "A la izquierda, la escalera de estados de un proyecto: cada palabra solo en su etapa. A la derecha, señales de «no» y la mesa del equipo, adonde van las preguntas exactas. Esquema explicativo."),
  nodes: [
    n("status", "status|статус|estado|planned|планиру|planificado|contracted|законтракт|contratado|deploying|разворач|desplegando|operating|работает|operando|stage|стади|etapa", L("Слова по стадии", "Words by stage", "Palabras por etapa"), L("Планируется → законтрактовано → разворачивается → работает", "Planned → contracted → deploying → operating", "Planificado → contratado → desplegando → operando")),
    n("partner", "partner|партнёр|socio|NVIDIA|program|программ|programa", L("Не «партнёр NVIDIA»", "Not \"NVIDIA partner\"", "No «socio de NVIDIA»"), L("Это особый статус в программе NVIDIA, так ASG не называют", "That is a special status in NVIDIA's programme, so ASG is not called that", "Es un estatus especial del programa de NVIDIA, así que no se llama así a ASG")),
    n("logos", "logo|логотип|permission|разрешен|permiso|vendor|вендор|proveedor", L("Логотипы вендоров", "Vendor logos", "Logos de proveedores"), L("Только с письменного разрешения", "Only with written permission", "Solo con permiso por escrito")),
    n("promise", "promise|обещ|promet|price|цена|precio|lead time|срок|plazo|SLA|availability|доступн|disponib", L("Без обещаний", "No promises", "Sin promesas"), L("Цену, сроки, SLA и наличие железа — только с письменного подтверждения команды", "Price, lead time, SLA and hardware availability only with the team's written confirmation", "Precio, plazos, SLA y disponibilidad solo con confirmación escrita del equipo")),
    n("nda", "NDA|confidential|конфиденц|confidencial|other deals|чужих сделок|otros acuerdos|clients|клиент", L("Конфиденциальность", "Confidentiality", "Confidencialidad"), L("Детали чужих сделок, клиентов и цен не пересказывают даже как пример", "Never retell other deals, clients or prices, even as an example", "Nunca contar acuerdos, clientes o precios ajenos, ni como ejemplo")),
    n("team", "team|команд|equipo|question|вопрос|pregunta|ask|передать|pasar", L("Вопрос команде", "Ask the team", "Preguntar al equipo"), L("Точные вопросы о статусах, сертификатах и отношениях с вендорами передают команде", "Exact questions about status, certificates and vendor relations go to the team", "Las preguntas exactas sobre estados, certificados y relaciones con proveedores van al equipo")),
  ],
  steps: [
    s("status", ["up"], "Партнёр говорит от имени компании, поэтому каждое слово должно быть точным. Статус проекта называют словом по его стадии: планируется, законтрактовано, разворачивается, работает.",
      "A partner speaks for the company, so every word must be exact. A project's status is named by its stage: planned, contracted, deploying, operating.",
      "Un socio habla en nombre de la empresa, así que cada palabra debe ser exacta. El estado de un proyecto se nombra según su etapa: planificado, contratado, desplegando, operando."),
    s("partner", [], "Не называют ASG «партнёром NVIDIA»: это особый статус в программе NVIDIA.",
      "Don't call ASG an \"NVIDIA partner\": that is a special status in NVIDIA's programme.",
      "No se llama a ASG «socio de NVIDIA»: es un estatus especial del programa de NVIDIA."),
    s("logos", [], "Логотипы вендоров используют только с письменного разрешения.",
      "Vendor logos are used only with written permission.",
      "Los logos de proveedores solo se usan con permiso por escrito."),
    s("promise", [], "Без письменного подтверждения команды не обещают цену, сроки поставки, SLA и доступность конкретного железа: они зависят от рынка, поставщиков и договора.",
      "Without the team's written confirmation, don't promise price, lead time, SLA or availability of specific hardware: they depend on the market, suppliers and the contract.",
      "Sin confirmación escrita del equipo no se prometen precio, plazos, SLA ni disponibilidad de hardware concreto: dependen del mercado, los proveedores y el contrato."),
    s("nda", [], "И никогда не пересказывают детали чужих сделок, клиентов и цен — даже как пример. Это конфиденциально, часто по NDA.",
      "And never retell details of other deals, clients or prices, even as an example. That is confidential, often under NDA.",
      "Y nunca se cuentan detalles de acuerdos, clientes o precios ajenos, ni como ejemplo. Es confidencial, a menudo bajo NDA."),
    s("team", ["ask"], "Если клиент спрашивает о статусах, сертификатах или отношениях с вендорами, точный вопрос передают команде.",
      "If a client asks about status, certificates or vendor relations, the exact question goes to the team.",
      "Si un cliente pregunta por estados, certificados o relaciones con proveedores, la pregunta exacta se pasa al equipo."),
  ],
};
