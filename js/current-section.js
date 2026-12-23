// @ts-check

/** Marks the menu link of the section being read. The menu works the same without it. */
export function initCurrentSection() {
  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = links.map(link => document.getElementById(link.getAttribute('href')?.slice(1) ?? ''));
  if (!links.length) return;

  const update = () => {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const line = innerHeight * 0.4;
    const current = atEnd
      ? links.length - 1
      : sections.filter(section => section && section.getBoundingClientRect().top <= line).length - 1;
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}
