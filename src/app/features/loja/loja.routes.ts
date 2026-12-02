import { Routes } from '@angular/router';

export const lojaRoutes: Routes = [
  {
    path: '',
    title: 'Loja',
    data: {
      descricao:
        'Perfumes, hidratantes, maquiagem, cabelos e kits de presente de Natura, O Boticário, Eudora, Avon e mais. Pedido finalizado com a Vivi pelo WhatsApp.',
    },
    loadComponent: () => import('./lista/lista').then((m) => m.Lista),
  },
  {
    path: 'produto/:id',
    title: 'Loja',
    loadComponent: () => import('./detalhe/detalhe').then((m) => m.Detalhe),
  },
];
