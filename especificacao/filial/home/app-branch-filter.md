# app-branch-filter

### Aplicação
Painel de filtro por Código e Descrição, cada um com operador e valor. Na aba Repositório,
ele é usado no seletor de almoxarifado do painel Adicionar repositório, para filtrar os
almoxarifados do catálogo. O mesmo painel filtra a lista de filiais (página de lista,
pendente).

O painel só guarda o que o usuário preenche. O filtro passa a valer quando a lista que o
contém recarrega (ver Fluxo em `README.md`).

### Componentização
| Componente   | Tipo    | Onde é usado                         |
| ------------ | ------- | ------------------------------------ |
| `p-dropdown` | Externo | Seletor de operador de cada campo    |
| `pInputText` | Externo | Campo de valor de cada campo         |

### Elementos

#### Rótulo "Código"
- **Tag:** `iclass.generic.label.code`
- **CSS:** `.filter-panel__label` (globais): caixa alta, 11px.
- **Regras:** ligado ao campo de valor do Código.

#### Rótulo "Descrição"
- **Tag:** `iclass.generic.label.description`
- **CSS:** `.filter-panel__label` (globais): caixa alta, 11px.
- **Regras:** ligado ao campo de valor da Descrição.

#### Seletor de operador
- **Tag:** opções Igual `iclass.generic.label.equals`, Diferente `iclass.generic.label.different`, Contém `iclass.generic.label.contains`, Começa com `iclass.generic.label.starts-with` e Termina com `iclass.generic.label.ends-with`, nesta ordem.
- **Componente:** `p-dropdown`; a lista de opções abre sobre a página.
- **CSS:** `.filter-panel__operator` e `.filter-panel__operator-panel` (globais); 104px de largura.
- **Comportamento:** ao escolher um operador, ele passa a valer para o campo.
- **Regras:** o Código começa com "Igual". A Descrição começa com "Contém".

#### Campo de valor
- **Componente:** `pInputText`
- **CSS:** `.filter-panel__input` (globais); ocupa o resto da linha, ao lado do operador.
- **Comportamento:** ao digitar, o valor fica guardado no painel; a lista não muda até recarregar.
- **Regras:** campo vazio (ou só com espaços) não filtra. A comparação ignora maiúsculas, minúsculas e acentos, e despreza espaços no começo e no fim. Código e Descrição combinam com E.

### Layout
O painel é uma grade de duas colunas de largura igual, com 16px entre elas, fundo cinza e
borda (ver `.filter-panel` em `css-global.md`): Código à esquerda e Descrição à direita. Em
cada campo, o rótulo fica acima; abaixo, o seletor de operador (104px) e o campo de valor
(resto da largura), com 2px entre eles.

Até 700px de largura, os dois campos ficam um abaixo do outro.

### Estados
| Estado           | Quando                                                  | O que deve ser exibido                                                                               |
| ---------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Fechado          | Botão de filtro desligado na lista que contém o painel  | Nada: o painel não aparece                                                                           |
| Aberto           | Botão de filtro ligado                                  | Código e Descrição, com o que o usuário já preencheu                                                 |
| Com filtro ativo | Código ou Descrição preenchido                          | Com o painel aberto, os campos preenchidos. Com o painel fechado, nada indica o filtro aplicado |

### Comportamentos
- **Dado** o painel com campos preenchidos, **quando** o usuário fecha e reabre o painel,
  **então** os campos voltam com os mesmos valores e operadores.

### CSS
| Classe                          | Definição                                         |
| ------------------------------- | ------------------------------------------------- |
| :host                           | display: block;                                   |
| .filter-panel--cols-2           | grid-template-columns: repeat(2, minmax(0, 1fr)); |
| .filter-panel--cols-2 (até 700px) | grid-template-columns: minmax(0, 1fr);          |

O painel usa também `.filter-panel` e as classes `.filter-panel__*` (globais).
