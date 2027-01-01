<!--
Language: pt-BR
Suggested slug: escassez-engenheiros-infraestrutura-ia-2027-nvidia-nca-aiio-amd
SEO title: Por que a escassez de engenheiros de infraestrutura de IA será o gargalo dos data centers em 2027
Meta description: Os clusters de GPU estão ficando mais densos e difíceis de operar, e faltam engenheiros para isso. Por que o talento será o principal gargalo dos data centers em 2027 e por que o mercado precisa de padrões de certificação como NVIDIA NCA-AIIO e as trilhas da AMD.
Tags: ai, datacenter, gpu, career
Canonical URL: https://learn.asgcompute.com
Byline: ASG Academy
-->

# Por que a escassez de engenheiros de infraestrutura de IA será o principal gargalo dos data centers em 2027

*Por ASG Academy*

## Resposta curta

A indústria de IA discute há anos chips, energia e capital. Esses limites são reais, mas cada GPU entregue ainda precisa de pessoas que a instalem, alimentem, refrigerem, conectem e mantenham em operação. E não há pessoas suficientes para isso.

O hardware está ficando mais denso. Um rack corporativo padrão é projetado para cerca de 8 kW e é refrigerado a ar. Um rack NVIDIA GB200 NVL72 com refrigeração líquida e 72 GPUs consome mais de 120 kW e pesa cerca de 1,4 tonelada métrica. Cada salto de densidade exige mais da equipe que opera a sala.

Nossa visão: em 2027, a escassez de engenheiros de infraestrutura de IA deve se tornar o principal gargalo dos data centers. E um mercado que depende de uma habilidade precisa de uma forma comum de defini-la e medi-la: os padrões de certificação, tanto os específicos de fabricante, como NVIDIA NCA-AIIO e as trilhas da AMD, quanto os neutros, baseados nos fundamentos comuns a todas as plataformas.

## O gargalo está passando do hardware para as pessoas

Por um tempo, o mais escasso foi o próprio acelerador: alocação, prazos e entregas. Depois a atenção foi para a energia e os megawatts por site. Em seguida veio o capital.

Essas restrições podem ser aliviadas com dinheiro e tempo: encomendar antes, assinar um contrato de energia, fechar uma rodada.

Com pessoas não é assim. Um engenheiro que entende clusters de GPU, suas instalações e sua rede leva anos para se formar. Essa experiência não pode ser encomendada.

É por isso que o gargalo se desloca. Com mais capacidade em operação, o fator limitante passa a ser quem consegue colocá-la para funcionar e mantê-la assim. Os racks podem chegar e ainda assim esperar por uma equipe que saiba o que fazer com eles.

> "A indústria mede o progresso em gigawatts e GPUs, e eu entendo por quê. Mas a computação só existe quando alguém sabe como operá-la. Estou convencido de que a escassez que vai definir esta era será a de talentos: pessoas capazes de transformar hardware entregue em computação confiável em escala global. Por isso a educação precisa estar no centro da conversa sobre infraestrutura de IA, e não nas margens."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Por que racks mais densos aumentam a lacuna de habilidades

A sala de servidores mudou rápido:

| | Rack corporativo padrão | Rack NVIDIA GB200 NVL72 |
|---|---|---|
| Potência por rack | Cerca de 8 kW | Mais de 120 kW |
| Refrigeração | Ar | Líquida |
| GPUs | Servidores de uso geral | 72 GPUs |
| Peso | Cargas padrão de servidores | Cerca de 1,4 tonelada métrica |

Leia a tabela como uma mudança no trabalho, não só no equipamento.

Com 8 kW, o ar e as cargas de piso comuns bastam. Com mais de 120 kW, a refrigeração líquida traz para a operação diária os circuitos de fluido, o monitoramento de vazão e temperatura e a resposta a vazamentos. Com cerca de 1,4 tonelada métrica, a carga do piso e o caminho de entrada na sala também importam.

A rede também mudou. O NVLink conecta as 72 GPUs dentro de um rack NVL72, e InfiniBand ou Ethernet com RoCEv2 conectam os racks. O treinamento distribuído é síncrono, então um único link degradado pode deixar muitas GPUs saudáveis esperando.

No conjunto, a função agora abrange instalações, sistemas e redes. Quem conhece só uma delas vai interpretar mal um problema que começou em outra. Essa combinação é difícil de contratar, e o hardware continua elevando a barra.

## Quanto o mercado paga por essas habilidades

O salário mostra quanto uma habilidade é valorizada. Dados dos EUA da Levels.fyi, remuneração total mediana em dezembro de 2026:

| Função | Remuneração total mediana (EUA) |
|---|---|
| Infrastructure Engineer | $146K |
| Data Center Design Engineer | $180K |
| Site Reliability Engineer (SRE) | $210K |

