# app-branch-repository-picker

### Aplicação
<<<<<<< HEAD
Campo obrigatório "Repositório" do painel Adicionar repositório. O usuário escolhe um
repositório do catálogo (todos os repositórios do sistema de um tipo). Sem escolha, o campo
é uma área clicável que abre, no lugar dela, a lista de repositórios do tipo escolhido, com
filtro e paginação. Com um repositório escolhido, o campo mostra só o card dele, com as ações
Alterar e Remover.

### Componentização
| Componente                      | Tipo    | Onde é usado                                                                                      |
| ------------------------------- | ------- | ------------------------------------------------------------------------------------------------- |
| `app-branch-repository-filter`  | Interno | Painel de filtro com o tipo fixo, quando a lista está aberta e o filtro ligado (`app-branch-repository-filter.md`) |
| `app-branch-repository-card`    | Interno | Uso Escolha: um por repositório da página atual; uso Escolhido: o repositório escolhido, com a lista fechada; skeleton: três durante a carga (`app-branch-repository-card.md`) |
| `p-dropdown`                    | Externo | Seletor de tipo                                                                                   |
| `p-button`                      | Externo | Alterar, Remover, Filtrar, Atualizar, Tentar novamente e Fechar                                   |
| `p-paginator`                   | Externo | Paginação da lista                                                                                |
=======
Campo obrigatório "Repositório" da tela de adicionar repositório. Permite escolher um
repositório do sistema, de um tipo escolhido pelo usuário, trocar a escolha ou desfazê-la.
Funciona como `app-branch-stock-partition-picker.md`; este arquivo descreve só o que é
diferente.

### Componentização
| Componente                     | Tipo    | Onde é usado                                                                                   |
| ------------------------------ | ------- | ---------------------------------------------------------------------------------------------- |
| `app-branch-repository-filter` | Interno | Painel de filtro da seleção, variação Tipo fixo, quando aberto (`app-branch-repository-filter.md`) |
| `app-branch-repository-card`   | Interno | Variação Escolha: um por repositório da página; variação Simples: o escolhido (`app-branch-repository-card.md`) |
| `p-dropdown`                   | Externo | Tipo repositório                                                                               |
| `p-button`                     | Externo | "Alterar", "Remover", filtro, atualizar e "Fechar"                                             |
| `p-paginator`                  | Externo | Paginação da seleção                                                                           |
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22

### Elementos

#### Rótulo "Repositório"
<<<<<<< HEAD
- **Tag:** `iclass.generic.label.repository`
- **CSS:** `.t-label-field` (globais) e `.pick-field__label`; seguido de um asterisco vermelho (`.pick-field__required`), oculto para leitores de tela.
- **Regras:** o asterisco indica que o campo é obrigatório para salvar.

#### Seletor de tipo
- **Tag:** rótulo `iclass.generic.label.repository-type`; opções Equipe `portal.generic.label.team`, Credenciada `third.party`, Armazém `iclass.generic.label.warehouse`, Oficina `portal.generic.label.workshop` e Cluster `iclass.generic.label.cluster`, nesta ordem.
- **Componente:** `p-dropdown`; a lista de opções abre sobre a página.
- **CSS:** `.pick-field__type`, `.pick-field__type-divider`, `.pick-field__type-label` e `.pick-field__type-select`; logo à direita do rótulo "Repositório", separado dele por um traço vertical.
- **Comportamento:** ao trocar o tipo, o filtro é limpo e a lista recarrega com os repositórios do novo tipo, na página 1.
- **Regras:** só aparece com a lista aberta. Começa em Equipe. O tipo escolhido continua o mesmo ao fechar e reabrir a lista.

#### Botão "Alterar"
- **Tag:** `portal.generic.button.change`
- **Componente:** `p-button`, do tipo texto
- **CSS:** `btn--md` (globais) e `.pick-field__action`; 28px de altura, fonte de 14px.
- **Comportamento:** ao clicar, reabre a lista no lugar do card. O repositório escolhido continua valendo até outro ser escolhido.
- **Regras:** só aparece com um repositório escolhido e a lista fechada; fica à direita, na linha do rótulo.

#### Botão "Remover"
- **Tag:** `iclass.generic.button.remove`
- **Componente:** `p-button`, do tipo texto
- **CSS:** `btn--md btn--danger btn--text` (globais) e `.pick-field__action`; 28px de altura, fonte de 14px.
- **Comportamento:** ao clicar, desfaz a escolha; o campo volta a ser a área clicável.
- **Regras:** só aparece com um repositório escolhido e a lista fechada, à direita de "Alterar".

