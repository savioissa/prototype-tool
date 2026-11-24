# Filial

<<<<<<< HEAD
Especificação extraída da casca Angular + PrimeNG em `src/app/telas/branch/`. Esta versão
cobre só a **aba Repositório** da home da filial e os componentes contidos nela. O ponto de
entrada da aba é `home/README.md`.

Por decisão do usuário, a especificação difere da casca nestes pontos, e a casca deve ser
ajustada a ela:

- seletor `app-branch-repository-list` (na casca, `app-branch-repositories`);
- botão "Selecionar" com a tag `portal.generic.placeholder.select` (na casca,
  `iclass.generic.button.select`);
- rótulos Código e Descrição do card de almoxarifado com `iclass.generic.label.code` e
  `iclass.generic.label.description` (na casca, `portal.generic.label.code` e
  `portal.generic.label.decription`);
- rótulos "Nome da credenciada" e "Técnico da equipe" no filtro e na ordenação (na casca,
  "Descrição da credenciada" e "Nome da equipe");
- campos de filtro sem "Igual" começam com o operador "Contém" selecionado (na casca, sem
  operador);
- ordenação por Tipo repositório pelo nome traduzido (na casca, sempre pelo nome em
  português);
- textos de erro ao adicionar e ao desvincular terminando em "Por favor, tente novamente."
  (na casca, sem vírgula nem ponto final).

### Entidade principal e secundárias
| Entidade     | Papel      | Tag                                    | Tradução EN                 |
| ------------ | ---------- | -------------------------------------- | --------------------------- |
| Filial       | Principal  | `branch`                               | Branch                      |
| Almoxarifado | Secundária | `iclass.generic.label.stock-partition` | Stock partition (revisar)   |
| Repositório  | Secundária | `iclass.generic.label.repository`      | Repository (revisar)        |
| Insumo       | Secundária | — (não aparece como texto na tela)     | —                           |

### Glossário
| Termo                        | Significado                                                                                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Filial                       | Unidade da empresa. É a entidade principal desta especificação.                                                                                       |
| Almoxarifado                 | Local de armazenagem de insumos. Uma filial tem almoxarifados vinculados (aba Almoxarifado).                                                          |
| Repositório                  | Quem ou o que guarda insumos dentro de um almoxarifado. Tem um tipo: Equipe, Credenciada, Armazém, Oficina ou Cluster.                                |
| Tipo repositório             | Classificação do repositório. Define os dois campos que o identificam no card, no filtro e na ordenação.                                              |
| Equipe                       | Tipo de repositório: um técnico. Identificado por Login e Técnico.                                                                                     |
| Credenciada                  | Tipo de repositório: empresa terceira credenciada. Identificada por Código e Nome.                                                                     |
| Armazém                      | Tipo de repositório: armazém físico. Identificado por Código e Descrição.                                                                              |
| Oficina                      | Tipo de repositório: oficina que pertence a uma credenciada. Identificada por Descrição e Credenciada.                                                 |
| Cluster                      | Tipo de repositório: agrupamento que pertence a uma regional. Identificado por Regional e Nome.                                                        |
| Vínculo                      | Par almoxarifado + repositório ligado a uma filial. O mesmo repositório pode ter vários vínculos na filial, um por almoxarifado.                       |
| Insumo                       | Material guardado por um repositório num almoxarifado. Enquanto um vínculo tem insumos, ele não pode ser desvinculado.                                 |
| Catálogo                     | Todos os almoxarifados ou todos os repositórios cadastrados no sistema, e não só os vinculados à filial. É o que os seletores listam.                  |
| Home                         | Página de uma filial específica (`/filial/:codigo`), aberta a partir da lista de filiais, com o resumo lateral e as abas Cadastro, Almoxarifado e Repositório. |
| Aba Repositório              | Aba da home que lista os vínculos da filial (`/filial/:codigo?aba=repositorio`).                                                                      |
| Painel Adicionar repositório | Painel cinza da aba Repositório onde o usuário escolhe almoxarifado e repositório e salva um vínculo novo.                                            |
| Seletor                      | Campo do painel Adicionar repositório que lista o catálogo para o usuário escolher um item (seletor de almoxarifado e seletor de repositório).        |

### Pastas
| Pasta | Componente                          | Papel   | Status   |
| ----- | ----------------------------------- | ------- | -------- |
| home  | `app-branch-detail`                 | home    | pendente |
| home  | `app-branch-sidebar`                | sidebar | pendente |
| home  | `app-branch-register`               | register| pendente |
| home  | `app-branch-stock-partitions`       | list    | pendente |
| home  | `app-branch-repository-list`           | list | definido |
| home  | `app-branch-repository-add`         | add     | definido |
| home  | `app-branch-stock-partition-picker` | picker  | definido |
| home  | `app-branch-repository-picker`      | picker  | definido |
| home  | `app-branch-repository-filter`      | filter  | definido |
| home  | `app-branch-filter`                 | filter  | definido |
| home  | `app-branch-repository-sort`        | sort    | definido |
| home  | `app-branch-repository-card`        | card    | definido |
| home  | `app-branch-stock-partition-card`   | card    | definido |

