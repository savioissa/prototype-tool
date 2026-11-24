// Monta o texto do diagrama `erDiagram` do Mermaid a partir do schema gerado.
// Sintaxe conferida contra o Mermaid 12.3: apelido `id["nome"]`, comentário entre aspas, `..` tracejado.
// Com produto/entidades.md, o que foi confirmado pelo usuário leva ✓ e o tipo do documento.
import type { Atributo, Entidade, Relacionamento, SchemaGerado } from '../modelo/tipos';

const PONTAS: Record<Relacionamento['cardinalidade'], [string, string]> = {
  '1:1': ['||', '||'],
  '1:N': ['||', 'o{'],
  'N:1': ['}o', '||'],
  'N:N': ['}o', 'o{'],
};

const ROTULOS: Record<Relacionamento['regra'], (campo: string) => string> = {
  aninhado: (campo) => `aninhado · ${campo}`,
  listaAninhada: (campo) => `lista aninhada · ${campo}`,
  referencia: (campo) => `campo ${campo}`,
  listaDeReferencias: (campo) => `campo ${campo}`,
  agrupamento: (campo) => `agrupado em ${campo}`,
  documento: () => 'documento',
};

export const CONFIRMADO = '✓';

/** Nome que o Mermaid aceita como identificador; o nome real vai no apelido. */
function identificador(nome: string): string {
  return nome.replace(/[^A-Za-z0-9_]/g, '_');
}

function semAspas(texto: string): string {
  return texto.replace(/"/g, "'").replace(/[\r\n]+/g, ' ');
}

/** Tipo do Mermaid: só letras sem acento, números e `_` (ex.: "número inteiro" → numero_inteiro). */
function tipoParaDiagrama(tipo: string): string {
  const semAcento = tipo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (semAcento.startsWith('referencia')) return 'referencia';
  if (semAcento.startsWith('lista de')) return 'lista';
  return semAcento.replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'desconhecido';
}

function comentarioDoAtributo(atributo: Atributo, comDocumento: boolean): string {
  const confirmado = atributo.confirmado;
  if (confirmado) {
    return [
      confirmado.pendente ? '⚠' : CONFIRMADO,
      confirmado.obrigatorio === 'sim' ? 'obrigatório' : confirmado.obrigatorio === 'não' ? 'opcional' : null,
      confirmado.formato,
      confirmado.limites,
      confirmado.valores.length ? `valores: ${confirmado.valores.join(', ')}` : null,
      /^refer/i.test(confirmado.tipo) ? confirmado.tipo : null,
      atributo.origem === 'documento' ? 'não aparece nos mocks' : null,
    ]
      .filter(Boolean)
      .join(' · ');
  }
  return [
    comDocumento ? 'só nos mocks' : null,
    atributo.opcional ? 'opcional' : null,
    atributo.exemplo !== null ? `ex.: ${atributo.exemplo}` : null,
  ]
    .filter(Boolean)
    .join(' · ');
}

function linhaDoAtributo(atributo: Atributo, comDocumento: boolean): string {
  const tipo = atributo.confirmado
    ? tipoParaDiagrama(atributo.confirmado.tipo)
    : (atributo.tipos.length ? atributo.tipos.join('_ou_') : 'desconhecido') + (atributo.lista ? '[]' : '');
  const comentario = comentarioDoAtributo(atributo, comDocumento);
  return [
    '    ' + tipo,
    identificador(atributo.nome),
    atributo.marca ?? '',
    comentario ? `"${semAspas(comentario)}"` : '',
  ]
    .filter(Boolean)
    .join(' ');
}

function rotuloDaEntidade(entidade: Entidade): string {
  if (entidade.origem === 'documento') return `${entidade.nome} · só no documento`;
  if (entidade.origem === 'ambos') return `${entidade.nome} ${CONFIRMADO}`;
  if (entidade.origem === 'mocks') return `${entidade.nome} · só nos mocks`;
  return entidade.nome;
}

export function textoDoDiagrama(schema: SchemaGerado): string {
  const comDocumento = !!schema.documento;
  const linhas = ['erDiagram'];
  for (const entidade of schema.entidades) {
    const id = identificador(entidade.nome);
    const rotulo = rotuloDaEntidade(entidade);
    const cabecalho = id === rotulo ? id : `${id}["${semAspas(rotulo)}"]`;
    linhas.push(`  ${cabecalho} {`, ...entidade.atributos.map((a) => linhaDoAtributo(a, comDocumento)), '  }');
  }
  for (const relacionamento of schema.relacionamentos) {
    const [esquerda, direita] = PONTAS[relacionamento.cardinalidade];
    // Linha contínua: confirmada (pelos dados ou pelo documento); tracejada: provável.
    const traco = relacionamento.confianca === 'alta' || relacionamento.confirmado ? '--' : '..';
    const regra = ROTULOS[relacionamento.regra](relacionamento.campo);
    const marca = relacionamento.confirmado ? (relacionamento.pendente ? '⚠ ' : `${CONFIRMADO} `) : '';
    const rotulo = semAspas(relacionamento.regra === 'documento' ? `${marca}documento` : `${marca}${regra}`);
    linhas.push(
      `  ${identificador(relacionamento.de)} ${esquerda}${traco}${direita} ${identificador(relacionamento.para)} : "${rotulo}"`,
    );
  }
  return linhas.join('\n');
}
