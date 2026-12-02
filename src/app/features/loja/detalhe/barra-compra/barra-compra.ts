import { CurrencyPipe } from '@angular/common';
import { afterNextRender, Component, DestroyRef, inject, input, signal } from '@angular/core';

import { Produto } from '../../data/modelos';
import { BotaoAdicionar } from '../botao-adicionar/botao-adicionar';
import { BotaoComprar } from '../botao-comprar/botao-comprar';
import { ID_BOTOES_COMPRA } from '../caixa-compra/caixa-compra';

/**
 * Preço e as duas ações presos embaixo, no celular (só para produto que dá para comprar), enquanto os botões da página
 * estão acima da tela. Some ao chegar no fim da loja, para não cobrir o rodapé.
 */
@Component({
  selector: 'app-barra-compra',
  imports: [BotaoAdicionar, BotaoComprar, CurrencyPipe],
  templateUrl: './barra-compra.html',
})
export class BarraCompra {
  readonly produto = input.required<Produto>();
  protected readonly visivel = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const botoes = document.getElementById(ID_BOTOES_COMPRA);
      const rodape = document.querySelector('app-estrutura-loja > footer');
      if (!botoes || !rodape) return;

      let botoesAcima = false;
      let fimDaLoja = false;
      const observador = new IntersectionObserver((entradas) => {
        for (const entrada of entradas) {
          if (entrada.target === botoes) {
            botoesAcima = !entrada.isIntersecting && entrada.boundingClientRect.top < 0;
          } else {
            // A faixa na tela ou já acima dela: daqui para baixo vem o rodapé do site.
            fimDaLoja = entrada.isIntersecting || entrada.boundingClientRect.top < 0;
          }
        }
        this.visivel.set(botoesAcima && !fimDaLoja);
      });
      observador.observe(botoes);
      observador.observe(rodape);
      destroyRef.onDestroy(() => observador.disconnect());
    });
  }
}
