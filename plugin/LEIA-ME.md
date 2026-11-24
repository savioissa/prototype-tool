# Plugin iclass-prototipacao

Plugin do Claude Code que monta um projeto de protótipo IClass numa pasta vazia (ou encaixa
<<<<<<< HEAD
o prototipador num projeto Angular 17 existente) e documenta o produto com subagentes. Este
repositório é a fonte da verdade: o plugin carrega cópias empacotadas do código daqui.
=======
o prototipador num projeto Angular 17 existente). Este repositório é a fonte da verdade: o
plugin carrega cópias empacotadas do código daqui.
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22

```
plugin/
├─ .claude-plugin/marketplace.json   marketplace "iclass" (para instalar no Claude Code)
├─ empacotar.mjs                     gera os pacotes a partir deste repositório
├─ esqueleto/                        fonte do projeto Angular base
└─ iclass-prototipacao/
   ├─ .claude-plugin/plugin.json     nome e versão do plugin
<<<<<<< HEAD
   ├─ agents/                        subagentes de documentação de produto
   │  ├─ modelo-entidades.md         produto/entidades.md (lido pela aba Dados)
   │  ├─ regras-contexto.md          produto/regras/projeto.md
   │  └─ qa-bdd.md                   produto/qa/<entidade>.md
   ├─ commands/                      /iclass-prototipacao:entidades, :regras, :qa, :documentar
=======
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22
   ├─ lib/pacote.mjs                 extração dos pacotes (usada pelos scripts)
   └─ skills/
      ├─ novo-prototipo/             coordena tudo; é a que a pessoa chama
      ├─ preparar-angular/           ambiente, detecção, esqueleto (pacotes/esqueleto.json)
<<<<<<< HEAD
      └─ instalar-prototipador/      prototipador (pacotes/prototipador.json), CLAUDE.md, validação
=======
      └─ instalar-prototipador/      prototipador (pacotes/prototipador.json), validação
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22
```

## Instalar no Claude Code

<<<<<<< HEAD
Uma vez por computador, na raiz deste repositório:

```
npm ci
npm run plugin:empacotar
claude plugin marketplace add "<caminho deste repositório>/plugin"
claude plugin install iclass-prototipacao@iclass
=======
No Claude Code, dentro de qualquer projeto:

```
/plugin marketplace add "C:\Users\Usuario\Desktop\Trabalho\Protótipos\prototype-tool\plugin"
/plugin install iclass-prototipacao@iclass
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22
```

Depois, numa pasta vazia aberta na IDE: `/iclass-prototipacao:novo-prototipo`, ou só peça
"cria um projeto de protótipo".

<<<<<<< HEAD
## Fazer mudanças

| Mudou | Onde | Empacotar? |
|---|---|---|
| Prototipador (código ou docs) | `src/app/prototipador/`, `docs/prototipador/` | Sim |
| Projeto Angular base | `plugin/esqueleto/` | Sim |
| Skill (passos, perguntas, scripts) | `plugin/iclass-prototipacao/skills/<skill>/` | Não |
| CLAUDE.md que vai para os projetos (regras e guia dos agentes) | `skills/instalar-prototipador/templates/CLAUDE.md` | Não |
| Subagente | `plugin/iclass-prototipacao/agents/<nome>.md` | Não |
| Comando | `plugin/iclass-prototipacao/commands/<nome>.md` | Não |

Em todos os casos:

1. Teste: `npm run proto:testar` e `npm start` (mudanças no prototipador), ou uma pasta vazia
   numa conversa nova do Claude Code (mudanças em skills, agentes e comandos).
2. Suba a versão em `iclass-prototipacao/.claude-plugin/plugin.json` e em
   `.claude-plugin/marketplace.json`.
3. Rode `npm run plugin:empacotar` quando a tabela pedir, e faça o commit.
4. No Claude Code: `claude plugin marketplace update iclass`. Se a mudança não aparecer,
   desinstale e instale o plugin de novo. Abra uma conversa nova: o plugin é lido no início.

Projetos já criados não recebem mudanças do prototipador sozinhos (cada um tem a sua cópia).
Agentes e comandos vêm do plugin, então valem na hora para todos os projetos; o guia dos
agentes no `CLAUDE.md` de um projeto antigo só muda se você atualizar esse arquivo.

## Contrato entre o agente e a aba Dados

A aba Dados lê `produto/entidades.md`, escrito pelo agente `modelo-entidades`. Se mudar o
formato do arquivo no agente (títulos de seção ou colunas das tabelas), mude junto
`src/app/prototipador/gerador/dados/modelo-confirmado.ts` e os testes dele.
=======
## Atualizar o plugin depois de mudar o prototipador

1. Altere o código em `src/app/prototipador/` (ou `docs/prototipador/`, ou `plugin/esqueleto/`).
2. Rode `npm run proto:testar` e confira as abas com `npm start`.
3. Suba a versão em `iclass-prototipacao/.claude-plugin/plugin.json` e em
   `.claude-plugin/marketplace.json`.
4. Rode `npm run plugin:empacotar` e faça o commit dos pacotes junto com o código.
5. No Claude Code: `/plugin marketplace update iclass`.
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22

O que não entra no pacote do prototipador: `gerado/` (saída do gerador), o CSV da planilha e
o `06-plano-de-construcao.md`. Telas (`src/app/telas/`) também não: o projeto novo nasce sem
telas.
