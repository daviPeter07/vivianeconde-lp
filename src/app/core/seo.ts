import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

import { empresa } from './empresa';

const tituloPadrao = 'Espaço da Vivi · Cosméticos, perfumes e kits de presente em Manaus';
/** Imagem de compartilhamento gerada por scripts/og-image.mjs. Precisa ser endereço completo. */
const imagemPadrao = {
  url: `${empresa.site}/og-image.png`,
  largura: '1200',
  altura: '630',
  alt: 'Espaço da Vivi: cosméticos, perfumes e kits de presente em Manaus',
};

const descricaoPadrao =
  'Perfumes, hidratantes, maquiagem e kits de presente de Natura, O Boticário, Eudora, Avon e mais, com a Vivi, em Manaus. Escolha na loja e peça pelo WhatsApp.';

interface DadosSeo {
  titulo?: string;
  descricao?: string;
  imagem?: string;
  indexar?: boolean;
}

/** Define título e descrição de cada página a partir das rotas. */
@Injectable({ providedIn: 'root' })
export class Seo extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(estado: RouterStateSnapshot) {
    let rota: ActivatedRouteSnapshot = estado.root;
    while (rota.firstChild) rota = rota.firstChild;

    this.aplicar({ titulo: this.buildTitle(estado), descricao: rota.data['descricao'] });
  }

  /** Também usado por páginas cujo conteúdo só se conhece depois de carregar. */
  aplicar({ titulo, descricao = descricaoPadrao, imagem, indexar = true }: DadosSeo) {
    const tituloCompleto = titulo ? `${titulo} · ${empresa.nome}` : tituloPadrao;

    this.title.setTitle(tituloCompleto);
    this.meta.updateTag({ name: 'description', content: descricao });
    this.meta.updateTag({ property: 'og:title', content: tituloCompleto });
    this.meta.updateTag({ property: 'og:description', content: descricao });

    // Página sem imagem própria (todas, menos os itens da loja com foto) usa a do site
    this.meta.updateTag({ property: 'og:image', content: imagem ?? imagemPadrao.url });
    if (imagem) {
      this.meta.removeTag('property="og:image:width"');
      this.meta.removeTag('property="og:image:height"');
      this.meta.removeTag('property="og:image:alt"');
    } else {
      this.meta.updateTag({ property: 'og:image:width', content: imagemPadrao.largura });
      this.meta.updateTag({ property: 'og:image:height', content: imagemPadrao.altura });
      this.meta.updateTag({ property: 'og:image:alt', content: imagemPadrao.alt });
    }

    if (indexar) this.meta.removeTag('name="robots"');
    else this.meta.updateTag({ name: 'robots', content: 'noindex' });
  }
}
