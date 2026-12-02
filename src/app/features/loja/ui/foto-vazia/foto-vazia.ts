import { Component, input } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';

/** Foto de um item sem foto: um bloco cinza com o ícone de imagem. */
@Component({
  selector: 'app-foto-vazia',
  imports: [Icon],
  host: { class: 'flex items-center justify-center bg-rosa', 'aria-hidden': 'true' },
  templateUrl: './foto-vazia.html',
})
export class FotoVazia {
  readonly icone = input('size-12');
}
