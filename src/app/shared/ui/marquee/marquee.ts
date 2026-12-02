import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  contentChild,
  input,
  numberAttribute,
  TemplateRef,
} from '@angular/core';

/** Faixa rolante: repete o ng-template recebido. As cópias ficam fora da leitura de tela. */
@Component({
  selector: 'app-marquee',
  imports: [NgTemplateOutlet],
  host: { class: 'group flex gap-(--gap) overflow-hidden' },
  templateUrl: './marquee.html',
})
export class Marquee {
  readonly repeat = input(4, { transform: numberAttribute });
  readonly pauseOnHover = input(false, { transform: booleanAttribute });
  protected readonly conteudo = contentChild.required(TemplateRef);
  protected readonly copias = computed(() => Array.from({ length: this.repeat() }, (_, i) => i));
}
