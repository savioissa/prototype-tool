# QA — Filial

Gerado a partir da casca em 2026-11-19.
Regras de: produto/regras/projeto.md (atualizado em 2026-11-19).
Páginas cobertas: Lista, Criação.

## Página: Lista

Consultar as filiais cadastradas e iniciar o cadastro de uma nova filial.

- Dado que o usuário acessou o protótipo quando a página inicial for aberta então a lista de filiais deve ser exibida
- Dado que não existe nenhuma filial cadastrada quando o usuário abrir a lista de filiais então a mensagem "Nenhuma filial encontrada" deve ser exibida
- Dado que existem apenas filiais inativas cadastradas quando o usuário abrir a lista de filiais então a mensagem "Nenhuma filial encontrada" deve ser exibida
- Dado que existem filiais cadastradas e o usuário aplicou um filtro de status sem resultado quando a lista for atualizada então a mensagem "Nenhuma filial encontrada" deve ser exibida
- Dado que existem filiais cadastradas quando a lista for exibida então cada filial deve aparecer em um cartão com o nome da filial como título
- Dado que existem filiais cadastradas quando a lista for exibida então cada cartão deve exibir o CNPJ da filial no formato 00.000.000/0000-00
- Dado que existem filiais cadastradas quando a lista for exibida então cada cartão deve exibir o nome da empresa à qual a filial pertence
- Dado que existem filiais cadastradas quando a lista for exibida então cada cartão deve exibir a data de abertura da filial no formato dd/mm/aaaa
- Dado que existe uma filial sem data de abertura quando a lista for exibida então o cartão dessa filial deve ser exibido sem a data de abertura
- Dado que existe uma filial ativa quando a lista for exibida então o cartão dessa filial deve exibir o status "Ativa"
- Dado que existe uma filial inativa e o filtro de status não está restrito às ativas quando a lista for exibida então o cartão dessa filial deve exibir o status "Inativa"
- Dado que o filtro de status foi limpo e existem filiais ativas e inativas quando a lista for exibida então o cartão de uma filial inativa deve ter destaque visual diferente do cartão de uma filial ativa ⚠ P1
- Dado que existem filiais ativas e inativas cadastradas quando o usuário abrir a lista de filiais então somente as filiais ativas devem ser listadas
- Dado que o usuário abriu a lista de filiais quando ela for exibida então o filtro de status deve aparecer preenchido com "Ativa"
- Dado que existem filiais cadastradas quando o usuário abrir a lista de filiais então as filiais devem aparecer em ordem alfabética crescente pelo nome
- Dado que o usuário está na lista de filiais quando ele abrir o filtro de status então as opções "Ativa" e "Inativa" devem ser exibidas
- Dado que o usuário está na lista de filiais quando ele selecionar "Inativa" no filtro de status então somente as filiais inativas devem ser listadas
- Dado que o usuário filtrou a lista por "Inativa" quando ele selecionar "Ativa" no filtro de status então somente as filiais ativas devem ser listadas
- Dado que o filtro de status está preenchido quando o usuário limpar o filtro então as filiais ativas e inativas devem ser listadas
- Dado que o filtro de status está preenchido quando o usuário limpar o filtro então o filtro deve exibir o texto "Status" sem nenhum valor selecionado
- Dado que o usuário limpou o filtro de status quando a lista for atualizada então as filiais ativas e inativas devem aparecer intercaladas em ordem alfabética pelo nome, sem agrupamento por status
- Dado que mais de 10 filiais atendem ao filtro quando a lista for exibida então somente as 10 primeiras filiais devem aparecer na primeira página
- Dado que mais de 10 filiais atendem ao filtro quando a lista for exibida então o paginador deve ser exibido abaixo dos cartões
- Dado que 10 filiais ou menos atendem ao filtro quando a lista for exibida então o paginador não deve ser exibido
- Dado que o paginador está sendo exibido quando o usuário avançar para a próxima página então as 10 filiais seguintes na ordem alfabética devem ser exibidas
- Dado que o paginador está sendo exibido quando o usuário abrir a última página então somente as filiais restantes devem ser exibidas
- Dado que o usuário está numa página da lista além da primeira quando ele alterar o filtro de status então ⚠ P2
- Dado que o usuário está na lista de filiais quando ele clicar em "Nova filial" então a página de criação de filial deve ser aberta

## Página: Criação

Cadastrar uma nova filial informando nome, CNPJ, empresa e, opcionalmente, a data de abertura.

