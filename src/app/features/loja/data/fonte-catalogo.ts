import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';

import { Catalogo, DetalheProduto } from './modelos';

const ESPERA_MAXIMA = 15_000;

/**
 * De onde vem o catálogo. No navegador, dos arquivos que scripts/gerar-catalogo.mjs
 * põe em public/catalogo; na pré-renderização, direto de catalogo/produtos.json
 * (ver fonte-catalogo.server.ts).
 */
@Injectable({ providedIn: 'root' })
export class FonteCatalogo {
  private readonly http = inject(HttpClient);

  lista(): Promise<Catalogo> {
    return this.get<Catalogo>('/catalogo/lista.json');
  }

  detalhe(id: number): Promise<DetalheProduto | null> {
    return this.get<DetalheProduto>(`/catalogo/produto/${id}.json`).catch(() => null);
  }

  private get<T>(url: string) {
    return firstValueFrom(this.http.get<T>(url).pipe(timeout(ESPERA_MAXIMA)));
  }
}
