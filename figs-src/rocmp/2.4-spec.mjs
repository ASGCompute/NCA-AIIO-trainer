// 2.4 · Speculative decoding and quantization: a small draft model proposing several tokens and the big model checking them in one pass; then weights shrinking from BF16 to FP8 and MXFP4 through a quantizer, with an accuracy check gate.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "p2-4", topic: "2.4",
  title: L("Спекулятивное декодирование и квантизация", "Speculative decoding and quantization", "Decodificación especulativa y cuantización"),
  cap: L("Черновая модель предлагает несколько токенов, большая проверяет их за один проход. Квантизация в FP8 или MXFP4 уменьшает модель, но точность нужно проверять.", "A draft model proposes several tokens, and the big model checks them in one pass. Quantizing to FP8 or MXFP4 shrinks the model, but accuracy must be checked.", "Un modelo borrador propone varios tokens y el grande los verifica en una pasada. Cuantizar a FP8 o MXFP4 reduce el modelo, pero hay que comprobar la precisión."),
  nodes: [
    n("draft", "draft|speculative", L("Черновик", "Draft", "Borrador"), L("Маленькая модель предлагает токены", "A small model proposes tokens", "Un modelo pequeño propone tokens")),
    n("verify", "verify|accept", L("Проверка", "Verification", "Verificación"), L("Большая модель проверяет за один проход", "The big model checks in one pass", "El modelo grande verifica en una pasada")),
    n("quant", "FP8|MXFP4|Quark|quantization", L("Квантизация", "Quantization", "Cuantización"), L("BF16 → FP8 → MXFP4 через AMD Quark", "BF16 → FP8 → MXFP4 with AMD Quark", "BF16 → FP8 → MXFP4 con AMD Quark")),
    n("acc", "accuracy|eval", L("Проверка точности", "Accuracy check", "Comprobación de precisión"), L("Сравнить качество до и после", "Compare quality before and after", "Comparar la calidad antes y después")),
  ],
  steps: [
    s("draft", ["prop"], "Маленькая черновая модель быстро предлагает несколько следующих токенов.", "A small draft model quickly proposes the next few tokens.", "Un modelo borrador pequeño propone rápido los siguientes tokens."),
    s("verify", ["chk"], "Большая модель проверяет все предложенные токены за один проход и принимает совпавшие. Ответ тот же, но быстрее.", "The big model checks all proposed tokens in one pass and accepts the ones that match. Same answer, faster.", "El modelo grande verifica todos los tokens propuestos en una pasada y acepta los que coinciden. La misma respuesta, más rápido."),
    s("quant", ["q"], "Квантизация хранит веса в FP8 или MXFP4 (у MI355X): модель меньше и быстрее. Для этого есть AMD Quark.", "Quantization stores weights in FP8 or MXFP4 (on MI355X): the model is smaller and faster. AMD Quark does this.", "La cuantización guarda los pesos en FP8 o MXFP4 (en la MI355X): el modelo es más pequeño y rápido. AMD Quark lo hace."),
    s("acc", [], "После квантизации обязательно сравнивают качество на своих тестах: экономия не должна стоить точности.", "After quantizing, always compare quality on your own tests: the savings must not cost accuracy.", "Tras cuantizar, compara siempre la calidad con tus pruebas: el ahorro no debe costar precisión."),
  ],
};
