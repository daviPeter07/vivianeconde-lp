import { Component, computed, input, output, signal } from '@angular/core';

import { Icon } from '../../../../shared/ui/icon/icon';
import { BUSCA_OPCOES_A_PARTIR, OPCOES_VISIVEIS, TEXTO } from '../../data/constantes';
import { normalizar } from '../../data/consulta';
import { OpcaoFaceta } from '../../data/modelos';

let proximoId = 0;

/**
 * Lista de caixas (categorias ou marcas) com quantos produtos cada opção tem.
 * A lista não muda ao filtrar (opção sem itens só fica desativada); listas longas ganham busca.
 */
@Component({
  selector: 'app-grupo-facetas',
  imports: [Icon],
  host: { class: 'block' },
  templateUrl: './grupo-facetas.html',
})
export class GrupoFacetas {
  readonly titulo = input.required<string>();
  readonly opcoes = input.required<OpcaoFaceta[]>();
  readonly selecionados = input.required<number[]>();
  readonly alternou = output<number>();

  protected readonly id = `facetas-${proximoId++}`;
  protected readonly texto = TEXTO;
  protected readonly busca = signal('');
  protected readonly expandido = signal(false);
  protected readonly comBusca = computed(() => this.opcoes().length >= BUSCA_OPCOES_A_PARTIR);

  private readonly encontradas = computed(() => {
    const termo = this.busca().trim().toLowerCase();
    return termo
      ? this.opcoes().filter((o) => normalizar(o.nome).includes(normalizar(termo)))
      : this.opcoes();
  });

  protected readonly visiveis = computed(() =>
    this.expandido() || this.busca().trim()
      ? this.encontradas()
      : this.encontradas().filter(
          (o, i) => i < OPCOES_VISIVEIS || this.selecionados().includes(o.id),
        ),
  );
  protected readonly escondidas = computed(
    () => this.encontradas().length - this.visiveis().length,
  );
  protected readonly nadaEncontrado = computed(
    () => !!this.busca().trim() && !this.encontradas().length,
  );
  protected readonly mostrarAlternar = computed(
    () => !this.busca().trim() && (this.escondidas() > 0 || this.expandido()),
  );
}
