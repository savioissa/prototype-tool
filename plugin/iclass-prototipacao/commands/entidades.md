---
description: Relê a casca, atualiza produto/entidades.md e faz as perguntas sobre atributos e relacionamentos.
argument-hint: [entidade em foco, opcional]
---

Atualize o modelo de entidades do projeto.

1. Invoque o subagente `iclass-prototipacao:modelo-entidades` com `MOTIVO: comando` e, se
   informado, `FOCO: entidade=$ARGUMENTS`. Inclua no bloco TRECHOS DA CONVERSA as
   afirmações e respostas do usuário sobre entidades, atributos e relacionamentos desta
   sessão que ainda não foram registradas (literais, com a pergunta ou proposta a que
   respondem).
2. Se o retorno trouxer PERGUNTAS PARA O USUÁRIO, faça-as com AskUserQuestion, até 4 por
   chamada, na ordem e com as opções sugeridas.
3. Invoque `iclass-prototipacao:modelo-entidades` de novo com `MOTIVO: confirmação` e as
   perguntas e respostas no bloco TRECHOS DA CONVERSA.
4. Termine com uma linha: entidades, relacionamentos e pendências abertas. Lembre que a aba
   Dados do prototipador já mostra o modelo atualizado.
