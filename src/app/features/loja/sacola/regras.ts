// Regras do carrinho como funções puras.
// O preço da mensagem sempre vem do catálogo carregado, nunca do que foi salvo no navegador.

import { empresa } from '../../../core/empresa';
import { Produto } from '../data/modelos';
import { podeComprar } from '../data/produto';

export interface LinhaSacola {
  id: number;
  quantidade: number;
  /** Preço quando entrou no carrinho, para avisar se mudar. */
  preco: number;
}

export const CHAVE_SACOLA = 'espaco-da-vivi:carrinho-v1';
export const MAXIMO_LINHAS = 20;
export const MAXIMO_QUANTIDADE = 99;

/** Até 99, e nunca mais do que o estoque, quando a loja controla o estoque do produto. */
export function quantidadeMaxima(produto: Pick<Produto, 'estoque'> | undefined) {
  return produto?.estoque != null
    ? Math.min(MAXIMO_QUANTIDADE, produto.estoque)
    : MAXIMO_QUANTIDADE;
}

function limitar(quantidade: unknown, maximo = MAXIMO_QUANTIDADE) {
  const valor = typeof quantidade === 'number' ? Math.round(quantidade) : 1;
  return Math.min(maximo, Math.max(1, valor));
}

/** O JSON salvo pode ter sido editado ou vir de outra versão: nunca pode quebrar a página. */
export function lerSacola(texto: string | null): LinhaSacola[] {
  if (!texto) return [];
  let dados: unknown;
  try {
    dados = JSON.parse(texto);
  } catch {
    return [];
  }
  if (!Array.isArray(dados)) return [];

  const vistos = new Set<number>();
  const linhas: LinhaSacola[] = [];
  for (const entrada of dados) {
    if (typeof entrada !== 'object' || entrada === null) continue;
    const { id, quantidade, preco } = entrada as Record<string, unknown>;
    if (typeof id !== 'number' || !Number.isInteger(id) || id < 1 || vistos.has(id)) continue;
    vistos.add(id);
    linhas.push({
      id,
      quantidade: limitar(quantidade),
      preco: typeof preco === 'number' && Number.isFinite(preco) ? preco : 0,
    });
    if (linhas.length >= MAXIMO_LINHAS) break;
  }
  return linhas;
}

export type ResultadoAdicionar = 'ok' | 'cheia' | 'sem-estoque';

/** O mesmo produto soma um (até o máximo); um novo entra no fim. O 21º diferente não entra. */
export function adicionar(
  linhas: LinhaSacola[],
  produto: Produto,
): { linhas: LinhaSacola[]; resultado: ResultadoAdicionar } {
  const maximo = quantidadeMaxima(produto);
  const existente = linhas.find((l) => l.id === produto.id);
  if (existente) {
    if (existente.quantidade >= maximo) return { linhas, resultado: 'sem-estoque' };
    return {
      linhas: linhas.map((l) =>
        l.id === produto.id ? { ...l, quantidade: l.quantidade + 1, preco: produto.preco } : l,
      ),
      resultado: 'ok',
    };
  }
  if (linhas.length >= MAXIMO_LINHAS) return { linhas, resultado: 'cheia' };
  return {
    linhas: [...linhas, { id: produto.id, quantidade: 1, preco: produto.preco }],
    resultado: 'ok',
  };
}

/** Os botões de − e + da linha já respeitam o estoque; aqui só se garante 1 a 99. */
export function mudarQuantidade(linhas: LinhaSacola[], id: number, quantidade: number) {
  return linhas.map((l) => (l.id === id ? { ...l, quantidade: limitar(quantidade) } : l));
}

export function remover(linhas: LinhaSacola[], id: number) {
  return linhas.filter((l) => l.id !== id);
}

const centavos = (preco: number) => Math.round(preco * 100);

/**
 * Aplica o catálogo atual: produto que saiu, esgotou ou ficou sem preço sai do carrinho;
 * preço diferente é trocado e avisado; quantidade acima do estoque desce até ele.
 */
export function conferir(linhas: LinhaSacola[], produtos: Map<number, Produto>) {
  const removidas: number[] = [];
  const alteradas: number[] = [];
  const novas: LinhaSacola[] = [];
  for (const linha of linhas) {
    const produto = produtos.get(linha.id);
    if (!produto || !podeComprar(produto)) {
      removidas.push(linha.id);
      continue;
    }
    if (centavos(produto.preco) !== centavos(linha.preco)) alteradas.push(linha.id);
    novas.push({
      ...linha,
      preco: produto.preco,
      quantidade: limitar(linha.quantidade, quantidadeMaxima(produto)),
    });
  }
  return { linhas: novas, removidas, alteradas };
}

export function contar(linhas: LinhaSacola[]) {
  return linhas.reduce((total, l) => total + l.quantidade, 0);
}

export function totalEmCentavos(linhas: LinhaSacola[]) {
  return linhas.reduce((total, l) => total + centavos(l.preco) * l.quantidade, 0);
}

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const emReais = (valorEmCentavos: number) =>
  moeda.format(valorEmCentavos / 100).replaceAll(' ', ' ');

/** O link do WhatsApp tem limite (~4.000 caracteres): os nomes encurtam, a lista nunca. */
const LIMITE_MENSAGEM = 3800;
const NOME_MINIMO = 12;
const NOME_INICIAL = 60;
const PASSO_NOME = 4;

function encurtar(nome: string, maximo: number) {
  return nome.length <= maximo ? nome : `${nome.slice(0, maximo - 1).trimEnd()}…`;
}

/** A mensagem do pedido: uma linha por produto, com quantidade, nome, código e valor. */
export function mensagemDoPedido(linhas: LinhaSacola[], produtos: Map<number, Produto>) {
  const pares = linhas
    .map((linha) => ({ linha, produto: produtos.get(linha.id) }))
    .filter((par): par is { linha: LinhaSacola; produto: Produto } => par.produto !== undefined);

  const montar = (maximoNome: number) => {
    const total = pares.reduce(
      (soma, { linha, produto }) => soma + centavos(produto.preco) * linha.quantidade,
      0,
    );
    return [
      `Olá, Vivi! Quero fazer um pedido no ${empresa.nome}:`,
      '',
      ...pares.map(({ linha, produto }) => {
        const codigo = produto.sku ? ` (cód. ${produto.sku})` : '';
        const valor = emReais(centavos(produto.preco) * linha.quantidade);
        return `• ${linha.quantidade}x ${encurtar(produto.nome, maximoNome)}${codigo} — ${valor}`;
      }),
      '',
      `Total estimado: ${emReais(total)}`,
      'Pode confirmar a disponibilidade e os valores?',
    ].join('\n');
  };

  for (let maximo = NOME_INICIAL; maximo >= NOME_MINIMO; maximo -= PASSO_NOME) {
    const mensagem = montar(maximo);
    if (encodeURIComponent(mensagem).length <= LIMITE_MENSAGEM) return mensagem;
  }
  return montar(NOME_MINIMO);
}
