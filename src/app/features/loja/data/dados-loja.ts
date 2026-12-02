import { isPlatformServer } from '@angular/common';
import { computed, inject, Injectable, PendingTasks, PLATFORM_ID, signal } from '@angular/core';

import { FonteCatalogo } from './fonte-catalogo';
import { Catalogo } from './modelos';
import { nomeDeCategoria } from './produto';

type Estado = 'carregando' | 'pronto' | 'erro';

/**
 * O catálogo da loja, carregado uma vez. Na pré-renderização vem direto do arquivo;
 * no navegador, de public/catalogo/lista.json.
 */
@Injectable({ providedIn: 'root' })
export class DadosLoja {
  private readonly fonte = inject(FonteCatalogo);

  private readonly _catalogo = signal<Catalogo | null>(null);
  private readonly _estado = signal<Estado>('carregando');

  readonly catalogo = this._catalogo.asReadonly();
  readonly estado = this._estado.asReadonly();

  readonly porId = computed(
    () => new Map((this._catalogo()?.produtos ?? []).map((p) => [p.id, p])),
  );
  readonly categorias = computed(
    () => new Map((this._catalogo()?.categorias ?? []).map((c) => [c.id, nomeDeCategoria(c.nome)])),
  );
  readonly marcas = computed(
    () => new Map((this._catalogo()?.marcas ?? []).map((m) => [m.id, m.nome])),
  );

  constructor() {
    const carregando = this.carregar();
    if (isPlatformServer(inject(PLATFORM_ID))) void inject(PendingTasks).run(() => carregando);
  }

  async carregar() {
    this._estado.set('carregando');
    try {
      this._catalogo.set(await this.fonte.lista());
      this._estado.set('pronto');
    } catch (erro) {
      console.error(erro);
      this._estado.set('erro');
    }
  }
}
