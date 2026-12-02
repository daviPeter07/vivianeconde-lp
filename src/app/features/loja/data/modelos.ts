// Formatos do catálogo da loja. A fonte é catalogo/produtos.json, gerado por
// scripts/sincronizar-catalogo.mjs a partir da loja da Vivi no Estoque Próprio.

export type Ordem = 'recentes' | 'nome' | 'menor_preco' | 'maior_preco';

export interface Opcao {
  id: number;
  nome: string;
}

/** O produto como aparece na lista (sem a descrição, que fica num arquivo próprio). */
export interface Produto {
  id: number;
  nome: string;
  sku: string | null;
  /** Preço atual (já com a promoção, quando há). 0 = preço sob consulta. */
  preco: number;
  /** Preço sem a promoção; só vem quando é maior que `preco`. */
  precoOriginal: number | null;
  foto: string | null;
  categoriaId: number | null;
  marcaId: number | null;
  /** Unidades disponíveis; null quando a loja não controla o estoque do produto. */
  estoque: number | null;
  kit: boolean;
}

export interface DetalheProduto {
  descricao: string;
  /** Todas as fotos, a principal primeiro. */
  fotos: string[];
}

export interface Catalogo {
  categorias: Opcao[];
  marcas: Opcao[];
  produtos: Produto[];
}

export interface OpcaoFaceta extends Opcao {
  quantidade: number;
}

/** Faixa de preço do filtro: acima de `min`, até `max` (null = sem limite). */
export interface FaixaPreco {
  min: number | null;
  max: number | null;
  quantidade: number;
}

export interface Facetas {
  categorias: OpcaoFaceta[];
  marcas: OpcaoFaceta[];
  preco: { min: number | null; max: number | null; faixas: FaixaPreco[] };
  promocoes: number;
  disponiveis: number;
}

export interface Intervalo {
  min: number | null;
  max: number | null;
}

export interface Filtros {
  busca: string;
  categorias: number[];
  marcas: number[];
  preco: Intervalo | null;
  /** Só produtos com preço promocional. */
  promocao: boolean;
  /** Esconde os esgotados. */
  disponiveis: boolean;
}
