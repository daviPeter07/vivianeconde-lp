import { CurrencyPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { POUCAS_UNIDADES, TEXTO } from '../../data/constantes';
import { Produto } from '../../data/modelos';
import { desconto, esgotado, podeComprar, sobConsulta } from '../../data/produto';
import { BotaoAdicionar } from '../botao-adicionar/botao-adicionar';
import { BotaoComprar } from '../botao-comprar/botao-comprar';

/** Id do bloco de botões: a barra do celular aparece quando ele sai da tela. */
export const ID_BOTOES_COMPRA = 'pedir-produto';

/** Marca, nome, código e preço, com "Adicionar ao carrinho" e "Comprar agora". */
@Component({
  selector: 'app-caixa-compra',
  imports: [BotaoAdicionar, BotaoComprar, CurrencyPipe, Icon],
  host: { class: 'block lg:sticky lg:top-36' },
  templateUrl: './caixa-compra.html',
})
export class CaixaCompra {
  readonly produto = input.required<Produto>();
  readonly marca = input<string | null>(null);

  protected readonly texto = TEXTO;
  protected readonly idBotoes = ID_BOTOES_COMPRA;
  protected readonly esgotado = computed(() => esgotado(this.produto()));
  protected readonly sobConsulta = computed(() => sobConsulta(this.produto()));
  protected readonly podeComprar = computed(() => podeComprar(this.produto()));
  protected readonly desconto = computed(() => desconto(this.produto()));
  /** "Últimas unidades" quando o estoque está acabando. */
  protected readonly poucas = computed(() => {
    const estoque = this.produto().estoque;
    return estoque !== null && estoque > 0 && estoque <= POUCAS_UNIDADES ? estoque : null;
  });
}
