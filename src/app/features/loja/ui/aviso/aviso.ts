import { Component, inject } from '@angular/core';

import { Avisos } from './avisos';

@Component({
  selector: 'app-aviso',
  templateUrl: './aviso.html',
})
export class Aviso {
  protected readonly avisos = inject(Avisos);

  protected executar(acao: () => void) {
    this.avisos.fechar();
    acao();
  }
}
