// Gera public/og-image.png (1200×630) a partir de scripts/og-image.html com um Chrome headless.
// Uso: node scripts/og-image.mjs   (ou CHROME=/caminho/do/chrome node scripts/og-image.mjs)
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

function acharChrome() {
  if (process.env.CHROME) return process.env.CHROME;

  const playwright = join(homedir(), '.cache/ms-playwright');
  if (existsSync(playwright)) {
    for (const pasta of readdirSync(playwright).filter((p) =>
      p.startsWith('chromium_headless_shell'),
    )) {
      const binario = join(
        playwright,
        pasta,
        'chrome-headless-shell-linux64/chrome-headless-shell',
      );
      if (existsSync(binario)) return binario;
    }
  }

  for (const nome of ['google-chrome', 'chromium', 'chromium-browser', 'brave-browser']) {
    try {
      return execFileSync('which', [nome]).toString().trim();
    } catch {
      // tenta o próximo
    }
  }
  throw new Error('Chrome não encontrado. Informe o caminho em CHROME=...');
}

const saida = resolve('public/og-image.png');

execFileSync(acharChrome(), [
  '--headless',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1200,630',
  '--virtual-time-budget=3000',
  `--screenshot=${saida}`,
  pathToFileURL(resolve('scripts/og-image.html')).href,
]);

console.log(`Imagem gerada em ${saida}`);
