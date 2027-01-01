<!--
Language: pt-BR
Target platforms: TabNews, DEV.to, Medium
SEO title: Cluster GPU, racks de 120 kW e preparação para NCA-AIIO
Meta description: Como funciona um cluster GPU: NVLink, InfiniBand e RoCEv2, racks DGX H100 de 40 kW e GB200 NVL72 de 120+ kW, e um plano de estudo para a NCA-AIIO.
Tags: gpu, datacenter, nvidia, infraestrutura
Canonical URL: https://learn.asgcompute.com
Byline: ASG Academy
-->

# Arquitetura de cluster GPU, física de racks de 120 kW e preparação para NVIDIA NCA-AIIO e certificações de infraestrutura de IA da AMD

*Por ASG Academy*

## Resposta curta

Um cluster GPU são servidores com GPU ligados para agir como uma máquina só. Dentro de um nó ou de um domínio NVL, as GPUs conversam por NVLink. Entre nós, usam InfiniBand ou Ethernet com RoCEv2. O treinamento distribuído é síncrono, então o job anda na velocidade do enlace mais lento.

Um rack corporativo padrão é projetado para cerca de 8 kW, com refrigeração a ar. Um rack com quatro NVIDIA DGX H100, de até cerca de 10,2 kW e cerca de 130 kg cada, chega a cerca de 40 kW. Um rack NVIDIA GB200 NVL72 consome cerca de 120+ kW, usa refrigeração líquida e pesa cerca de 1,4 tonelada.

O exame NVIDIA NCA-AIIO cobre três domínios: fundamentos de IA (38%), infraestrutura (40%) e operações (22%). A ASG Academy tem exames de prática de 50 questões em 60 minutos e uma trilha AMD em [learn.asgcompute.com](https://learn.asgcompute.com).

## Como um cluster GPU é montado

Vale olhar o cluster em camadas. Embaixo fica o nó: um servidor com várias GPUs, CPUs, memória, armazenamento local e placas de rede. Acima vem o rack, com os nós, a distribuição de energia e muitas vezes os switches top-of-rack. Mais acima está a fabric, a rede que junta vários racks num cluster.

Cada camada falha do seu jeito. Um nó pode perder uma GPU ou uma placa. Um rack pode estourar o orçamento de energia ou a refrigeração. A fabric pode congestionar ou perder pacotes em um único enlace. O job sente tudo isso, porque os passos são coordenados no cluster inteiro.

Por isso esse trabalho fica entre facilities de data center, administração de sistemas e redes. Quem domina só uma dessas funções costuma ler errado um problema que começou em outra.

## NVLink, InfiniBand e RoCEv2: qual rede faz o quê

**NVLink** conecta as GPUs dentro de um nó e, nos sistemas NVL, dentro de um domínio em escala de rack. No GB200 NVL72, ele une as 72 GPUs do rack, que trocam dados como um único domínio.

**InfiniBand** e **Ethernet com RoCEv2** levam o tráfego entre nós e entre racks. Os dois suportam RDMA: uma máquina escreve na memória de outra sem passar pela CPU em cada transferência. Isso pesa em operações como all-reduce, em que cada GPU compartilha seus gradientes com as outras a cada passo.

Um job de treinamento anda na velocidade do enlace mais lento. Se um cabo, uma porta ou um caminho por um switch estiver degradado, as GPUs atrás dele terminam atrasadas e as outras esperam. Centenas de GPUs saudáveis podem ficar paradas por um enlace ruim.

Então, se um job está mais lento do que o esperado, olhe a fabric antes de culpar as GPUs. Procure erros de enlace, retransmissões e portas que negociaram uma velocidade abaixo da planejada.

## Física do rack: de 8 kW a 120+ kW

A densidade de potência muda o resto da sala:

| | Rack corporativo padrão | Rack com 4x NVIDIA DGX H100 | Rack NVIDIA GB200 NVL72 |
|---|---|---|---|
| Potência por rack | Cerca de 8 kW | Cerca de 40 kW (4 x até cerca de 10,2 kW) | Cerca de 120+ kW |
| Refrigeração | Ar | Ar, com demanda de vazão bem maior | Refrigeração líquida |
| Peso | Cargas comuns de servidores | Cerca de 130 kg por DGX H100 | Cerca de 1,4 tonelada métrica por rack |
| Rede das GPUs | Ethernet padrão | NVLink dentro de cada nó; InfiniBand ou RoCEv2 entre nós | NVLink entre as 72 GPUs do rack; InfiniBand ou Ethernet entre racks |
| Foco principal da operação | Instalação, cabeamento, monitoramento básico | Saúde das GPUs, diagnóstico da fabric, orçamento de energia do rack | Monitoramento do circuito líquido, resposta a vazamentos, carga do piso e rota de entrega |

### Refrigeração

O ar funciona bem em 8 kW e ainda pode funcionar perto de 40 kW se a sala foi projetada para isso. Em 120+ kW por rack, o ar deixa de ser prático. Na refrigeração líquida direta no chip, placas frias sobre os chips levam o calor por uma CDU até o circuito de água do prédio. Surgem tarefas novas: acompanhar vazão e temperatura, checar vazamentos e manter a CDU.

### Peso e rota de entrega

Um DGX H100 pesa cerca de 130 kg. Um rack GB200 NVL72 pesa cerca de 1,4 tonelada métrica. Pisos elevados antigos muitas vezes não aguentam essa carga. O caminho até a sala também importa: rampas, elevadores e soleiras.

### Uma conta que vale fazer na mão

Uma sala de 8 kW por rack planeja colocar quatro DGX H100 no mesmo rack. Quatro vezes 10,2 kW dá 40,8 kW, cerca de cinco vezes o projeto do rack. A saída é colocar menos sistemas por rack, ou atualizar a distribuição de energia e a refrigeração. Fazer essa conta antes de o hardware chegar é habilidade básica da função.

> "Quando um treinamento está mais lento do que deveria, eu não começo pelas GPUs. Olho a fabric atrás de um enlace fraco e verifico se o rack está batendo no limite de energia ou de refrigeração. Na maior parte das vezes, a resposta está em um desses dois lugares."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Preparação para NVIDIA NCA-AIIO e certificações de infraestrutura de IA da AMD

NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) é uma certificação de nível inicial, com conteúdo próximo do trabalho acima.

