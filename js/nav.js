// @ts-check
import { required } from './dom.js';

const HEADER_OFFSET = 160;

/** Mobile menu, header hairline and scroll-spy. In-page scrolling is left to CSS. */
export function initNav() {
  const header = required('.site-header', HTMLElement);
  const nav = required('#mainNav', HTMLElement);
  const toggle = required('#navToggle', HTMLButtonElement);
  const sections = /** @type {HTMLElement[]} */ ([...document.querySelectorAll('main > section[id]')]);
  const links = /** @type {HTMLAnchorElement[]} */ ([...nav.querySelectorAll('a[href^="#"]')]);

  /** @param {boolean} open */
  const setMenu = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    setMenu(open);
    // The menu comes before its button in the page, so move focus into it.
    if (open) links[0]?.focus();
  });
  links.forEach(link => link.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', e => {
    if (nav.classList.contains('open') && e.target instanceof Node && !header.contains(e.target)) {
      setMenu(false);
    }
  });

  let ticking = false;

  const update = () => {
    ticking = false;
    header.classList.toggle('scrolled', window.scrollY > 8);

    const current = sections.filter(s => window.scrollY >= s.offsetTop - HEADER_OFFSET).pop();
    links.forEach(link => {
      const active = link.getAttribute('href') === `#${current?.id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}
