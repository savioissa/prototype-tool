# Filial — home

> Escopo desta versão: só a aba Repositório e os componentes contidos nela. O resumo lateral,
> a aba Cadastro e a aba Almoxarifado aparecem aqui apenas para situar a aba, e estão
> pendentes (ver `../README.md` › Pastas).

### Propósito
Página de uma filial específica, aberta a partir da lista de filiais. Permite ao usuário
consultar e manter a filial. Na aba Repositório, o usuário consulta os vínculos da filial
(pares almoxarifado + repositório), encontra um vínculo por filtro e ordenação, adiciona um
vínculo novo e desvincula um par que não tem mais insumos.

### Componentização
| Componente                          | Tipo    | Papel na página                                                                                     |
| ----------------------------------- | ------- | --------------------------------------------------------------------------------------------------- |
| `app-branch-detail`                 | Interno | Contêiner da página: breadcrumb, resumo lateral e abas. Pendente.                                   |
| `app-branch-sidebar`                | Interno | Resumo da filial, na lateral. Pendente.                                                             |
| `app-branch-register`               | Interno | Conteúdo da aba Cadastro. Pendente.                                                                 |
| `app-branch-stock-partitions`       | Interno | Conteúdo da aba Almoxarifado. Pendente.                                                             |
| `app-branch-repository-list`           | Interno | Conteúdo da aba Repositório: barra de ações, estados, lista de vínculos, paginação e desvínculo. |
| `app-branch-repository-add`         | Interno | Painel opcional da aba. Escolhe almoxarifado e repositório e salva o vínculo.                       |
| `app-branch-stock-partition-picker` | Interno | Campo "Almoxarifado" do painel Adicionar repositório.                                               |
| `app-branch-repository-picker`      | Interno | Campo "Repositório" do painel Adicionar repositório.                                                |
| `app-branch-repository-filter`      | Interno | Painel opcional. Restringe os vínculos (aba) ou os repositórios do catálogo (seletor de repositório). |
| `app-branch-filter`                 | Interno | Painel opcional do seletor de almoxarifado. Restringe por Código e Descrição.                       |
| `app-branch-repository-sort`        | Interno | Painel opcional da aba. Escolhe o campo e a direção da ordenação.                                   |
| `app-branch-repository-card`        | Interno | Representa um repositório: vínculo na lista da aba, opção ou escolhido no seletor.                  |
| `app-branch-stock-partition-card`   | Interno | Representa um almoxarifado: opção ou escolhido no seletor.                                          |
| `p-breadcrumb`                      | Externo | Caminho "Lista > Página da Filial", no topo.                                                        |
| `p-tabView`                         | Externo | Abas Cadastro, Almoxarifado e Repositório.                                                          |
| `p-paginator`                       | Externo | Paginação da lista da aba e das listas dos seletores.                                               |
| `p-confirmDialog`                   | Externo | Confirmação do desvínculo.                                                                          |
| `p-toast`                           | Externo | Avisos de sucesso, alerta e erro (o toast da aplicação, no canto superior direito).                 |

### Layout
A página é uma grade de 10 colunas, com 16px de respiro e 16px entre blocos, ocupando pelo
menos a altura da tela:

1. **Breadcrumb (topo, largura toda).**
2. **Resumo lateral (`app-branch-sidebar`, 2 colunas à esquerda).**
3. **Área principal (8 colunas à direita):** abas Cadastro, Almoxarifado e Repositório, nesta
   ordem. O conteúdo da aba Repositório é `app-branch-repository-list`.

Até 900px de largura, breadcrumb, resumo e abas ficam um abaixo do outro, na largura toda.

Dentro da aba Repositório, os blocos seguem a ordem de `app-branch-repository-list.md` › Layout:
barra de ações, painel Adicionar repositório, painel de filtro, painel de ordenação, cards e
paginador. No painel Adicionar repositório, o campo "Almoxarifado" fica acima do campo
"Repositório".

### Fluxo entre os componentes
**Abertura da aba**

- **Dado** a home da filial aberta, **quando** o usuário abre a aba Repositório (ou chega
  pela URL `/filial/:codigo?aba=repositorio`, que já abre nessa aba), **então**
  `app-branch-detail` entrega o código da filial a `app-branch-repository-list`, que carrega os
  vínculos. O conteúdo da aba só é montado na primeira vez que ela é aberta e continua como
  estava ao trocar de aba e voltar.
- **Dado** a filial ainda carregando, **quando** a aba Repositório é aberta, **então**
  `app-branch-repository-list` mostra o estado Carregando e busca os vínculos assim que o código
  da filial chega.
- **Dado** os vínculos carregados, **quando** um almoxarifado é desvinculado ou os vínculos
  mudam na aba Almoxarifado (`app-branch-stock-partitions`), **então**
  `app-branch-repository-list` recarrega os vínculos, a menos que já esteja carregando.

