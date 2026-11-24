# app-branch-repository-filter

### Aplicação
<<<<<<< HEAD
Painel de filtro de repositórios. Tem dois usos:

- **Aba Repositório:** o campo Tipo repositório e, para cada um dos cinco tipos, os dois
  campos dele, cada um com operador e valor.
- **Seletor de repositório** (painel Adicionar repositório): o tipo já está escolhido no
  seletor; o painel mostra só os dois campos desse tipo, sem o campo Tipo repositório.

O painel só guarda o que o usuário preenche. O filtro passa a valer quando a lista que o
contém recarrega (ver Fluxo em `README.md`).

### Componentização
| Componente      | Tipo    | Onde é usado                                  |
| --------------- | ------- | --------------------------------------------- |
| `p-multiSelect` | Externo | Campo "Tipo repositório"                      |
| `p-dropdown`    | Externo | Seletor de operador de cada campo             |
| `pInputText`    | Externo | Campo de valor de cada campo                  |

### Elementos

#### Campo "Tipo repositório"
- **Tag:** `iclass.generic.label.repository-type` (rótulo); placeholder `portal.technical.sheet.label.all`; opções Equipe `portal.generic.label.team`, Credenciada `third.party`, Armazém `iclass.generic.label.warehouse`, Oficina `portal.generic.label.workshop` e Cluster `iclass.generic.label.cluster`, nesta ordem.
- **Componente:** `p-multiSelect`, sem cabeçalho (sem "marcar todos" nem busca); a lista de opções abre sobre a página.
- **CSS:** `.filter-panel__field`, `.filter-panel__label`, `.filter-panel__control`, `.filter-panel__multi` e `.filter-panel__multi-panel` (globais).
- **Comportamento:** ao marcar ou desmarcar um tipo, os campos dos tipos que não estão marcados ficam desabilitados, e os dos tipos marcados voltam a ficar habilitados.
- **Regras:** só aparece no uso da aba Repositório. Nenhum tipo marcado vale como todos os tipos, e o placeholder "Todos" fica visível.

#### Rótulos dos campos por tipo
- **Tag:** na ordem do painel:
  1. Armazém: `iclass.generic.label.warehouse-code` ("Código do armazém") e `iclass.generic.label.warehouse-description` ("Descrição do armazém");
  2. Credenciada: `iclass.generic.label.third-party-code` ("Código da credenciada") e `iclass.generic.label.third-party-name` ("Nome da credenciada");
  3. Equipe: `iclass.generic.label.team-login` ("Login da equipe") e `iclass.generic.label.team-technician` ("Técnico da equipe");
  4. Oficina: `iclass.generic.label.workshop-description` ("Descrição da oficina") e `iclass.generic.label.workshop-third-party` ("Credenciada da oficina");
  5. Cluster: `iclass.generic.label.cluster-regional` ("Regional do cluster") e `iclass.generic.label.cluster-name` ("Nome do cluster").
- **CSS:** `.filter-panel__label` (globais): caixa alta, 11px; `.filter-panel__field--disabled` (globais) quando o campo está desabilitado.
- **Regras:** cada rótulo está ligado ao seu campo de valor. Com tipo fixo, só aparecem os dois rótulos desse tipo.

#### Seletor de operador
- **Tag:** opções Igual `iclass.generic.label.equals`, Diferente `iclass.generic.label.different`, Contém `iclass.generic.label.contains`, Começa com `iclass.generic.label.starts-with` e Termina com `iclass.generic.label.ends-with`, nesta ordem.
- **Componente:** `p-dropdown`; a lista de opções abre sobre a página.
- **CSS:** `.filter-panel__operator` e `.filter-panel__operator-panel` (globais); 104px de largura.
- **Comportamento:** ao escolher um operador, ele passa a valer para o campo.
- **Regras:** o primeiro campo de Armazém, Credenciada e Equipe (código ou login) começa com "Igual". Os outros campos começam com "Contém". Fica desabilitado quando o tipo do campo não está marcado em Tipo repositório.

#### Campo de valor
- **Componente:** `pInputText`
- **CSS:** `.filter-panel__input` (globais); ocupa o resto da linha, ao lado do operador.
- **Comportamento:** ao digitar, o valor fica guardado no painel; a lista não muda até recarregar.
- **Regras:**
  - fica desabilitado quando o tipo do campo não está marcado em Tipo repositório; o valor
    digitado antes continua no campo, mas não conta para o filtro;
  - campo vazio (ou só com espaços) não filtra;
  - a comparação ignora maiúsculas, minúsculas e acentos, e despreza espaços no começo e no
    fim;
  - os campos de um mesmo tipo combinam com E: o repositório precisa atender aos dois;
  - com algum campo preenchido, só aparecem repositórios dos tipos que têm campo preenchido,
    e entre tipos diferentes a combinação é OU (ex.: Código do armazém = ARM01 e Login da
    equipe = jsilva mostram o armazém ARM01 e a equipe jsilva);
  - Tipo repositório restringe ao mesmo tempo: só entram os tipos marcados.

