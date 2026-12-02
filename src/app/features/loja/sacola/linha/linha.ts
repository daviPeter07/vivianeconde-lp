import { CurrencyPipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO, TEXTO_SACOLA } from '../../data/constantes';
import { Produto } from '../../data/modelos';
import { rotaDoProduto } from '../../data/produto';
import { FotoVazia } from '../../ui/foto-vazia/foto-vazia';
import { LinhaSacola, quantidadeMaxima } from '../regras';

/** Um produto do carrinho: foto, nome, preço, − quantidade +, subtotal e "Remover". */
@Component({
  selector: 'app-linha-sacola',
  imports: [CurrencyPipe, FotoVazia, Icon, RouterLink],
  host: { class: 'flex gap-3 py-4' },
  templateUrl: './linha.html',
})
export class LinhaSacolaItem {
  readonly linha = input.required<LinhaSacola>();
  readonly produto = input.required<Produto>();
  readonly quantidade = output<{ id: number; quantidade: number }>();
  readonly remover = output<number>();
  readonly navegou = output();

  protected readonly texto = TEXTO_SACOLA;
  protected readonly ref = TEXTO.ref;
  protected readonly maximo = computed(() => quantidadeMaxima(this.produto()));
  protected readonly rota = computed(() => rotaDoProduto(this.produto()));
  protected readonly subtotal = computed(
    () => (Math.round(this.produto().preco * 100) * this.linha().quantidade) / 100,
  );

  protected mudar(passo: number) {
    this.quantidade.emit({ id: this.linha().id, quantidade: this.linha().quantidade + passo });
  }
}
