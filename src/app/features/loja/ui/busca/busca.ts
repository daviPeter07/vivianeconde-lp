import { Component, inject, input, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO } from '../../data/constantes';
import { queryDaLista } from '../../data/filtros';

/**
 * Busca do cabeçalho da loja. Na lista, filtra enquanto se digita (recebe o texto
 * da lista); nas outras páginas, abre a lista com a busca ao enviar.
 */
@Component({
  selector: 'app-busca',
  imports: [Icon],
  templateUrl: './busca.html',
})
export class Busca {
  /** Texto da busca da lista; sem ele, a busca abre a lista. */
  readonly texto = input<WritableSignal<string> | null>(null);

  private readonly router = inject(Router);
  private readonly rascunho = signal('');
  protected readonly rotulos = TEXTO;

  protected valor() {
    const externo = this.texto();
    return externo ? externo() : this.rascunho();
  }

  protected digitar(valor: string) {
    const externo = this.texto();
    if (externo) externo.set(valor);
    else this.rascunho.set(valor);
  }

  protected enviar(evento: Event) {
    evento.preventDefault();
    const termo = this.rascunho().trim();
    if (this.texto() || !termo) return;
    void this.router.navigateByUrl(`/loja?${queryDaLista({ busca: termo })}`);
  }
}
