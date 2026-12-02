import { inject } from '@angular/core';
import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';

import { FonteCatalogo } from './features/loja/data/fonte-catalogo';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'loja/produto/:id',
    renderMode: RenderMode.Prerender,
    // Produto que entrar no catálogo depois do build abre normalmente, renderizado no navegador.
    fallback: PrerenderFallback.Client,
    async getPrerenderParams() {
      const { produtos } = await inject(FonteCatalogo).lista();
      return produtos.map((p) => ({ id: String(p.id) }));
    },
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
