# FARDA — versão 3.0

> Simulador de vida militar no Brasil, criado por [Gabriel Lúcio de Araújo](https://github.com/gabrielaraujo-eng).

<p align="center">
  <a href="https://gabrielaraujo-eng.github.io/farda_militar/">
    <img src="./assets/farda-banner.png" alt="Banner original do FARDA: cena noturna do quartel com recrutas e indicadores de saúde, fadiga e moral do jogo" width="100%" />
  </a>
</p>
<p align="center"><strong><a href="https://gabrielaraujo-eng.github.io/farda_militar/">▶ Jogar FARDA 3.0</a></strong></p>

**FARDA 3.0** é uma evolução do jogo narrativo de escolhas sobre a vida militar no Brasil. A cada semana, a agenda reúne de duas a quatro atividades relevantes; os outros dias passam como rotina, descanso, deslocamento ou consequências fora de cena. As decisões alteram saúde, fadiga, moral, estresse, pelotão, disciplina, família e dinheiro — e algumas consequências voltam mais tarde.

## Jogar

- **[Abrir FARDA 3.0 no GitHub Pages](https://gabrielaraujo-eng.github.io/farda_militar/)**

## Versões

- **Atual:** 3.0, publicada na raiz do repositório.
- **Backup pré-expansão:** [versão 2.2 atual, arquivada em `versoes-antigas/farda2.2-atual/`](https://github.com/gabrielaraujo-eng/farda_militar/tree/main/versoes-antigas/farda2.2-atual).
- **Anterior:** [2.1, arquivada em `versoes-antigas/farda2.1/`](https://github.com/gabrielaraujo-eng/farda_militar/tree/main/versoes-antigas/farda2.1).
- **Primeira versão:** [1.0, arquivada em `versoes-antigas/farda1.0/`](https://github.com/gabrielaraujo-eng/farda_militar/tree/main/versoes-antigas/farda1.0).

## Modos de jogo

| Modo | Proposta |
| --- | --- |
| **Serviço Obrigatório** | Você é incorporado como conscrito, do alistamento ao desligamento, e decide se fica ou vai embora. |
| **Carreira** | Anos de farda: cursos, promoções, transferências e a vida que corre lá fora enquanto você serve. |
| **Realidade** | Monte o personagem com a sua situação familiar e financeira. O que acontece fica. |
| **Vida Difícil** | Sem pai, sem mãe, sem ninguém. O quartel é a única casa disponível, não por escolha, mas por falta de opção. |

## O que há na versão 3.0

- As **86 situações originais** continuam preservadas, com cenas SVG, personagens recorrentes, mapa, relatórios, conquistas, finais e sistemas de salvamento.
- Agenda semanal variável com **duas a quatro atividades relevantes**, sem transformar os sete dias em sete telas obrigatórias.
- Eventos adicionais de rotina, logística, comunicação, liderança, família, estudo, folga e relações humanas.
- Eventos pendentes e encadeados integrados aos saves antigos e à nova agenda.
- Missão em quatro etapas, com briefing, logística, atendimento e relatório.
- Minigames de memória e organização logística com resultados que alteram atributos.
- Lojas, compras, inventário, histórico financeiro e novas utilidades para o soldo.
- Migração automática dos saves antigos: campos novos recebem valores padrão e a chave dos três slots permanece a mesma.
- Layout responsivo para telas pequenas e controles adequados ao toque.

## Como funciona

A agenda não preenche todos os sete dias. Uma semana pode ter uma situação narrativa, um desafio e uma missão ou compra; outra pode ser mais leve ou mais intensa. O soldo é pago a cada quatro semanas; fadiga acumulada afeta a saúde, e estresse extremo pode encerrar a história. O progresso fica no `localStorage` do navegador.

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
    └── farda2.2-atual/
```

## Aviso

Obra de ficção inspirada na realidade do serviço militar brasileiro. Não glorifica a guerra e não representa posição oficial de instituição alguma.
