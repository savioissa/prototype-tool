<!-- prototipador:inicio (bloco mantido pelo plugin iclass-prototipacao; versão {{versao}}) -->
# Protótipo IClass

Projeto Angular 17 + PrimeNG 17 com duas partes que convivem, mas não se misturam:

- **As telas** do protótipo, em `src/app/telas/`: sem back-end, com dados mockados.
- **O prototipador**, em `src/app/prototipador/`: uma moldura com menu lateral que envolve as
  telas e ajuda o time de design e produto a inspecioná-las (Principal, Área de teste, Dados e
  Traduções). Ele lê o código das telas; ninguém cadastra nada nele.

A especificação do prototipador está em `docs/prototipador/`. Consulte antes de mexer nele.

## Regras que valem sempre

1. **Dependência em um sentido só.** O prototipador lê as telas. Nenhum arquivo de
   `src/app/telas/` importa algo de `src/app/prototipador/`, com uma exceção: os arquivos de
   ajuste `*.proto.ts` (ver `docs/prototipador/02-area-de-teste.md`).
2. **Não altere o prototipador para acomodar uma tela.** O código em `src/app/prototipador/`
   vem do plugin `iclass-prototipacao` e é substituído quando ele é atualizado. Se o
   prototipador não lida com algo da tela, relate em vez de corrigir aqui.
3. **Arquivos gerados não são editados à mão.** Tudo em `src/app/prototipador/gerado/` é
   produzido pelo gerador e está no `.gitignore`.
4. **Versões fixas.** Angular 17.3, PrimeNG 17.18 e ngx-translate 15, nas versões exatas do
   `package-lock.json`. Não atualize dependências sem pedido explícito. Use os componentes e a
   API do PrimeNG 17 (ex.: `p-dropdown`, `p-calendar`), não os de versões mais novas.
5. **Isolamento visual.** Seletores e classes do prototipador começam com `proto-`. As telas
   não usam esse prefixo, e o prototipador não altera estilos globais.

## Como construir uma tela para o prototipador ler bem

- **Onde:** uma pasta por funcionalidade em `src/app/telas/` (ex.: `telas/filial/`), com
  componentes standalone e sintaxe `@if`/`@for`.
- **Rota:** registre em `rotasDasTelas`, no `src/app/app.routes.ts`. Não mexa na linha
  `comPrototipador(rotasDasTelas)`.
- **Dados:** mocks em arquivos `*.mock.ts` que exportam listas de objetos tipadas
  (`export const filiais: Filial[] = [...]`). A aba Dados infere entidades e relacionamentos
  daí: use `id` como chave e `<entidade>Id` para referências.
- **Textos:** sempre pelo pipe `translate` com tags da planilha
  (`{{ 'generic.label.branch' | translate }}`). Parâmetros posicionais:
  `'tag' | translate: { '0': valor }`. Os textos ficam em `src/assets/i18n/{pt,en,es}.json`.
- **Inputs:** tipe todos os `@Input()`/`input()`. Tipos simples, uniões de literais e
  interfaces viram campos editáveis na Área de teste.
- **Variações:** quando um componente tem estados importantes, crie um `<componente>.proto.ts`
  ao lado dele com `ajustar(...)` (modelo em `docs/prototipador/02-area-de-teste.md`).

## Comandos

| Comando | O que faz |
|---|---|
| `npm start` | Atualiza a planilha, gera os arquivos do prototipador e sobe o projeto em http://localhost:4200 |
| `npm run proto:gerar` | Roda o gerador uma vez |
| `npm run proto:planilha` | Copia a planilha de tags de `planilha.origem` (no `prototipador.config.json`) para o projeto |
| `npm run proto:testar` | Testes do gerador |
| `npm run build` | Build de produção |

## Planilha de tags

O CSV exportado da planilha fica em `src/app/prototipador/entrada/tags.csv`. Se
`planilha.origem` estiver configurado no `prototipador.config.json`, `npm start` copia a versão
mais nova de lá automaticamente.

<<<<<<< HEAD
## Documentação de produto (`produto/`)

Três subagentes do plugin `iclass-prototipacao` documentam o que a casca (as telas em
`src/app/telas/`) e a conversa revelam. Cada arquivo tem um dono, e só ele escreve nele:

| Arquivo | Conteúdo | Dono |
|---|---|---|
| `produto/entidades.md` | Entidades, atributos (tipo, formato, obrigatoriedade, limites, valores) e relacionamentos. A aba Dados do prototipador lê este arquivo | `iclass-prototipacao:modelo-entidades` |
| `produto/regras/projeto.md` | Regras de negócio, propósito e contexto das páginas, glossário | `iclass-prototipacao:regras-contexto` |
| `produto/qa/<entidade>.md` | Cenários de teste BDD de uma linha, por página | `iclass-prototipacao:qa-bdd` |

Nunca edite esses arquivos diretamente: peça ao dono.

### Quando chamar cada agente

| Momento | O que fazer |
|---|---|
| Primeira mensagem de uma sessão que mexe nas telas | `modelo-entidades` com `MOTIVO: início de sessão`, antes de responder. Ele só relê a casca se algo mudou desde a última vez |
| O usuário afirma ou confirma algo sobre atributos ou relacionamentos | `modelo-entidades` com `MOTIVO: confirmação` |
| O usuário afirma ou confirma uma regra de negócio, o propósito de uma página ou o sentido de um termo | `regras-contexto` com `MOTIVO: confirmação` |
| Uma fala mistura os dois assuntos | Os dois agentes, cada um com o mesmo trecho; cada um registra só a sua parte |
| Pedido de cenários de teste, casos de teste ou QA | `qa-bdd` com o nome da entidade |

Não chame nenhum deles para conversa que não confirma nada (dúvidas, hipóteses, "acho que").

### Como passar a conversa

Os agentes não leem o histórico da sessão: tudo o que sabem da conversa vem do bloco que você
passa. Copie as falas **literalmente**, sem resumir, com a proposta ou pergunta a que cada
uma responde:

```
MOTIVO: confirmação
FOCO: entidade=filial · página=lista
TRECHOS DA CONVERSA
[assistente] Proponho que só filiais ativas apareçam na lista. Pode ser?
[usuário] sim, e o nome tem no máximo 60 caracteres
[pergunta] O documento da filial é obrigatório? | opções: sim / não / só para matriz
[resposta] só para matriz
```

### O ciclo de perguntas

Os agentes não falam com o usuário. Quando o retorno de um deles traz perguntas ou
pendências, siga o PRÓXIMO PASSO do retorno: pergunte com AskUserQuestion (até 4 por chamada,
com as opções sugeridas) e chame o agente dono de novo com as perguntas e as respostas no
bloco de trechos. Pergunta sem resposta continua como pendência; não insista na mesma sessão.

### Comandos

| Comando | O que faz |
|---|---|
| `/iclass-prototipacao:entidades [entidade]` | Força a releitura da casca e as perguntas sobre o modelo |
| `/iclass-prototipacao:regras [entidade página]` | Registra as regras confirmadas nesta conversa |
| `/iclass-prototipacao:qa <entidade>` | Gera os cenários de QA e conduz as pendências |
| `/iclass-prototipacao:documentar <entidade>` | Entidades → regras → QA, em sequência |

=======
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22
## Como trabalhar

- Escreva código, comentários e mensagens em português; nomes de classes e arquivos seguem o
  que o projeto já usa.
- Antes de instalar uma dependência nova, pergunte.
<!-- prototipador:fim -->
