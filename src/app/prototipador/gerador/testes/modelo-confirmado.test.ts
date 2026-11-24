// Modelo confirmado: leitura de produto/entidades.md e mescla com o schema deduzido dos mocks
// (docs/prototipador/03-dados.md, seção "Modelo confirmado").
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, describe, it } from 'node:test';

import type { SchemaGerado } from '../../modelo/tipos';
import { interpretarModelo, mesclarModeloConfirmado } from '../dados/modelo-confirmado';
import { gerar } from '../gerar';

const DOCUMENTO = `# Entidades do projeto

<!-- modelo-entidades: casca lida em 2026-11-19 10:00 -->
Última atualização: 2026-11-19 10:00

## Relacionamentos

| Entidade | Relaciona com | Cardinalidade | Descrição |
|---|---|---|---|
| \`branch\` | \`company\` | N:1 | Cada \`branch\` pertence a uma \`company\`. |
| \`branch\` | \`contact\` | 1:N | Uma \`branch\` pode ter vários \`contact\`. ⚠ |

## \`branch\`

Aparece em: lista, home, criação.

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| \`id\` | número inteiro | — | sim | — | — |
| \`name\` | texto | — | sim | até 60 caracteres | — |
| \`document\` | texto | \`00.000.000/0000-00\` | ⚠ | — | — |
| \`status\` | enum | — | sim | — | \`active\`, \`inactive\` |
| \`companyId\` | referência → \`company\` | — | sim | — | — |

## \`company\`

Aparece em: criação de \`branch\` (seleção).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| \`id\` | número inteiro | — | sim | — | — |
| \`name\` | texto | — | ⚠ | — | — |

## Pendências

| Entidade | Item | Dúvida ou conflito | Opções ou versões | Desde |
|---|---|---|---|---|
| \`branch\` | \`document\` | É obrigatório? | sim / não / só para matriz | 2026-11-19 |
| \`company\` | \`name\` | É obrigatório? | sim / não | 2026-11-19 |
`;

describe('leitura de produto/entidades.md', () => {
  const modelo = interpretarModelo(DOCUMENTO, 'produto/entidades.md');

  it('lê data, entidades, relacionamentos e quantidade de pendências', () => {
    assert.equal(modelo.atualizadoEm, '2026-11-19 10:00');
    assert.deepEqual(modelo.entidades.map((e) => e.nome), ['branch', 'company']);
    assert.equal(modelo.relacionamentos.length, 2);
    assert.equal(modelo.pendencias, 2);
    assert.deepEqual(modelo.avisos, []);
  });

  it('lê cada coluna do atributo, sem crases e com "—" como vazio', () => {
    const branch = modelo.entidades[0];
    assert.deepEqual(branch.atributos.find((a) => a.nome === 'name'), {
      nome: 'name',
      tipo: 'texto',
      formato: null,
      obrigatorio: 'sim',
      limites: 'até 60 caracteres',
      valores: [],
      pendente: false,
    });
    assert.deepEqual(branch.atributos.find((a) => a.nome === 'status')?.valores, ['active', 'inactive']);
    assert.equal(branch.atributos.find((a) => a.nome === 'document')?.formato, '00.000.000/0000-00');
    assert.equal(branch.atributos.find((a) => a.nome === 'companyId')?.tipo, 'referência → company');
  });

  it('⚠ vira obrigatoriedade pendente e marca o atributo e o relacionamento', () => {
    const document = modelo.entidades[0].atributos.find((a) => a.nome === 'document')!;
    assert.equal(document.obrigatorio, 'pendente');
    assert.equal(document.pendente, true);
    assert.equal(modelo.relacionamentos[1].pendente, true);
    assert.equal(modelo.relacionamentos[1].descricao, 'Uma branch pode ter vários contact.');
  });

  it('aceita fim de linha do Windows', () => {
    const windows = interpretarModelo(DOCUMENTO.replace(/\n/g, '\r\n'), 'produto/entidades.md');
    assert.deepEqual(windows.entidades.map((e) => e.atributos.length), [5, 2]);
  });

  it('relacionamento sem cardinalidade reconhecível vira aviso', () => {
    const quebrado = interpretarModelo(
      '## Relacionamentos\n\n| Entidade | Relaciona com | Cardinalidade | Descrição |\n|---|---|---|---|\n| a | b | muitos | — |\n',
      'produto/entidades.md',
    );
    assert.equal(quebrado.relacionamentos.length, 0);
    assert.match(quebrado.avisos[0], /a → b sem cardinalidade/);
  });
});

