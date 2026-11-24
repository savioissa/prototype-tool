---
description: Registra em produto/regras/projeto.md as regras, propósitos e termos confirmados nesta conversa.
argument-hint: [entidade e página em foco, opcional]
---

Registre as regras e o contexto confirmados nesta conversa.

1. Releia a conversa desta sessão e separe, **literalmente**, as falas do usuário sobre regras
   de negócio, propósito ou contexto de páginas e significado de termos, junto com a
   proposta ou pergunta a que cada uma responde. Não resuma nem reescreva.
2. Invoque o subagente `iclass-prototipacao:regras-contexto` com `MOTIVO: comando`, o foco
   (`$ARGUMENTS`, se informado) e esses trechos no bloco TRECHOS DA CONVERSA.
3. Se o retorno trouxer itens em NÃO REGISTRADAS ou CASCA A AJUSTAR que importem para o
   trabalho atual, confirme com o usuário (AskUserQuestion) e invoque
   `iclass-prototipacao:regras-contexto` de novo com as respostas.
4. Termine com uma linha: o que mudou no arquivo.
