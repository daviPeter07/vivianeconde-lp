import { NgOptimizedImage } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

import { podcast } from '../../../core/empresa';
import { Eyebrow } from '../../../shared/ui/eyebrow/eyebrow';
import { Icon } from '../../../shared/ui/icon/icon';

/**
 * Destaque do episódio do podcast com a Vivi. Até a pessoa clicar, mostra só a capa: o player
 * do YouTube (pesado e com cookies) só carrega no clique, já tocando.
 */
@Component({
  selector: 'app-podcast',
  imports: [Eyebrow, Icon, NgOptimizedImage],
  templateUrl: './podcast.html',
})
export class Podcast {
  protected readonly podcast = podcast;
  protected readonly tocando = signal(false);
  protected readonly link = `https://www.youtube.com/watch?v=${podcast.youtubeId}`;
  /** Endereço fixo do próprio site, por isso pode ser marcado como seguro. */
  protected readonly player = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    `https://www.youtube-nocookie.com/embed/${podcast.youtubeId}?autoplay=1&rel=0`,
  );
}
