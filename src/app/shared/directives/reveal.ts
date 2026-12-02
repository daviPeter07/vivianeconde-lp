import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  numberAttribute,
} from '@angular/core';

import { prefereMenosMovimento } from '../util/movimento';

/**
 * Faz o elemento surgir quando entra na tela. Só esconde o que ainda está
 * abaixo da dobra, para o HTML pré-renderizado continuar visível sem JS.
 */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal', '[style.--reveal-delay]': 'delay() + "ms"' },
})
export class Reveal {
  readonly delay = input(0, { alias: 'appReveal', transform: numberAttribute });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (prefereMenosMovimento()) return;
      if (el.getBoundingClientRect().top < window.innerHeight) return;

      el.classList.add('reveal-hidden');
      const observer = new IntersectionObserver(
        ([entrada]) => {
          if (!entrada.isIntersecting) return;
          el.classList.remove('reveal-hidden');
          observer.disconnect();
        },
        { rootMargin: '-50px' },
      );
      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
