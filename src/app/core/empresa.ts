// Dados do Espaço da Vivi usados em mais de uma página.
//
// Confirmado com a cliente: faz entrega, não divulga horário e não tem e-mail.
// A CONFIRMAR (fica fora do site até ter a resposta): bairros, taxa e prazo da entrega,
// formas de pagamento e a história da loja.

export const empresa = {
  nome: 'Espaço da Vivi',
  responsavel: 'Viviane Conde',
  cidade: 'Manaus - AM',
  // A CONFIRMAR: o site vai para a Vercel e o domínio ainda não foi definido
  site: 'https://www.espacodavivi.com.br',
} as const;

export const contato = {
  telefone: '(92) 99114-0294',
  whatsapp: '5592991140294',
  endereco: 'Rua Paraíso do Norte, 845 - Coroado II',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Para%C3%ADso+do+Norte%2C+845%2C+Coroado%2C+Manaus+-+AM',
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
