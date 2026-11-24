# app-branch-repository-sort

### Aplicação
<<<<<<< HEAD
Painel de ordenação dos vínculos na aba Repositório. O usuário escolhe um campo (Tipo
repositório ou um dos dois campos de um tipo, as mesmas opções do filtro) e a direção,
crescente ou decrescente.

### Componentização
| Componente   | Tipo    | Onde é usado                       |
| ------------ | ------- | ---------------------------------- |
| `p-dropdown` | Externo | Campo de ordenação                 |
| `p-button`   | Externo | Botão de inverter a direção        |
=======
Painel onde o usuário escolhe a ordenação da lista de repositórios da aba Repositório. Tem a
mesma aparência e o mesmo funcionamento de `../lista/app-branch-sort.md`; muda só a lista de
campos e a regra de ordenação.

### Componentização
| Componente   | Tipo    | Onde é usado       |
| ------------ | ------- | ------------------ |
| `p-dropdown` | Externo | Campo de ordenação |
| `p-button`   | Externo | Botão de direção   |
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22

### Elementos

#### Rótulo "Ordenar por"
- **Tag:** `portal.generic.label.sort-by`
- **CSS:** `.sort-panel__label` (globais)

#### Campo de ordenação
<<<<<<< HEAD
- **Tag:** placeholder `portal.generic.label.select`; opções, nesta ordem: `iclass.generic.label.repository-type` e os dez rótulos dos campos por tipo, com as mesmas tags e a mesma ordem de `app-branch-repository-filter.md` › Rótulos dos campos por tipo.
- **Componente:** `p-dropdown`, com o botão de limpar (X); a lista de opções abre sobre a página.
- **CSS:** `.sort-panel__field`, `.sort-panel__select` e `.sort-panel__select-panel` (globais); ocupa a largura que sobra ao lado do botão.
- **Comportamento:** ao escolher uma opção, a lista passa a seguir essa ordenação. Ao limpar, a lista fica sem ordenação.
- **Regras:**
  - na aba Repositório, começa com Tipo repositório, crescente;
  - Tipo repositório ordena pelo nome do tipo no idioma em uso (em português, no crescente:
    Armazém, Cluster, Credenciada, Equipe, Oficina);
  - um campo de um tipo (ex.: Descrição do armazém) põe primeiro os repositórios desse tipo,
    ordenados pelo campo na direção escolhida; os outros vêm depois, por Tipo, sempre em
    ordem crescente;
  - sem ordenação, a lista segue a ordem em que os vínculos chegam;
  - a comparação ignora maiúsculas, minúsculas e acentos.

#### Botão "Inverter direção"
- **Tag:** — (só ícone)
- **Componente:** `p-button`
- **Ícone:** `pi pi-sort-amount-up-alt` na direção crescente; `pi pi-sort-amount-down` na decrescente.
- **CSS:** `btn--md btn--neutral` (globais)
- **Comportamento:** ao clicar, troca a direção entre crescente e decrescente.
- **Regras:** desabilitado quando não há campo de ordenação escolhido.

### Layout
O painel é uma coluna com fundo cinza e borda (ver `.sort-panel` em `css-global.md`), com no
máximo 360px de largura, alinhado à esquerda:

1. **Topo:** rótulo "Ordenar por".
2. **Abaixo:** campo de ordenação (resto da largura) e o botão de inverter direção à
   direita, com 6px entre eles.

### Estados
| Estado          | Quando                                                 | O que deve ser exibido                                                       |
| --------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Fechado         | Botão de ordenação desligado na aba Repositório        | Nada: o painel não aparece                                                   |
| Com ordenação   | Um campo escolhido                                     | Campo com a opção escolhida e o botão com o ícone da direção atual           |
| Sem ordenação   | O usuário limpou o campo                               | Placeholder "Selecione" e o botão de inverter direção desabilitado           |

### Comportamentos
- **Dado** o painel com uma ordenação escolhida, **quando** o usuário fecha e reabre o
  painel, **então** o campo e a direção continuam os mesmos e a lista continua ordenada.

### CSS
| Classe | Definição                              |
| ------ | -------------------------------------- |
| :host  | display: block;<br>max-width: 360px;   |

O painel usa também `.sort-panel` e as classes `.sort-panel__*` (globais).
=======
- **Tag:** placeholder `portal.generic.label.select`; opções, nesta ordem: `iclass.generic.label.repository-type` e os dois campos de cada tipo, com as mesmas tags e a mesma ordem do filtro (ver `app-branch-repository-filter.md`).
- **Componente:** `p-dropdown`, com botão de limpar e a lista aberta no `body`.
- **CSS:** `sort-panel__select`; lista `sort-panel__select-panel` (globais)
- **Comportamento:** ao escolher um campo, a lista é reordenada na hora; ao limpar, volta à ordem de chegada dos dados.
- **Regras:** começa em Tipo repositório. Por Tipo repositório, ordena pelo nome do tipo como aparece na tela, no idioma da interface. Por um campo de um tipo (ex.: Descrição do armazém), os repositórios desse tipo vêm primeiro, ordenados pelo campo na direção escolhida, e os demais vêm depois, por tipo crescente.

#### Botão de direção
- **Tag:** — (só ícone, sem tooltip nem `aria-label`)
- **Componente:** `p-button`
- **Ícone:** `pi pi-sort-amount-up-alt` na direção crescente; `pi pi-sort-amount-down` na decrescente.
- **CSS:** `btn--md btn--neutral` (globais)
- **Comportamento:** ao clicar, inverte a direção e reordena na hora.
- **Regras:** começa em crescente; desabilitado sem campo escolhido.

### Layout
Igual ao de `../lista/app-branch-sort.md`.

### Estados
| Estado        | Quando                                            | O que deve ser exibido                                              |
| ------------- | ------------------------------------------------- | ------------------------------------------------------------------- |
| Fechado       | O botão de ordenação da aba não está ativo         | O painel não aparece                                                |
| Sem ordenação | O usuário limpou o campo                           | Placeholder "Selecione" e botão de direção desabilitado             |
| Com ordenação | Um campo escolhido (padrão: Tipo repositório)      | Nome do campo, botão de limpar e botão de direção habilitado        |

### Comportamentos
— (não se aplica)

### CSS
Mesmas classes de `../lista/app-branch-sort.md` (a casca usa o mesmo arquivo de estilo).
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22
