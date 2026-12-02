import { Component, inject } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO_SACOLA } from '../../data/constantes';
import { Sacola } from '../sacola';

/** Ícone do carrinho com a quantidade de itens, no cabeçalho da loja. */
@Component({
  selector: 'app-botao-sacola',
  imports: [Icon],
  templateUrl: './botao.html',
})
export class BotaoSacola {
  protected readonly sacola = inject(Sacola);
  protected readonly texto = TEXTO_SACOLA;
}
