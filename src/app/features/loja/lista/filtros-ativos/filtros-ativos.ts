import { Component, computed, input, output } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO } from '../../data/constantes';
import { FILTROS_VAZIOS, rotuloIntervalo } from '../../data/filtros';
import { Facetas, Filtros } from '../../data/modelos';

interface Etiqueta {
  chave: string;
  rotulo: string;
  proximos: Filtros;
}

/** Os filtros em uso como etiquetas removíveis, acima dos itens. */
@Component({
  selector: 'app-filtros-ativos',
  imports: [Icon],
  templateUrl: './filtros-ativos.html',
})
export class FiltrosAtivos {
  readonly facetas = input<Facetas>();
  readonly filtros = input.required<Filtros>();
  readonly mudou = output<Filtros>();

  protected readonly texto = TEXTO;
  protected readonly vazios = FILTROS_VAZIOS;

  protected readonly etiquetas = computed<Etiqueta[]>(() => {
    const f = this.filtros();
    const facetas = this.facetas();
    const nome = (lista: { id: number; nome: string }[] | undefined, id: number) =>
      lista?.find((item) => item.id === id)?.nome;

    return [
      ...(f.busca
        ? [{ chave: 'busca', rotulo: `“${f.busca}”`, proximos: { ...f, busca: '' } }]
        : []),
      ...f.categorias.map((id) => ({
        chave: `c${id}`,
        rotulo: nome(facetas?.categorias, id) ?? TEXTO.categoria,
        proximos: { ...f, categorias: f.categorias.filter((x) => x !== id) },
      })),
      ...f.marcas.map((id) => ({
        chave: `m${id}`,
        rotulo: nome(facetas?.marcas, id) ?? TEXTO.marca,
        proximos: { ...f, marcas: f.marcas.filter((x) => x !== id) },
      })),
      ...(f.preco
        ? [
            {
              chave: 'preco',
              rotulo: rotuloIntervalo(f.preco, facetas?.preco.faixas),
              proximos: { ...f, preco: null },
            },
          ]
        : []),
      ...(f.promocao
        ? [{ chave: 'promocao', rotulo: TEXTO.soPromocoes, proximos: { ...f, promocao: false } }]
        : []),
      ...(f.disponiveis
        ? [
            {
              chave: 'disponiveis',
              rotulo: TEXTO.soDisponiveis,
              proximos: { ...f, disponiveis: false },
            },
          ]
        : []),
    ];
  });
}
