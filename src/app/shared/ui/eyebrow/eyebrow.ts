import { Component } from '@angular/core';

/** Rótulo de seção com a estrela da logo. */
@Component({
  selector: 'app-eyebrow',
  host: {
    class:
      'flex items-center gap-2.5 text-xs font-medium tracking-[0.22em] text-muted-foreground uppercase',
  },
  templateUrl: './eyebrow.html',
})
export class Eyebrow {}
