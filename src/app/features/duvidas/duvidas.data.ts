import { contato, empresa, marcas } from '../../core/empresa';

// Só perguntas com resposta confirmada. A CONFIRMAR com a cliente antes de entrar aqui:
// formas de pagamento, bairros, taxa e prazo da entrega, trocas e embalagem de presente.

export const grupos = [
  {
    titulo: 'Pedidos',
    perguntas: [
      {
        p: 'Como faço um pedido?',
        r: 'Escolha os produtos na loja do site e coloque no carrinho. Depois, toque em “Enviar pedido pelo WhatsApp”: abre uma conversa com a Vivi com a lista pronta, e é só mandar.',
      },
      {
        p: 'Dá para pedir um produto só?',
        r: 'Sim. Na página do produto, “Comprar agora” manda só aquele item direto para o WhatsApp.',
      },
      {
        p: 'Posso pagar pelo site?',
        r: 'Não. O site monta o pedido, e o pagamento é combinado com a Vivi na conversa pelo WhatsApp.',
      },
      {
        p: 'Vocês fazem entrega?',
        r: 'Sim. Ao mandar o pedido pelo WhatsApp, combine a entrega com a Vivi.',
      },
      {
        p: 'Onde fica o Espaço da Vivi?',
        r: `${contato.endereco}, ${empresa.cidade}.`,
      },
    ],
  },
  {
    titulo: 'Produtos e preços',
    perguntas: [
      {
        p: 'Os preços do site são os finais?',
        r: 'São os preços do catálogo da loja. Como o estoque e as promoções mudam, a Vivi confirma valores e disponibilidade antes de fechar o pedido.',
      },
      {
        p: 'O produto que eu quero está esgotado. E agora?',
        r: `Mande uma mensagem para a Vivi no WhatsApp ${contato.telefone} perguntando por ele, ou peça uma sugestão parecida.`,
      },
      {
        p: 'Quais marcas vocês vendem?',
        r: `${marcas.join(', ')}, entre outras. Na loja dá para filtrar por marca.`,
      },
    ],
  },
];
