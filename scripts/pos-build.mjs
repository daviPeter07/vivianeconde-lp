// Roda depois do `ng build`: gera o 404.html e o sitemap.xml a partir das páginas pré-renderizadas.
import { copyFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

// A CONFIRMAR: domínio do site (o mesmo de empresa.site em src/app/core/empresa.ts)
const SITE = 'https://www.espacodavivi.com.br';
const PASTA = 'dist/vivianeconde-lp/browser';

// Endereço que não existe abre o app no navegador, que mostra a página de não encontrado
copyFileSync(join(PASTA, 'index.csr.html'), join(PASTA, '404.html'));

/** Pastas que têm index.html, cada uma é uma página: '' (início), 'sobre', 'loja/produto/2967148'... */
function paginas(pasta) {
  return readdirSync(pasta, { withFileTypes: true }).flatMap((item) => {
    const caminho = join(pasta, item.name);
    if (item.isDirectory()) return paginas(caminho);
    if (item.name !== 'index.html') return [];
    return [relative(PASTA, pasta).split(sep).join('/')];
  });
}

const enderecos = paginas(PASTA)
  .sort(
    (a, b) =>
      a.split('/').length - b.split('/').length || a.localeCompare(b, 'pt-BR', { numeric: true }),
  )
  .map((pagina) => `  <url><loc>${SITE}/${pagina}</loc></url>`);

writeFileSync(
  join(PASTA, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${enderecos.join('\n')}\n</urlset>\n`,
);

console.log(`404.html e sitemap.xml gerados (${enderecos.length} páginas).`);