| Domínio | Peso | O que cobre |
|---|---|---|
| Fundamentos de IA (Essential AI Knowledge) | 38% | Base de IA, ML e aprendizado profundo; treinamento versus inferência; GPU versus CPU; ciclo de vida da IA; stack de software da NVIDIA |
| Infraestrutura | 40% | Hardware para treinamento; escala de GPUs; energia e refrigeração; requisitos do site; componentes do cluster; redes para IA; DPUs |
| Operações | 22% | Gestão e monitoramento; orquestração e escalonadores; métricas de GPU; virtualização |

Ordem de estudo:

1. Comece pelos fundamentos de IA.
2. Dedique mais tempo à infraestrutura, o maior domínio (40%): energia, refrigeração, requisitos do site e redes para IA.
3. Termine com operações: monitoramento, escalonadores e métricas de GPU.
4. Faça exames de prática de 50 questões em 60 minutos e revise o resultado por domínio, até o mais fraco deixar de ser fraco.

A ASG Academy também tem uma trilha de certificação de infraestrutura de IA da AMD, para quem trabalha com aceleradores AMD.

## Prática com a ASG Academy

A [ASG Academy](https://learn.asgcompute.com) é um treinador prático de infraestrutura de IA, com aulas, questões no estilo do exame e exames de prática baseados na NCA-AIIO.

Times de data center e universidades podem escrever para [academy@asgcompute.com](mailto:academy@asgcompute.com).

A ASG Academy é um recurso de treinamento independente. Não é afiliada, endossada nem patrocinada pela NVIDIA ou pela AMD.

## FAQ

### Qual é a diferença entre NVLink e InfiniBand?

O NVLink conecta GPUs dentro de um nó ou de um domínio NVL, como as 72 GPUs de um GB200 NVL72. O InfiniBand, como o Ethernet com RoCEv2, conecta nós e racks. Os dois suportam RDMA.

### Por que um job de treinamento anda na velocidade do enlace mais lento?

O treinamento distribuído é síncrono. As GPUs trocam gradientes e esperam umas pelas outras. Se um enlace está lento ou perde pacotes, as GPUs atrás dele chegam atrasadas e o resto espera.

### Quanta potência um rack GB200 NVL72 usa em comparação com um rack padrão?

Um rack corporativo padrão é projetado para cerca de 8 kW e usa refrigeração a ar. Um rack com quatro DGX H100 chega a cerca de 40 kW. Um rack GB200 NVL72 consome cerca de 120+ kW, usa refrigeração líquida e pesa cerca de 1,4 tonelada métrica.

### O que o exame NVIDIA NCA-AIIO cobre?

Três domínios: fundamentos de IA (38%), infraestrutura (40%) e operações (22%). Os exames de prática da ASG Academy seguem esses pesos, com 50 questões em 60 minutos. A ASG Academy também oferece uma trilha de certificação de infraestrutura de IA da AMD.

<aside class="more-articles" aria-labelledby="more-articles">
  <h2 id="more-articles">Mais da ASG Academy</h2>
  <ul>
    <li>Comece o ano com o nosso texto: <a href="/articles/new-year-2027/pt-br/">Feliz Ano Novo: que tal começar 2027 com uma aula?</a>.</li>
  </ul>
</aside>