#### Área clicável "Selecionar repositório"
- **Tag:** `iclass.generic.label.select-repository`
- **Ícone:** `pi pi-plus`, antes do texto
- **CSS:** `.pick-area`: 72px de altura, borda tracejada, texto azul centralizado.
- **Comportamento:** ao clicar (ou com Enter/Espaço pelo teclado), abre a lista no lugar da área.
- **Regras:** só aparece sem repositório escolhido e com a lista fechada.

#### Título da lista "Selecionar repositório"
- **Tag:** `iclass.generic.label.select-repository`
- **CSS:** `.pick-section__title`

#### Botão "Filtrar"
- **Tag:** — (só ícone)
- **Componente:** `p-button`
- **Ícone:** `pi pi-filter`
- **CSS:** `btn--md btn--neutral` (globais)
- **Comportamento:** ao clicar, abre ou fecha o painel de filtro.
- **Regras:** com o painel aberto, o botão fica destacado (`is-active`, globais).

#### Botão "Atualizar"
- **Tag:** — (só ícone)
- **Componente:** `p-button`
- **Ícone:** `pi pi-refresh`
- **CSS:** `btn--md btn--neutral` (globais)
- **Comportamento:** ao clicar, recarrega a lista do tipo escolhido, aplicando o filtro preenchido no painel.
- **Regras:** desabilitado durante a carga.

#### Coluna de cards
- **Componente:** `app-branch-repository-card` (uso Escolha), um por repositório da página atual
- **CSS:** `.list-stack` (globais); 10px entre cards.
- **Regras:** a lista traz todos os repositórios do sistema do tipo escolhido, inclusive os que já estão vinculados à filial. A ordem é fixa, crescente, pelo campo de nome do tipo: Técnico (Equipe), Nome (Credenciada e Cluster) e Descrição (Armazém e Oficina). Não há painel de ordenação.
- **Origem do dado:** `--`

#### Botão "Tentar novamente"
- **Tag:** `portal.generic.button.try-again`
- **Componente:** `p-button`
- **Ícone:** `pi pi-refresh`
- **CSS:** `btn--md btn--secondary` (globais)
- **Comportamento:** ao clicar, recarrega a lista.
- **Regras:** só aparece no estado Erro.

