import { Component, input, output } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { ORDENS, TEXTO } from '../../data/constantes';
import { contarProdutos } from '../../data/filtros';
import { Ordem } from '../../data/modelos';

/** Título da lista, quantos produtos tem, o botão de filtros (celular) e a ordenação. */
@Component({
  selector: 'app-barra-lista',
  imports: [Icon],
  host: { class: 'flex flex-wrap items-end justify-between gap-x-6 gap-y-4' },
  templateUrl: './barra.html',
})
export class BarraLista {
  readonly titulo = input.required<string>();
  readonly total = input<number>();
  readonly ordem = input.required<Ordem>();
  readonly filtrosAtivos = input(0);
  readonly ordemMudou = output<Ordem>();
  readonly abrirFiltros = output();

  protected readonly texto = TEXTO;
  protected readonly ordens = ORDENS;
  protected readonly contarProdutos = contarProdutos;

  protected mudarOrdem(valor: string) {
    const ordem = ORDENS.find((o) => o.valor === valor);
    if (ordem) this.ordemMudou.emit(ordem.valor);
  }
}
