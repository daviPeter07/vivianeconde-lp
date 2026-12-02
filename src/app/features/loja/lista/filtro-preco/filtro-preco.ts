import { Component, computed, input, output, signal } from '@angular/core';

import { TEXTO } from '../../data/constantes';
import { faixaParaIntervalo, lerValor, mesmoIntervalo, rotuloFaixa } from '../../data/filtros';
import { Facetas, Intervalo } from '../../data/modelos';

let proximoId = 0;

/**
 * Preço como um pequeno histograma: cada faixa tem uma barra do tamanho da sua
 * parte dos produtos, e dá para digitar uma faixa própria.
 */
@Component({
  selector: 'app-filtro-preco',
  host: { class: 'block' },
  templateUrl: './filtro-preco.html',
})
export class FiltroPreco {
  readonly preco = input<Facetas['preco']>();
  readonly valor = input.required<Intervalo | null>();
  readonly mudou = output<Intervalo | null>();

  protected readonly id = `preco-${proximoId++}`;
  protected readonly texto = TEXTO;
  protected readonly minimo = signal('');
  protected readonly maximo = signal('');
  protected readonly erro = signal('');

  protected readonly faixas = computed(() => {
    const faixas = this.preco()?.faixas ?? [];
    const maior = Math.max(1, ...faixas.map((f) => f.quantidade));
    return faixas.map((faixa) => {
      const intervalo = faixaParaIntervalo(faixa);
      const marcada = mesmoIntervalo(intervalo, this.valor());
      return {
        intervalo,
        marcada,
        desativada: faixa.quantidade === 0 && !marcada,
        rotulo: rotuloFaixa(faixa),
        quantidade: faixa.quantidade,
        largura: (faixa.quantidade / maior) * 100,
      };
    });
  });

  protected readonly sugestaoMinimo = computed(() => String(Math.floor(this.preco()?.min ?? 0)));
  protected readonly sugestaoMaximo = computed(() =>
    String(Math.ceil(this.preco()?.max ?? this.preco()?.min ?? 0)),
  );

  protected escolher(intervalo: Intervalo | null) {
    this.minimo.set('');
    this.maximo.set('');
    this.erro.set('');
    this.mudou.emit(intervalo);
  }

  protected aplicar(evento: Event) {
    evento.preventDefault();
    const de = lerValor(this.minimo());
    const ate = lerValor(this.maximo());
    if (de !== null && ate !== null && ate < de) {
      this.erro.set(TEXTO.erroFaixa);
      return;
    }
    this.erro.set('');
    this.mudou.emit(de === null && ate === null ? null : { min: de, max: ate });
  }
}