describe('mescla com o schema deduzido', () => {
  const deduzido: SchemaGerado = {
    entidades: [
      {
        nome: 'Branch',
        origens: [{ arquivo: 'telas/branch.mock.ts', exportacao: 'BRANCHES' }],
        registros: 2,
        atributos: [
          { nome: 'id', tipos: ['numero'], opcional: false, exemplo: '1', marca: 'PK' },
          { nome: 'name', tipos: ['texto'], opcional: true, exemplo: 'Centro', marca: null },
          { nome: 'status', tipos: ['texto'], opcional: false, exemplo: 'active', marca: null },
          { nome: 'createdAt', tipos: ['data'], opcional: false, exemplo: '2026-01-01', marca: null },
          { nome: 'document', tipos: ['numero'], opcional: false, exemplo: '123', marca: null },
        ],
      },
      { nome: 'Contact', origens: [], registros: 3, atributos: [] },
    ],
    relacionamentos: [
      { de: 'Contact', para: 'Branch', cardinalidade: 'N:1', regra: 'referencia', campo: 'branchId', confianca: 'baixa' },
    ],
    avisos: [],
  };
  const schema = mesclarModeloConfirmado(deduzido, interpretarModelo(DOCUMENTO, 'produto/entidades.md'));
  const entidade = (nome: string) => schema.entidades.find((e) => e.nome === nome)!;
  const atributo = (e: string, a: string) => entidade(e).atributos.find((x) => x.nome === a)!;

  it('casa nomes sem diferenciar maiúsculas e marca a origem de cada entidade', () => {
    assert.deepEqual(
      schema.entidades.map((e) => [e.nome, e.origem]),
      [
        ['Branch', 'ambos'],
        ['company', 'documento'],
        ['Contact', 'mocks'],
      ],
    );
    assert.equal(entidade('Branch').nomeNoDocumento, 'branch');
  });

  it('anexa o confirmado aos atributos e acrescenta os que só estão no documento', () => {
    assert.equal(atributo('Branch', 'name').confirmado?.limites, 'até 60 caracteres');
    assert.equal(atributo('Branch', 'name').origem, 'ambos');
    assert.equal(atributo('Branch', 'createdAt').origem, 'mocks');
    assert.equal(atributo('Branch', 'createdAt').confirmado, undefined);
    const companyId = atributo('Branch', 'companyId');
    assert.equal(companyId.origem, 'documento');
    assert.equal(companyId.marca, 'FK');
    assert.equal(atributo('company', 'id').marca, 'PK');
  });

  it('atributo que nos mocks virou relacionamento (lista aninhada) não conta como "só no documento"', () => {
    const comLista = mesclarModeloConfirmado(
      {
        entidades: [{ nome: 'Filial', origens: [], registros: 1, atributos: [] }, { nome: 'Filial.contatos', origens: [], registros: 1, atributos: [] }],
        relacionamentos: [{ de: 'Filial', para: 'Filial.contatos', cardinalidade: '1:N', regra: 'listaAninhada', campo: 'contatos', confianca: 'alta' }],
        avisos: [],
      },
      interpretarModelo(
        '## `filial`\n\n| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |\n|---|---|---|---|---|---|\n| `contatos` | lista de `contato` | — | não | — | — |\n',
        'produto/entidades.md',
      ),
    );
    assert.equal(comLista.entidades.find((e) => e.nome === 'Filial')!.atributos[0].origem, 'ambos');
  });

  it('relacionamento do documento confirma o deduzido, no sentido dele, e cria os que faltam', () => {
    const contato = schema.relacionamentos.find((r) => r.de === 'Contact')!;
    assert.equal(contato.cardinalidade, 'N:1');
    assert.equal(contato.confirmado, true);
    assert.equal(contato.confianca, 'alta');
    assert.equal(contato.pendente, true);
    const empresa = schema.relacionamentos.find((r) => r.para === 'company')!;
    assert.deepEqual([empresa.de, empresa.regra, empresa.cardinalidade, empresa.confirmado], ['Branch', 'documento', 'N:1', true]);
  });

  it('avisa quando documento e mocks discordam', () => {
    assert.ok(schema.avisos.some((a) => /branch\.document é "texto" no documento, mas os mocks têm numero/.test(a)));
    assert.ok(schema.avisos.some((a) => /branch\.name é obrigatório no documento, mas falta/.test(a)));
  });

  it('resume o documento', () => {
    assert.deepEqual(schema.documento, {
      arquivo: 'produto/entidades.md',
      atualizadoEm: '2026-11-19 10:00',
      entidades: 2,
      relacionamentos: 2,
      pendencias: 2,
    });
  });

  it('sem documento, o schema fica como estava', () => {
    const semDocumento = mesclarModeloConfirmado(deduzido, null);
    assert.equal(semDocumento.documento, null);
    assert.equal(semDocumento.entidades[0].origem, undefined);
  });
});

describe('geração com produto/entidades.md', () => {
  const raiz = mkdtempSync(join(tmpdir(), 'proto-modelo-'));
  after(() => rmSync(raiz, { recursive: true, force: true }));
  const escrever = (caminho: string, texto: string) => {
    mkdirSync(dirname(join(raiz, caminho)), { recursive: true });
    writeFileSync(join(raiz, caminho), texto);
  };
  escrever(
    'prototipador.config.json',
    JSON.stringify({
      pastaTelas: 'telas',
      mocks: 'telas/**/*.mock.ts',
      i18n: { pasta: 'i18n', idiomas: { pt: 'pt.json' } },
      traducao: { pipe: 'translate', servico: 'TranslateService' },
      planilha: { arquivo: 'tags.csv', colunaChave: 'Tag' },
    }),
  );
  escrever(
    'telas/branch.mock.ts',
    `export interface Branch { id: number; name: string; status: 'active' | 'inactive'; }
export const BRANCHES: Branch[] = [{ id: 1, name: 'Centro', status: 'active' }];`,
  );
  escrever('produto/entidades.md', DOCUMENTO);
  const saida = join(raiz, 'gerado');
  gerar(raiz, { saida });
  const texto = readFileSync(join(saida, 'schema.gerado.ts'), 'utf8');

  it('o schema gerado traz o documento e as entidades dele', () => {
    assert.match(texto, /"arquivo": "produto\/entidades.md"/);
    assert.match(texto, /"nome": "company"/);
    assert.match(texto, /"nomeNoDocumento": "branch"/);
  });
});
