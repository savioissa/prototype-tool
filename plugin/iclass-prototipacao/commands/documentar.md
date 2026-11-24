---
description: Documenta uma entidade de ponta a ponta — modelo de entidades, regras e contexto, cenários de QA — com as perguntas ao usuário entre os passos.
argument-hint: <entidade em português, ex.: filial>
---

Documente a entidade **$ARGUMENTS** em `produto/`, nesta ordem. Cada passo usa o que o
anterior registrou, então não pule nem paralelize.

1. **Entidades.** Invoque `iclass-prototipacao:modelo-entidades` com `MOTIVO: comando` e
   `FOCO: entidade=$ARGUMENTS`. Faça as PERGUNTAS PARA O USUÁRIO com AskUserQuestion (até 4
   por chamada) e invoque o agente de novo com `MOTIVO: confirmação` e as respostas no bloco
   TRECHOS DA CONVERSA.
2. **Regras e contexto.** Invoque `iclass-prototipacao:regras-contexto` com `MOTIVO: comando`,
   o foco e os trechos desta sessão sobre regras, propósito e termos ainda não registrados.
   Trate o retorno como no comando de regras.
3. **QA.** Invoque `iclass-prototipacao:qa-bdd` com o nome da entidade. Conduza as
   pendências: pergunte, registre com `regras-contexto` e rode o `qa-bdd` de novo (no máximo
   duas rodadas).
4. Termine com um resumo de três linhas, uma por arquivo de `produto/`: o que tem e quantas
   pendências ficaram abertas.

Se nenhuma entidade foi informada, pergunte qual é antes de começar.
