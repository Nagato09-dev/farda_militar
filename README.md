# FARDA — versão 2.2

> Simulador de vida militar no Brasil, criado por [Gabriel Lúcio de Araújo](https://github.com/gabrielaraujo-eng).

<p align="center">
  <a href="https://gabrielaraujo-eng.github.io/farda_militar/">
    <img src="./assets/farda-banner.png" alt="Banner original do FARDA: cena noturna do quartel com recrutas e indicadores de saúde, fadiga e moral do jogo" width="100%" />
  </a>
</p>
<p align="center"><strong><a href="https://gabrielaraujo-eng.github.io/farda_militar/">▶ Jogar FARDA 2.2</a></strong></p>

**FARDA 2.2** é um jogo narrativo de escolhas sobre a vida militar no Brasil. A cada semana, suas decisões alteram saúde, fadiga, moral, estresse, pelotão, disciplina, família e dinheiro — e algumas consequências voltam mais tarde.

## Jogar

- **[Abrir FARDA 2.2 no GitHub Pages](https://gabrielaraujo-eng.github.io/farda_militar/)**

## Versões

- **Atual:** 2.2, publicada na raiz do repositório.
- **Anterior:** [2.1, arquivada em `versoes-antigas/farda2.1/`](https://github.com/gabrielaraujo-eng/farda_militar/tree/main/versoes-antigas/farda2.1).
- **Primeira versão:** [1.0, arquivada em `versoes-antigas/farda1.0/`](https://github.com/gabrielaraujo-eng/farda_militar/tree/main/versoes-antigas/farda1.0).

## A favorita do desenvolvedor

A versão favorita do desenvolvedor é a **2.1**.

## Modos de jogo

| Modo | Proposta |
| --- | --- |
| **Serviço Obrigatório** | Você é incorporado como conscrito, do alistamento ao desligamento, e decide se fica ou vai embora. |
| **Carreira** | Anos de farda: cursos, promoções, transferências e a vida que corre lá fora enquanto você serve. |
| **Realidade** | Monte o personagem com a sua situação familiar e financeira. O que acontece fica. |
| **Vida Difícil** | Sem pai, sem mãe, sem ninguém. O quartel é a única casa disponível, não por escolha, mas por falta de opção. |

## O que há na versão 2.2

- **86 situações** de treino, rotina, folga, cartas, missões e carreira, com cenas ilustradas em SVG.
- Consequências recorrentes: escolhas podem afetar relações e fazer personagens ou situações voltarem.
- Cinco pessoas fixas no pelotão, cada uma com nome, personalidade e relação própria.
- Relatório mensal com resumo e gráfico dos atributos; mapa do Brasil com as missões cumpridas; e tela do pelotão.
- Tutorial curto, som ambiente opcional, textos de abertura de fase e frases que variam com o moral.
- **18 conquistas**, três espaços de salvamento, diário e exportação/importação do progresso.
- Oito rotas especiais de desfecho, além dos finais por trajetória.

## Como funciona

Cada semana apresenta uma situação com escolhas que alteram os atributos e os laços do personagem. O soldo é pago a cada quatro semanas; fadiga acumulada afeta a saúde, e estresse extremo pode encerrar a história. O progresso fica no `localStorage` do navegador.

## Estrutura

```text
.
├── index.html
├── style.css
├── js/
│   ├── data.js
│   └── game.js
├── assets/
└── versoes-antigas/
    ├── farda1.0/
    └── farda2.1/
```

## Aviso

Obra de ficção inspirada na realidade do serviço militar brasileiro. Não glorifica a guerra e não representa posição oficial de instituição alguma.
