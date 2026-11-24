# app-branch-repository-list

### Aplicação
Contêiner da aba Repositório da home da filial. Mostra os vínculos da filial, um card por par
almoxarifado + repositório, e organiza a barra de ações, o painel Adicionar repositório, os
painéis de filtro e de ordenação, os estados da lista, o paginador e o desvínculo.

### Componentização
| Componente                       | Tipo    | Onde é usado                                                                                             |
| -------------------------------- | ------- | -------------------------------------------------------------------------------------------------------- |
| `app-branch-repository-add`      | Interno | Painel Adicionar repositório, quando aberto (`app-branch-repository-add.md`)                             |
| `app-branch-repository-filter`   | Interno | Painel de filtro, quando aberto, com o campo Tipo repositório (`app-branch-repository-filter.md`)         |
| `app-branch-repository-sort`     | Interno | Painel de ordenação, quando aberto (`app-branch-repository-sort.md`)                                     |
| `app-branch-repository-card`     | Interno | Uso Vínculo: um por vínculo da página atual; skeleton: três durante a carga (`app-branch-repository-card.md`) |
| `p-button`                       | Externo | Botões da barra de ações e "Tentar novamente"                                                            |
| `p-paginator`                    | Externo | Paginação da lista                                                                                       |
| `p-confirmDialog`                | Externo | Confirmação do desvínculo                                                                                |
| `p-toast`                        | Externo | Avisos do desvínculo (o toast da aplicação, no canto superior direito)                                   |

### Elementos

#### Botão "Adicionar"
- **Tag:** `portal.generic.button.add`
- **Componente:** `p-button`
- **Ícone:** `pi pi-plus`
- **CSS:** `btn--md btn--secondary` (globais)
- **Comportamento:** ao clicar, abre ou fecha o painel Adicionar repositório. Ao abrir, fecha os painéis de filtro e de ordenação; o filtro aplicado continua valendo na lista.
- **Regras:** com o painel aberto, o botão fica destacado (`is-active`, globais). Fica desabilitado enquanto o código da filial ainda não chegou.

#### Botão "Filtrar"
- **Tag:** — (só ícone)
- **Componente:** `p-button`
- **Ícone:** `pi pi-filter`
- **CSS:** `btn--md btn--neutral` (globais)
- **Comportamento:** ao clicar, abre ou fecha o painel de filtro. Fechar o painel não limpa o filtro.
- **Regras:** com o painel aberto, o botão fica destacado (`is-active`, globais). Desabilitado com o painel Adicionar repositório aberto.

#### Botão "Ordenar"
- **Tag:** — (só ícone)
- **Componente:** `p-button`
- **Ícone:** `pi pi-sort-amount-down`
- **CSS:** `btn--md btn--neutral` (globais)
- **Comportamento:** ao clicar, abre ou fecha o painel de ordenação. Fechar o painel não muda a ordenação.
- **Regras:** com o painel aberto, o botão fica destacado (`is-active`, globais). Desabilitado com o painel Adicionar repositório aberto.

#### Botão "Atualizar"
- **Tag:** `portal.generic.button.refresh`
- **Componente:** `p-button`
- **Ícone:** `pi pi-refresh`
- **CSS:** `btn--md btn--primary` (globais)
- **Comportamento:** ao clicar, recarrega os vínculos aplicando o filtro preenchido no painel, mantém a ordenação e volta à página 1.
- **Regras:** desabilitado durante a carga e com o painel Adicionar repositório aberto.

#### Coluna de cards
- **Componente:** `app-branch-repository-card` (uso Vínculo), um por vínculo da página atual
- **CSS:** `.list-stack` (globais); 10px entre cards.
- **Regras:** a lista traz os vínculos da filial depois do filtro aplicado, na ordem escolhida em `app-branch-repository-sort.md` (padrão: Tipo repositório, crescente). Um mesmo repositório pode aparecer em vários cards, um por almoxarifado.
- **Origem do dado:** `--`

#### Paginador
- **Componente:** `p-paginator`
- **CSS:** `paginator--md` (globais); alinhado à direita, sem fundo.
- **Comportamento:** ao trocar de página, mostra os cards da página escolhida.
- **Regras:** 7 cards por página. Só aparece com mais de 7 resultados. Controles primeira, anterior, até 5 números de página, próxima e última. Volta à página 1 a cada carga e a cada mudança de ordenação. O total é a quantidade de vínculos depois do filtro.

#### Botão "Tentar novamente"
- **Tag:** `portal.generic.button.try-again`
- **Componente:** `p-button`
- **Ícone:** `pi pi-refresh`
- **CSS:** `btn--md btn--secondary` (globais)
- **Comportamento:** ao clicar, recarrega os vínculos aplicando o filtro preenchido no painel.
- **Regras:** só aparece no estado Erro.

#### Diálogo de confirmação do desvínculo
- **Tag:** título `portal.model.tree.label.attention`; mensagem `iclass.generic.label.confirm-unlink`
- **Componente:** `p-confirmDialog`, modal, 420px de largura
- **CSS:** `leave-dialog leave-dialog--titled` (globais): mostra o título "Atenção".
- **Regras:** só aparece quando o vínculo não tem insumos no almoxarifado do par (ver Fluxo em `README.md`).
- **Origem do dado:** `--` (quantidade de insumos do vínculo)

