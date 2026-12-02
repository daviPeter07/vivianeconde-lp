import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Folha } from '../../../../shared/ui/folha/folha';
import { Icon } from '../../../../shared/ui/icon/icon';
import { TEXTO, TEXTO_SACOLA } from '../../data/constantes';
import { DadosLoja } from '../../data/dados-loja';
import { linkPedido } from '../../data/whatsapp-loja';
import { LinhaSacolaItem } from '../linha/linha';
import { conferir } from '../regras';
import { Sacola } from '../sacola';

/**
 * "Seu pedido": os produtos, o total estimado e o pedido numa mensagem só no WhatsApp.
 * Ao abrir, o carrinho é conferido com o catálogo; o envio espera o catálogo carregar.
 */
@Component({
  selector: 'app-painel-sacola',
  imports: [CurrencyPipe, Folha, Icon, LinhaSacolaItem, RouterLink],
  templateUrl: './painel.html',
})
export class PainelSacola {
  protected readonly sacola = inject(Sacola);
  protected readonly dados = inject(DadosLoja);

  protected readonly texto = TEXTO_SACOLA;
  protected readonly erroCarregar = TEXTO.erroCarregar;
  protected readonly avisos = signal<string[]>([]);
  protected readonly enviou = signal(false);

  protected readonly podeEnviar = computed(
    () => this.dados.estado() === 'pronto' && this.sacola.linhas().length > 0,
  );

  constructor() {
    // Confere ao abrir e quando o catálogo termina de carregar com o painel aberto.
    effect(() => {
      const catalogo = this.dados.porId();
      if (!this.sacola.aberta()) {
        untracked(() => {
          this.enviou.set(false);
          this.avisos.set([]);
        });
        return;
      }
      if (catalogo.size) untracked(() => this.aplicar());
    });
  }

  protected enviar() {
    window.open(
      linkPedido(this.sacola.linhas(), this.dados.porId()),
      '_blank',
      'noopener,noreferrer',
    );
    this.enviou.set(true);
  }

  protected limpar() {
    this.sacola.limpar();
    this.enviou.set(false);
    this.avisos.set([]);
  }

  protected fechar() {
    this.sacola.aberta.set(false);
  }

  /** Produtos que saíram ou esgotaram deixam o carrinho; preço novo substitui o salvo, com aviso. */
  private aplicar() {
    const produtos = this.dados.porId();
    const resultado = conferir(this.sacola.linhas(), produtos);
    const mensagens: string[] = resultado.removidas.length ? [this.texto.saiu] : [];
    for (const id of resultado.alteradas) {
      const nome = produtos.get(id)?.nome;
      if (nome) mensagens.push(this.texto.precoMudou(nome));
    }
    this.avisos.update((atuais) => [...atuais, ...mensagens.filter((m) => !atuais.includes(m))]);
    this.sacola.substituir(resultado.linhas);
  }
}
