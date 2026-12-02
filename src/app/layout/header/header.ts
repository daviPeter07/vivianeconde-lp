import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

import { whatsappLink } from '../../core/whatsapp';
import { Logo } from '../../shared/ui/logo/logo';
import { Folha } from '../../shared/ui/folha/folha';
import { Icon } from '../../shared/ui/icon/icon';
import { navegacao } from '../navegacao';

@Component({
  selector: 'app-header',
  imports: [Folha, Icon, Logo, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class Header {
  protected readonly navegacao = navegacao;
  protected readonly whatsapp = whatsappLink();
  protected readonly menuAberto = signal(false);

  constructor() {
    // Fecha ao navegar, inclusive pelo botão voltar do navegador.
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationStart),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.menuAberto.set(false));
  }
}
