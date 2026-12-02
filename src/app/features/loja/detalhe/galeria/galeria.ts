import { Component, computed, input, linkedSignal, signal } from '@angular/core';

import { ZOOM_GALERIA } from '../../data/constantes';
import { FotoVazia } from '../../ui/foto-vazia/foto-vazia';

/** As fotos do produto: miniaturas ao lado da capa (abaixo, no celular) e zoom leve que segue o mouse. */
@Component({
  selector: 'app-galeria',
  imports: [FotoVazia],
  host: { class: 'block' },
  templateUrl: './galeria.html',
})
export class Galeria {
  readonly nome = input.required<string>();
  readonly fotos = input.required<string[]>();

  protected readonly atual = linkedSignal({ source: this.fotos, computation: () => 0 });
  protected readonly zoom = signal<{ x: number; y: number } | null>(null);
  protected readonly mostrada = computed(() => this.fotos()[this.atual()] ?? this.fotos()[0]);
  protected readonly escala = ZOOM_GALERIA;

  /** Só o mouse dá zoom: no toque, a foto fica parada enquanto se rola a página. */
  protected seguir(evento: PointerEvent) {
    if (evento.pointerType !== 'mouse') return;
    const caixa = (evento.currentTarget as HTMLElement).getBoundingClientRect();
    this.zoom.set({
      x: ((evento.clientX - caixa.left) / caixa.width) * 100,
      y: ((evento.clientY - caixa.top) / caixa.height) * 100,
    });
  }
}
