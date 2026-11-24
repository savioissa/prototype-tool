import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import type {
  AtributoConfirmado,
  Entidade,
  Relacionamento,
  SchemaGerado,
  TipoObservado,
} from '../../modelo/tipos';
import { Configuracao, arquivoDeEntidades } from '../configuracao';

/**
 * Lê `produto/entidades.md` (mantido pelo agente modelo-entidades do plugin) e mescla o modelo
 * confirmado pelo usuário com o schema deduzido dos mocks (ver docs/prototipador/03-dados.md,
 * seção "Modelo confirmado").
 *
 * O formato do arquivo é um contrato com o agente: título `## Relacionamentos` com a tabela
 * Entidade | Relaciona com | Cardinalidade | Descrição; uma seção `## \`<entidade>\`` por entidade
 * com a tabela Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis; e
 * `## Pendências`. A leitura é tolerante: título ou tabela que não reconhece é ignorado.
 */

export interface AtributoDoDocumento extends AtributoConfirmado {
  nome: string;
}

export interface EntidadeDoDocumento {
  nome: string;
  atributos: AtributoDoDocumento[];
}

export interface RelacionamentoDoDocumento {
  de: string;
  para: string;
  cardinalidade: Relacionamento['cardinalidade'];
  descricao: string | null;
  pendente: boolean;
}

export interface ModeloConfirmado {
  arquivo: string;
  atualizadoEm: string | null;
  entidades: EntidadeDoDocumento[];
  relacionamentos: RelacionamentoDoDocumento[];
  pendencias: number;
  /** Trechos que não puderam ser lidos (viram avisos na aba Dados). */
  avisos: string[];
}

// ---------- Leitura ----------

/** null quando o arquivo não existe (projeto sem a documentação de produto). */
export function lerModeloConfirmado(raiz: string, config: Configuracao): ModeloConfirmado | null {
  const arquivo = arquivoDeEntidades(config);
  const caminho = resolve(raiz, arquivo);
  if (!existsSync(caminho)) {
    return null;
  }
  return interpretarModelo(readFileSync(caminho, 'utf8'), arquivo);
}

const PIPE_ESCAPADO = '\u0000';
const SEM_VALOR = /^(—|-|–|\(nenhum[a]?\)|— \(nenhum[a]?\))?$/i;

function celulas(linha: string): string[] {
  const conteudo = linha.trim().replace(/\\\|/g, PIPE_ESCAPADO).replace(/^\|/, '').replace(/\|$/, '');
  return conteudo.split('|').map((celula) => celula.replace(new RegExp(PIPE_ESCAPADO, 'g'), '|').trim());
}

/** Tira crases e espaços; "—" e vazio viram null. */
function limpar(celula: string | undefined): string | null {
  const texto = (celula ?? '').replace(/`/g, '').trim();
  return SEM_VALOR.test(texto) ? null : texto;
}

function semAlerta(texto: string | null): string | null {
  const limpo = texto?.replace(/⚠/g, '').trim() ?? null;
  return limpo ? limpo : null;
}

interface Tabela {
  cabecalho: string[];
  linhas: string[][];
}

interface Secao {
  titulo: string;
  linhas: string[];
}

function secoes(texto: string): Secao[] {
  const lista: Secao[] = [];
  let atual: Secao | null = null;
  for (const linha of texto.split(/\r?\n/)) {
    const titulo = linha.match(/^##\s+(.+?)\s*$/);
    if (titulo) {
      atual = { titulo: titulo[1].replace(/`/g, '').trim(), linhas: [] };
      lista.push(atual);
    } else if (atual) {
      atual.linhas.push(linha);
    }
  }
  return lista;
}

function tabelas(linhas: string[]): Tabela[] {
  const lista: Tabela[] = [];
  for (let i = 0; i < linhas.length; i++) {
    const separador = linhas[i + 1]?.trim();
    if (!linhas[i].trim().startsWith('|') || !separador || !/^\|?\s*:?-{2,}/.test(separador)) {
      continue;
    }
    const tabela: Tabela = { cabecalho: celulas(linhas[i]).map((c) => c.toLowerCase()), linhas: [] };
    i += 2;
    while (i < linhas.length && linhas[i].trim().startsWith('|')) {
      tabela.linhas.push(celulas(linhas[i]));
      i++;
    }
    lista.push(tabela);
  }
  return lista;
}

const coluna = (tabela: Tabela, ...nomes: string[]) =>
  tabela.cabecalho.findIndex((celula) => nomes.some((nome) => celula.startsWith(nome)));

function cardinalidade(texto: string | null): Relacionamento['cardinalidade'] | null {
  const achada = texto?.toUpperCase().match(/\b(1:1|1:N|N:1|N:N)\b/);
  return (achada?.[1] as Relacionamento['cardinalidade']) ?? null;
}

