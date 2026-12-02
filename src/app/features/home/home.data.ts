// Fotos enviadas pela cliente (originais em docs/cliente). O conteúdo de cada kit é o que aparece na foto.
export const kits = [
  {
    nome: 'Malbec',
    marca: 'O Boticário',
    conteudo: 'Eau de parfum 100 ml, loção hidratante 200 ml e body spray',
    imagem: '/images/kits/boticario-malbec.webp',
    busca: 'Malbec',
  },
  {
    nome: 'Ilía Completa',
    marca: 'Natura',
    conteudo: 'Desodorante colônia 50 ml e creme hidratante corporal 80 ml',
    imagem: '/images/kits/natura-ilia-completa.webp',
    busca: 'Ilía Completa',
  },
  {
    nome: 'Tododia Morango e Baunilha Dourada',
    marca: 'Natura',
    conteudo: 'Hidratante 400 ml, body splash 200 ml e 5 sabonetes',
    imagem: '/images/kits/natura-tododia-morango.webp',
    busca: 'Tododia Morango',
  },
  {
    nome: 'Clash',
    marca: 'O Boticário',
    conteudo: 'Colônia 100 ml e gel hidratante facial 50 ml',
    imagem: '/images/kits/boticario-clash.webp',
    busca: 'Clash',
  },
  {
    nome: 'Cuide-se Bem Nuvem Cloud',
    marca: 'O Boticário',
    conteudo: 'Body splash 200 ml e loção hidratante 400 ml',
    imagem: '/images/kits/cuide-se-bem-nuvem.webp',
    busca: 'Nuvem',
  },
  {
    nome: 'Arbo',
    marca: 'O Boticário',
    conteudo: 'Colônia 100 ml e body spray desodorante 100 ml',
    imagem: '/images/kits/boticario-arbo-natal.webp',
    busca: 'Arbo',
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
    nome: 'Ilía',
    marca: 'Natura',
    conteudo: 'Desodorante colônia e body splash',
    imagem: '/images/kits/natura-ilia.webp',
    busca: 'Ilía',
  },
  {
    nome: 'Arbo',
    marca: 'O Boticário',
    conteudo: 'Colônia e shower gel para cabelo e corpo',
    imagem: '/images/kits/boticario-arbo.webp',
    busca: 'Arbo',
  },
] as const;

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
