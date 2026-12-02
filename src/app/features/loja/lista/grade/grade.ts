import { Component, input, output } from '@angular/core';

import { TEXTO } from '../../data/constantes';
import { Produto } from '../../data/modelos';
import { CartaoProduto } from '../../ui/cartao-produto/cartao-produto';

export type EstadoGrade = 'carregando' | 'erro' | 'pronto';

/** Os produtos em grade, com "Ver mais produtos" e os estados de carregamento, erro e vazio. */
@Component({
  selector: 'app-grade',
  imports: [CartaoProduto],
  host: { class: 'block' },
  templateUrl: './grade.html',
})
export class Grade {
  readonly produtos = input.required<Produto[]>();
  /** Nomes das marcas que vieram da pré-renderização, antes do catálogo carregar. */
  readonly marcas = input<Record<number, string>>({});
  readonly estado = input.required<EstadoGrade>();
  readonly total = input(0);
  readonly temMais = input(false);
  readonly podeLimpar = input(false);
  readonly carregarMais = output();
  readonly limpar = output();
  readonly tentarDeNovo = output();

  protected readonly texto = TEXTO;
  protected readonly esqueleto = Array.from({ length: 8 }, (_, i) => i);
}