### Layout
O painel é uma grade de quatro colunas de largura igual, com 16px entre campos, fundo cinza
e borda (ver `.filter-panel` em `css-global.md`). Os campos seguem em fluxo normal, da
esquerda para a direita:

- **Aba Repositório:** Tipo repositório e os dez campos dos tipos, na ordem dos rótulos, em
  três linhas (4 + 4 + 3).
- **Tipo fixo:** só os dois campos do tipo, na primeira linha.

Em cada campo, o rótulo fica acima; abaixo, o seletor de operador (104px) e o campo de valor
(resto da largura), com 2px entre eles. O campo Tipo repositório não tem operador: o
seletor múltiplo ocupa a largura toda da coluna.

Até 1100px de largura, a grade passa a ter duas colunas; até 700px, uma coluna.

### Estados
| Estado                      | Quando                                                           | O que deve ser exibido                                                                                      |
| --------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Fechado                     | Botão de filtro desligado na lista que contém o painel           | Nada: o painel não aparece                                                                                  |
| Aberto                      | Botão de filtro ligado                                           | Campos do uso, com o que o usuário já preencheu                                                             |
| Tipos marcados              | Ao menos um tipo marcado em Tipo repositório                     | Campos dos tipos não marcados desabilitados, com rótulo em `#C2C7D0`, operador e valor esmaecidos           |
| Tipo fixo                   | Uso no seletor de repositório                                    | Só os dois campos do tipo, sem Tipo repositório                                                             |
| Com filtro ativo            | Algum tipo marcado ou algum campo habilitado preenchido          | Com o painel aberto, os campos preenchidos. Com o painel fechado, nada indica o filtro aplicado        |

### Comportamentos
- **Dado** o painel com campos preenchidos, **quando** o usuário fecha e reabre o painel,
  **então** os campos voltam com os mesmos valores e operadores.
=======
Painel onde o usuário restringe uma lista de repositórios. Tem o campo Tipo repositório
(seleção múltipla) e, para cada tipo, os dois campos que identificam o repositório, cada um com
operador e valor. Na escolha de repositório, o tipo já vem definido e o painel mostra só os dois
campos desse tipo.

### Componentização
| Componente      | Tipo    | Onde é usado                         |
| --------------- | ------- | ------------------------------------ |
| `p-multiSelect` | Externo | Campo Tipo repositório               |
| `p-dropdown`    | Externo | Operador de cada campo               |
| `pInputText`    | Externo | Valor de cada campo                  |

O painel tem duas variações:

| Variação   | Onde                                              | Campos                                           |
| ---------- | ------------------------------------------------- | ------------------------------------------------ |
| Completa   | Aba Repositório (`app-branch-repositories`)        | Tipo repositório + 10 campos (2 por tipo)        |
| Tipo fixo  | Escolha de repositório (`app-branch-repository-picker`) | Só os 2 campos do tipo escolhido           |

Campos por tipo, na ordem do painel (os mesmos campos do card, ver `app-branch-repository-card.md`):

| Ordem | Tipo        | 1º campo                                       | 2º campo                                            |
| ----- | ----------- | ---------------------------------------------- | --------------------------------------------------- |
| 1     | Armazém     | `iclass.generic.label.warehouse-code`          | `iclass.generic.label.warehouse-description`        |
| 2     | Credenciada | `iclass.generic.label.third-party-code`        | `iclass.generic.label.third-party-description`      |
| 3     | Equipe      | `iclass.generic.label.team-login`              | `iclass.generic.label.team-name`                    |
| 4     | Oficina     | `iclass.generic.label.workshop-description`    | `iclass.generic.label.workshop-third-party`         |
| 5     | Cluster     | `iclass.generic.label.cluster-regional`        | `iclass.generic.label.cluster-name`                 |

### Elementos

#### Rótulo "Tipo repositório"
- **Tag:** `iclass.generic.label.repository-type`
- **CSS:** `.filter-panel__label` (globais); maiúsculas.
- **Regras:** só na variação Completa.

