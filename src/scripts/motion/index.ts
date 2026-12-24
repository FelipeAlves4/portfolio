import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { motionMode, PINNED_MIN_HEIGHT, PINNED_MIN_WIDTH } from './mode';

/** A vitrine que cruza o meio da tela empresta a cor dela à página. Vale em todos os modos. */
function followProjectColors() {
  const active = new Set<HTMLElement>();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) active.add(target as HTMLElement);
      else active.delete(target as HTMLElement);
    }
    const [item] = active;
    if (item) {
      document.body.style.setProperty('--bg', item.dataset.bg!);
      document.body.style.setProperty('--accent', item.dataset.accent!);
    } else {
      document.body.style.removeProperty('--bg');
      document.body.style.removeProperty('--accent');
    }
  }, { rootMargin: '-50% 0px -49% 0px' });
  document.querySelectorAll('[data-showcase]').forEach((item) => observer.observe(item));
}

export function initMotion(): void {
  followProjectColors();
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const size = `(min-width: ${PINNED_MIN_WIDTH}px) and (min-height: ${PINNED_MIN_HEIGHT}px)`;
  // matchMedia desfaz tudo e recria quando a tela ou a preferência mudam.
  gsap.matchMedia().add({ any: '(min-width: 1px)', large: size, reduced: '(prefers-reduced-motion: reduce)' }, (context) => {
    const mode = motionMode({ width: window.innerWidth, height: window.innerHeight, reducedMotion: context.conditions!.reduced });
    if (mode === 'none') return;

    let title: SplitText | undefined;
    document.fonts.ready.then(() => context.add(() => {
      if (window.scrollY > 100) return;
      title = SplitText.create('[data-hero-title]', { type: 'lines', mask: 'lines' });
      gsap.from(title.lines, { yPercent: 110, duration: 0.6, stagger: 0.08, ease: 'power3.out', onComplete: () => title?.revert() });
    }));

    gsap.utils.toArray<HTMLElement>('[data-showcase]').forEach((item) => {
      const screen = item.querySelector('[data-showcase-screen]');
      const copy = item.querySelector('[data-showcase-copy]');
      if (mode === 'pinned') {
        gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 85%', end: 'top top', scrub: 0.5 } })
          .from(screen, { y: 140, scale: 0.86, rotateX: 14, transformPerspective: 1200, ease: 'none' }, 0)
          .from(copy, { x: -60, opacity: 0, ease: 'none' }, 0);
        ScrollTrigger.create({ trigger: item, start: 'top top', end: '+=50%', pin: true });
      } else {
        gsap.from([screen, copy], { y: 32, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 85%', once: true } });
      }
    });

    gsap.utils.toArray<HTMLElement>('[data-enter]').forEach((element) => {
      gsap.from(element, { y: 24, opacity: 0, duration: 0.5, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: element, start: 'top 90%', once: true } });
    });

    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => title?.revert();
  });

  // O navegador pula para a âncora antes de existirem os espaços das seções fixadas.
  if (location.hash) {
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
      document.querySelector(location.hash)?.scrollIntoView();
    }, { once: true });
  }
}
