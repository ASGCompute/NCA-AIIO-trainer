import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-5-4", topic: "5.4",
  title: L("Кошельки и on/off-ramp", "Wallets and on/off-ramps", "Billeteras y on/off-ramp"),
  cap: L("Сверху два вида кошельков: ключ у владельца или у компании. Снизу путь денег: карта или банк → on-ramp с проверкой KYC → стейблкоины на кошельке агента → off-ramp обратно в обычные деньги.",
    "Top: two kinds of wallet: the owner holds the key, or a company does. Bottom: the money path: card or bank → on-ramp with KYC → stablecoins in the agent's wallet → off-ramp back to regular money.",
    "Arriba: dos tipos de billetera: la clave la tiene el dueño o una empresa. Abajo: el camino del dinero: tarjeta o banco → on-ramp con KYC → stablecoins en la billetera del agente → off-ramp de vuelta a dinero normal."),
  nodes: [
    n("noncust", "non-custodial|некастодиальн|no custodi|own key|свой ключ", L("Некастодиальный", "Non-custodial", "No custodial"), L("Ключ у владельца или агента: свобода и полная ответственность", "The owner or agent holds the key: freedom and full responsibility", "La clave la tiene el dueño o el agente: libertad y responsabilidad total")),
    n("cust", "custodial|кастодиальн|custodi|company|компани|empresa|bank|банк|banco", L("Кастодиальный", "Custodial", "Custodial"), L("Ключ у компании, как в банке: удобно, но нужно доверять", "A company holds the key, like a bank: convenient, but needs trust", "La clave la tiene una empresa, como un banco: cómodo, pero exige confianza")),
    n("onramp", "on-ramp|card|карт|tarjeta|bank transfer|банковск|transferencia", L("On-ramp", "On-ramp", "On-ramp"), L("Обычные деньги → стейблкоин: картой или банковским переводом", "Regular money → stablecoin: by card or bank transfer", "Dinero normal → stablecoin: con tarjeta o transferencia")),
    n("kyc", "KYC|check|провер|verific", L("KYC", "KYC", "KYC"), L("Сервис проверяет клиента", "The service checks the customer", "El servicio verifica al cliente")),
    n("offramp", "off-ramp|back|обратн|vuelta", L("Off-ramp", "Off-ramp", "Off-ramp"), L("Стейблкоин → обычные деньги", "Stablecoin → regular money", "Stablecoin → dinero normal")),
  ],
  steps: [
    s("noncust", [], "Кто держит ключ — тот и владеет деньгами. В некастодиальном кошельке ключ у самого владельца или его агента: полная свобода, но потерял ключ — потерял деньги.", "Whoever holds the key owns the money. In a non-custodial wallet the owner or their agent holds the key: full freedom, but lose the key and you lose the money.", "Quien tiene la clave es dueño del dinero. En una billetera no custodial la clave la tiene el dueño o su agente: libertad total, pero si pierdes la clave pierdes el dinero."),
    s("cust", [], "В кастодиальном кошельке ключ хранит компания, как банк: удобнее и можно восстановить доступ, но приходится доверять компании.", "In a custodial wallet a company keeps the key, like a bank: easier, and access can be recovered, but you have to trust the company.", "En una billetera custodial la clave la guarda una empresa, como un banco: más cómodo y se puede recuperar el acceso, pero hay que confiar en la empresa."),
    s("onramp", ["in"], "Чтобы агент мог платить, на его кошелёк сначала кладут деньги. Обмен обычных денег на стейблкоин — on-ramp, обычно картой или банковским переводом.", "For an agent to pay, its wallet first needs money. Swapping regular money for a stablecoin is an on-ramp, usually by card or bank transfer.", "Para que un agente pague, primero hay que cargar su billetera. Cambiar dinero normal por stablecoin es un on-ramp, normalmente con tarjeta o transferencia."),
    s("kyc", ["in"], "Сервис on-ramp проверяет клиента (KYC). Удобный on-ramp — одна из главных задач агентных платёжных сервисов: пополнить агента должно быть так же просто, как оплатить покупку.", "The on-ramp service checks the customer (KYC). An easy on-ramp is a key job for agent payment services: topping up an agent should be as easy as paying for a purchase.", "El servicio de on-ramp verifica al cliente (KYC). Un on-ramp sencillo es una tarea clave de los servicios de pago para agentes: recargar un agente debe ser tan fácil como pagar una compra."),
    s("offramp", ["out"], "Обратный обмен стейблкоина на обычные деньги называют off-ramp.", "Swapping a stablecoin back to regular money is called an off-ramp.", "Cambiar la stablecoin de vuelta a dinero normal se llama off-ramp."),
  ],
};
