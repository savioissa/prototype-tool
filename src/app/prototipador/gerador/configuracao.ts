import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Formato do `prototipador.config.json` (ver docs/prototipador/00-visao-geral.md). */
export interface Configuracao {
  pastaTelas: string;
  mocks: string;
  i18n: {
    pasta: string;
    idiomas: Record<string, string>;
  };
  traducao: { pipe: string; servico: string };
  /**
   * `arquivo`: o CSV que o gerador lê. `origem` (opcional): caminho absoluto da planilha exportada
   * na máquina de quem prototipa; `npm run proto:planilha` copia de `origem` para `arquivo`.
   */
  planilha: { arquivo: string; colunaChave: string; origem?: string };
  /**
   * Documentação de produto mantida pelos agentes do plugin. Opcional:
   * sem o campo, vale `produto/entidades.md`.
   */
  produto?: { entidades?: string };
  /**
   * Opcional. Ids de componentes que a árvore da área de teste mostra também na raiz, mesmo
   * sendo usados por outros (ex.: um cadastro que é página de uma rota e aba de outra página).
   */
  raizesDaArvore?: string[];
}

export const ENTIDADES_PADRAO = 'produto/entidades.md';

/** Caminho (relativo à raiz) do modelo de entidades confirmado. */
export function arquivoDeEntidades(config: Configuracao): string {
  return config.produto?.entidades ?? ENTIDADES_PADRAO;
}

export const ARQUIVO_CONFIGURACAO = 'prototipador.config.json';

export function lerConfiguracao(raiz: string): Configuracao {
  const caminho = join(raiz, ARQUIVO_CONFIGURACAO);
  let bruto: unknown;
  try {
    bruto = JSON.parse(readFileSync(caminho, 'utf8'));
  } catch (erro) {
    throw new Error(`Não foi possível ler ${ARQUIVO_CONFIGURACAO}: ${(erro as Error).message}`);
  }
  const config = bruto as Partial<Configuracao>;
  const faltando = (['pastaTelas', 'mocks', 'i18n', 'traducao', 'planilha'] as const).filter(
    (campo) => config[campo] === undefined,
  );
  if (faltando.length) {
    throw new Error(`${ARQUIVO_CONFIGURACAO} sem os campos: ${faltando.join(', ')}`);
  }
  const raizes = config.raizesDaArvore;
  if (raizes !== undefined && !(Array.isArray(raizes) && raizes.every((id) => typeof id === 'string'))) {
    throw new Error(`${ARQUIVO_CONFIGURACAO}: raizesDaArvore deve ser uma lista de ids de componentes`);
  }
  return config as Configuracao;
}
