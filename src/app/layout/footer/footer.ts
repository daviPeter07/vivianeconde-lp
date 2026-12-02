import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { contato, empresa } from '../../core/empresa';
import { whatsappLink } from '../../core/whatsapp';
import { Icon } from '../../shared/ui/icon/icon';
import { Logo } from '../../shared/ui/logo/logo';
import { navegacao } from '../navegacao';

@Component({
  selector: 'app-footer',
  imports: [Icon, Logo, RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly empresa = empresa;
  protected readonly contato = contato;
  protected readonly navegacao = navegacao;
  protected readonly whatsapp = whatsappLink();
}