#### Botão "Fechar"
- **Tag:** `portal.generic.button.close`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--neutral` (globais)
- **Comportamento:** ao clicar, fecha a lista sem mudar a escolha: volta ao card escolhido ou à área clicável.
- **Regras:** aparece sempre que a lista está aberta, em qualquer estado.

#### Paginador
- **Componente:** `p-paginator`
- **CSS:** `paginator--md` (globais); sem borda nem respiro próprio, na linha do botão "Fechar".
- **Comportamento:** ao trocar de página, mostra os cards da página escolhida.
- **Regras:** 3 cards por página. Só aparece com a lista carregada e mais de 3 resultados. Controles primeira, anterior, até 5 números de página, próxima e última. Volta à página 1 a cada carga. O total é a quantidade de repositórios depois do filtro.

#### Card do repositório escolhido
- **Componente:** `app-branch-repository-card` (uso Escolhido)
- **Regras:** só aparece com um repositório escolhido e a lista fechada, no lugar da área clicável.

### Layout
O campo é uma coluna, com 6px entre as partes:

1. **Linha do rótulo (mínimo de 32px de altura):** rótulo "Repositório" à esquerda. Com a
   lista aberta, o seletor de tipo vem logo à direita do rótulo, depois de um traço vertical.
   Com um repositório escolhido e a lista fechada, "Alterar" e "Remover" ficam na ponta
   direita.
2. **Corpo:** uma destas três formas:
   - **área clicável**, na largura toda;
   - **lista aberta**, num bloco azul-claro com borda e cantos arredondados, com 12px entre
     as partes: cabeçalho (título à esquerda; Filtrar e Atualizar à direita), painel de
     filtro (quando ligado), cards ou mensagem de estado, e rodapé ("Fechar" à esquerda e o
     paginador à direita, na mesma linha);
   - **card do repositório escolhido**, na largura toda.

### Estados
| Estado                     | Quando                                                          | O que deve ser exibido                                                                                                     |
| -------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Sem escolha                | Nenhum repositório escolhido e lista fechada (estado inicial)   | Área clicável "Selecionar repositório"                                                                                     |
| Com escolha                | Repositório escolhido e lista fechada                           | Card do repositório escolhido; "Alterar" e "Remover" na linha do rótulo                                                    |
| Carregando                 | Lista aberta, durante a carga                                   | Três cards em skeleton, com `aria-busy`; Atualizar desabilitado; sem paginador                                             |
| Com resultados             | Carga concluída e ao menos um repositório depois do filtro      | Cards da página atual e, com mais de 3 resultados, o paginador                                                             |
| Vazio (sem cadastro)       | Nenhum repositório do tipo no catálogo                          | Ícone `pi pi-folder-open` e `iclass.generic.label.no-repository-of-type-registered`, centralizados                         |
| Sem resultado (com filtro) | Há repositórios do tipo, há filtro ativo e nenhum atende        | Ícone `pi pi-search` e `portal.generic.results-not-found`, centralizados                                                   |
| Erro                       | A carga falhou                                                  | Ícone `pi pi-exclamation-circle` em vermelho, `iclass.generic.label.could-not-load-repositories` e o botão "Tentar novamente" |
| Com filtro ativo           | Algum campo do filtro aplicado preenchido                       | Ver `app-branch-repository-filter.md` › Estados; com o painel fechado, nada indica o filtro                          |

### Comportamentos
- **Dado** a lista nunca aberta, **quando** o usuário abre a lista pela primeira vez
  (área clicável ou "Alterar"), **então** a lista do tipo Equipe é carregada. Nas aberturas
  seguintes, a lista volta como estava, sem recarregar.
- **Dado** um repositório escolhido, **quando** o usuário reabre a lista com "Alterar" e
  fecha com "Fechar" sem escolher outro, **então** o repositório escolhido continua o mesmo.
- **Dado** um filtro preenchido no painel, **quando** o usuário clica em "Atualizar",
  "Tentar novamente" ou troca o tipo, **então** a lista recarrega; o filtro do painel passa a
  valer (vazio, no caso da troca de tipo) e a lista volta à página 1.

### CSS
As classes do campo (`.pick-field*`, `.pick-area`, `.pick-section*`) são as mesmas de
`app-branch-stock-partition-picker.md` › CSS. Só o seletor de tipo é próprio deste
componente:

| Classe                                       | Definição                                                                                                       |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| .pick-field__type                            | display: flex;<br>align-items: center;<br>gap: 8px;                                                              |
| .pick-field__type-divider                    | width: 1px;<br>height: 16px;<br>margin: 0 4px;<br>background: #D1D5DB;                                           |
| .pick-field__type-label                      | font: var(--secondary-md);<br>color: #6B7280;<br>white-space: nowrap;                                            |
| .pick-field__type-select.p-dropdown          | min-width: 140px;<br>height: 28px;<br>align-items: center;<br>border-color: #D9DCE1;<br>border-radius: 6px;<br>background: #FFFFFF; |
| .pick-field__type-select.p-dropdown:not(.p-disabled):hover | border-color: #C2C6CE;                                                                              |
| .pick-field__type-select .p-dropdown-label   | padding: 0 10px;<br>font: var(--secondary-md);<br>color: #1F2937;                                                |
| .pick-field__type-select .p-dropdown-trigger | width: 30px;<br>color: #6B7280;                                                                                  |
| .pick-field__type-select .p-dropdown-trigger .p-icon | width: 12px;<br>height: 12px;                                                                            |
=======
- **Tag:** `iclass.generic.label.repository`, seguido de um asterisco vermelho (`aria-hidden`).
- **CSS:** `.t-label-field` (globais) `.pick-field__label`; asterisco `.pick-field__required`; h3.

#### Divisor
- **CSS:** `.pick-field__type-divider`; traço vertical de 1px × 16px.
- **Regras:** só com a seleção aberta, entre o rótulo e o rótulo "Tipo repositório".

#### Rótulo "Tipo repositório"
- **Tag:** `iclass.generic.label.repository-type`
- **CSS:** `.pick-field__type-label`
- **Regras:** só com a seleção aberta; associado ao campo de tipo.

#### Campo de tipo
- **Tag:** opções `portal.generic.label.team`, `third.party`, `iclass.generic.label.warehouse`, `portal.generic.label.workshop`, `iclass.generic.label.cluster`, nesta ordem.
- **Componente:** `p-dropdown`, com a lista aberta no `body`.
- **CSS:** `pick-field__type-select`; 28px de altura, largura mínima de 140px.
- **Comportamento:** ao trocar o tipo, limpa o filtro da seleção e carrega os repositórios do tipo novo.
- **Regras:** só com a seleção aberta, logo à direita do rótulo; começa em Equipe e mantém o último tipo escolhido enquanto a tela estiver aberta.

#### Botões "Alterar" e "Remover"
- **Regras:** iguais aos de `app-branch-stock-partition-picker.md`; só aparecem com um repositório escolhido e a seleção fechada.

#### Área clicável "Selecionar repositório"
- **Tag:** `iclass.generic.label.select-repository`
- **Ícone:** `pi pi-plus`
- **CSS:** `.pick-area`
- **Comportamento:** ao clicar, abre a seleção no lugar da área.
- **Regras:** só aparece sem escolha e com a seleção fechada.

#### Card do repositório escolhido
- **Componente:** `app-branch-repository-card`, variação Simples
- **Regras:** só aparece com um repositório escolhido e a seleção fechada.

#### Título da seleção
- **Tag:** `iclass.generic.label.select-repository`
- **CSS:** `.pick-section__title`; h4.

#### Botões de filtro e de atualizar
- **Tag:** — (só ícone, sem tooltip nem `aria-label`)
- **Regras:** iguais aos de `app-branch-stock-partition-picker.md`; o atualizar recarrega os repositórios do tipo escolhido.

#### Lista de repositórios
- **Componente:** `app-branch-repository-card`, variação Escolha, um por repositório da página
- **CSS:** `.list-stack` (globais)
- **Regras:** mostra os repositórios do sistema do tipo escolhido; ordem fixa pelo nome (Técnico na Equipe, Descrição no Armazém e na Oficina, Nome na Credenciada e no Cluster), crescente.
- **Origem do dado:** --

#### Botão "Fechar" e paginador
- **Regras:** iguais aos de `app-branch-stock-partition-picker.md` (3 itens por página).

### Layout
Igual ao de `app-branch-stock-partition-picker.md`. Com a seleção aberta, o cabeçalho do campo
traz, à direita do rótulo, o divisor, o rótulo "Tipo repositório" e o campo de tipo, com 8px
entre eles.

### Estados
| Estado               | Quando                                                      | O que deve ser exibido                                                                                       |
| -------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Sem escolha          | Ao abrir a tela de adicionar repositório                     | Área clicável (a seleção começa fechada)                                                                     |
| Seleção aberta       | Ao clicar na área, em "Alterar", ou ao escolher o almoxarifado sem repositório escolhido | Tipo no cabeçalho e a caixa da seleção                                          |
| Carregando           | Os repositórios do tipo estão sendo buscados                 | 3 cards em skeleton; `aria-busy`; atualizar desabilitado                                                      |
| Com resultados       | Há repositório do tipo após o filtro                         | Cards da página e paginador (se houver mais de 3)                                                            |
| Vazio (sem cadastro) | Nenhum repositório do tipo no sistema                        | Ícone `pi pi-folder-open` e `iclass.generic.label.no-repository-of-type-registered`                          |
| Sem resultado        | Há repositórios do tipo, há filtro ativo e nenhum atende     | Ícone `pi pi-search` e `portal.generic.results-not-found`                                                    |
| Erro                 | A busca falhou                                               | Ícone `pi pi-exclamation-circle` em vermelho, `iclass.generic.label.could-not-load-repositories` e o botão `portal.generic.button.try-again`, que recarrega |
| Escolhido            | Seleção fechada, repositório escolhido                       | "Alterar", "Remover" e o card do repositório                                                                 |

### Comportamentos
- **Dado** a seleção fechada pela primeira vez, **quando** ela é aberta, **então** os repositórios
  do tipo são buscados; nas aberturas seguintes, a lista já carregada é mantida.
- **Dado** uma busca em andamento, **quando** o usuário troca o tipo, **então** a resposta do
  tipo anterior é descartada.

### CSS
Usa as classes de `app-branch-stock-partition-picker.md` (a casca usa o mesmo arquivo de
estilo) e, além delas:

| Classe                     | Definição                                                                                                  |
| -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| .pick-field__type          | display: flex;<br>align-items: center;<br>gap: 8px;                                                        |
| .pick-field__type-divider  | width: 1px;<br>height: 16px;<br>margin: 0 4px;<br>background: #D1D5DB;                                     |
| .pick-field__type-label    | font: var(--secondary-md);<br>color: #6B7280;<br>white-space: nowrap;                                       |
| .pick-field__type-select.p-dropdown | min-width: 140px;<br>height: 28px;<br>align-items: center;<br>border-color: #D9DCE1;<br>border-radius: 6px;<br>background: #FFFFFF; |
| .pick-field__type-select.p-dropdown:not(.p-disabled):hover | border-color: #C2C6CE;                                              |
| .pick-field__type-select .p-dropdown-label | padding: 0 10px;<br>font: var(--secondary-md);<br>color: #1F2937;                                  |
| .pick-field__type-select .p-dropdown-trigger | width: 30px;<br>color: #6B7280;                                                                  |
| .pick-field__type-select .p-dropdown-trigger .p-icon | width: 12px;<br>height: 12px;                                                            |
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22
