import { Component, inject, input } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO_SACOLA } from '../../data/constantes';
import { Produto } from '../../data/modelos';
import { Sacola } from '../../sacola/sacola';
import { Avisos } from '../../ui/aviso/avisos';

/** Ação principal: põe o produto no carrinho (de novo, soma um). */
@Component({
  selector: 'app-botao-adicionar',
  imports: [Icon],
  templateUrl: './botao-adicionar.html',
})
export class BotaoAdicionar {
  readonly produto = input.required<Produto>();
  /** Classes de tamanho do botão. */
  readonly classe = input('h-12 w-full px-6 text-base');

  private readonly sacola = inject(Sacola);
  private readonly avisos = inject(Avisos);
  protected readonly texto = TEXTO_SACOLA;

  protected adicionar() {
    const resultado = this.sacola.adicionar(this.produto());
    if (resultado !== 'ok') {
      this.avisos.mostrar({
        tipo: 'erro',
        texto: resultado === 'cheia' ? this.texto.cheia : this.texto.semEstoque,
      });
      return;
    }
    this.avisos.mostrar({
      tipo: 'sucesso',
      texto: this.texto.adicionado,
      acao: { rotulo: this.texto.verCarrinho, executar: () => this.sacola.aberta.set(true) },
    });
  }
}
