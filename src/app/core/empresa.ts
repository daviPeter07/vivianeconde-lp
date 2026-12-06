// Dados do Espaço da Vivi usados em mais de uma página.
//
// Combinado com a cliente: o site mostra que faz entrega, sem endereço (a pedido dela), horário,
// e-mail, formas de pagamento, taxa ou prazo de entrega, nem história da loja (isso é tratado no
// WhatsApp).

export const empresa = {
  nome: 'Espaço da Vivi',
  responsavel: 'Viviane Conde',
  cidade: 'Manaus - AM',
  // Domínio do site; se mudar, troque também em scripts/pos-build.mjs e em public/robots.txt
  site: 'https://espacodavivi.com.br',
} as const;

export const contato = {
  telefone: '(92) 99114-0294',
  whatsapp: '5592991140294',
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

/** Episódio do podcast Vozes da Beleza em que a Vivi foi a convidada (destaque no início). */
export const podcast = {
  programa: 'Vozes da Beleza',
  episodio: 21,
  titulo: 'O poder de recomeçar',
  canal: 'Revenda Grupo Boticário Manaus e Municípios',
  youtubeId: 'vQgDFlLvDBs',
  capa: '/images/podcast/vozes-da-beleza-21.webp',
} as const;
