// Dados do Espaço da Vivi usados em mais de uma página.
//
// Combinado com a cliente: o site mostra que faz entrega, sem horário, e-mail, formas de
// pagamento, taxa ou prazo de entrega, nem história da loja (isso é tratado no WhatsApp).

export const empresa = {
  nome: 'Espaço da Vivi',
  responsavel: 'Viviane Conde',
  cidade: 'Manaus - AM',
  // Endereço na Vercel; com domínio próprio, troque aqui, em scripts/pos-build.mjs e em public/robots.txt
  site: 'https://vivianeconde.vercel.app',
} as const;

export const contato = {
  telefone: '(92) 99114-0294',
  whatsapp: '5592991140294',
  endereco: 'Rua Paraíso do Norte, 845 - Coroado II',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Para%C3%ADso+do+Norte%2C+845%2C+Coroado%2C+Manaus+-+AM',
  /** O mesmo endereço no mapa embutido da página de contato. */
  mapaEmbutido:
    'https://www.google.com/maps?q=Rua+Para%C3%ADso+do+Norte%2C+845%2C+Coroado%2C+Manaus+-+AM&hl=pt-BR&z=16&output=embed',
  instagram: {
    usuario: '@espaco_da_viviconde',
    url: 'https://www.instagram.com/espaco_da_viviconde/',
  },
} as const;

/** Marcas que aparecem no catálogo da loja e nas fotos enviadas pela cliente. */
export const marcas = [
  'Natura',
  'O Boticário',
  'Eudora',
  'Avon',
  'Quem Disse, Berenice?',
  'O.U.i',
  'Ulric de Varens',
  'Rommanel',
] as const;
