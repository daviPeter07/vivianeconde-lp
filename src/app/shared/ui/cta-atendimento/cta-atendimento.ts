import { Component, input } from '@angular/core';

import { contato } from '../../../core/empresa';
import { whatsappLink } from '../../../core/whatsapp';
import { Icon } from '../icon/icon';
import { Logo } from '../logo/logo';

/** Faixa vinho com o WhatsApp e o Instagram da Vivi, no fim das páginas. */
@Component({
  selector: 'app-cta-atendimento',
  imports: [Icon, Logo],
  host: { class: 'escuro block bg-background text-foreground' },
  templateUrl: './cta-atendimento.html',
})
export class CtaAtendimento {
  readonly titulo = input('Ficou com alguma dúvida?');
  readonly texto = input(
    'Chame a Vivi no WhatsApp para perguntar sobre um produto ou montar o seu presente. No Instagram, você acompanha as novidades.',
  );
  protected readonly contato = contato;
  protected readonly whatsapp = whatsappLink();
}
