const header = document.querySelector<HTMLElement>('[data-header]');
const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const navigation = document.querySelector<HTMLElement>('[data-nav]');
const menuIcon = document.querySelector<HTMLElement>('[data-menu-icon]');
const closeIcon = document.querySelector<HTMLElement>('[data-close-icon]');
const scrollProgress = document.querySelector<HTMLElement>('[data-scroll-progress]');

const closeMenu = () => {
  document.body.classList.remove('menu-open');
  button?.setAttribute('aria-expanded', 'false');
  navigation?.classList.remove('is-open');
  menuIcon?.removeAttribute('hidden');
  closeIcon?.setAttribute('hidden', '');
};

button?.addEventListener('click', () => {
  const willOpen = !navigation?.classList.contains('is-open');
  navigation?.classList.toggle('is-open', willOpen);
  document.body.classList.toggle('menu-open', willOpen);
  button.setAttribute('aria-expanded', String(willOpen));
  menuIcon?.toggleAttribute('hidden', willOpen);
  closeIcon?.toggleAttribute('hidden', !willOpen);
});

navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
window.addEventListener('resize', () => { if (window.innerWidth > 840) closeMenu(); });

/* Header state + reading progress */
let scrollTicking = false;
const updateScrollState = () => {
  const scrollY = window.scrollY;
  header?.classList.toggle('is-scrolled', scrollY > 10);

  if (scrollProgress) {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max((scrollY / maxScroll) * 100, 0), 100);
    scrollProgress.style.setProperty('--scroll-progress', `${progress}%`);
  }

  scrollTicking = false;
};

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollState);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollState();

/* Active navigation follows the section currently on screen. */
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a[href^="#"]'));
const sectionMap = navLinks
  .map((link) => {
    const href = link.getAttribute('href');
    if (!href) return null;
    const section = document.querySelector<HTMLElement>(href);
    return section ? { link, section } : null;
  })
  .filter((item): item is { link: HTMLAnchorElement; section: HTMLElement } => item !== null);

if (sectionMap.length > 0) {
  const setActiveLink = (activeLink: HTMLAnchorElement) => {
    navLinks.forEach((link) => link.classList.toggle('is-active', link === activeLink));
  };

  const navObserver = new IntersectionObserver((entries) => {
    const visibleEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visibleEntry) return;
    const match = sectionMap.find(({ section }) => section === visibleEntry.target);
    if (match) setActiveLink(match.link);
  }, { rootMargin: '-25% 0px -58% 0px', threshold: [0.01, 0.12, 0.35] });

  sectionMap.forEach(({ section }) => navObserver.observe(section));
  setActiveLink(sectionMap[0].link);
}

import { initMotion } from './motion';

initMotion();
import { initHero3D } from './hero3d';

initHero3D();
