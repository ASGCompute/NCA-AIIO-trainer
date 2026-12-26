import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-5-3", topic: "5.3",
  title: L("Стейблкоины и USDC", "Stablecoins and USDC", "Stablecoins y USDC"),
  cap: L("Один токен = один доллар: USDC обеспечен наличными и краткосрочными гособлигациями США и обменивается 1:1. Он выпущен в разных сетях; между ними нужен мост. Справа — закон GENIUS Act 2025 года.",
    "One token = one dollar: USDC is backed by cash and short-term US Treasuries and redeems 1:1. It's issued on several networks; moving between them needs a bridge. Right: the 2025 GENIUS Act.",
    "Un token = un dólar: USDC está respaldado por efectivo y bonos del Tesoro de EE. UU. a corto plazo y se canjea 1:1. Se emite en varias redes; moverlo entre ellas requiere un puente. Derecha: la ley GENIUS de 2025."),
  nodes: [
    n("peg", "stablecoin|стейблкоин|peg|привязан|vinculad|1:1|dollar|доллар|dólar", L("1 токен = 1 доллар", "1 token = 1 dollar", "1 token = 1 dólar"), L("Цена привязана к обычной валюте, чаще к доллару", "Its price is pegged to a regular currency, usually the dollar", "Su precio está vinculado a una moneda normal, casi siempre el dólar")),
    n("reserve", "USDC|Circle|reserve|резерв|reserva|Treasur|облигац|bono", L("USDC и резервы", "USDC and reserves", "USDC y reservas"), L("USDC компании Circle: наличные и краткосрочные гособлигации США", "Circle's USDC: cash and short-term US Treasuries", "USDC de Circle: efectivo y bonos del Tesoro a corto plazo")),
    n("chains", "Ethereum|Base|Solana|Stellar|network|сет|red", L("Разные сети", "Several networks", "Varias redes"), L("Ethereum, Base, Solana, Stellar — тот же доллар в разных сетях", "Ethereum, Base, Solana, Stellar: the same dollar on different networks", "Ethereum, Base, Solana, Stellar: el mismo dólar en distintas redes")),
    n("bridge", "bridge|мост|puente|swap|обмен|intercambio", L("Мост между сетями", "Bridge between networks", "Puente entre redes"), L("Перевод между сетями требует моста или обмена", "Moving between networks needs a bridge or a swap", "Mover entre redes requiere un puente o un intercambio")),
    n("genius", "GENIUS|law|закон|ley|2025", L("GENIUS Act", "GENIUS Act", "Ley GENIUS"), L("США, 2025: полное обеспечение резервами и регулярная отчётность", "US, 2025: full reserve backing and regular reporting", "EE. UU., 2025: respaldo total con reservas e informes regulares")),
  ],
  steps: [
    s("peg", [], "Стейблкоин — токен в блокчейне, цена которого привязана к обычной валюте, чаще всего к доллару: один токен равен одному доллару.", "A stablecoin is a blockchain token whose price is pegged to a regular currency, usually the dollar: one token equals one dollar.", "Una stablecoin es un token de blockchain cuyo precio está vinculado a una moneda normal, casi siempre el dólar: un token vale un dólar."),
    s("reserve", ["redeem"], "Самый распространённый в платежах агентов — USDC компании Circle. Он обеспечен наличными и краткосрочными гособлигациями США и обменивается обратно один к одному.", "The most common one in agent payments is Circle's USDC. It's backed by cash and short-term US Treasuries and redeems back one to one.", "La más usada en pagos de agentes es USDC de Circle. Está respaldada por efectivo y bonos del Tesoro a corto plazo y se canjea uno a uno."),
    s("chains", [], "USDC выпускается в нескольких блокчейнах, например Ethereum, Base, Solana и Stellar. Это один и тот же доллар, но в разных сетях.", "USDC is issued on several blockchains, such as Ethereum, Base, Solana and Stellar. It's the same dollar on different networks.", "USDC se emite en varias blockchains, como Ethereum, Base, Solana y Stellar. Es el mismo dólar en distintas redes."),
    s("bridge", ["br"], "Перевод между сетями требует моста или обмена.", "Moving between networks needs a bridge or a swap.", "Mover entre redes requiere un puente o un intercambio."),
    s("genius", [], "В США в 2025 году принят закон GENIUS Act о платёжных стейблкоинах: полное обеспечение резервами и регулярная отчётность. Для агента стейблкоин — доллар, который программа отправит сама, мгновенно и за доли цента.", "In 2025 the US passed the GENIUS Act on payment stablecoins: full reserve backing and regular reporting. For an agent a stablecoin is a dollar a program can send by itself, instantly, for a fraction of a cent.", "En 2025 EE. UU. aprobó la ley GENIUS sobre stablecoins de pago: respaldo total y informes regulares. Para un agente, una stablecoin es un dólar que un programa envía solo, al instante y por una fracción de centavo."),
  ],
};
