// @ts-check

const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * The language links work without JS. This only remembers the choice (read by the redirect
 * from "/" in vercel.json) and keeps the current section when switching.
 */
export function initLanguage() {
  document.querySelectorAll('a[data-set-lang]').forEach(link => {
    if (!(link instanceof HTMLAnchorElement)) return;
    link.addEventListener('click', () => {
      document.cookie = `lang=${link.dataset.setLang}; Path=/; Max-Age=${ONE_YEAR}; SameSite=Lax`;
      link.hash = location.hash;
    });
  });
}