**Filtro e ordenação da aba**

- **Dado** o painel de filtro aberto, **quando** o usuário altera um tipo, operador ou valor
  em `app-branch-repository-filter` (saída `filterChange`), **então**
  `app-branch-repository-list` guarda o filtro sem aplicá-lo, e a lista não muda.
- **Dado** o painel de ordenação aberto, **quando** o usuário escolhe um campo, limpa o campo
  ou inverte a direção em `app-branch-repository-sort` (saída `sortChange`), **então**
  `app-branch-repository-list` reordena a lista na hora, com o filtro já aplicado, e volta à
  página 1.

**Cards da aba**

- **Dado** a lista com resultados, **quando** o usuário clica em "Abrir" em
  `app-branch-repository-card` (saída `open`), **então** a home do repositório abre numa nova
  aba do navegador.
- **Dado** a lista com resultados, **quando** o usuário clica em "Desvincular" em
  `app-branch-repository-card` (saída `unlink`), **então** `app-branch-repository-list` consulta
  os insumos do repositório no almoxarifado do par:
  - com insumos, mostra o aviso de desvínculo bloqueado e não abre o diálogo;
  - sem insumos, abre o diálogo de confirmação;
  - se a consulta falhar, mostra o aviso de erro ao desvincular.
  Enquanto a consulta não termina, novos cliques em "Desvincular" (em qualquer card) são
  ignorados, sem indicação visual.
- **Dado** o diálogo de confirmação aberto, **quando** o usuário clica em "Desvincular",
  **então** o par é desvinculado: com sucesso, aparece o aviso de desvínculo concluído e a
  lista recarrega; se os insumos entraram depois da consulta, aparece o aviso de desvínculo
  bloqueado; em outro erro, o aviso de erro ao desvincular. O desvínculo também avisa a aba
  Almoxarifado.

**Painel Adicionar repositório**

- **Dado** o painel Adicionar repositório aberto, **então** `app-branch-repository-list`
  desabilita "Desvincular" e "Abrir" em todos os `app-branch-repository-card` da lista.
- **Dado** o painel aberto, **quando** o usuário clica em "Cancelar" em
  `app-branch-repository-add` (saída `closed`), **então** `app-branch-repository-list` fecha o
  painel e as escolhas são descartadas.
- **Dado** o par salvo com sucesso em `app-branch-repository-add` (saída `added`), **então**
  `app-branch-repository-list` fecha o painel e recarrega os vínculos; o card do vínculo novo
  aparece na lista. O salvamento também avisa a aba Almoxarifado.
- **Dado** a lista de almoxarifados aberta, **quando** o usuário clica em "Selecionar" em
  `app-branch-stock-partition-card` (saída `pick`), **então**
  `app-branch-stock-partition-picker` fecha a lista, mostra o card escolhido e entrega o
  almoxarifado a `app-branch-repository-add` (saída `selectedChange`).
- **Dado** nenhum repositório escolhido, **quando** `app-branch-repository-add` recebe um
  almoxarifado (saída `selectedChange` de `app-branch-stock-partition-picker`), **então** a
  lista de `app-branch-repository-picker` abre sozinha, carregando os repositórios do tipo
  Equipe na primeira abertura. Com um repositório já escolhido, nada muda no campo
  Repositório.
- **Dado** a lista de repositórios aberta, **quando** o usuário clica em "Selecionar" em
  `app-branch-repository-card` (saída `pick`), **então** `app-branch-repository-picker` fecha
  a lista, mostra o card escolhido e entrega o repositório a `app-branch-repository-add`
  (saída `selectedChange`).
- **Dado** os dois campos escolhidos, **quando** `app-branch-repository-add` recebe uma nova
  escolha de qualquer um dos seletores, **então** confere o par com os vínculos da filial e
  mostra ou esconde o alerta de vínculo duplicado, habilitando ou não "Salvar".
- **Dado** "Remover" clicado num dos seletores (saída `selectedChange`, sem escolha),
  **então** `app-branch-repository-add` fica sem aquela escolha e "Salvar" fica desabilitado.
- **Dado** o painel de filtro de um seletor aberto, **quando** o usuário altera o filtro em
  `app-branch-repository-filter` ou `app-branch-filter` (saída `filterChange`), **então** o
  seletor guarda o filtro sem aplicá-lo, até o próximo "Atualizar".
- **Dado** uma lista de seletor com resultados, **quando** o usuário clica em "Abrir" em
  `app-branch-repository-card` ou `app-branch-stock-partition-card` (saída `open`), **então**
  a home do repositório ou do almoxarifado abre numa nova aba do navegador.

### Referências visuais
— (não se aplica)
