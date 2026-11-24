# app-branch-stock-partition-card

### Aplicação
Card que representa um almoxarifado, com o código e a descrição. Na aba Repositório, ele é
usado no seletor de almoxarifado do painel Adicionar repositório:

- **Escolha**, na lista do seletor: com as ações Selecionar e Abrir.
- **Escolhido**, no seletor depois da escolha: só com a ação Abrir.

O mesmo card também é usado na aba Almoxarifado (`app-branch-stock-partitions`, pendente),
nos usos **Vínculo** (com a ação Desvincular) e **Seleção** (com uma caixa de seleção).
Esses usos estão descritos aqui porque o card é um só.

### Componentização
| Componente   | Tipo    | Onde é usado                                     |
| ------------ | ------- | ------------------------------------------------ |
| `p-checkbox` | Externo | Caixa de seleção, só no uso Seleção              |
| `p-button`   | Externo | Botões "Desvincular", "Selecionar" e "Abrir"     |

### Elementos

#### Caixa de seleção
- **Componente:** `p-checkbox`, binário
- **Comportamento:** ao clicar, marca ou desmarca o almoxarifado.
- **Regras:** só aparece no uso Seleção (aba Almoxarifado). Marcada, a borda do card fica `#93C5FD`.

#### Código
- **Tag:** `iclass.generic.label.code` (rótulo)
- **CSS:** `.kv`, `.kv-k` no rótulo e `.kv-v` no valor (globais); valor truncado com reticências em uma linha.
- **Origem do dado:** `--`

#### Descrição
- **Tag:** `iclass.generic.label.description` (rótulo)
- **CSS:** `.kv`, `.kv-k` no rótulo e `.kv-v` no valor (globais); valor truncado com reticências em uma linha.
- **Origem do dado:** `--`

#### Botão "Desvincular"
- **Tag:** — (só ícone)
- **Componente:** `p-button`, do tipo texto
- **Ícone:** `pi pi-link-slash`
- **CSS:** `btn--md btn--danger btn--text` (globais)
- **Comportamento:** ao clicar, pede o desvínculo do almoxarifado (tratado na aba Almoxarifado, pendente).
- **Regras:** só aparece no uso Vínculo (aba Almoxarifado). Fica desabilitado quando a aba está com a seção de vincular aberta.

#### Botão "Selecionar"
- **Tag:** `portal.generic.placeholder.select`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary card-actions__pick` (globais); 8px de distância do botão "Abrir".
- **Comportamento:** ao clicar, escolhe este almoxarifado (ver Fluxo em `README.md`).
- **Regras:** só aparece no uso Escolha.

#### Botão "Abrir"
- **Tag:** — (só ícone)
- **Componente:** `p-button`, do tipo texto
- **Ícone:** `pi pi-window-maximize`
- **CSS:** `btn--md btn--text icon-neutral` (globais)
- **Comportamento:** ao clicar, abre a home do almoxarifado numa nova aba do navegador.
- **Regras:** aparece em todos os usos. No uso Vínculo, fica desabilitado junto com "Desvincular".

### Layout
O card é uma linha única em grade, com os elementos alinhados verticalmente ao centro e 16px
entre as colunas: Código (255px), Descrição (ocupa o espaço restante) e ações (largura do
conteúdo, alinhadas à direita, na ordem Desvincular, Selecionar e Abrir).

No uso Seleção, a caixa de seleção entra numa primeira coluna, com a largura dela; o Código
passa a ter 240px e o respiro à esquerda passa a ser 16px.

Até 700px de largura, Código e Descrição ficam com larguras iguais.

### Estados
| Estado              | Quando                                                    | O que deve ser exibido                                                                                         |
| ------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Carregando          | Enquanto a lista que contém o card é buscada              | Um bloco de skeleton com a altura (52px) e os cantos do card, sem nenhum elemento; oculto para leitores de tela (`aria-hidden`) |
| Padrão              | Dados carregados                                          | Código, Descrição e as ações do uso, habilitadas                                                               |
| Hover/foco          | Cursor sobre um botão ou foco pelo teclado                | O card não muda; só o botão sob o cursor ganha fundo (`#fef2f2` em Desvincular, `#f1f2f4` em Abrir) e o botão Selecionar escurece |
| Selecionado         | Uso Seleção, com a caixa marcada                          | Borda do card em `#93C5FD`                                                                                     |
| Ações desabilitadas | Uso Vínculo, com a seção de vincular aberta               | Botões "Desvincular" e "Abrir" com opacidade reduzida e sem ação                                               |

### Comportamentos
— (não se aplica)

### CSS
| Classe                                          | Definição                                                                                         |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| :host                                           | display: block;                                                                                   |
| .stock-partition-card                           | grid-template-columns: 255px minmax(0, 1fr) auto;<br>min-height: 52px;<br>padding: 6px 12px 6px 20px; |
| .stock-partition-card--selectable               | grid-template-columns: auto 240px minmax(0, 1fr) auto;<br>padding-left: 16px;                      |
| .stock-partition-card--selected                 | border-color: #93C5FD;                                                                            |
| .card-skeleton                                  | height: 52px;<br>border-radius: 10px;                                                              |
| .stock-partition-card (até 700px)               | grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;                                        |
| .stock-partition-card--selectable (até 700px)   | grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr) auto;                                   |

O card usa também `.reg-card`, `.kv`, `.kv-k`, `.kv-v`, `.skeleton` e `.card-actions` (globais).
