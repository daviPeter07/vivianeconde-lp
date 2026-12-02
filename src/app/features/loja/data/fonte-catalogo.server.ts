import { Injectable } from '@angular/core';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { FonteCatalogo } from './fonte-catalogo';
import { Catalogo, DetalheProduto } from './modelos';

/** Os mesmos arquivos que o navegador lê, gerados por scripts/gerar-catalogo.mjs. */
const PASTA = join(process.cwd(), 'public/catalogo');

let lista: Promise<Catalogo> | undefined;

async function lerJson<T>(arquivo: string): Promise<T> {
  return JSON.parse(await readFile(join(PASTA, arquivo), 'utf8')) as T;
}

/**
 * Na pré-renderização não há servidor para buscar os arquivos: lê do disco.
 * A lista é lida uma vez por processo; a descrição, só do produto da página.
 */
@Injectable()
export class FonteCatalogoArquivo extends FonteCatalogo {
  override lista() {
    return (lista ??= lerJson<Catalogo>('lista.json'));
  }

  override detalhe(id: number) {
    return lerJson<DetalheProduto>(`produto/${id}.json`).catch(() => null);
  }
}
