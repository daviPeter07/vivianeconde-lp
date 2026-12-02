import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';

@Component({
  selector: 'app-root',
  imports: [Footer, Header, RouterOutlet],
  host: { class: 'flex min-h-dvh flex-col' },
  templateUrl: './app.html',
})
export class App {
  constructor() {
    // Âncoras param abaixo do cabeçalho fixo (4rem).
    inject(ViewportScroller).setOffset([0, 64]);
  }
}
