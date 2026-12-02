import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CtaAtendimento } from '../../shared/ui/cta-atendimento/cta-atendimento';
import { Icon } from '../../shared/ui/icon/icon';
import { PageHero } from '../../shared/ui/page-hero/page-hero';
import { grupos } from './duvidas.data';

@Component({
  selector: 'app-duvidas',
  imports: [CtaAtendimento, Icon, PageHero, RouterLink],
  templateUrl: './duvidas.html',
})
export class Duvidas {
  protected readonly grupos = grupos;
}
