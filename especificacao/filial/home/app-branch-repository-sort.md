# app-branch-repository-sort

### Aplicação
Painel de ordenação dos vínculos na aba Repositório. O usuário escolhe um campo (Tipo
repositório ou um dos dois campos de um tipo, as mesmas opções do filtro) e a direção,
crescente ou decrescente.

### Componentização
| Componente   | Tipo    | Onde é usado                       |
| ------------ | ------- | ---------------------------------- |
| `p-dropdown` | Externo | Campo de ordenação                 |
| `p-button`   | Externo | Botão de inverter a direção        |

### Elementos

#### Rótulo "Ordenar por"
- **Tag:** `portal.generic.label.sort-by`
- **CSS:** `.sort-panel__label` (globais)

#### Campo de ordenação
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
