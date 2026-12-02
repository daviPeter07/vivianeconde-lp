import { Injectable, signal } from '@angular/core';

export interface Aviso {
  texto: string;
  tipo: 'sucesso' | 'erro';
  acao?: { rotulo: string; executar: () => void };
}

const DURACAO = 4000;

/** Aviso curto no canto da tela, como o "Adicionado ao carrinho". */
@Injectable({ providedIn: 'root' })
export class Avisos {
  readonly atual = signal<Aviso | null>(null);
  private temporizador?: ReturnType<typeof setTimeout>;

  mostrar(aviso: Aviso) {
    clearTimeout(this.temporizador);
    this.atual.set(aviso);
    this.temporizador = setTimeout(() => this.atual.set(null), DURACAO);
  }

  fechar() {
    clearTimeout(this.temporizador);
    this.atual.set(null);
  }
}
