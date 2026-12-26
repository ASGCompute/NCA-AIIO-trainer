// 5.3 · Model types and Nemotron: base vs instruct, a mixture-of-experts router, a vision-language model reading a receipt, an embedding model, a world model, Nemotron sizes Nano/Super/Ultra, and a small on-device model.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a5-3", topic: "5.3",
  title: L("Типы моделей и Nemotron", "Model types and Nemotron", "Tipos de modelos y Nemotron"),
  cap: L("Базовая модель продолжает текст, instruct выполняет просьбы. MoE включает только нужных экспертов, VLM видит картинки, эмбеддинг-модель даёт векторы, Nemotron бывает Nano, Super и Ultra.", "A base model continues text, an instruct model follows requests. MoE turns on only a few experts, a VLM sees images, an embedding model returns vectors, and Nemotron comes as Nano, Super and Ultra.", "Un modelo base continúa texto y uno instruct sigue peticiones. MoE activa solo unos expertos, un VLM ve imágenes, un modelo de embeddings da vectores y Nemotron viene en Nano, Super y Ultra."),
  nodes: [
    n("base", "base model|instruct|foundation model|базов", L("Base и instruct", "Base and instruct", "Base e instruct"), L("Base продолжает текст · instruct выполняет инструкции", "Base continues text · instruct follows instructions", "Base continúa texto · instruct sigue instrucciones")),
    n("moe", "mixture-of-experts|MoE|router|expert|эксперт", L("Mixture of experts", "Mixture of experts", "Mixture of experts"), L("Роутер шлёт каждый токен нескольким экспертам", "A router sends each token to a few experts", "Un router envía cada token a unos pocos expertos")),
    n("vlm", "vision-language|VLM|image|photo|чек|картин", L("VLM", "VLM", "VLM"), L("Понимает картинки и текст вместе", "Understands images and text together", "Entiende imágenes y texto juntos")),
    n("emb", "embedding model|vectors for search", L("Эмбеддинг-модель", "Embedding model", "Modelo de embeddings"), L("Превращает текст в векторы для поиска", "Turns text into vectors for search", "Convierte texto en vectores para buscar")),
    n("nem", "Nemotron|Nano|Super|Ultra|open-weight|open model|small language|on-device", L("Nemotron и размеры", "Nemotron and sizes", "Nemotron y tamaños"), L("Открытые модели Nano, Super, Ultra · малые модели для устройств", "Open models Nano, Super, Ultra · small models for devices", "Modelos abiertos Nano, Super, Ultra · modelos pequeños para dispositivos")),
  ],
  steps: [
    s("base", [], "Базовая модель просто продолжает текст, instruct-модель дообучена выполнять инструкции. Foundation-модель широко предобучена и адаптируется к многим задачам.", "A base model just continues text; an instruct model is tuned to follow instructions. A foundation model is broadly pretrained and adapts to many tasks.", "Un modelo base solo continúa el texto; uno instruct está ajustado para seguir instrucciones. Un modelo fundacional tiene un preentrenamiento amplio y se adapta a muchas tareas."),
    s("moe", ["moe"], "Mixture of experts: роутер отправляет каждый токен лишь нескольким экспертам, поэтому большая модель считает дешевле.", "Mixture of experts: a router sends each token to only a few experts, so a big model computes more cheaply.", "Mixture of experts: un router envía cada token a solo unos pocos expertos, así un modelo grande calcula más barato."),
    s("vlm", ["img"], "Вопросы по фото чеков и графиков — работа для vision-language модели (VLM).", "Questions about photos of receipts and charts are a job for a vision-language model (VLM).", "Las preguntas sobre fotos de recibos y gráficos son para un modelo de visión y lenguaje (VLM)."),
    s("emb", ["vec"], "Эмбеддинг-модель не генерирует текст, а превращает его в векторы для поиска.", "An embedding model doesn't generate text: it turns text into vectors for search.", "Un modelo de embeddings no genera texto: lo convierte en vectores para buscar."),
    s("nem", [], "Nemotron — открытые модели размеров Nano, Super и Ultra. Открытые веса дают самохостинг, кастомизацию и контроль данных, а для телефона без сети берут малую квантизованную модель.", "Nemotron is a family of open models in Nano, Super and Ultra sizes. Open weights allow self-hosting, customization and data control; for an offline phone, a small quantized model fits.", "Nemotron es una familia de modelos abiertos en tamaños Nano, Super y Ultra. Los pesos abiertos permiten autoalojar, personalizar y controlar los datos; para un móvil sin red sirve un modelo pequeño cuantizado."),
  ],
};
