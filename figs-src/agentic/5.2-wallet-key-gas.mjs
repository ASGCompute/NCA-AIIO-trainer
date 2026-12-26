import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-5-2", topic: "5.2",
  title: L("Кошелёк, ключ, подпись, gas", "Wallet, key, signature, gas", "Billetera, clave, firma, gas"),
  cap: L("Общая книга записей, которую ведут тысячи компьютеров. Кошелёк хранит закрытый ключ и подписывает перевод, сеть берёт gas и подтверждает его окончательно. Возврата нет.",
    "A shared ledger kept by thousands of computers. A wallet holds the private key and signs a transfer; the network charges gas and confirms it for good. There is no chargeback.",
    "Un libro compartido que mantienen miles de ordenadores. La billetera guarda la clave privada y firma la transferencia; la red cobra gas y la confirma para siempre. No hay devolución."),
  nodes: [
    n("ledger", "blockchain|блокчейн|ledger|книга|libro", L("Блокчейн", "Blockchain", "Blockchain"), L("Общая книга записей; задним числом не переписать", "A shared ledger that can't be rewritten after the fact", "Un libro compartido que no se puede reescribir")),
    n("wallet", "wallet|кошел|billetera|address|адрес|dirección", L("Кошелёк и адрес", "Wallet and address", "Billetera y dirección"), L("Деньги лежат на адресах; кошелёк — программа, которая хранит ключ", "Money sits at addresses; a wallet is the program that holds the key", "El dinero está en direcciones; la billetera es el programa que guarda la clave")),
    n("key", "key|ключ|clave|sign|подпис|firma", L("Ключ и подпись", "Key and signature", "Clave y firma"), L("Кто владеет закрытым ключом, тот подписывает переводы", "Whoever holds the private key signs transfers", "Quien tiene la clave privada firma las transferencias")),
    n("gas", "gas|fee|комисс|comisi|finality|подтвержд|confirm", L("Gas и подтверждение", "Gas and finality", "Gas y finalidad"), L("Небольшая комиссия сети; после подтверждения перевод не отменить", "A small network fee; once final, the transfer can't be undone", "Una pequeña comisión de red; una vez final, no se puede deshacer")),
    n("nochargeback", "chargeback|возврат|devolución|wrong|неверн|incorrect", L("Возврата нет", "No chargeback", "Sin devolución"), L("Отправил не туда или подписал лишнее — деньги не вернуть", "Sent to the wrong address or signed too much: the money is gone", "Si envías mal o firmas de más, el dinero no vuelve")),
  ],
  steps: [
    s("ledger", [], "Блокчейн — общая книга записей, которую ведут тысячи компьютеров, и никто не может переписать её задним числом.", "A blockchain is a shared ledger kept by thousands of computers, and no one can rewrite it after the fact.", "Una blockchain es un libro compartido que mantienen miles de ordenadores y que nadie puede reescribir."),
    s("wallet", [], "Деньги в ней лежат на адресах. Кошелёк — программа, которая хранит ключ и подписывает переводы.", "Money in it sits at addresses. A wallet is a program that holds the key and signs transfers.", "El dinero está en direcciones. Una billetera es un programa que guarda la clave y firma transferencias."),
    s("key", ["tx"], "Адресом управляет тот, у кого закрытый ключ: им подписывают перевод.", "Whoever holds the private key controls the address and signs the transfer with it.", "Quien tiene la clave privada controla la dirección y firma con ella la transferencia."),
    s("gas", ["tx"], "Сеть берёт за транзакцию небольшую комиссию (gas) и окончательно подтверждает её (finality). В быстрых сетях это доли секунды и доли цента.", "The network charges a small fee (gas) for the transaction and confirms it for good (finality). On fast networks that's a fraction of a second and of a cent.", "La red cobra una pequeña comisión (gas) y confirma la transacción para siempre (finalidad). En redes rápidas son fracciones de segundo y de centavo."),
    s("nochargeback", [], "Главное отличие от карты: возврата (chargeback) нет. Поэтому ключи и правила траты важнее всего.", "The main difference from a card: there's no chargeback. So keys and spending rules matter most.", "La gran diferencia con la tarjeta: no hay devolución (chargeback). Por eso las claves y las reglas de gasto son lo más importante."),
  ],
};