`app-branch-filter` também é o filtro da lista de filiais, e `app-branch-stock-partition-card`
também aparece na aba Almoxarifado. Os dois foram especificados aqui porque estão contidos na
aba Repositório; quando a lista e a aba Almoxarifado forem especificadas, elas apontam para
estes arquivos.
=======
### Entidade principal e secundárias
| Entidade     | Papel      | Tag                                    | Tradução EN                  |
| ------------ | ---------- | -------------------------------------- | ---------------------------- |
| Filial       | Principal  | `branch`                               | Branch                       |
| Almoxarifado | Secundária | `iclass.generic.label.stock-partition` | Stock partition              |
| Repositório  | Secundária | `iclass.generic.label.repository`      | Repository                   |

### Glossário
| Termo                 | Significado                                                                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Filial                | Unidade da empresa, identificada por código e descrição. É a entidade principal desta especificação.                                              |
| Almoxarifado          | Local de estoque que pode ser vinculado a uma filial. Uma filial tem zero ou mais almoxarifados vinculados.                                         |
| Repositório           | Quem guarda insumos dentro de um almoxarifado. Tem um tipo: Equipe, Credenciada, Armazém, Oficina ou Cluster.                                      |
| Tipo de repositório   | Equipe (técnico, identificado por login), Credenciada (empresa terceira), Armazém, Oficina (pertence a uma credenciada) e Cluster (pertence a uma regional). Cada tipo é identificado por dois campos (ver `home/app-branch-repository-card.md`). |
| Vínculo               | Par almoxarifado + repositório vinculado a uma filial. O mesmo repositório pode ter um vínculo por almoxarifado.                                    |
| Insumo                | Material guardado por um repositório num almoxarifado. Enquanto houver insumo, o vínculo não pode ser desvinculado.                                 |
| Lista                 | Página que lista as filiais cadastradas, com filtro, ordenação e paginação (`/filial`).                                                            |
| Criação               | Página de cadastro de uma nova filial (`/filial/nova`).                                                                                           |
| Home                  | Página de uma filial, aberta a partir da lista, com as abas Cadastro, Almoxarifado e Repositório (`/filial/:codigo`).                              |
| Aba Cadastro          | Aba da home com a leitura e a edição do código e da descrição da filial.                                                                          |
| Aba Almoxarifado      | Aba da home com os almoxarifados vinculados à filial.                                                                                             |
| Aba Repositório       | Aba da home com os vínculos da filial.                                                                                                           |
| Seção de vinculação   | Caixa azul-clara da aba Almoxarifado onde o usuário marca almoxarifados para vincular.                                                            |
| Tela de adicionar repositório | Caixa cinza da aba Repositório onde o usuário escolhe um almoxarifado e um repositório para formar um vínculo.                             |
| Seleção               | Lista aberta dentro de um campo da tela de adicionar repositório, de onde o usuário escolhe um almoxarifado ou um repositório.                     |
| `--` (Origem do dado) | Origem do dado ainda não definida. Por decisão do time, os dados dinâmicos ficam com `--` até o contrato da API existir.                           |

### Pastas
| Pasta   | Componente                          | Papel        | Status   |
| ------- | ----------------------------------- | ------------ | -------- |
| lista   | `app-branch-list`                   | list         | definido |
| lista   | `app-branch-filter`                 | filter       | definido |
| lista   | `app-branch-sort`                   | sort         | definido |
| lista   | `app-branch-card`                   | card         | definido |
| criacao | `app-branch-form`                   | form         | definido |
| criacao | `app-branch-fields`                 | fields       | definido |
| home    | `app-branch-detail`                 | detail       | definido |
| home    | `app-branch-sidebar`                | sidebar      | definido |
| home    | `app-branch-register`               | register     | definido |
| home    | `app-branch-stock-partitions`       | stock-partitions | definido |
| home    | `app-branch-stock-partition-link`   | stock-partition-link | definido |
| home    | `app-branch-stock-partition-card`   | stock-partition-card | definido |
| home    | `app-branch-stock-partition-picker` | stock-partition-picker | definido |
| home    | `app-branch-repositories`           | repositories | definido |
| home    | `app-branch-repository-add`         | repository-add | definido |
| home    | `app-branch-repository-card`        | repository-card | definido |
| home    | `app-branch-repository-filter`      | repository-filter | definido |
| home    | `app-branch-repository-sort`        | repository-sort | definido |
| home    | `app-branch-repository-picker`      | repository-picker | definido |
| —       | Home do almoxarifado (sem seletor na casca) | destino do "Abrir" do almoxarifado | pendente |
| —       | Home do repositório (sem seletor na casca)  | destino do "Abrir" do repositório  | pendente |
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22

### Pendências
— (nenhuma)
