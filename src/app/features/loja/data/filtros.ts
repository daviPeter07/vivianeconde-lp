import { ORDENS, PARAMS_URL } from './constantes';
import { FaixaPreco, Filtros, Intervalo, Ordem } from './modelos';

export const FILTROS_VAZIOS: Filtros = {
  busca: '',
  categorias: [],
  marcas: [],
  preco: null,
  promocao: false,
  disponiveis: false,
};

const ORDEM_PADRAO: Ordem = 'recentes';

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** "R$ 50" para valores inteiros, "R$ 49,90" nos demais. */
export function precoCurto(valor: number) {
  return moeda.format(valor).replace(/,00$/, '');
}

/** Query string da lista (?busca=...&categorias=1,2...). */
export function queryDaLista(filtros: Partial<Filtros>, ordem: Ordem = ORDEM_PADRAO) {
  const params = new URLSearchParams();
  if (filtros.busca) params.set(PARAMS_URL.busca, filtros.busca);
  if (filtros.categorias?.length) params.set(PARAMS_URL.categorias, filtros.categorias.join(','));
  if (filtros.marcas?.length) params.set(PARAMS_URL.marcas, filtros.marcas.join(','));
  if (filtros.preco)
    params.set(PARAMS_URL.preco, `${filtros.preco.min ?? ''}-${filtros.preco.max ?? ''}`);
  if (filtros.promocao) params.set(PARAMS_URL.promocao, '1');
  if (filtros.disponiveis) params.set(PARAMS_URL.disponiveis, '1');
  if (ordem !== ORDEM_PADRAO) params.set(PARAMS_URL.ordem, ordem);
  return params.toString().replaceAll('%2C', ',');
}

function lerIds(valor: string | null) {
  return (valor ?? '')
    .split(',')
    .map(Number)
    .filter((id) => Number.isInteger(id) && id > 0);
}

function lerIntervalo(valor: string | null): Intervalo | null {
  const m = /^(\d+(?:\.\d+)?)?-(\d+(?:\.\d+)?)?$/.exec(valor ?? '');
  if (!m || (!m[1] && !m[2])) return null;
  return { min: m[1] ? Number(m[1]) : null, max: m[2] ? Number(m[2]) : null };
}

/** Filtros e ordem com que a URL abriu a lista. */
export function lerDaUrl(query: string): { filtros: Filtros; ordem: Ordem } {
  const params = new URLSearchParams(query);
  const ordem = ORDENS.find((o) => o.valor === params.get(PARAMS_URL.ordem))?.valor;
  return {
    filtros: {
      busca: (params.get(PARAMS_URL.busca) ?? '').trim(),
      categorias: lerIds(params.get(PARAMS_URL.categorias)),
      marcas: lerIds(params.get(PARAMS_URL.marcas)),
      preco: lerIntervalo(params.get(PARAMS_URL.preco)),
      promocao: params.get(PARAMS_URL.promocao) === '1',
      disponiveis: params.get(PARAMS_URL.disponiveis) === '1',
    },
    ordem: ordem ?? ORDEM_PADRAO,
  };
}

export function contarFiltros(filtros: Filtros) {
  return (
    filtros.categorias.length +
    filtros.marcas.length +
    (filtros.preco ? 1 : 0) +
    (filtros.promocao ? 1 : 0) +
    (filtros.disponiveis ? 1 : 0)
  );
}

export function alternar<T>(lista: T[], valor: T): T[] {
  return lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor];
}

/** Uma faixa é "acima de min, até max"; o filtro inclui o limite, então começa um centavo acima. */
export function faixaParaIntervalo(faixa: Pick<FaixaPreco, 'min' | 'max'>): Intervalo {
  return {
    min: faixa.min === null ? null : Math.round((faixa.min + 0.01) * 100) / 100,
    max: faixa.max,
  };
}

export function mesmoIntervalo(a: Intervalo | null, b: Intervalo | null) {
  return a?.min === b?.min && a?.max === b?.max;
}

export function rotuloFaixa(faixa: Pick<FaixaPreco, 'min' | 'max'>) {
  if (faixa.min === null && faixa.max !== null) return `Até ${precoCurto(faixa.max)}`;
  if (faixa.max === null && faixa.min !== null) return `Acima de ${precoCurto(faixa.min)}`;
  return `${precoCurto(faixa.min ?? 0)} a ${precoCurto(faixa.max ?? 0)}`;
}

/** Rótulo do filtro de preço: o da faixa quando é uma delas, senão o intervalo digitado. */
export function rotuloIntervalo(intervalo: Intervalo, faixas: FaixaPreco[] = []) {
  const faixa = faixas.find((f) => mesmoIntervalo(faixaParaIntervalo(f), intervalo));
  if (faixa) return rotuloFaixa(faixa);
  if (intervalo.min !== null && intervalo.max !== null) {
    return `${precoCurto(intervalo.min)} a ${precoCurto(intervalo.max)}`;
  }
  return intervalo.min !== null
    ? `A partir de ${precoCurto(intervalo.min)}`
    : `Até ${precoCurto(intervalo.max ?? 0)}`;
}

/** Lê "1.200,50", "1200,5" ou "1200.5"; vazio ou inválido vira null. */
export function lerValor(texto: string): number | null {
  const limpo = texto.replace(/[R$\s]/g, '');
  if (!limpo) return null;
  const normal = limpo.includes(',') ? limpo.replace(/\./g, '').replace(',', '.') : limpo;
  const n = Number(normal);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null;
}

/** "1 produto", "12 produtos". */
export function contarProdutos(total: number) {
  return `${total} ${total === 1 ? 'produto' : 'produtos'}`;
}
