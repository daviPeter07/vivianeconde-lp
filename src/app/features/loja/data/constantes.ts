import { Ordem } from './modelos';

/** Textos da loja. */
export const TEXTO = {
  aviso: 'Escolha os produtos e finalize o pedido com a Vivi pelo WhatsApp',
  buscaPlaceholder: 'O que você procura?',
  buscaRotulo: 'Buscar produto',
  falar: 'Falar com a Vivi',
  todosProdutos: 'Todos os produtos',
  ordenar: 'Ordenar por',
  resultados: (termo: string) => `Resultados para “${termo}”`,
  filtros: 'Filtros',
  filtrar: 'Filtrar',
  filtrarProdutos: 'Filtrar produtos',
  mostrar: 'Mostrar',
  soPromocoes: 'Em promoção',
  soDisponiveis: 'Só com estoque',
  emPromocao: 'Promoções',
  disponiveis: 'Com estoque',
  categoria: 'Categoria',
  marca: 'Marca',
  preco: 'Preço',
  qualquerPreco: 'Qualquer preço',
  faixaDigitada: 'Ou digite uma faixa',
  minimo: 'Mínimo',
  maximo: 'Máximo',
  aplicar: 'Aplicar',
  erroFaixa: 'O máximo precisa ser maior que o mínimo.',
  verMaisOpcoes: (n: number) => `Ver mais ${n}`,
  verMenos: 'Ver menos',
  buscarOpcao: (titulo: string) => `Buscar ${titulo.toLowerCase()}`,
  nenhumaOpcao: 'Nada encontrado.',
  limparFiltros: 'Limpar filtros',
  limparTudo: 'Limpar tudo',
  removerFiltro: (rotulo: string) => `Remover filtro ${rotulo}`,
  filtrosAplicados: 'Filtros aplicados',
  verResultados: (total: number) => `Ver ${total} ${total === 1 ? 'produto' : 'produtos'}`,
  vazio: 'Nenhum produto encontrado',
  vazioDica: 'Tente outra busca ou tire algum filtro.',
  verTodos: 'Ver todos os produtos',
  carregarMais: 'Ver mais produtos',
  carregando: 'Carregando...',
  erroCarregar: 'Não foi possível carregar os produtos. Tente de novo em instantes.',
  dicaCompra: 'O pedido é finalizado com a Vivi pelo WhatsApp.',
  inicio: 'Loja',
  ref: 'Cód.',
  descricao: 'Descrição',
  semDescricao: 'Ainda não há descrição para este produto. Pergunte à Vivi pelo WhatsApp.',
  relacionados: (categoria: string) => `Mais em ${categoria}`,
  rodapePedido: 'Pedidos e dúvidas pelo WhatsApp.',
  esgotado: 'Esgotado',
  kit: 'Kit',
  sobConsulta: 'Preço sob consulta',
  ultimas: (n: number) => (n === 1 ? 'Última unidade' : `Últimas ${n} unidades`),
  perguntar: 'Perguntar pelo WhatsApp',
} as const;

export const TEXTO_SACOLA = {
  titulo: 'Seu pedido',
  adicionar: 'Adicionar ao carrinho',
  comprarAgora: 'Comprar agora',
  enviar: 'Enviar pedido pelo WhatsApp',
  continuar: 'Continuar comprando',
  remover: 'Remover',
  diminuir: 'Diminuir quantidade',
  aumentar: 'Aumentar quantidade',
  total: 'Total estimado',
  confirmacao: 'A Vivi confirma valores e disponibilidade.',
  vazia: 'Seu carrinho está vazio.',
  verProdutos: 'Ver produtos',
  enviou: 'Enviou o pedido?',
  enviouSim: 'Sim, limpar carrinho',
  enviouNao: 'Não, manter',
  adicionado: 'Adicionado ao carrinho',
  verCarrinho: 'Ver carrinho',
  cheia: 'O carrinho aceita até 20 produtos diferentes.',
  semEstoque: 'Não há mais unidades deste produto.',
  saiu: 'Alguns produtos saíram da loja ou esgotaram e foram tirados do carrinho.',
  precoMudou: (nome: string) => `O preço de ${nome} mudou.`,
  abrir: (n: number) => `Carrinho, ${n} ${n === 1 ? 'item' : 'itens'}`,
} as const;

export const ORDENS: { valor: Ordem; rotulo: string }[] = [
  { valor: 'recentes', rotulo: 'Novidades' },
  { valor: 'menor_preco', rotulo: 'Menor preço' },
  { valor: 'maior_preco', rotulo: 'Maior preço' },
  { valor: 'nome', rotulo: 'Nome (A–Z)' },
];

/** Parâmetros da URL da lista (?busca=...&categorias=1,2). */
export const PARAMS_URL = {
  busca: 'busca',
  categorias: 'categorias',
  marcas: 'marcas',
  preco: 'preco',
  promocao: 'promocao',
  disponiveis: 'disponiveis',
  ordem: 'ordem',
} as const;

/** Limites das faixas do filtro de preço, em reais. */
export const LIMITES_FAIXAS = [50, 100, 150, 250];
/** Produtos por página da lista ("Ver mais produtos" traz mais tantos). */
export const POR_PAGINA = 24;
/** Espera da busca enquanto se digita, em ms. */
export const ESPERA_BUSCA = 250;
/** Opções de um grupo de filtros antes do "Ver mais". */
export const OPCOES_VISIVEIS = 6;
/** A partir de quantas opções o grupo ganha uma busca própria. */
export const BUSCA_OPCOES_A_PARTIR = 10;
/** Quanto a foto do produto aumenta sob o mouse. */
export const ZOOM_GALERIA = 1.6;
/** Produtos em "Mais em {categoria}". */
export const LIMITE_RELACIONADOS = 4;
/** "Últimas unidades" aparece a partir deste estoque. */
export const POUCAS_UNIDADES = 3;
