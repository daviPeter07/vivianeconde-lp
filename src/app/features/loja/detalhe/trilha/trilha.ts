import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon } from '../../../../shared/ui/icon/icon';
import { PARAMS_URL, TEXTO } from '../../data/constantes';
import { Produto } from '../../data/modelos';

/** Loja › categoria › produto. */
@Component({
  selector: 'app-trilha',
  imports: [Icon, RouterLink],
  templateUrl: './trilha.html',
})
export class Trilha {
  readonly produto = input.required<Produto>();
  readonly categoria = input<string | null>(null);
  protected readonly texto = TEXTO;

  protected readonly meio = computed(() => {
    const id = this.produto().categoriaId;
    const rotulo = this.categoria();
    return id && rotulo ? { rotulo, query: { [PARAMS_URL.categorias]: id } } : null;
  });
}
