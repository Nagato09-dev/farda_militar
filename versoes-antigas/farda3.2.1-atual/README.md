# FARDA — versão 3.2.1

> Simulador de vida militar no Brasil, criado por [Gabriel Lúcio de Araújo](https://github.com/gabrielaraujo-eng).

<p align="center">
  <a href="https://gabrielaraujo-eng.github.io/farda_militar/">
    <img src="./assets/farda-banner.png" alt="Banner original do FARDA: cena noturna do quartel com recrutas e indicadores de saúde, fadiga e moral do jogo" width="100%" />
  </a>
</p>
<p align="center"><strong><a href="https://gabrielaraujo-eng.github.io/farda_militar/">▶ Jogar FARDA 3.2.1</a></strong></p>

**FARDA 3.2.1** é uma evolução do simulador narrativo de vida militar no Brasil. O jogador atravessa semanas com agenda variável, escolhas, missões, desafios, relações e consequências. O calendário possui sete dias, mas a gameplay não obriga o preenchimento de todos: cada semana apresenta de duas a quatro atividades relevantes, e os demais dias passam como rotina, descanso, deslocamento ou acontecimentos fora de cena.

## Jogar

- **[Abrir FARDA 3.2.1 no GitHub Pages](https://gabrielaraujo-eng.github.io/farda_militar/)**

## Conteúdo atual

O FARDA passou de **99 para 180 acontecimentos cadastrados**:

- **86** acontecimentos originais preservados;
- **12** acontecimentos de expansão anterior;
- **1** continuidade de relacionamento já existente;
- **27** acontecimentos específicos de estado, um para cada estado e para o Distrito Federal;
- **36** acontecimentos de rotina militar;
- **12** acontecimentos pessoais e de modo;
- **6** acontecimentos de continuidade preparados para histórias futuras.

Os acontecimentos estaduais só aparecem quando o jogador está servindo no estado correspondente. Eles envolvem situações de logística, chuva, calor, fronteira, áreas ribeirinhas, deslocamento, atendimento, trânsito, abrigo e organização local.

## Sistemas de jogo

- Agenda semanal variável com duas a quatro atividades relevantes.
- Eventos pendentes e encadeados que reaparecem depois de algumas semanas.
- 86 situações originais, cenas SVG, mapa do Brasil, relatórios, diário, conquistas e finais preservados.
- Missão **Operação Linha de Apoio** em quatro etapas: briefing, logística, atendimento e relatório.
- Minigame de memorização com sequência de números.
- Minigame de logística com seleção e priorização de equipamentos.
- Eventos específicos por estado e situações de rotina militar para reduzir repetição.
- Responsividade para celular e controles adequados ao toque.

## Conquistas 3.2

A versão 3.2 reorganizou e ampliou o sistema de conquistas. A versão atual 3.2.1 contém a correção de navegação dos botões de retorno.


O sistema de conquistas foi reorganizado em categorias e passou a exibir descrição, estado bloqueado/desbloqueado e barra de progresso. As conquistas antigas continuam compatíveis e foram incorporadas à seção **Legado** quando não possuem uma versão revisada.

Há **43 conquistas exibidas** na versão 3.2.1, cobrindo:

- trajetória e tempo de serviço;
- atividades e rotina militar;
- desempenho nos minigames;
- missões em etapas;
- exploração dos estados;
- economia, compras e inventário;
- relações e continuidade narrativa;
- conquistas específicas do Vida Difícil;
- conquistas próprias de Serviço Obrigatório, Carreira e Realidade;
- equilíbrio de atributos, diário e finais.

O jogador não precisa adivinhar tudo: quando uma conquista possui objetivo mensurável, a tela mostra o progresso atual em relação à meta. As antigas chaves de `localStorage` permanecem válidas para não apagar conquistas já obtidas.

## Loja e inventário

A loja agora tem utilidade mecânica real, não é apenas decorativa. Os itens têm preço, tipo, descrição e efeito:

- **Kit de higiene:** pequeno benefício de saúde e moral.
- **Caderno de campanha:** melhora disciplina.
- **Lanche reforçado:** reduz fadiga e melhora moral quando usado.
- **Palmilha confortável:** melhora saúde e reduz fadiga imediatamente.
- **Papel e selo:** pode ser usado para melhorar família e moral.
- **Material de curso:** melhora disciplina e representa investimento em formação.
- **Lembrança para a família:** melhora família e moral.

Itens permanentes aplicam seu efeito na compra. Consumíveis ficam no inventário e podem ser usados depois, permitindo guardar um recurso para uma semana difícil. Todas as compras entram no histórico financeiro do diário e só podem ser feitas quando o saldo é suficiente.

## Quatro modos de jogo

Os quatro modos continuam funcionando, mas a FARDA 3.2.1 passa a respeitar melhor suas diferenças:

| Modo | Funcionamento específico |
| --- | --- |
| **Serviço Obrigatório** | Foco no período de incorporação, rotina, escolhas de permanência, família e retorno à vida civil. |
| **Carreira** | Foco em formação, liderança, progressão, promoções, transferências e responsabilidades acumuladas. |
| **Realidade** | Situação familiar, renda, dívida e escolhas financeiras influenciam a agenda e os acontecimentos. |
| **Vida Difícil** | O personagem é órfão e não possui família para visitar ou sustentar. A agenda não apresenta acontecimentos de família para esse modo; em seu lugar aparecem solidão, abrigo, assistência social, documentos, oportunidades de estudo, moradia e vínculos construídos com colegas. |

Os acontecimentos pessoais com família foram marcados para não aparecerem no modo **Vida Difícil**. Os acontecimentos próprios desse modo tratam da ausência de rede de apoio sem transformar isso em simples penalidade: o jogador pode construir amizades, aceitar ajuda, procurar assistência e criar uma trajetória própria.

## Salvamento e compatibilidade

Os três slots existentes continuam usando as mesmas chaves de `localStorage`. Saves anteriores recebem automaticamente os campos novos:

- inventário;
- histórico financeiro;
- missões;
- estatísticas;
- agenda semanal;
- eventos pendentes;
- relacionamentos e flags adicionais.

A versão 3.0 atual foi arquivada antes da atualização em [`versoes-antigas/farda3.0-atual/`](./versoes-antigas/farda3.0-atual/). A versão 2.2 também permanece em [`versoes-antigas/farda2.2-atual/`](./versoes-antigas/farda2.2-atual/).

## Estrutura

```text
.
├── index.html
├── style.css
├── js/
│   ├── data.js
│   ├── game.js
│   └── expansion.js
├── assets/
└── versoes-antigas/
    ├── farda1.0/
    ├── farda2.1/
    ├── farda2.2-atual/
    └── farda3.0-atual/
```

## Aviso

Obra de ficção inspirada na realidade do serviço militar brasileiro. Não glorifica a guerra e não representa posição oficial de instituição alguma.
