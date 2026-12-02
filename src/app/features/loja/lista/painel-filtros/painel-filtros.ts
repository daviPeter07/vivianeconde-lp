import { Component, input, output } from '@angular/core';

import { TEXTO } from '../../data/constantes';
import { alternar } from '../../data/filtros';
import { Facetas, Filtros, Intervalo } from '../../data/modelos';
import { FiltroPreco } from '../filtro-preco/filtro-preco';
import { GrupoFacetas } from '../grupo-facetas/grupo-facetas';

/** Promoção e estoque, categoria, marca e preço: lateral no computador, painel no celular. */
@Component({
  selector: 'app-painel-filtros',
  imports: [FiltroPreco, GrupoFacetas],
  host: { class: 'block' },
  templateUrl: './painel-filtros.html',
})
export class PainelFiltros {
  readonly facetas = input<Facetas>();
  readonly filtros = input.required<Filtros>();
  readonly mudou = output<Filtros>();

  protected readonly texto = TEXTO;
  protected readonly esqueleto = [2, 5, 4].map((n) => Array.from({ length: n }, (_, i) => i));

  protected alternarPromocao() {
    this.mudou.emit({ ...this.filtros(), promocao: !this.filtros().promocao });
  }

  protected alternarDisponiveis() {
    this.mudou.emit({ ...this.filtros(), disponiveis: !this.filtros().disponiveis });
  }

  protected categoria(id: number) {
    this.mudou.emit({ ...this.filtros(), categorias: alternar(this.filtros().categorias, id) });
  }

  protected marca(id: number) {
    this.mudou.emit({ ...this.filtros(), marcas: alternar(this.filtros().marcas, id) });
  }

  protected preco(preco: Intervalo | null) {
    this.mudou.emit({ ...this.filtros(), preco });
  }
}
