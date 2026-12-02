import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { marcas } from '../../core/empresa';
import { whatsappLink } from '../../core/whatsapp';
import { Reveal } from '../../shared/directives/reveal';
import { CtaAtendimento } from '../../shared/ui/cta-atendimento/cta-atendimento';
import { Eyebrow } from '../../shared/ui/eyebrow/eyebrow';
import { Icon } from '../../shared/ui/icon/icon';
import { Logo } from '../../shared/ui/logo/logo';
import { Marquee } from '../../shared/ui/marquee/marquee';
import { categorias, categoriasDeKits, kits, passos } from './home.data';

@Component({
  selector: 'app-home',
  imports: [CtaAtendimento, Eyebrow, Icon, Logo, Marquee, NgOptimizedImage, Reveal, RouterLink],
  templateUrl: './home.html',
})
export class Home {
  protected readonly kits = kits;
  /** As três fotos ao lado do título. */
  protected readonly vitrine = kits.slice(0, 3);
  protected readonly categorias = categorias;
  protected readonly passos = passos;
  protected readonly marcas = marcas;
  protected readonly whatsapp = whatsappLink();
  protected readonly categoriasDeKits = categoriasDeKits;
}
