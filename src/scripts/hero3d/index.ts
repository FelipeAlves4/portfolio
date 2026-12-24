import { shouldRun3D } from './gate';

const hasWebGL = () => {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
};

export function initHero3D(): void {
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  if (!stage) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const wide = window.matchMedia('(min-width: 1024px)');
  let cleanup: (() => void) | undefined;
  let generation = 0;

  const sync = async () => {
    const mine = ++generation;
    cleanup?.();
    cleanup = undefined;
    if (!shouldRun3D({ width: window.innerWidth, finePointer: fine.matches, reducedMotion: reduced.matches, webgl: hasWebGL() })) return;
    try {
      const { mountHeroScene } = await import('./scene');
      if (mine !== generation) return;
      const urls = [...stage.querySelectorAll('img')].map((img) => img.currentSrc || img.src);
      cleanup = mountHeroScene(stage, urls);
    } catch {
      // Falhou o download ou o WebGL: a imagem parada continua.
    }
  };

  const start = () => ('requestIdleCallback' in window ? requestIdleCallback(sync) : setTimeout(sync, 200));
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
  [reduced, fine, wide].forEach((query) => query.addEventListener('change', sync));

  // Libera a GPU ao sair e remonta se a página voltar do cache do navegador.
  window.addEventListener('pagehide', () => { generation++; cleanup?.(); cleanup = undefined; });
  window.addEventListener('pageshow', (event) => { if (event.persisted) sync(); });
}
