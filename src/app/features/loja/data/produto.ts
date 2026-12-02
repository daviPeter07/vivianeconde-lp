import { Produto } from './modelos';

/** Esgotado: a loja controla o estoque dele e não sobrou nenhum. */
export function esgotado(produto: Pick<Produto, 'estoque'>) {
  return produto.estoque !== null && produto.estoque <= 0;
}

/** Produto sem preço no catálogo: só dá para perguntar pelo WhatsApp. */
export function sobConsulta(produto: Pick<Produto, 'preco'>) {
  return produto.preco <= 0;
}

/** Dá para pôr no carrinho: tem preço e não está esgotado. */
export function podeComprar(produto: Pick<Produto, 'estoque' | 'preco'>) {
  return !esgotado(produto) && !sobConsulta(produto);
}

/** "-15%" quando há preço promocional. */
export function desconto(produto: Pick<Produto, 'preco' | 'precoOriginal'>) {
  if (!produto.precoOriginal) return null;
  return Math.round((1 - produto.preco / produto.precoOriginal) * 100);
}

/** Rota do produto no site: /loja/produto/12. */
export function rotaDoProduto(produto: Pick<Produto, 'id'>) {
  return ['/loja', 'produto', produto.id];
}

/** "PERFUMARIA FEMININA" vira "Perfumaria feminina"; siglas sem vogal (CPV) ficam em maiúsculas. */
export function nomeDeCategoria(nome: string) {
  const texto = nome.trim();
  if (texto !== texto.toLocaleUpperCase('pt-BR')) return texto;
  const palavras = texto
    .split(' ')
    .map((p) => (/[AEIOUÁÉÍÓÚÂÊÔÃÕ]/.test(p) ? p.toLocaleLowerCase('pt-BR') : p));
  const frase = palavras.join(' ');
  return frase.charAt(0).toLocaleUpperCase('pt-BR') + frase.slice(1);
}