#### Campo Tipo repositório
- **Tag:** placeholder `portal.technical.sheet.label.all`; opções `portal.generic.label.team`, `third.party`, `iclass.generic.label.warehouse`, `portal.generic.label.workshop`, `iclass.generic.label.cluster`, nesta ordem.
- **Componente:** `p-multiSelect`, sem cabeçalho (sem "marcar todos" nem busca), com a lista aberta no `body`.
- **CSS:** `filter-panel__multi`; lista `filter-panel__multi-panel` (globais)
- **Comportamento:** ao marcar ou desmarcar um tipo, guarda no filtro em edição, sem aplicar; os campos dos tipos não marcados ficam desabilitados na hora.
- **Regras:** só na variação Completa; começa sem tipo marcado, mostrando "Todos"; nenhum tipo marcado vale como todos os tipos.

#### Rótulo de cada campo
- **Tag:** conforme o tipo e o campo (tabela acima)
- **CSS:** `.filter-panel__label` (globais); maiúsculas. Campo desabilitado: `.filter-panel__field--disabled` (globais), rótulo em cinza claro.

#### Operador de cada campo
- **Tag:** placeholder `iclass.generic.label.select-operator`; opções `iclass.generic.label.equals`, `iclass.generic.label.different`, `iclass.generic.label.contains`, `iclass.generic.label.starts-with`, `iclass.generic.label.ends-with`.
- **Componente:** `p-dropdown`, com a lista aberta no `body`.
- **CSS:** `filter-panel__operator`; lista `filter-panel__operator-panel` (globais)
- **Comportamento:** ao escolher, guarda no filtro em edição, sem aplicar.
- **Regras:** começa em "Contém" em todos os campos. Desabilitado quando o tipo do campo não está marcado em Tipo repositório.

#### Valor de cada campo
- **Componente:** `pInputText`
- **CSS:** `.filter-panel__input` (globais)
- **Comportamento:** ao digitar, guarda no filtro em edição, sem aplicar.
- **Regras:** começa vazio; desabilitado quando o tipo do campo não está marcado em Tipo repositório.

### Layout
Grade de quatro colunas de mesma largura, com 16px entre elas, preenchida em ordem: Tipo
repositório e depois os campos de cada tipo na ordem da tabela (linhas de 4, 4 e 3 campos). Na
variação Tipo fixo, só os dois campos do tipo, na primeira linha.

Em telas de até 1100px, duas colunas; até 700px, uma coluna. Fundo, borda e cantos do
`.filter-panel` (globais).

### Estados
| Estado           | Quando                                            | O que deve ser exibido                                                                                   |
| ---------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Fechado          | O botão de filtro do contêiner não está ativo      | O painel não aparece                                                                                     |
| Aberto           | O usuário ligou o botão de filtro do contêiner     | Todos os campos da variação, com os valores em edição                                                    |
| Tipos escolhidos | Algum tipo marcado em Tipo repositório             | Campos dos tipos não marcados desabilitados, com rótulo em cinza claro                                    |
| Com filtro ativo | Um filtro com tipo ou valor foi aplicado          | Painel aberto: os valores aplicados. Painel fechado: nenhuma indicação; a lista continua filtrada          |

### Comportamentos
- **Dado** um filtro aplicado, **quando** a lista é filtrada, **então**:
  - Tipo repositório deixa passar só os tipos marcados (nenhum marcado = todos);
  - os dois campos de um tipo valem para os repositórios desse tipo e se somam (E);
  - com algum campo preenchido, só aparecem os tipos que têm campo preenchido, e entre tipos
    diferentes vale qualquer um (OU). Ex.: Código do armazém = ARM01 e Login da equipe = jsilva
    mostra ARM01 e jsilva;
  - campo de tipo desmarcado em Tipo repositório é ignorado;
  - a comparação segue as mesmas regras de `../lista/app-branch-filter.md` (sem diferenciar
    maiúsculas e acentos, valor vazio não restringe).
- **Dado** o painel fechado e aberto de novo, **quando** reaparece, **então** mostra os valores
  em edição de antes.
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22

### CSS
| Classe                   | Definição                                          |
| ------------------------ | -------------------------------------------------- |
<<<<<<< HEAD
| :host                    | display: block;                                    |
| .repo-filter (até 1100px)| grid-template-columns: repeat(2, minmax(0, 1fr));  |
| .repo-filter (até 700px) | grid-template-columns: minmax(0, 1fr);             |

O painel usa também `.filter-panel` e as classes `.filter-panel__*` (globais).
=======
| .repo-filter (até 1100px) | grid-template-columns: repeat(2, minmax(0, 1fr)); |
| .repo-filter (até 700px)  | grid-template-columns: minmax(0, 1fr);            |

Usa também `.filter-panel`, `.filter-panel__field`, `.filter-panel__field--disabled`,
`.filter-panel__label`, `.filter-panel__control`, `.filter-panel__input`,
`.filter-panel__operator`, `.filter-panel__operator-panel`, `.filter-panel__multi` e
`.filter-panel__multi-panel` (globais).
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22
