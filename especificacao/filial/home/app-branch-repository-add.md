# app-branch-repository-add

### Aplicação
<<<<<<< HEAD
Painel cinza "Adicionar repositório" da aba Repositório. O usuário escolhe um almoxarifado e
um repositório e salva o par como um novo vínculo da filial. O card do vínculo novo só
aparece na lista da aba depois de salvar.

### Componentização
| Componente                          | Tipo    | Onde é usado                                                                                       |
| ----------------------------------- | ------- | -------------------------------------------------------------------------------------------------- |
| `app-branch-stock-partition-picker` | Interno | Campo "Almoxarifado", sempre visível no painel (`app-branch-stock-partition-picker.md`)            |
| `app-branch-repository-picker`      | Interno | Campo "Repositório", sempre visível no painel, abaixo do almoxarifado (`app-branch-repository-picker.md`) |
| `p-button`                          | Externo | Botões "Cancelar" e "Salvar"                                                                       |
| `p-toast`                           | Externo | Avisos de sucesso e de erro ao salvar (o toast da aplicação, no canto superior direito)            |
=======
Tela "Adicionar repositório" da aba Repositório. O usuário escolhe um almoxarifado e um
repositório e salva o par (vínculo) na filial.

### Componentização
| Componente                          | Tipo    | Onde é usado                                                  |
| ----------------------------------- | ------- | ------------------------------------------------------------- |
| `app-branch-stock-partition-picker` | Interno | Campo Almoxarifado, sempre (`app-branch-stock-partition-picker.md`) |
| `app-branch-repository-picker`      | Interno | Campo Repositório, sempre (`app-branch-repository-picker.md`) |
| `p-button`                          | Externo | "Cancelar" e "Salvar"                                         |
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22

### Elementos

#### Título "Adicionar repositório"
- **Tag:** `iclass.generic.label.add-repository`
<<<<<<< HEAD
- **CSS:** `.t-title-sm` (globais) e `.add-panel__title`; título de nível 2, que também dá nome ao painel para leitores de tela.
=======
- **CSS:** `.t-title-sm` (globais) `.add-panel__title`; h2; nomeia a tela (`aria-labelledby`).
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22

#### Botão "Cancelar"
- **Tag:** `portal.generic.button.cancel`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--neutral` (globais)
<<<<<<< HEAD
- **Comportamento:** ao clicar, fecha o painel sem salvar e descarta as escolhas, sem pedir confirmação (ver Fluxo em `README.md`).
- **Regras:** desabilitado enquanto o vínculo está sendo salvo.
=======
- **Comportamento:** ao clicar, fecha a tela sem salvar e sem pedir confirmação (ver Fluxo em `README.md`).
- **Regras:** desabilitado enquanto salva.
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22

#### Botão "Salvar"
- **Tag:** `portal.generic.button.save`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary` (globais)
<<<<<<< HEAD
- **Comportamento:** ao clicar, salva o par almoxarifado + repositório como vínculo da filial.
- **Regras:**
  - só fica habilitado com almoxarifado e repositório escolhidos e sem o alerta de vínculo
    duplicado;
  - enquanto salva, mostra o indicador de carregamento do botão e fica desabilitado;
  - se o almoxarifado escolhido ainda não estiver vinculado à filial, ele passa a estar
    vinculado ao salvar (aparece também na aba Almoxarifado).

#### Campo "Almoxarifado"
- **Componente:** `app-branch-stock-partition-picker`

#### Campo "Repositório"
- **Componente:** `app-branch-repository-picker`
- **CSS:** `.add-panel__repository`: 8px a mais de distância do campo "Almoxarifado".

#### Alerta de vínculo duplicado
- **Tag:** `iclass.generic.label.repository-already-linked-to-stock-partition`
- **Ícone:** `pi pi-exclamation-circle`, antes do texto
- **CSS:** `.form-alert` (globais): fundo e texto vermelhos.
- **Regras:** aparece quando o par escolhido já é um vínculo da filial (mesmo tipo e código de repositório e mesmo almoxarifado), comparando com todos os vínculos da filial, com ou sem filtro na lista. Some quando uma das escolhas muda para um par que não existe.

#### Aviso de sucesso
- **Tag:** `iclass.generic.label.repository-added-successfully`
- **Componente:** `p-toast`, severidade sucesso
- **Regras:** aparece depois de salvar com sucesso e some sozinho em 4 segundos.

#### Aviso de erro ao salvar
- **Tag:** `iclass.generic.label.could-not-add-repository`
- **Componente:** `p-toast`, severidade erro
- **Regras:** aparece quando o salvamento falha e some sozinho em 6 segundos.

### Layout
O painel é uma coluna cinza com borda e cantos arredondados (ver `.insumo-layer` em
`css-global.md`), com 12px entre as partes:

1. **Cabeçalho:** título à esquerda; "Cancelar" e "Salvar" à direita, com 8px entre eles.
2. **Campo "Almoxarifado"**, na largura toda.
3. **Campo "Repositório"**, na largura toda, 8px mais afastado do campo de cima.
4. **Alerta de vínculo duplicado**, quando houver, na largura toda.

As listas dos dois campos podem ficar abertas ao mesmo tempo, uma abaixo da outra.

