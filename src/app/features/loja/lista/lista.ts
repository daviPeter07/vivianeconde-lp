import { isPlatformServer, Location } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  linkedSignal,
  makeStateKey,
  PLATFORM_ID,
  signal,
  TransferState,
  untracked,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { debounceTime, filter, map } from 'rxjs';

import { Folha } from '../../../shared/ui/folha/folha';
import { prefereMenosMovimento } from '../../../shared/util/movimento';
import { ESPERA_BUSCA, POR_PAGINA, TEXTO } from '../data/constantes';
import { consultar, facetas } from '../data/consulta';
import { DadosLoja } from '../data/dados-loja';
import { contarFiltros, FILTROS_VAZIOS, lerDaUrl, queryDaLista } from '../data/filtros';
import { Facetas, Filtros, Ordem, Produto } from '../data/modelos';
import { EstruturaLoja } from '../ui/estrutura/estrutura';
import { BarraLista } from './barra/barra';
import { FiltrosAtivos } from './filtros-ativos/filtros-ativos';
import { Grade } from './grade/grade';
import { PainelFiltros } from './painel-filtros/painel-filtros';

/** O que a pré-renderização mostrou, para a página hidratar igual antes do catálogo carregar. */
interface Vitrine {
  produtos: Produto[];
  total: number;
  facetas: Facetas;
  marcas: Record<number, string>;
}

const CHAVE_VITRINE = makeStateKey<Vitrine>('vitrine');

/** A lista de produtos da loja, com os filtros à esquerda (num painel no celular). */
@Component({
  selector: 'app-lista',
  imports: [BarraLista, EstruturaLoja, FiltrosAtivos, Folha, Grade, PainelFiltros],
  templateUrl: './lista.html',
})
export class Lista {
  private readonly location = inject(Location);
  protected readonly dados = inject(DadosLoja);
  protected readonly texto = TEXTO;

  protected readonly filtros = signal<Filtros>(FILTROS_VAZIOS);
  /** O que está digitado na busca; vira filtro depois de uma pausa. */
  protected readonly rascunho = signal('');
  protected readonly ordem = signal<Ordem>('recentes');
  protected readonly filtrosAbertos = signal(false);
  /** Páginas mostradas; volta a 1 quando os filtros ou a ordem mudam. */
  protected readonly paginas = linkedSignal({
    source: () => [this.filtros(), this.ordem()],
    computation: () => 1,
  });

  private readonly vitrine = inject(TransferState).get(CHAVE_VITRINE, null);
  private readonly urlLida = signal(false);
  private readonly resultados = viewChild.required<ElementRef<HTMLElement>>('resultados');

  private readonly encontrados = computed(() => {
    const catalogo = this.dados.catalogo();
    return catalogo ? consultar(catalogo, this.filtros(), this.ordem()) : null;
  });

  protected readonly produtos = computed(
    () => this.encontrados()?.slice(0, this.paginas() * POR_PAGINA) ?? this.vitrine?.produtos ?? [],
  );
  protected readonly total = computed(() => this.encontrados()?.length ?? this.vitrine?.total);
  protected readonly facetas = computed(() => {
    const catalogo = this.dados.catalogo();
    return catalogo ? facetas(catalogo, this.filtros()) : this.vitrine?.facetas;
  });
  protected readonly marcasDaVitrine = this.vitrine?.marcas ?? {};
  protected readonly estado = computed(() =>
    this.encontrados() || this.vitrine ? 'pronto' : this.dados.estado(),
  );

  protected readonly filtrosAtivos = computed(() => contarFiltros(this.filtros()));
  protected readonly temMais = computed(() => (this.total() ?? 0) > this.produtos().length);
  protected readonly podeLimpar = computed(
    () => this.filtrosAtivos() > 0 || !!this.filtros().busca,
  );
  protected readonly titulo = computed(() => {
    const f = this.filtros();
    if (f.busca) return TEXTO.resultados(f.busca);
    if (f.categorias.length === 1) {
      const categoria = this.facetas()?.categorias.find((c) => c.id === f.categorias[0]);
      if (categoria) return categoria.nome;
    }
    if (f.promocao && this.filtrosAtivos() === 1) return TEXTO.emPromocao;
    return TEXTO.todosProdutos;
  });

  constructor() {
    if (isPlatformServer(inject(PLATFORM_ID))) {
      const transferState = inject(TransferState);
      effect(() => {
        const facetas = this.facetas();
        const total = this.total();
        if (!facetas || total === undefined) return;
        const marcas = this.dados.marcas();
        const produtos = this.produtos();
        transferState.set(CHAVE_VITRINE, {
          produtos,
          total,
          facetas,
          marcas: Object.fromEntries(
            produtos.flatMap((p) => (p.marcaId ? [[p.marcaId, marcas.get(p.marcaId)]] : [])),
          ),
        });
      });
    }

    toObservable(this.rascunho)
      .pipe(
        debounceTime(ESPERA_BUSCA),
        map((texto) => texto.trim()),
        takeUntilDestroyed(),
      )
      .subscribe((busca) => {
        if (busca !== this.filtros().busca) this.filtros.update((f) => ({ ...f, busca }));
      });

    // Os filtros da URL só entram depois da hidratação, para bater com o HTML pré-renderizado.
    afterNextRender(() => {
      this.lerUrl();
      this.urlLida.set(true);
    });

    // Um link para a própria loja (o "Loja" do topo, por exemplo) aplica os filtros dele.
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        filter(() => untracked(this.urlLida)),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.lerUrl());

    // Guarda filtros e ordem na URL, para compartilhar e para o botão voltar.
    effect(() => {
      const query = queryDaLista(this.filtros(), this.ordem());
      if (this.urlLida()) this.location.replaceState('/loja', query);
    });

    // Ao mudar os filtros com os produtos rolados para fora da tela, volta ao topo deles.
    effect(() => {
      this.filtros();
      this.ordem();
      if (!untracked(this.urlLida)) return;
      const resultados = this.resultados().nativeElement;
      if (resultados.getBoundingClientRect().top < 0) {
        resultados.scrollIntoView({
          block: 'start',
          behavior: prefereMenosMovimento() ? 'auto' : 'smooth',
        });
      }
    });
  }

  protected mudarFiltros(filtros: Filtros) {
    this.filtros.set(filtros);
    this.rascunho.set(filtros.busca);
  }

  protected limparFiltros() {
    this.mudarFiltros({ ...FILTROS_VAZIOS, busca: this.filtros().busca });
  }

  protected limparTudo() {
    this.mudarFiltros(FILTROS_VAZIOS);
  }

  private lerUrl() {
    const { filtros, ordem } = lerDaUrl(window.location.search);
    this.mudarFiltros(filtros);
    this.ordem.set(ordem);
  }
}