export function interpretarModelo(texto: string, arquivo: string): ModeloConfirmado {
  const modelo: ModeloConfirmado = {
    arquivo,
    atualizadoEm: texto.match(/Última atualização:\s*(.+)/i)?.[1].trim() ?? null,
    entidades: [],
    relacionamentos: [],
    pendencias: 0,
    avisos: [],
  };

  for (const secao of secoes(texto)) {
    const titulo = secao.titulo.toLowerCase();
    const [tabela] = tabelas(secao.linhas);

    if (titulo.startsWith('relacionamentos')) {
      if (!tabela) {
        continue;
      }
      const [iDe, iPara, iCard, iDesc] = [
        coluna(tabela, 'entidade'),
        coluna(tabela, 'relaciona'),
        coluna(tabela, 'cardinalidade'),
        coluna(tabela, 'descri'),
      ];
      for (const linha of tabela.linhas) {
        const de = limpar(linha[iDe]);
        const para = limpar(linha[iPara]);
        if (!de || !para) {
          continue;
        }
        const card = cardinalidade(limpar(linha[iCard]));
        if (!card) {
          modelo.avisos.push(`${arquivo}: relacionamento ${de} → ${para} sem cardinalidade reconhecível; ignorado.`);
          continue;
        }
        modelo.relacionamentos.push({
          de: semAlerta(de)!,
          para: semAlerta(para)!,
          cardinalidade: card,
          descricao: semAlerta(limpar(linha[iDesc])),
          pendente: linha.some((celula) => celula.includes('⚠')),
        });
      }
      continue;
    }

    if (titulo.startsWith('pendências') || titulo.startsWith('pendencias')) {
      modelo.pendencias = tabela ? tabela.linhas.filter((linha) => linha.some((celula) => limpar(celula))).length : 0;
      continue;
    }

    // Seção de entidade: precisa da tabela de atributos.
    const atributos = tabela && coluna(tabela, 'atributo') >= 0 ? tabela : tabelas(secao.linhas).find((t) => coluna(t, 'atributo') >= 0);
    if (!atributos) {
      continue;
    }
    const [iNome, iTipo, iFormato, iObrig, iLim, iVal] = [
      coluna(atributos, 'atributo'),
      coluna(atributos, 'tipo'),
      coluna(atributos, 'formato'),
      coluna(atributos, 'obrigat'),
      coluna(atributos, 'limite'),
      coluna(atributos, 'valores'),
    ];
    const entidade: EntidadeDoDocumento = { nome: secao.titulo, atributos: [] };
    for (const linha of atributos.linhas) {
      const nome = semAlerta(limpar(linha[iNome]));
      if (!nome) {
        continue;
      }
      const obrigatorio = limpar(linha[iObrig]) ?? '';
      const valores = semAlerta(limpar(linha[iVal]));
      entidade.atributos.push({
        nome,
        tipo: semAlerta(limpar(linha[iTipo])) ?? 'desconhecido',
        formato: semAlerta(limpar(linha[iFormato])),
        obrigatorio: obrigatorio.includes('⚠') ? 'pendente' : /^s/i.test(obrigatorio) ? 'sim' : /^n/i.test(obrigatorio) ? 'não' : 'pendente',
        limites: semAlerta(limpar(linha[iLim])),
        valores: valores ? valores.split(',').map((v) => v.trim()).filter(Boolean) : [],
        pendente: linha.some((celula) => celula.includes('⚠')),
      });
    }
    modelo.entidades.push(entidade);
  }
  return modelo;
}

// ---------- Mescla ----------

/** Compara nomes sem diferenciar maiúsculas, hífen, ponto ou sublinhado (`branch` = `Branch`). */
const normalizar = (nome: string) => nome.toLowerCase().replace(/[^a-z0-9]/g, '');

const INVERSA: Record<Relacionamento['cardinalidade'], Relacionamento['cardinalidade']> = {
  '1:1': '1:1',
  '1:N': 'N:1',
  'N:1': '1:N',
  'N:N': 'N:N',
};

/** Tipos observáveis nos mocks que correspondem ao tipo do documento; vazio = não comparar. */
function tiposDoDocumento(tipo: string): TipoObservado[] {
  const t = tipo.toLowerCase();
  if (t.startsWith('texto')) return ['texto'];
  if (t.startsWith('número') || t.startsWith('numero') || t.startsWith('moeda')) return ['numero'];
  if (t.startsWith('data')) return ['data'];
  if (t.startsWith('booleano')) return ['booleano'];
  return [];
}

