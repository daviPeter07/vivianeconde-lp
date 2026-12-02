import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'loja',
    loadChildren: () => import('./features/loja/loja.routes').then((m) => m.lojaRoutes),
  },
  {
    path: 'sobre',
    title: 'Sobre',
    data: {
      descricao:
        'Conheça o Espaço da Vivi, a loja de cosméticos de Viviane Conde em Manaus: perfumes, corpo e banho, maquiagem e kits de presente.',
    },
    loadComponent: () => import('./features/sobre/sobre').then((m) => m.Sobre),
  },
  {
    path: 'duvidas',
    title: 'Dúvidas',
    data: {
      descricao:
        'Como pedir no Espaço da Vivi: carrinho pelo WhatsApp, preços, produtos esgotados e marcas.',
    },
    loadComponent: () => import('./features/duvidas/duvidas').then((m) => m.Duvidas),
  },
  {
    path: 'contato',
    title: 'Contato',
    data: {
      descricao: 'Fale com a Vivi pelo WhatsApp ou pelo Instagram @espaco_da_viviconde.',
    },
    loadComponent: () => import('./features/contato/contato').then((m) => m.Contato),
  },
  {
    path: '**',
    title: 'Página não encontrada',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
