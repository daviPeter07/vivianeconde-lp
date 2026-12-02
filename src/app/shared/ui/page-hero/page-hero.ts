import { Component, input } from '@angular/core';

import { Eyebrow } from '../eyebrow/eyebrow';
import { Logo } from '../logo/logo';

/** Cabeçalho das páginas internas. */
@Component({
  selector: 'app-page-hero',
  imports: [Eyebrow, Logo],
  host: { class: 'relative block overflow-hidden bg-rosa text-foreground' },
  templateUrl: './page-hero.html',
})
export class PageHero {
  readonly eyebrow = input.required<string>();
  readonly titulo = input.required<string>();
}
