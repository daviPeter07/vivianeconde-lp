import { Component, input, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { empresa } from '../../../../core/empresa';
import { Icon } from '../../../../shared/ui/icon/icon';
import { Logo } from '../../../../shared/ui/logo/logo';
import { TEXTO } from '../../data/constantes';
import { linkContato } from '../../data/whatsapp-loja';
import { BotaoSacola } from '../../sacola/botao/botao';
import { PainelSacola } from '../../sacola/painel/painel';
import { Aviso } from '../aviso/aviso';
import { Busca } from '../busca/busca';

/** Faixa de aviso, barra de busca e carrinho, e rodapé de toda página da loja. */
@Component({
  selector: 'app-estrutura-loja',
  imports: [Aviso, BotaoSacola, Busca, Icon, Logo, PainelSacola, RouterLink],
  host: { class: 'flex flex-col bg-background text-foreground' },
  templateUrl: './estrutura.html',
})
export class EstruturaLoja {
  /** Texto da busca da lista (só na página da lista). */
  readonly busca = input<WritableSignal<string> | null>(null);

  protected readonly texto = TEXTO;
  protected readonly nome = empresa.nome;
  protected readonly contato = linkContato();
}
