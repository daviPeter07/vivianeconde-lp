// Busca, filtros, ordenação e contagens dos filtros, feitos no navegador sobre o catálogo.

import { LIMITES_FAIXAS } from './constantes';
import { faixaParaIntervalo } from './filtros';
import { Catalogo, Facetas, Filtros, Intervalo, Ordem, Produto } from './modelos';
import { esgotado, nomeDeCategoria } from './produto';

/** Minúsculas e sem acento, para "hidratante" achar "Hidratante" e "ilia" achar "Ilía". */
export function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/** Texto em que a busca procura: nome, código, marca e categoria. */
function indice(catalogo: Catalogo) {
  const marcas = new Map(catalogo.marcas.map((m) => [m.id, m.nome]));
  const categorias = new Map(catalogo.categorias.map((c) => [c.id, c.nome]));
  return new Map(
    catalogo.produtos.map((p) => [
      p.id,
      normalizar(
        [
          p.nome,
          p.sku,
          p.marcaId ? marcas.get(p.marcaId) : '',
          p.categoriaId ? categorias.get(p.categoriaId) : '',
        ].join(' '),
      ),
    ]),
  );
}

const indices = new WeakMap<Catalogo, Map<number, string>>();

function textoDe(catalogo: Catalogo, produto: Produto) {
  let mapa = indices.get(catalogo);
  if (!mapa) indices.set(catalogo, (mapa = indice(catalogo)));
  return mapa.get(produto.id) ?? '';
}

function dentro(preco: number, intervalo: Intervalo) {
  return (
    (intervalo.min === null || preco >= intervalo.min) &&
    (intervalo.max === null || preco <= intervalo.max)
  );
}

type Dimensao = 'categorias' | 'marcas' | 'preco';

/** Filtra; `ignorar` deixa uma dimensão de fora, para contar as opções dela. */
function filtrar(catalogo: Catalogo, filtros: Filtros, ignorar?: Dimensao) {
  const palavras = normalizar(filtros.busca).split(/\s+/).filter(Boolean);
  return catalogo.produtos.filter((p) => {
    if (palavras.length) {
      const texto = textoDe(catalogo, p);
      if (!palavras.every((palavra) => texto.includes(palavra))) return false;
    }
    if (ignorar !== 'categorias' && filtros.categorias.length) {
      if (p.categoriaId === null || !filtros.categorias.includes(p.categoriaId)) return false;
    }
    if (ignorar !== 'marcas' && filtros.marcas.length) {
      if (p.marcaId === null || !filtros.marcas.includes(p.marcaId)) return false;
    }
    if (ignorar !== 'preco' && filtros.preco && !dentro(p.preco, filtros.preco)) return false;
    if (filtros.promocao && !p.precoOriginal) return false;
    if (filtros.disponiveis && esgotado(p)) return false;
    return true;
  });
}

const alfabetica = new Intl.Collator('pt-BR', { sensitivity: 'base', numeric: true });

/** "Novidades" mantém a ordem da loja; em todas, os esgotados vão para o fim. */
function ordenar(produtos: Produto[], ordem: Ordem) {
  const comparar: Record<Ordem, (a: Produto, b: Produto) => number> = {
    recentes: () => 0,
    nome: (a, b) => alfabetica.compare(a.nome, b.nome),
    // Preço sob consulta (0) vai para o fim
    menor_preco: (a, b) => Number(!a.preco) - Number(!b.preco) || a.preco - b.preco,
    maior_preco: (a, b) => b.preco - a.preco,
  };
  return [...produtos].sort(
    (a, b) => Number(esgotado(a)) - Number(esgotado(b)) || comparar[ordem](a, b),
  );
}

export function consultar(catalogo: Catalogo, filtros: Filtros, ordem: Ordem) {
  return ordenar(filtrar(catalogo, filtros), ordem);
}

function contarPor(produtos: Produto[], chave: 'categoriaId' | 'marcaId') {
  const contagem = new Map<number, number>();
  for (const p of produtos) {
    const id = p[chave];
    if (id !== null) contagem.set(id, (contagem.get(id) ?? 0) + 1);
  }
  return contagem;
}

/**
 * Quantos produtos cada opção de filtro traz, com os outros filtros aplicados.
 * Opções que não têm nenhum produto no catálogo inteiro ficam de fora.
 */
export function facetas(catalogo: Catalogo, filtros: Filtros): Facetas {
  const noCatalogo = {
    categorias: contarPor(catalogo.produtos, 'categoriaId'),
    marcas: contarPor(catalogo.produtos, 'marcaId'),
  };
  const porCategoria = contarPor(filtrar(catalogo, filtros, 'categorias'), 'categoriaId');
  const porMarca = contarPor(filtrar(catalogo, filtros, 'marcas'), 'marcaId');
  const semPreco = filtrar(catalogo, filtros, 'preco').filter((p) => p.preco > 0);
  const filtrados = filtrar(catalogo, { ...filtros, promocao: false, disponiveis: false });

  const limites = [null, ...LIMITES_FAIXAS, null];
  const precos = catalogo.produtos.map((p) => p.preco).filter((p) => p > 0);

  return {
    categorias: catalogo.categorias
      .filter((c) => noCatalogo.categorias.has(c.id))
      .map((c) => ({
        id: c.id,
        nome: nomeDeCategoria(c.nome),
        quantidade: porCategoria.get(c.id) ?? 0,
      }))
      .sort((a, b) => alfabetica.compare(a.nome, b.nome)),
    marcas: catalogo.marcas
      .filter((m) => noCatalogo.marcas.has(m.id))
      .map((m) => ({ id: m.id, nome: m.nome, quantidade: porMarca.get(m.id) ?? 0 }))
      .sort((a, b) => alfabetica.compare(a.nome, b.nome)),
    preco: {
      min: precos.length ? Math.min(...precos) : null,
      max: precos.length ? Math.max(...precos) : null,
      faixas: limites.slice(0, -1).map((min, i) => {
        const max = limites[i + 1];
        const intervalo = faixaParaIntervalo({ min, max });
        return { min, max, quantidade: semPreco.filter((p) => dentro(p.preco, intervalo)).length };
      }),
    },
    promocoes: filtrados.filter((p) => p.precoOriginal).length,
    disponiveis: filtrados.filter((p) => !esgotado(p)).length,
  };
}
