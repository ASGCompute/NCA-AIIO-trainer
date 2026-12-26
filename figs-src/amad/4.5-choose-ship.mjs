// 4.5 · Choosing and shipping customization: a fork in the road (RAG for changing facts, LoRA for style and format), one base model serving many adapters per request, merging an adapter into the weights, and an A/B test on live traffic.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a4-5", topic: "4.5",
  title: L("Выбор и запуск кастомизации", "Choosing and shipping customization", "Elegir y desplegar la personalización"),
  cap: L("Меняющиеся факты — в RAG, стиль и формат — в LoRA. Много клиентов — одна база и адаптеры по запросу, один адаптер — слить с весами. Перед запуском — A/B-тест.", "Changing facts go to RAG, style and format to LoRA. Many customers: one base and adapters per request; one adapter: merge it. Before launch, an A/B test.", "Los datos que cambian van a RAG; el estilo y el formato, a LoRA. Muchos clientes: una base y adaptadores por petición; un solo adaptador: fusionarlo. Antes de lanzar, una prueba A/B."),
  nodes: [
    n("rag", "RAG|changing|policies|current docs|меняющ", L("RAG для фактов", "RAG for facts", "RAG para datos"), L("Знания меняются каждую неделю — держите их в документах", "Knowledge changes weekly: keep it in documents", "El conocimiento cambia cada semana: mantenlo en documentos")),
    n("lora", "LoRA|style|format|fine-tun|стиль", L("LoRA для стиля", "LoRA for style", "LoRA para el estilo"), L("Строгий стиль и формат, которых не добиться промптом", "Strict style and format that prompting can't reach", "Estilo y formato estrictos que el prompt no logra")),
    n("multi", "adapter|per request|multi-LoRA|30 customers|адаптер", L("База + адаптеры", "Base + adapters", "Base + adaptadores"), L("Одна база в памяти, адаптер выбирается на запрос", "One base in memory, the adapter picked per request", "Una base en memoria y el adaptador elegido por petición")),
    n("merge", "merge|merging|слит", L("Слияние", "Merging", "Fusión"), L("Адаптер слит с весами — ноль лишней задержки · model merging", "Adapter merged into the weights: no extra latency · model merging", "Adaptador fusionado con los pesos: sin latencia extra · model merging")),
    n("ab", "A/B|live traffic|canary|shadow", L("A/B-тест", "A/B test", "Prueba A/B"), L("Часть живого трафика на новую модель", "A share of live traffic goes to the new model", "Una parte del tráfico real va al modelo nuevo")),
  ],
  steps: [
    s("rag", ["docs"], "Модель должна отвечать по правилам, которые меняются каждую неделю: подходит RAG по актуальным документам, а не дообучение.", "The model must answer about policies that change every week: RAG over current documents fits, not fine-tuning.", "El modelo debe responder sobre políticas que cambian cada semana: encaja RAG sobre los documentos actuales, no el ajuste fino."),
    s("lora", [], "Нужен строгий фирменный стиль и формат на тысячах запросов, а промпта не хватает — дообучите LoRA на примерах стиля и формата.", "You need a strict house style and format across thousands of requests and prompting isn't enough: fine-tune a LoRA on style and format examples.", "Hace falta un estilo y formato estrictos en miles de peticiones y el prompt no basta: ajusta una LoRA con ejemplos de estilo y formato."),
    s("multi", ["req"], "Одна база на 30 клиентов, у каждого свой LoRA-адаптер: держат одну базовую модель и подгружают адаптер под запрос.", "One base for 30 customers, each with its own LoRA adapter: keep one base model and load the adapter per request.", "Una base para 30 clientes, cada uno con su adaptador LoRA: se mantiene un modelo base y se carga el adaptador por petición."),
    s("merge", [], "Если адаптер один и важна минимальная задержка, его сливают с базовыми весами. Model merging объединяет несколько дообученных версий одной базы.", "If there is only one adapter and latency matters most, merge it into the base weights. Model merging combines several fine-tuned versions of one base.", "Si hay un solo adaptador y la latencia importa más, se fusiona con los pesos base. El model merging combina varias versiones ajustadas de una misma base."),
    s("ab", ["traffic"], "Новая модель лучше на офлайн-оценке — подтвердите это A/B-тестом на части живого трафика.", "The new model beats the current one offline: confirm it with an A/B test on a share of live traffic.", "El modelo nuevo gana en la evaluación offline: confírmalo con una prueba A/B en una parte del tráfico real."),
  ],
};
