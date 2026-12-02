// Atualiza catalogo/produtos.json com o catálogo da loja da Vivi no Estoque Próprio.
// O arquivo tem a lista (`produtos`, o que a vitrine mostra) e, à parte, a descrição e as
// fotos de cada produto (`detalhes`), que só a página do produto carrega.
//
// Lê só as páginas públicas da loja (as mesmas que qualquer visitante abre e que o
// robots.txt libera), uma requisição por segundo. Produto que não mudou desde a última
// sincronização reaproveita a descrição já salva, então só os novos ou alterados abrem.
//
//   node scripts/sincronizar-catalogo.mjs            atualiza o catálogo (todo dia às 12h e 18h,
//                                                    pelo .github/workflows/atualizar-catalogo.yml)
//   node scripts/sincronizar-catalogo.mjs --cache d  guarda (e reaproveita) o HTML baixado em d/

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const LOJA = 'https://espacodaviviconde.estoqueproprio.com.br';
const ARQUIVO = join(dirname(fileURLToPath(import.meta.url)), '../catalogo/produtos.json');
const PAUSA_MS = 1000;
const MAXIMO_PAGINAS = 200;

const indiceCache = process.argv.indexOf('--cache');
const cache = indiceCache > 0 ? process.argv[indiceCache + 1] : null;

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function baixar(caminho, arquivoCache) {
  if (cache && existsSync(join(cache, arquivoCache))) {
    return readFileSync(join(cache, arquivoCache), 'utf8');
  }
  const resposta = await fetch(LOJA + caminho, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; catalogo-espaco-da-vivi)' },
  });
  if (!resposta.ok) throw new Error(`${caminho}: HTTP ${resposta.status}`);
  const html = await resposta.text();
  if (cache) {
    mkdirSync(dirname(join(cache, arquivoCache)), { recursive: true });
    writeFileSync(join(cache, arquivoCache), html);
  }
  await esperar(PAUSA_MS);
  return html;
}

/** A loja é feita em Next.js: os dados da página vêm num payload dentro do HTML. */
function payload(html) {
  const partes = [...html.matchAll(/self\.__next_f\.push\(\[1,"(.*?)"\]\)<\/script>/gs)];
  return partes.map((p) => JSON.parse(`"${p[1]}"`)).join('');
}

/** Lê o objeto JSON que começa em `inicio` (contando chaves fora de strings). */
function objetoEm(texto, inicio) {
  let nivel = 0;
  let emString = false;
  for (let i = inicio; i < texto.length; i++) {
    const c = texto[i];
    if (emString) {
      if (c === '\\') i++;
      else if (c === '"') emString = false;
    } else if (c === '"') emString = true;
    else if (c === '{') nivel++;
    else if (c === '}' && --nivel === 0) return JSON.parse(texto.slice(inicio, i + 1));
  }
  return null;
}

function propriedades(html, chave) {
  const texto = payload(html);
  const inicio = texto.indexOf(`{"${chave}"`);
  return inicio < 0 ? null : objetoEm(texto, inicio);
}

const entidades = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** A descrição vem em HTML: vira texto simples, com quebras de linha e marcadores. */
function htmlParaTexto(html) {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<li[^>]*>/gi, '\n• ')
    .replace(/<\/(p|div|h\d|ul|ol)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (inteira, nome) => {
      if (nome[0] === '#') {
        const codigo = nome[1] === 'x' ? parseInt(nome.slice(2), 16) : Number(nome.slice(1));
        return String.fromCodePoint(codigo);
      }
      return entidades[nome.toLowerCase()] ?? inteira;
    })
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function conferirRobots() {
  const resposta = await fetch(`${LOJA}/robots.txt`);
  const bloqueios = resposta.ok
    ? (await resposta.text())
        .split('\n')
        .filter((linha) => /^disallow:/i.test(linha.trim()))
        .map((linha) => linha.split(':')[1].trim())
    : [];
  for (const caminho of ['/', '/produto/']) {
    if (bloqueios.some((b) => b === '/' || (b && caminho.startsWith(b)))) {
      throw new Error(`O robots.txt da loja bloqueia ${caminho}. Sincronização cancelada.`);
    }
  }
}