- Dado que o usuário abriu a criação de filial quando a página for exibida então o título "Nova filial" deve ser exibido
- Dado que o usuário abriu a criação de filial quando a página for exibida então os campos nome, CNPJ, empresa e data de abertura devem aparecer vazios
- Dado que o usuário está criando uma filial quando ele abrir o campo empresa então as empresas cadastradas devem ser listadas pelo nome
- Dado que o usuário está criando uma filial quando ele tentar salvar sem preencher o nome então a mensagem "Campo obrigatório" deve ser exibida abaixo do campo nome
- Dado que o usuário está criando uma filial quando ele sair do campo nome sem preenchê-lo então a mensagem "Campo obrigatório" deve ser exibida abaixo do campo nome
- Dado que a mensagem "Campo obrigatório" está exibida abaixo do nome quando o usuário preencher o nome então a mensagem deve deixar de ser exibida
- Dado que o usuário está criando uma filial quando ele digitar um nome com exatamente o limite de caracteres então o nome deve ser aceito por inteiro ⚠ P3
- Dado que o usuário está criando uma filial quando ele digitar um nome maior que o limite de caracteres então os caracteres excedentes não devem ser aceitos no campo ⚠ P3
- Dado que o usuário está criando uma filial quando ele tentar salvar sem preencher o CNPJ então ⚠ P4
- Dado que o usuário está criando uma filial quando ele digitar os números do CNPJ então o valor deve ser formatado automaticamente como 00.000.000/0000-00
- Dado que o usuário está criando uma filial quando ele digitar letras no campo CNPJ então as letras não devem ser aceitas
- Dado que o usuário digitou um CNPJ incompleto quando ele sair do campo CNPJ então o campo deve ser esvaziado
- Dado que o usuário está criando uma filial quando ele informar um CNPJ completo com dígitos verificadores inválidos então ⚠ P5
- Dado que o usuário está criando uma filial quando ele tentar salvar sem selecionar a empresa então ⚠ P4
- Dado que o usuário está criando uma filial quando ele abrir o calendário da data de abertura então as datas posteriores a hoje devem estar desabilitadas
- Dado que o usuário está criando uma filial quando ele digitar uma data de abertura futura então a data não deve ser aceita
- Dado que o usuário está criando uma filial quando ele selecionar uma data de abertura então a data deve ser exibida no formato dd/mm/aaaa
- Dado que o usuário preencheu nome, CNPJ e empresa com valores válidos e deixou a data de abertura vazia quando ele clicar em salvar então a filial deve ser salva
- Dado que algum campo obrigatório está vazio quando o usuário clicar em salvar então ele deve permanecer na página de criação
- Dado que o usuário preencheu todos os campos obrigatórios com valores válidos quando ele clicar em salvar então uma mensagem de sucesso com o texto "Filial salva" deve ser exibida no canto superior direito ⚠ P6
- Dado que o usuário preencheu todos os campos obrigatórios com valores válidos quando ele clicar em salvar então ele deve ser levado para a lista de filiais
- Dado que o usuário preencheu todos os campos obrigatórios com valores válidos quando ele clicar em salvar então a nova filial deve ser criada com o status ⚠ P7
- Dado que o usuário está criando uma filial quando ele clicar em "Cancelar" então ele deve voltar para a lista de filiais
- Dado que o usuário preencheu campos da nova filial quando ele clicar em "Cancelar" então a filial não deve ser salva

## Pendências

| Pn | Página | Pergunta | O que muda nos cenários | Opções sugeridas |
|---|---|---|---|---|
| P1 | Lista | A regra diz que filiais inativas têm destaque visual diferente das ativas, mas a casca só marca o cartão inativo, sem nenhum estilo definido. Qual é o destaque? | Torna verificável o cenário de destaque do cartão inativo | Cartão esmaecido (opacidade reduzida) / Fundo ou borda em cinza / Etiqueta de status colorida |
| P2 | Lista | Quando o usuário está numa página além da primeira e troca o filtro de status, o que acontece com a paginação? Na casca a posição é mantida e a página pode ficar sem cartões. | Fecha o cenário de troca de filtro com paginação | Volta para a primeira página / Mantém a página atual se ela ainda existir |
| P3 | Criação | Qual é o limite de caracteres do nome da filial? Há conflito registrado: a casca limita a 60 e a conversa falou em 80. | Define o limite usado nos dois cenários de tamanho do nome | 60 caracteres (como na casca) / 80 caracteres (como na conversa) |
| P4 | Criação | CNPJ e empresa são obrigatórios e impedem o salvamento, mas a casca só mostra "Campo obrigatório" para o nome; para CNPJ e empresa não aparece nenhuma indicação. Como esses campos devem ser sinalizados? | Fecha os cenários de salvar sem CNPJ e sem empresa | Mensagem "Campo obrigatório" abaixo do campo, como no nome / Só borda vermelha no campo / Mensagem geral no topo do formulário |
| P5 | Criação | O CNPJ deve ter os dígitos verificadores validados, ou só o formato? | Cria ou remove o cenário de CNPJ inválido e define sua mensagem | Validar dígitos e exibir "CNPJ inválido" / Validar só o formato |
| P6 | Criação | Na casca, a mensagem de sucesso ao salvar aparece com o código da tag (filial.mensagem.salva) em vez do texto traduzido. O texto esperado é "Filial salva"? | Confirma o texto do cenário de mensagem de sucesso | Sim, "Filial salva" / Outro texto (informar) |
| P7 | Criação | A casca não tem campo de status. Com qual status uma nova filial é criada? Como a lista abre só com ativas, isso define se ela aparece na lista ao voltar. | Fecha o cenário de status da nova filial e define se ela aparece na lista após salvar | Sempre ativa / Sempre inativa / Usuário escolhe no cadastro |
| P8 | Criação | A regra diz que cada empresa tem uma única matriz, mas a casca não permite indicar se a filial é a matriz. Como essa regra aparece nestas páginas? | Cria ou não cenários de marcação de matriz e de bloqueio de segunda matriz na mesma empresa | Campo "matriz" no cadastro, bloqueando uma segunda matriz / Matriz identificada só na lista / Fora do escopo destas páginas |
