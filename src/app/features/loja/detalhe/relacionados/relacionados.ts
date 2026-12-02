import { Component, computed, input } from '@angular/core';

import { TEXTO } from '../../data/constantes';
import { Produto } from '../../data/modelos';
import { CartaoProduto } from '../../ui/cartao-produto/cartao-produto';

/** Outros produtos da mesma categoria. Some quando não há nenhum. */
@Component({
  selector: 'app-relacionados',
  imports: [CartaoProduto],
  templateUrl: './relacionados.html',
})
export class Relacionados {
  readonly categoria = input<string | null>(null);
  readonly produtos = input.required<Produto[]>();
  readonly marcas = input<Record<number, string>>({});

  protected readonly titulo = computed(() => {
    const categoria = this.categoria();
    return categoria ? TEXTO.relacionados(categoria) : null;
  });
}
