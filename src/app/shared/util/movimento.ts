/** Respeita a preferência do sistema por menos animação. Só chamar no navegador. */
export function prefereMenosMovimento() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
