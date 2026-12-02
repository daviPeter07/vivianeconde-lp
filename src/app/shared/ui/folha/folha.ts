import { Component, effect, ElementRef, input, model, viewChild } from '@angular/core';

import { Icon } from '../icon/icon';

/** De onde o painel entra: direita, baixo, ou baixo no celular e direita a partir de 768px. */
export type LadoFolha = 'direita' | 'baixo' | 'adaptavel';

/**
 * Painel que desliza sobre a página, feito com o <dialog> nativo: prende o foco,
 * fecha com Esc e com toque fora, e devolve o foco a quem abriu.
 */
@Component({
  selector: 'app-folha',
  imports: [Icon],
  templateUrl: './folha.html',
})
export class Folha {
  readonly titulo = input.required<string>();
  readonly lado = input<LadoFolha>('direita');
  /** Classes do próprio painel (cores e largura). */
  readonly classe = input('');
  readonly aberta = model(false);

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  constructor() {
    effect(() => {
      const dialogo = this.dialogo().nativeElement;
      if (this.aberta() && !dialogo.open) dialogo.showModal();
      if (!this.aberta() && dialogo.open) dialogo.close();
    });
  }

  protected fechar() {
    this.aberta.set(false);
  }
}