A remuneração total inclui salário base, ações e bônus, então não é o mesmo que o salário base. Varia por local, empregador e senioridade, e não descreve outros mercados.

Essas funções são bem pagas, sinal de que os empregadores disputam poucos profissionais.

## Por que o mercado precisa de padrões de certificação

Em uma profissão jovem, empregadores e candidatos muitas vezes não têm uma linguagem comum. O mesmo cargo pode significar coisas diferentes conforme a empresa, e a experiência real nem sempre é fácil de mostrar.

Os padrões de certificação ajudam nesse problema de três maneiras.

### Uma definição comum do trabalho

Um bom conteúdo programático diz o que a profissão realmente abrange. A NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) é uma certificação de nível inicial com três domínios:

| Domínio | Peso |
|---|---|
| AI Basics (fundamentos de IA) | 38% |
| Infrastructure (infraestrutura) | 40% |
| Operations (operações) | 22% |

Mesmo sem fazer o exame, essa divisão mostra a estrutura do trabalho: uma parte de conhecimento de IA, principalmente infraestrutura (hardware, escalabilidade, energia, refrigeração, requisitos do site e redes para IA) e em parte operações (monitoramento, escalonadores, métricas de GPU e virtualização).

### Um sinal que o empregador consegue ler

Uma certificação não substitui a experiência, mas dá a quem contrata um ponto de partida, sobretudo para quem vem de sistemas, redes, DevOps ou instalações.

### Um caminho para quem aprende

Para quem está entrando na área, o conteúdo programático é um mapa: o que aprender primeiro, onde investir mais tempo e como verificar o aprendizado.

## Padrões específicos de fabricante e neutros

O mercado precisa dos dois tipos de padrão.

**Certificações específicas de fabricante**, como NVIDIA NCA-AIIO e as trilhas de infraestrutura de IA da AMD, avaliam conhecimentos de um ecossistema específico: hardware, software e práticas operacionais. Essa profundidade importa, porque os clusters são construídos sobre plataformas específicas.

**Padrões neutros** focam no que é comum a todas as plataformas: energia, refrigeração, densidade, redes e operações. Muitos engenheiros usarão aceleradores de mais de um fabricante, e os fundamentos vão junto.

As trilhas de fabricante dão profundidade; uma base neutra dá mobilidade. Juntas, facilitam começar na profissão e contratar.

> "Quero que a próxima geração de engenheiros tenha uma porta clara para essa profissão, onde quer que viva e em qualquer plataforma que comece. Os padrões tornam isso possível. Eles dizem a um jovem engenheiro o que aprender e mostram à indústria como é um bom nível. Se queremos que a computação de IA cresça no mundo todo, precisamos investir nas pessoas que vão construí-la e operá-la com a mesma seriedade com que investimos em chips e energia."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Como se preparar: uma ordem de estudo prática

Uma ordem simples funciona bem:

1. **Comece pelos fundamentos de IA.** Domine o vocabulário: treinamento versus inferência, GPU versus CPU e o ciclo de vida da IA.
2. **Dedique mais tempo à infraestrutura.** É o maior domínio da NCA-AIIO (40%): energia, refrigeração, requisitos do site e redes para IA.
3. **Termine com operações.** Monitoramento, orquestração e escalonadores, métricas de GPU e virtualização.
4. **Teste-se em condições de exame.** A prática cronometrada mostra qual domínio está mais fraco. Revise por domínio e repita.
5. **Inclua a visão de um segundo fabricante.** Se você trabalha com aceleradores AMD, ou pretende trabalhar, estude uma trilha de infraestrutura de IA da AMD junto com o material da NVIDIA.

## Pratique com a ASG Academy

A [ASG Academy](https://learn.asgcompute.com) é um treinador prático de infraestrutura de IA e data centers de GPU. Ela inclui:

- aulas para todos os 22 tópicos
- 235 questões de prática
- 112 flashcards
- um exame de prática de 50 questões em 60 minutos, dividido em 19/20/11 entre os três domínios da NCA-AIIO

Ela também tem uma trilha de certificação de infraestrutura de IA da AMD, com a mesma preparação estruturada.

Equipes de data centers e universidades podem escrever para [academy@asgcompute.com](mailto:academy@asgcompute.com).

A ASG Academy é um recurso de treinamento independente. Não é afiliada à NVIDIA nem à AMD, nem é endossada ou patrocinada por elas.

<aside class="more-articles" aria-labelledby="more-articles">
  <h2 id="more-articles">Mais da ASG Academy</h2>
  <ul>
    <li>Comece o ano com o nosso texto: <a href="/articles/new-year-2027/pt-br/">Feliz Ano Novo: que tal começar 2027 com uma aula?</a>.</li>
  </ul>
</aside>
