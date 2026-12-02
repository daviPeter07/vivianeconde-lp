import { Component, computed, input } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO, TEXTO_SACOLA } from '../../data/constantes';
import { Produto } from '../../data/modelos';
import { podeComprar } from '../../data/produto';
import { linkProduto } from '../../data/whatsapp-loja';

/**
 * "Comprar agora": manda só este produto no WhatsApp. Esgotado ou sem preço,
 * vira "Perguntar pelo WhatsApp" e é a única ação.
 */
@Component({
  selector: 'app-botao-comprar',
  imports: [Icon],
  templateUrl: './botao-comprar.html',
})
export class BotaoComprar {
  readonly produto = input.required<Produto>();
  readonly classe = input('h-12 w-full px-6 text-base');

  protected readonly disponivel = computed(() => podeComprar(this.produto()));
  protected readonly rotulo = computed(() =>
    this.disponivel() ? TEXTO_SACOLA.comprarAgora : TEXTO.perguntar,
  );
  protected readonly link = computed(() => linkProduto(this.produto(), this.disponivel()));
}
