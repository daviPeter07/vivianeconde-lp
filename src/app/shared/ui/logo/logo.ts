import { booleanAttribute, Component, input } from '@angular/core';

/**
 * Logo do Espaço da Vivi na cor do texto.
 * Completa: o "V" com a estrela dentro do texto circular. Sem `completo`, só o monograma.
 */
@Component({
  selector: 'app-logo',
  host: { class: 'inline-block' },
  templateUrl: './logo.html',
})
export class Logo {
  readonly completo = input(false, { transform: booleanAttribute });
}