#### Botão "Cancelar" do diálogo
- **Tag:** `portal.generic.button.cancel`
- **Componente:** botão de recusa do `p-confirmDialog`, sem ícone
- **CSS:** `btn--md btn--neutral` (globais)
- **Comportamento:** ao clicar, fecha o diálogo sem desvincular.
- **Regras:** fica à esquerda de "Desvincular" e recebe o foco quando o diálogo abre.

#### Botão "Desvincular" do diálogo
- **Tag:** `portal.generic.button.unlink`
- **Componente:** botão de aceite do `p-confirmDialog`, sem ícone
- **CSS:** `btn--md btn--danger` (globais)
- **Comportamento:** ao clicar, fecha o diálogo e desvincula o par.

#### Aviso de desvínculo concluído
- **Tag:** `iclass.generic.label.repository-unlinked-successfully`
- **Componente:** `p-toast`, severidade sucesso
- **Regras:** aparece depois de desvincular com sucesso e some sozinho em 4 segundos.

#### Aviso de desvínculo bloqueado por insumos
- **Tag:** `iclass.generic.label.cannot-unlink-repository-supplies-pending`
- **Componente:** `p-toast`, severidade alerta
- **Regras:** aparece quando o vínculo ainda tem insumos no almoxarifado do par, seja na verificação antes do diálogo, seja quando os insumos entraram entre a verificação e a confirmação. Some sozinho em 6 segundos.
- **Origem do dado:** `--`

#### Aviso de erro ao desvincular
- **Tag:** `iclass.generic.label.could-not-unlink-repository`
- **Componente:** `p-toast`, severidade erro
- **Regras:** aparece quando a verificação dos insumos ou o desvínculo falha. Some sozinho em 6 segundos.

### Layout
A aba é uma coluna que ocupa pelo menos a altura toda da área da aba, com 12px entre os
blocos, na ordem:

1. **Barra de ações:** botões Adicionar, Filtrar, Ordenar e Atualizar, alinhados à direita,
   com 8px entre eles; quebram linha se não couberem.
2. **Painel Adicionar repositório**, quando aberto.
3. **Painel de filtro**, quando aberto.
4. **Painel de ordenação**, quando aberto.
5. **Coluna de cards** ou a mensagem do estado. As mensagens de Vazio, Sem resultado e Erro
   ocupam o espaço restante da aba, centralizadas; Vazio e Sem resultado têm no mínimo 320px
   de altura.
6. **Paginador**, quando houver, alinhado à direita.

### Estados
| Estado                     | Quando                                                                 | O que deve ser exibido                                                                                                                                  |
| -------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Carregando                 | Enquanto o código da filial não chegou e durante cada carga            | Três cards em skeleton, com `aria-busy`; Atualizar desabilitado; sem paginador                                                                          |
| Com resultados             | Carga concluída e ao menos um vínculo depois do filtro                 | Cards da página atual e, com mais de 7 resultados, o paginador                                                                                          |
| Vazio (sem cadastro)       | A filial não tem nenhum vínculo                                        | Ícone `pi pi-folder-open` e `iclass.generic.label.no-repository-linked`, em cinza, centralizados                                                        |
| Sem resultado (com filtro) | A filial tem vínculos, há filtro aplicado e nenhum vínculo atende      | Ícone `pi pi-search` e `portal.generic.results-not-found`, em cinza, centralizados                                                                      |
| Erro                       | A carga falhou                                                         | Ícone `pi pi-exclamation-circle` em vermelho, `iclass.generic.label.could-not-load-repositories` e o botão "Tentar novamente", centralizados             |
| Adicionando                | Painel Adicionar repositório aberto                                    | Painel abaixo da barra; Filtrar, Ordenar e Atualizar desabilitados; painéis de filtro e ordenação fechados; a lista continua com o filtro aplicado        |
| Com filtro ativo           | Algum tipo marcado ou campo preenchido no filtro aplicado              | Lista filtrada; com o painel de filtro fechado, nada indica o filtro                                                                              |

### Comportamentos
- **Dado** qualquer estado, **quando** o usuário abre os painéis de filtro e de ordenação,
  **então** os dois ficam abertos ao mesmo tempo, com o filtro acima da ordenação.
- **Dado** um filtro preenchido no painel e ainda não aplicado, **quando** a lista recarrega
  por qualquer motivo (Atualizar, Tentar novamente, depois de adicionar ou de desvincular, ou
  por mudança na aba Almoxarifado), **então** o filtro do painel passa a valer e a lista volta
  à página 1.

### CSS
| Classe                 | Definição                                                                              |
| ---------------------- | -------------------------------------------------------------------------------------- |
| :host                  | display: flex;<br>flex-direction: column;<br>gap: 12px;<br>min-height: 100%;           |
| .tab-toolbar           | display: flex;<br>justify-content: flex-end;<br>flex-wrap: wrap;<br>gap: 8px;          |
| .req-empty.state-fill  | min-height: 320px;                                                                     |

Estas classes vêm do mesmo arquivo de estilo da aba Almoxarifado (`app-branch-stock-partitions`,
pendente). A aba usa também `.list-stack`, `.load-state`, `.load-state--error`, `.req-empty`
e `.state-fill` (globais).
