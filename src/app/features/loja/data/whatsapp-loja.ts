import { empresa } from '../../../core/empresa';
import { whatsappLink } from '../../../core/whatsapp';
import { LinhaSacola, mensagemDoPedido } from '../sacola/regras';
import { Produto } from './modelos';
import { sobConsulta } from './produto';

// Mensagens da loja enviadas para o WhatsApp da Vivi.

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function linkContato() {
  return whatsappLink(`Olá, Vivi! Vi a loja do ${empresa.nome} e queria tirar uma dúvida.`);
}

/** "Comprar agora" (ou perguntar por um produto esgotado ou sem preço): só este produto. */
export function linkProduto(produto: Produto, disponivel: boolean) {
  const codigo = produto.sku ? `, cód. ${produto.sku}` : '';
  if (!disponivel) {
    return whatsappLink(
      `Olá, Vivi! Vi no site o produto ${produto.nome}${codigo}. Ele está disponível?`,
    );
  }
  const preco = sobConsulta(produto) ? '' : `, ${moeda.format(produto.preco)}`;
  return whatsappLink(
    `Olá, Vivi! Quero comprar: ${produto.nome}${codigo}${preco}. Ainda tem disponível?`,
  );
}

export function linkPedido(linhas: LinhaSacola[], produtos: Map<number, Produto>) {
  return whatsappLink(mensagemDoPedido(linhas, produtos));
}
