import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { ringPositions } from './positions';

const DEGREES_PER_PIXEL = 0.35;

export function initRing(): void {
  const ring = document.querySelector<HTMLElement>('[data-ring]');
  if (!ring) return;
  gsap.registerPlugin(Draggable, InertiaPlugin);

  const cards = [...ring.querySelectorAll<HTMLElement>('[data-ring-card]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // O arraste move um elemento solto; a distância vira ângulo do círculo.
  const proxy = document.createElement('div');
  const intro = { rotation: 0 };
  let dragged = 0;

  const paint = () => {
    ringPositions(cards.length, intro.rotation + dragged).forEach(({ x, y, z }, i) => {
      cards[i].style.left = `${x}%`;
      cards[i].style.top = `${y}%`;
      cards[i].style.zIndex = String(z);
    });
  };
  const follow = function (this: Draggable) {
    dragged = this.x * DEGREES_PER_PIXEL;
    paint();
  };

  const opening = reduced ? undefined : gsap.to(intro, { rotation: 360, duration: 1.6, ease: 'power3.inOut', onUpdate: paint });

  // type "x" deixa a rolagem vertical do toque continuar com a página.
  Draggable.create(proxy, {
    type: 'x',
    trigger: ring,
    inertia: !reduced,
    minimumMovement: 6,
    dragClickables: true,
    onPress: () => opening?.pause(),
    onDrag: follow,
    onThrowUpdate: follow,
  });
}
