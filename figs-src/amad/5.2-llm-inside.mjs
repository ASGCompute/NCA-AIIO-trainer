// 5.2 · How LLMs work: text split into tokens, embeddings in a latent space, self-attention lines between tokens, the context window as a frame, autoregressive generation one token at a time, and a hallucination flag.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a5-2", topic: "5.2",
  title: L("Как работает LLM", "How LLMs work", "Cómo funciona un LLM"),
  cap: L("Текст режется на токены, токены становятся векторами, внимание связывает каждый токен с остальными, а модель предсказывает следующий токен, пока не закончится окно контекста.", "Text is cut into tokens, tokens become vectors, attention links each token to the others, and the model predicts the next token until the context window runs out.", "El texto se corta en tokens, los tokens se vuelven vectores, la atención une cada token con los demás y el modelo predice el siguiente token hasta agotar la ventana de contexto."),
  nodes: [
    n("tok", "token|subword|токен", L("Токены", "Tokens", "Tokens"), L("Кусочки текста, часто части слов", "Pieces of text, often parts of words", "Trozos de texto, a menudo partes de palabras")),
    n("emb", "embedding|latent|cosine|vector space|эмбеддинг|латент", L("Латентное пространство", "Latent space", "Espacio latente"), L("Похожие смыслы рядом · косинусная близость", "Similar meanings sit close · cosine similarity", "Significados parecidos quedan cerca · similitud coseno")),
    n("att", "self-attention|attention|transformer|внимани", L("Self-attention", "Self-attention", "Self-attention"), L("Каждый токен взвешивает все остальные", "Each token weighs every other token", "Cada token pondera todos los demás")),
    n("ctx", "context window|max tokens|окно контекста", L("Окно контекста", "Context window", "Ventana de contexto"), L("Максимум токенов вход + выход за раз", "The most tokens, input plus output, at once", "El máximo de tokens, entrada más salida, a la vez")),
    n("gen", "autoregressive|next token|predict|авторегресс", L("Авторегрессия", "Autoregression", "Autorregresión"), L("Каждый новый токен — из всех предыдущих", "Each new token comes from all the ones before", "Cada token nuevo sale de todos los anteriores")),
    n("hal", "hallucinat|false fact|галлюцин", L("Галлюцинации", "Hallucinations", "Alucinaciones"), L("Модель предсказывает правдоподобный текст, а не проверенные факты", "The model predicts likely text, not verified facts", "El modelo predice texto probable, no hechos verificados")),
  ],
  steps: [
    s("tok", ["tok"], "Текст режется на токены — кусочки, часто части слов.", "Text is cut into tokens: pieces, often parts of words.", "El texto se corta en tokens: trozos, a menudo partes de palabras."),
    s("emb", ["emb"], "Каждый токен становится вектором в латентном пространстве: близкие смыслы лежат рядом, их косинусная близость высокая.", "Each token becomes a vector in a latent space: close meanings sit near each other and have high cosine similarity.", "Cada token se convierte en un vector del espacio latente: los significados cercanos quedan juntos y tienen alta similitud coseno."),
    s("att", ["att"], "Self-attention позволяет каждому токену взвесить информацию от всех остальных токенов.", "Self-attention lets each token weigh information from every other token.", "La self-attention permite a cada token ponderar la información de todos los demás."),
    s("gen", ["gen"], "Генерация авторегрессионная: каждый следующий токен предсказывается по всем предыдущим.", "Generation is autoregressive: each next token is predicted from all the tokens before it.", "La generación es autorregresiva: cada token siguiente se predice a partir de todos los anteriores."),
    s("ctx", [], "Окно контекста — максимум токенов (вход плюс выход), который модель обрабатывает за раз.", "The context window is the most tokens (input plus output) the model can handle at once.", "La ventana de contexto es el máximo de tokens (entrada más salida) que el modelo maneja a la vez."),
    s("hal", [], "Модель предсказывает правдоподобный текст, а не проверенные факты, поэтому может уверенно ошибаться — это галлюцинации.", "The model predicts likely text, not verified facts, so it can be confidently wrong: hallucinations.", "El modelo predice texto probable, no hechos verificados, así que puede equivocarse con seguridad: alucinaciones."),
  ],
};
