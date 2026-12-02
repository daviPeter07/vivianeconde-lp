<p align="center">
  <img src="public/logo.svg" width="140" alt="Espaço da Vivi" />
</p>

<h1 align="center">Espaço da Vivi</h1>

<p align="center">
  Site do Espaço da Vivi, loja de cosméticos de Viviane Conde em Manaus.
</p>

## Funcionalidades

- **Páginas:** início, loja, sobre, dúvidas e contato.
- **Loja:** catálogo da loja da Vivi no Estoque Próprio, com busca (sem diferenciar acentos), filtros por categoria, marca, preço, promoção e estoque, ordenação e página de cada produto. Os filtros ficam na URL.
- **Carrinho:** até 20 produtos, respeita o estoque, confere os preços com o catálogo ao abrir e envia o pedido numa única mensagem pelo WhatsApp. "Comprar agora" vai direto para o WhatsApp.
- **Contato:** formulário que abre o WhatsApp com a mensagem pronta.
- **SEO:** páginas pré-renderizadas (inclusive cada produto), `sitemap.xml`, `robots.txt`, `llms.txt` e imagem de compartilhamento.

## Catálogo

O catálogo fica em `catalogo/produtos.json`. Para atualizar com o que está na loja do Estoque Próprio:

```bash
pnpm sincronizar
```

O script lê só as páginas públicas da loja, uma por segundo, e abre de novo apenas os produtos novos ou alterados.

Isso também roda sozinho todo dia, às 12h e às 18h de Manaus (`.github/workflows/atualizar-catalogo.yml`): se algo mudou na loja, o GitHub faz o commit do catálogo novo e a Vercel publica o site. Para atualizar na hora, rode o workflow "Atualizar catálogo" na aba Actions do repositório.

## Tecnologias

Angular 22 (standalone, signals, pré-renderização estática), Tailwind CSS 4, ESLint e Prettier.

## Rodando localmente

```bash
pnpm install
pnpm dev
pnpm build
pnpm check
```

---

<p align="center">
  Desenvolvido por
  <a href="https://syncforge-business.vercel.app/"><img src="docs/syncforge.svg" height="14" alt="" /> <b>SyncForge</b></a>
</p>