### Estados
| Estado            | Quando                                                     | O que deve ser exibido                                                                                  |
| ----------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Inicial           | Painel recém-aberto; ele sempre começa vazio, mesmo depois de Cancelar ou de salvar | Lista de almoxarifados aberta, área clicável "Selecionar repositório"; "Salvar" desabilitado            |
| Escolha incompleta| Só um dos dois campos escolhido                            | O campo escolhido mostra o card; "Salvar" desabilitado                                                  |
| Pronto para salvar| Almoxarifado e repositório escolhidos, par novo            | Os dois cards escolhidos; "Salvar" habilitado                                                           |
| Par duplicado     | Almoxarifado e repositório escolhidos, par já vinculado    | Alerta de vínculo duplicado abaixo dos campos; "Salvar" desabilitado                                    |
| Salvando          | Depois de clicar em "Salvar", até a resposta               | "Salvar" com indicador de carregamento; "Cancelar" e "Salvar" desabilitados                             |
| Erro ao salvar    | O salvamento falhou                                        | Aviso de erro; o painel continua aberto, com as escolhas, e "Salvar" volta a ficar habilitado           |

### Comportamentos
- **Dado** um erro ao salvar, **quando** o usuário clica em "Salvar" de novo, **então** o
  painel tenta salvar o mesmo par outra vez.

### CSS
| Classe                  | Definição                                                 |
| ----------------------- | --------------------------------------------------------- |
| :host                   | display: block;                                           |
| .add-panel__header      | display: flex;<br>align-items: center;<br>gap: 12px;      |
| .add-panel__title       | margin: 0;<br>color: #1F2937;                             |
| .add-panel__repository  | margin-top: 8px;                                          |
| .add-panel__actions     | display: flex;<br>gap: 8px;<br>margin-left: auto;         |

O painel usa também `.insumo-layer`, `.t-title-sm` e `.form-alert` (globais).
=======
- **Comportamento:** ao clicar, salva o par na filial. Se o almoxarifado ainda não estava vinculado à filial, ele é vinculado também. Sucesso: toast `iclass.generic.label.repository-added-successfully` (4 segundos) e a tela avisa a aba (ver Fluxo). Falha: toast de erro `iclass.generic.label.could-not-add-repository` (6 segundos) e a tela continua aberta com as escolhas.
- **Regras:** desabilitado até haver almoxarifado e repositório escolhidos, e enquanto o par já estiver vinculado à filial; mostra o indicador de carregamento enquanto salva.

#### Campo Almoxarifado
- **Componente:** `app-branch-stock-partition-picker`

#### Campo Repositório
- **Componente:** `app-branch-repository-picker`
- **CSS:** `.add-panel__repository`; 8px a mais de distância do campo Almoxarifado.

#### Alerta de par já vinculado
- **Tag:** `iclass.generic.label.repository-already-linked-to-stock-partition`
- **Ícone:** `pi pi-exclamation-circle`
- **CSS:** `.form-alert` (globais)
- **Regras:** aparece enquanto o almoxarifado e o repositório escolhidos já formam um par vinculado à filial; some ao trocar qualquer um dos dois.

### Layout
Uma caixa cinza com borda e cantos de 10px (`.insumo-layer`, globais), em coluna com 12px entre
os blocos:

1. **Cabeçalho:** título à esquerda; "Cancelar" e "Salvar" à direita, com 8px entre eles.
2. **Campo Almoxarifado.**
3. **Campo Repositório.**
4. **Alerta de par já vinculado**, quando aparece.

### Estados
| Estado            | Quando                                                        | O que deve ser exibido                                                                     |
| ----------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Inicial           | Ao abrir a tela                                               | Seleção de almoxarifado aberta, área clicável do repositório e "Salvar" desabilitado       |
| Par escolhido     | Almoxarifado e repositório escolhidos, par novo               | Os dois cards escolhidos e "Salvar" habilitado                                             |
| Par já vinculado  | O par escolhido já existe na filial                           | Alerta com `pi pi-exclamation-circle` e `iclass.generic.label.repository-already-linked-to-stock-partition`; "Salvar" desabilitado |
| Salvando          | O usuário clicou em "Salvar"                                  | "Salvar" com indicador de carregamento e "Cancelar" desabilitado                           |

### Comportamentos
- **Dado** nenhum repositório escolhido, **quando** o usuário escolhe o almoxarifado, **então** a
  seleção de repositório abre sozinha. Com repositório já escolhido, nada muda no campo
  Repositório.
- **Dado** um par escolhido, **quando** ele é comparado aos vínculos da filial, **então** a
  comparação considera o tipo e o código do repositório e o código do almoxarifado (o mesmo
  código pode existir em tipos diferentes).

### CSS
| Classe                 | Definição                                              |
| ---------------------- | ------------------------------------------------------ |
| .add-panel__header     | display: flex;<br>align-items: center;<br>gap: 12px;   |
| .add-panel__title      | margin: 0;<br>color: #1F2937;                          |
| .add-panel__repository | margin-top: 8px;                                       |
| .add-panel__actions    | display: flex;<br>gap: 8px;<br>margin-left: auto;      |

Usa também `.insumo-layer`, `.t-title-sm` e `.form-alert` (globais).
>>>>>>> 58532fcb13a0d81eb0280e1a3330f0eb45c12c22
