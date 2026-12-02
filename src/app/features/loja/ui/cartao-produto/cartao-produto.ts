import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TEXTO } from '../../data/constantes';
import { DadosLoja } from '../../data/dados-loja';
import { Produto } from '../../data/modelos';
import { desconto, esgotado, rotaDoProduto, sobConsulta } from '../../data/produto';
import { FotoVazia } from '../foto-vazia/foto-vazia';

/** Um produto na vitrine, com link para a página dele. */
@Component({
  selector: 'app-cartao-produto',
  imports: [CurrencyPipe, FotoVazia, RouterLink],
  host: { class: 'block h-full' },
  templateUrl: './cartao-produto.html',
})
export class CartaoProduto {
  readonly produto = input.required<Produto>();
  /** Nome da marca; sem ele, procura no catálogo carregado. */
  readonly marca = input<string | null>();

  private readonly dados = inject(DadosLoja);
  protected readonly texto = TEXTO;
  protected readonly rota = computed(() => rotaDoProduto(this.produto()));
  protected readonly esgotado = computed(() => esgotado(this.produto()));
  protected readonly sobConsulta = computed(() => sobConsulta(this.produto()));
  protected readonly desconto = computed(() => desconto(this.produto()));
  protected readonly nomeMarca = computed(() => {
    const id = this.produto().marcaId;
    return this.marca() ?? (id ? this.dados.marcas().get(id) : null);
  });
}
