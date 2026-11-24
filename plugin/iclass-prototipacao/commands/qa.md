---
description: Gera ou atualiza os cenários de teste BDD de uma entidade em produto/qa/<entidade>.md e conduz as pendências.
argument-hint: <entidade em português, ex.: filial>
---

Gere os cenários de QA da entidade **$ARGUMENTS**.

1. Se nenhuma entidade foi informada, pergunte qual é (AskUserQuestion, com as entidades que
   aparecem em `produto/entidades.md` ou nas pastas de `src/app/telas/` como opções) e pare
   até ter a resposta.
2. Invoque o subagente `iclass-prototipacao:qa-bdd` com o nome da entidade em português.
3. Siga o PRÓXIMO PASSO do retorno dele: pergunte as pendências com AskUserQuestion,
   agrupadas por página, até 4 por chamada; invoque `iclass-prototipacao:regras-contexto`
   com as perguntas e as respostas no bloco TRECHOS DA CONVERSA (MOTIVO: confirmação); e
   invoque `iclass-prototipacao:qa-bdd` de novo.
4. Faça no máximo duas rodadas de pendências. Termine com uma linha: arquivo, quantidade de
   cenários e de pendências que ficaram abertas.