export function mesclarModeloConfirmado(schema: SchemaGerado, modelo: ModeloConfirmado | null): SchemaGerado {
  if (!modelo) {
    return { ...schema, documento: null };
  }
  const avisos = [...schema.avisos, ...modelo.avisos];
  const entidades: Entidade[] = schema.entidades.map((e) => ({ ...e, atributos: e.atributos.map((a) => ({ ...a })) }));
  const relacionamentos: Relacionamento[] = schema.relacionamentos.map((r) => ({ ...r }));
  const porNome = new Map(entidades.map((e) => [normalizar(e.nome), e]));

  const garantirEntidade = (nome: string): Entidade => {
    let entidade = porNome.get(normalizar(nome));
    if (!entidade) {
      entidade = { nome, origens: [], registros: 0, atributos: [], origem: 'documento' };
      entidades.push(entidade);
      porNome.set(normalizar(nome), entidade);
    }
    return entidade;
  };

  for (const doc of modelo.entidades) {
    const existente = porNome.get(normalizar(doc.nome));
    const entidade = garantirEntidade(doc.nome);
    if (existente) {
      entidade.origem = 'ambos';
      if (entidade.nome !== doc.nome) {
        entidade.nomeNoDocumento = doc.nome;
      }
    }
    for (const atributoDoc of doc.atributos) {
      const { nome, ...confirmado } = atributoDoc;
      const atributo =
        entidade.atributos.find((a) => a.nome === nome) ??
        entidade.atributos.find((a) => normalizar(a.nome) === normalizar(nome));
      if (!atributo) {
        // Objeto ou lista aninhada nos mocks vira relacionamento, não atributo: ainda assim veio dos mocks.
        const comoRelacionamento = relacionamentos.some((r) => r.de === entidade.nome && r.campo === nome);
        entidade.atributos.push({
          nome,
          tipos: tiposDoDocumento(confirmado.tipo),
          opcional: confirmado.obrigatorio !== 'sim',
          exemplo: null,
          marca: null,
          confirmado,
          origem: comoRelacionamento ? 'ambos' : 'documento',
        });
        continue;
      }
      atributo.confirmado = confirmado;
      atributo.origem = 'ambos';
      const esperados = tiposDoDocumento(confirmado.tipo);
      if (esperados.length && atributo.tipos.length && !atributo.tipos.some((t) => esperados.includes(t))) {
        avisos.push(
          `${modelo.arquivo}: ${doc.nome}.${nome} é "${confirmado.tipo}" no documento, mas os mocks têm ${atributo.tipos.join(' | ')}.`,
        );
      }
      if (confirmado.obrigatorio === 'sim' && atributo.opcional && entidade.registros > 0) {
        avisos.push(`${modelo.arquivo}: ${doc.nome}.${nome} é obrigatório no documento, mas falta em algum registro dos mocks.`);
      }
    }
  }

  // Marcas: `id` é chave; "referência → x" é chave estrangeira.
  for (const entidade of entidades) {
    for (const atributo of entidade.atributos) {
      atributo.origem ??= 'mocks';
      if (atributo.confirmado && !atributo.marca) {
        if (/^refer/i.test(atributo.confirmado.tipo)) {
          atributo.marca = 'FK';
        } else if (atributo.nome === 'id' && !entidade.atributos.some((a) => a.marca === 'PK')) {
          atributo.marca = 'PK';
        }
      }
    }
    entidade.origem ??= 'mocks';
  }

  for (const doc of modelo.relacionamentos) {
    const de = garantirEntidade(doc.de).nome;
    const para = garantirEntidade(doc.para).nome;
    const mesmoSentido = relacionamentos.find((r) => r.de === de && r.para === para);
    const sentidoInverso = !mesmoSentido && relacionamentos.find((r) => r.de === para && r.para === de);
    const deduzido = mesmoSentido || sentidoInverso;
    const extra = { confirmado: true, descricao: doc.descricao ?? undefined, ...(doc.pendente ? { pendente: true } : {}) };
    if (deduzido) {
      const cardinalidadeNoSentido = sentidoInverso ? INVERSA[doc.cardinalidade] : doc.cardinalidade;
      if (deduzido.cardinalidade !== cardinalidadeNoSentido) {
        avisos.push(
          `${modelo.arquivo}: ${doc.de} → ${doc.para} é ${doc.cardinalidade} no documento, mas os mocks indicam ` +
            `${sentidoInverso ? INVERSA[deduzido.cardinalidade] : deduzido.cardinalidade}. O diagrama mostra a versão do documento.`,
        );
      }
      Object.assign(deduzido, { cardinalidade: cardinalidadeNoSentido, confianca: 'alta' }, extra);
    } else {
      relacionamentos.push({ de, para, cardinalidade: doc.cardinalidade, regra: 'documento', campo: '', confianca: 'alta', ...extra });
    }
  }

  return {
    entidades: entidades.sort((a, b) => a.nome.localeCompare(b.nome)),
    relacionamentos: relacionamentos.sort((a, b) =>
      `${a.de}|${a.para}|${a.campo}`.localeCompare(`${b.de}|${b.para}|${b.campo}`),
    ),
    avisos,
    documento: {
      arquivo: modelo.arquivo,
      atualizadoEm: modelo.atualizadoEm,
      entidades: modelo.entidades.length,
      relacionamentos: modelo.relacionamentos.length,
      pendencias: modelo.pendencias,
    },
  };
}