async function main() {
  await conferirRobots();
  const anterior = existsSync(ARQUIVO) ? JSON.parse(readFileSync(ARQUIVO, 'utf8')) : null;
  const salvos = new Map((anterior?.produtos ?? []).map((p) => [p.id, p]));

  // 1. A lista, página a página, até uma página não trazer produto novo.
  const lista = [];
  const vistos = new Set();
  let filtros = null;
  for (let pagina = 1; pagina <= MAXIMO_PAGINAS; pagina++) {
    const props = propriedades(
      await baixar(`/?page=${pagina}`, `pages/${pagina}.html`),
      'initialProducts',
    );
    if (!props) throw new Error(`Página ${pagina} sem produtos: a loja mudou de formato?`);
    filtros ??= props.filters;
    const novos = props.initialProducts.filter((p) => !vistos.has(p.id));
    if (!novos.length) break;
    for (const p of novos) {
      vistos.add(p.id);
      lista.push(p);
    }
    process.stdout.write(`\rLista: ${lista.length} produtos`);
  }
  console.log();

  const marcas = (filtros?.brands ?? []).map((m) => ({ id: m.id, nome: m.name }));
  const idDaMarca = new Map(marcas.map((m) => [m.nome, m.id]));

  // 2. A página de cada produto novo ou alterado: marca, descrição e fotos extras.
  const produtos = [];
  const detalhes = {};
  let abertos = 0;
  for (const [n, p] of lista.entries()) {
    const salvo = anterior?.detalhes?.[p.id];
    let detalhe = salvo?.atualizadoEm === p.updated_at ? salvo : null;
    let marcaId = salvos.get(p.id)?.marcaId ?? null;
    if (!detalhe) {
      const html = await baixar(`/produto/${p.id}`, `prod/${p.id}.html`);
      const info = propriedades(html, 'product')?.product ?? {};
      const descricao = /<div class="product-description[^"]*">(.*?)<\/div><\/div><\/div>/s.exec(
        html,
      );
      const fotos = /"images":(\[.*?\]),"fallbackUrl"/.exec(payload(html));
      const extras = fotos
        ? JSON.parse(fotos[1])
            .map((f) => f.url)
            .filter(Boolean)
        : [];
      detalhe = {
        descricao: descricao ? htmlParaTexto(descricao[1]) : '',
        fotos: [...new Set([p.image_url, ...extras].filter(Boolean))],
        atualizadoEm: p.updated_at,
      };
      marcaId = info.brand ? (idDaMarca.get(info.brand) ?? null) : null;
      abertos++;
    }
    const precoOriginal = Number(p.original_price);
    const preco = Number(p.sale_price);
    produtos.push({
      id: p.id,
      nome: p.name.trim(),
      sku: p.sku || null,
      preco,
      precoOriginal: precoOriginal > preco ? precoOriginal : null,
      foto: p.image_url || null,
      categoriaId: p.category_id,
      marcaId,
      estoque: p.limited_to_stock ? Math.max(0, p.quantity_available ?? 0) : null,
      kit: !!p.is_kit,
    });
    detalhes[p.id] = detalhe;
    if (n % 20 === 0) process.stdout.write(`\rProdutos: ${n + 1}/${lista.length}`);
  }
  console.log(`\rProdutos: ${lista.length}/${lista.length} (${abertos} páginas abertas)`);

  const conteudo = {
    categorias: (filtros?.categories ?? []).map((c) => ({ id: c.id, nome: c.name })),
    marcas,
    produtos,
    detalhes,
  };
  // Sem mudança na loja, o arquivo fica como está (nem a data muda), para não gerar commit à toa.
  if (anterior) {
    const { categorias, marcas: marcasAntes, produtos: antes, detalhes: detalhesAntes } = anterior;
    const igual =
      JSON.stringify({
        categorias,
        marcas: marcasAntes,
        produtos: antes,
        detalhes: detalhesAntes,
      }) === JSON.stringify(conteudo);
    if (igual) {
      console.log('Nada mudou na loja desde a última sincronização.');
      return;
    }
  }
  const catalogo = { origem: LOJA, sincronizadoEm: new Date().toISOString(), ...conteudo };
  mkdirSync(dirname(ARQUIVO), { recursive: true });
  writeFileSync(ARQUIVO, JSON.stringify(catalogo, null, 1) + '\n');
  console.log(`Catálogo salvo em catalogo/produtos.json: ${produtos.length} produtos.`);
}

main().catch((erro) => {
  console.error(erro.message ?? erro);
  process.exit(1);
});
