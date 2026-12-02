// Gera os arquivos que o navegador (e a pré-renderização) lê, a partir de catalogo/produtos.json:
//   public/catalogo/lista.json          categorias, marcas e a lista de produtos
//   public/catalogo/produto/<id>.json   descrição e fotos de cada produto
// Roda sozinho antes do `pnpm dev` e do `pnpm build`. Só regrava o que mudou, para não
// disparar o recarregamento do `ng serve` com milhares de arquivos de uma vez.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const { categorias, marcas, produtos, detalhes } = JSON.parse(
  readFileSync('catalogo/produtos.json', 'utf8'),
);
const pasta = 'public/catalogo';
const pastaProdutos = join(pasta, 'produto');
mkdirSync(pastaProdutos, { recursive: true });

let gravados = 0;
function gravar(arquivo, dados) {
  const texto = JSON.stringify(dados);
  if (existsSync(arquivo) && readFileSync(arquivo, 'utf8') === texto) return;
  writeFileSync(arquivo, texto);
  gravados++;
}

gravar(join(pasta, 'lista.json'), { categorias, marcas, produtos });
for (const [id, { descricao, fotos }] of Object.entries(detalhes)) {
  gravar(join(pastaProdutos, `${id}.json`), { descricao, fotos });
}

// Produto que saiu da loja: o arquivo dele sai também.
let removidos = 0;
for (const arquivo of readdirSync(pastaProdutos)) {
  if (!(arquivo.replace('.json', '') in detalhes)) {
    rmSync(join(pastaProdutos, arquivo));
    removidos++;
  }
}

console.log(
  `Catálogo para o navegador: ${produtos.length} produtos (${gravados} arquivos atualizados, ${removidos} removidos).`,
);
