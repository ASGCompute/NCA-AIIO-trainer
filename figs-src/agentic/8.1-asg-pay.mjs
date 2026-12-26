import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-8-1", topic: "8.1",
  title: L("ASG Pay: пополнение агента", "ASG Pay: funding an agent", "ASG Pay: recargar un agente"),
  cap: L("Агент создаёт одну ссылку на пополнение, человек открывает её и платит удобным способом: картой или банком, мостом из другой сети или переводом с кошелька. Агент получает USDC на свой адрес.",
    "The agent creates one funding link; a person opens it and pays the way they like: card or bank, a bridge from another network, or a wallet transfer. The agent receives USDC at its address.",
    "El agente crea un único enlace de recarga; una persona lo abre y paga como prefiera: tarjeta o banco, un puente desde otra red o una transferencia desde una billetera. El agente recibe USDC en su dirección."),
  nodes: [
    n("link", "link|ссылк|enlace|funding|пополнен|recarga", L("Ссылка на пополнение", "Funding link", "Enlace de recarga"), L("Агент создаёт одну ссылку и отправляет её человеку", "The agent creates one link and sends it to a person", "El agente crea un enlace y se lo envía a una persona")),
    n("card", "card|карт|tarjeta|bank|банк|banco|Stripe", L("Карта или банк", "Card or bank", "Tarjeta o banco"), L("Покупка USDC через Stripe", "Buying USDC through Stripe", "Compra de USDC a través de Stripe")),
    n("bridge", "bridge|мост|puente|network|сеть|red", L("Мост из другой сети", "Bridge from another network", "Puente desde otra red"), L("Средства переходят из другой сети", "Funds move over from another network", "Los fondos pasan desde otra red")),
    n("wallet", "wallet|кошел|billetera|transfer|перевод|transferencia", L("Перевод с кошелька", "Wallet transfer", "Transferencia desde billetera"), L("Прямой перевод с кошелька человека", "A direct transfer from the person's wallet", "Una transferencia directa desde la billetera de la persona")),
    n("agent", "agent|агент|agente|USDC|SDK|MCP|EVM|Base|Solana|Stellar|x402|MPP", L("USDC у агента", "USDC at the agent", "USDC en el agente"), L("EVM (включая Base), Solana, Stellar; x402 и MPP; SDK и MCP-сервер", "EVM (incl. Base), Solana, Stellar; x402 and MPP; SDK and MCP server", "EVM (incl. Base), Solana, Stellar; x402 y MPP; SDK y servidor MCP")),
  ],
  steps: [
    s("link", ["l"], "Чтобы агент мог платить, кто-то должен положить деньги в его кошелёк. ASG Pay решает это так: агент создаёт одну ссылку на пополнение, а человек открывает её.", "For an agent to pay, someone has to put money into its wallet. ASG Pay solves it like this: the agent creates one funding link and a person opens it.", "Para que un agente pague, alguien tiene que poner dinero en su billetera. ASG Pay lo resuelve así: el agente crea un enlace de recarga y una persona lo abre."),
    s("card", ["c"], "Первый путь — карта или банк: человек покупает USDC через Stripe.", "Path one: card or bank; the person buys USDC through Stripe.", "Camino uno: tarjeta o banco; la persona compra USDC a través de Stripe."),
    s("bridge", ["b"], "Второй — мост из другой сети.", "Path two: a bridge from another network.", "Camino dos: un puente desde otra red."),
    s("wallet", ["w"], "Третий — прямой перевод с кошелька.", "Path three: a direct transfer from a wallet.", "Camino tres: una transferencia directa desde una billetera."),
    s("agent", ["c", "b", "w"], "Как бы человек ни платил, агент получает USDC на свой адрес. ASG Pay работает с сетями EVM (включая Base), Solana и Stellar и поддерживает x402 и MPP. Код страницы пополнения открыт, а SDK и MCP-сервер позволяют агенту самому создать ссылку, когда деньги заканчиваются.", "However the person pays, the agent receives USDC at its address. ASG Pay works with EVM networks (including Base), Solana and Stellar and supports x402 and MPP. The funding page code is open, and the SDK and MCP server let an agent create a link by itself when money runs low.", "Pague como pague la persona, el agente recibe USDC en su dirección. ASG Pay funciona con redes EVM (incluida Base), Solana y Stellar y admite x402 y MPP. El código de la página de recarga es abierto, y el SDK y el servidor MCP permiten al agente crear un enlace por sí mismo cuando se queda sin dinero."),
  ],
};
