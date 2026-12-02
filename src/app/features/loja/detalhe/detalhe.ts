import { formatCurrency, isPlatformServer } from '@angular/common';
import {
  Component,
  computed,
  effect,
  inject,
  input,
  LOCALE_ID,
  makeStateKey,
  PendingTasks,
  PLATFORM_ID,
  signal,
  TransferState,
  untracked,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { empresa } from '../../../core/empresa';
import { Seo } from '../../../core/seo';
import { LIMITE_RELACIONADOS, TEXTO } from '../data/constantes';
import { DadosLoja } from '../data/dados-loja';
import { FonteCatalogo } from '../data/fonte-catalogo';
import { Catalogo, DetalheProduto } from '../data/modelos';
import { esgotado, nomeDeCategoria, podeComprar, sobConsulta } from '../data/produto';
import { EstruturaLoja } from '../ui/estrutura/estrutura';
import { BarraCompra } from './barra-compra/barra-compra';
import { CaixaCompra } from './caixa-compra/caixa-compra';
import { Galeria } from './galeria/galeria';
import { Relacionados } from './relacionados/relacionados';
import { Trilha } from './trilha/trilha';

/** O que a pré-renderização usou: o produto, os relacionados e a descrição. */
interface Instantaneo {
  catalogo: Catalogo;
  detalhe: DetalheProduto | null;
}

const chave = (id: number) => makeStateKey<Instantaneo>(`produto-${id}`);

/** Página de um produto: /loja/produto/:id. */
@Component({
  selector: 'app-detalhe',
  imports: [BarraCompra, CaixaCompra, EstruturaLoja, Galeria, Relacionados, RouterLink, Trilha],
  templateUrl: './detalhe.html',
})
export class Detalhe {
  /** Preenchido pela rota. */
  readonly id = input.required<string>();

  protected readonly dados = inject(DadosLoja);
  private readonly fonte = inject(FonteCatalogo);
  private readonly tarefas = inject(PendingTasks);
  private readonly transferState = inject(TransferState);
  protected readonly texto = TEXTO;

  private readonly numero = computed(() => Number(this.id()));
  private readonly instantaneo = computed(() => this.transferState.get(chave(this.numero()), null));

  /** Antes do catálogo carregar, o instantâneo da pré-renderização basta para hidratar. */
  private readonly catalogo = computed(
    () => this.dados.catalogo() ?? this.instantaneo()?.catalogo ?? null,
  );

  protected readonly produto = computed(() =>
    this.catalogo()?.produtos.find((p) => p.id === this.numero()),
  );
  protected readonly categoria = computed(() => {
    const id = this.produto()?.categoriaId;
    const nome = this.catalogo()?.categorias.find((c) => c.id === id)?.nome;
    return nome ? nomeDeCategoria(nome) : null;
  });
  private readonly nomesDasMarcas = computed(
    () => new Map((this.catalogo()?.marcas ?? []).map((m) => [m.id, m.nome])),
  );
  protected readonly marca = computed(() => {
    const id = this.produto()?.marcaId;
    return (id && this.nomesDasMarcas().get(id)) || null;
  });
  protected readonly marcas = computed(() => Object.fromEntries(this.nomesDasMarcas()));
  protected readonly relacionados = computed(() => {
    const produto = this.produto();
    if (!produto?.categoriaId) return [];
    return (this.catalogo()?.produtos ?? [])
      .filter((p) => p.categoriaId === produto.categoriaId && p.id !== produto.id)
      .sort((a, b) => Number(esgotado(a)) - Number(esgotado(b)))
      .slice(0, LIMITE_RELACIONADOS);
  });

  private readonly carregado = signal<{ id: number; detalhe: DetalheProduto | null } | null>(null);
  protected readonly detalhe = computed(() => {
    const carregado = this.carregado();
    if (carregado?.id === this.numero()) return carregado.detalhe;
    return this.instantaneo()?.detalhe ?? null;
  });
  protected readonly fotos = computed(() => {
    const fotos = this.detalhe()?.fotos;
    const foto = this.produto()?.foto;
    return fotos?.length ? fotos : foto ? [foto] : [];
  });
  protected readonly descricao = computed(() => this.detalhe()?.descricao.trim() ?? '');
  protected readonly comBarra = computed(() => {
    const produto = this.produto();
    return !!produto && podeComprar(produto);
  });

  constructor() {
    // Descrição e fotos: do instantâneo quando há, senão do arquivo do produto.
    effect(() => {
      const id = this.numero();
      if (this.instantaneo()?.detalhe) return;
      untracked(() =>
        this.tarefas.run(async () => {
          const detalhe = await this.fonte.detalhe(id);
          if (this.numero() === id) this.carregado.set({ id, detalhe });
        }),
      );
    });

    if (isPlatformServer(inject(PLATFORM_ID))) {
      effect(() => {
        const produto = this.produto();
        const carregado = this.carregado();
        if (!produto || carregado?.id !== this.numero()) return;
        const usados = [produto, ...this.relacionados()];
        const catalogo = this.catalogo();
        this.transferState.set(chave(produto.id), {
          detalhe: carregado.detalhe,
          catalogo: {
            categorias: (catalogo?.categorias ?? []).filter((c) => c.id === produto.categoriaId),
            marcas: (catalogo?.marcas ?? []).filter((m) => usados.some((p) => p.marcaId === m.id)),
            produtos: usados,
          },
        });
      });
    }

    const seo = inject(Seo);
    const locale = inject(LOCALE_ID);
    effect(() => {
      const produto = this.produto();
      if (produto) {
        const preco = sobConsulta(produto)
          ? ''
          : ` por ${formatCurrency(produto.preco, locale, 'R$', 'BRL').replace(/\s/g, ' ')}`;
        const resumo = this.descricao().replace(/\s+/g, ' ').slice(0, 120);
        seo.aplicar({
          titulo: produto.nome,
          descricao: `${produto.nome}${preco} no ${empresa.nome}, em Manaus.${resumo ? ` ${resumo}` : ''}`,
          imagem: produto.foto ?? undefined,
        });
      } else if (this.dados.estado() === 'pronto') {
        seo.aplicar({ titulo: 'Produto não encontrado', indexar: false });
      }
    });
  }
}
