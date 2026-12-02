// Fotos enviadas pela cliente (originais em docs/cliente). O conteúdo de cada kit é o que aparece na foto.

/** As três fotos ao lado do título, no topo. */
export const vitrine = [
  { nome: 'Malbec', marca: 'O Boticário', imagem: '/images/kits/boticario-malbec.webp' },
  { nome: 'Ilía Completa', marca: 'Natura', imagem: '/images/kits/natura-ilia-completa.webp' },
  {
    nome: 'Tododia Morango e Baunilha Dourada',
    marca: 'Natura',
    imagem: '/images/kits/natura-tododia-morango.webp',
  },
] as const;

/** "Para presentear": os kits em destaque, com link para a busca na loja. */
export const destaques = [
  {
    nome: 'Clash',
    marca: 'O Boticário',
    conteudo: 'Colônia 100 ml e gel hidratante facial 50 ml',
    imagem: '/images/kits/boticario-clash.webp',
    busca: 'Clash',
  },
  {
    nome: 'Biografia',
    marca: 'Natura',
    conteudo: 'Desodorante colônia, versão de bolso e creme para as mãos',
    imagem: '/images/kits/natura-biografia.webp',
    busca: 'Biografia',
  },
  {
    nome: 'UDV For Men',
    marca: 'Ulric de Varens',
    conteudo: 'Eau de toilette 100 ml e desodorante body spray 200 ml',
    imagem: '/images/kits/udv-for-men.webp',
    busca: 'UDV',
  },
  {
    nome: 'Cuide-se Bem Nuvem Cloud',
    marca: 'O Boticário',
    conteudo: 'Body splash 200 ml e loção hidratante 400 ml',
    imagem: '/images/kits/cuide-se-bem-nuvem.webp',
    busca: 'Nuvem',
  },
] as const;

/**
 * Marcas em "Para presentear", cada uma com o filtro dela na loja (ids das marcas no
 * catálogo; a Ulric de Varens não tem marca cadastrada, então vai pela busca).
 * Logos em public/images/marcas. Natura e O Boticário (domínio público) e Avon (CC0) vêm do
 * Wikimedia Commons; Rommanel, do cabeçalho do site da marca. Sem logo, aparece o nome.
 */
export const marcasDaLoja: { nome: string; logo?: string; filtro: Record<string, string> }[] = [
  { nome: 'Natura', logo: '/images/marcas/natura.svg', filtro: { marcas: '1' } },
  { nome: 'O Boticário', logo: '/images/marcas/boticario.svg', filtro: { marcas: '7' } },
  { nome: 'Eudora', filtro: { marcas: '5' } },
  { nome: 'Avon', logo: '/images/marcas/avon.svg', filtro: { marcas: '2' } },
  { nome: 'Quem Disse, Berenice?', filtro: { marcas: '57' } },
  { nome: 'O.U.i', filtro: { marcas: '222' } },
  { nome: 'Ulric de Varens', filtro: { busca: 'Ulric' } },
  { nome: 'Rommanel', logo: '/images/marcas/rommanel.png', filtro: { marcas: '8959' } },
];

/** Atalhos para categorias da loja (ids do catálogo no Estoque Próprio). */
export const categorias = [
  { nome: 'Perfumaria feminina', id: 60054 },
  { nome: 'Perfumaria masculina', id: 60053 },
  { nome: 'Kits femininos', id: 60061 },
  { nome: 'Kits masculinos', id: 60060 },
  { nome: 'Hidratantes', id: 60056 },
  { nome: 'Maquiagem', id: 60063 },
  { nome: 'Cabelos', id: 60064 },
  { nome: 'Skincare', id: 60066 },
] as const;

/** Kits femininos e masculinos, para o "Ver todos os kits". */
export const categoriasDeKits = '60061,60060';

export const passos = [
  {
    titulo: 'Escolha na loja',
    texto:
      'Busque pelo nome, filtre por categoria, marca ou preço e coloque os produtos no carrinho.',
  },
  {
    titulo: 'Envie pelo WhatsApp',
    texto:
      'O carrinho vira uma mensagem com os produtos, as quantidades e o total, pronta para mandar.',
  },
  {
    titulo: 'A Vivi confirma',
    texto:
      'Ela responde para confirmar a disponibilidade e os valores e combinar a entrega com você.',
  },
] as const;
