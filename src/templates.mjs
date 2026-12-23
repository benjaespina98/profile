// HTML templates. Pure functions of (language) so the output is reproducible and committed.
import { CV, EMAIL, LANGS, NAME, ROLE, SITE, SOCIAL, TECH, TEXT } from './content.mjs';
import { PROJECTS } from './projects.mjs';

const OG_VERSION = 8;

/** @param {unknown} value */
const esc = value =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** External link: always a new tab with no opener and no referrer. */
const ext = (href, label, attrs = '') =>
  `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer"${attrs}>${label}</a>`;

/** Footer line with the brand name linking to its Instagram. */
const brandLine = lang => TEXT[lang].footer.brand.replace('200ok.dev', ext(SOCIAL.instagram, '200ok.dev'));

const path = (lang, page) => (page === 'links' ? `/${lang}/links` : `/${lang}`);
const other = lang => (lang === 'es' ? 'en' : 'es');

const ICONS = `  <link rel="icon" href="/assets/favicon.ico" sizes="any" />
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon-16x16.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
  <link rel="manifest" href="/assets/site.webmanifest" />`;

const STYLES = `  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/archivo-latin-wdth-normal.woff2" crossorigin />
  <link rel="stylesheet" href="/styles.css" />`;

function head({ lang, page, title, description, structuredData = '', extra = '' }) {
  const t = TEXT[lang];
  const url = SITE + path(lang, page);
  const image = `${SITE}/assets/og-${lang}.png?v=${OG_VERSION}`;
  const root = SITE + (page === 'links' ? '/links' : '/');
  return `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="author" content="${NAME}" />
  <meta name="color-scheme" content="dark" />
  <meta name="theme-color" content="#0b0e14" />

  <link rel="canonical" href="${url}" />
${LANGS.map(l => `  <link rel="alternate" hreflang="${l}" href="${SITE + path(l, page)}" />`).join('\n')}
  <link rel="alternate" hreflang="x-default" href="${root}" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${NAME}" />
  <meta property="og:locale" content="${t.locale}" />
  <meta property="og:locale:alternate" content="${TEXT[other(lang)].locale}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${image}" />
  <meta property="og:image:alt" content="${esc(t.ogAlt)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${image}" />
  <meta name="twitter:image:alt" content="${esc(t.ogAlt)}" />

${ICONS}
${STYLES}${extra}
  ${structuredData}
</head>`;
}

function structuredData(lang) {
  const t = TEXT[lang];
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: NAME, inLanguage: [...LANGS] },
      {
        '@type': 'Person',
        '@id': `${SITE}/#person`,
        name: NAME,
        url: `${SITE}/`,
        jobTitle: ROLE,
        email: `mailto:${EMAIL}`,
        description: t.description,
        address: { '@type': 'PostalAddress', addressCountry: 'AR' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Tecnológica Nacional (UTN)' },
        knowsAbout: TECH,
        sameAs: [SOCIAL.linkedin, SOCIAL.github],
      },
    ],
  };
  return `\n  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

const languageLink = (lang, page) => {
  const to = other(lang);
  return `<a class="lang-link" href="${path(to, page)}" hreflang="${to}" lang="${to}" data-set-lang="${to}">${to.toUpperCase()}</a>`;
};

const analytics = `  <!-- Vercel Web Analytics -->
  <script defer src="/_vercel/insights/script.js"></script>`;

// Line icons: Lucide (ISC licence).
const ICON_PATHS = {
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6.5L2 7"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
};
const icon = name =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]}</svg>`;

/** One row of a list of links: image, title and detail. Used by the contact section and /links. */
const entry = (image, title, detail) =>
  `${image}<span class="entry-text"><strong>${esc(title)}</strong>${detail ? `<span>${esc(detail)}</span>` : ''}</span>`;

/** Ways to get in touch. Instagram is always the one of 200ok.dev. */
function channels(lang) {
  const t = TEXT[lang].contact;
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}`;
  const copy = `<button class="copy-email" type="button" aria-label="${t.copyLabel}" data-email="${EMAIL}" data-copied="${t.copied}" data-failed="${t.copyFailed}"><span aria-live="polite">${t.copy}</span></button>`;
  return `<ul class="entries channels">
          <li><a href="${mailto}">${entry(icon('mail'), 'Email', EMAIL).replace('@', '<wbr>@')}</a>${copy}</li>
          <li>${ext(SOCIAL.linkedin, entry(icon('linkedin'), 'LinkedIn', 'benjamin-espina'))}</li>
          <li>${ext(SOCIAL.instagram, entry(icon('instagram'), 'Instagram', '@200ok.dev'))}</li>
          <li>${ext(SOCIAL.github, entry(icon('github'), 'GitHub', 'benjaespina98'))}</li>
        </ul>`;
}

/** Same layout for every project: text, then the desktop and phone screens at the same height. */
function projectArticle(project, lang, index) {
  const { id, name, stack, url, code } = project;
  const own = project[lang];
  const t = TEXT[lang].work;
  const loading = index === 0 ? '' : ' loading="lazy"';
  const link = (href, text, style) => ext(href, text, ` class="${style}" aria-label="${esc(`${text}: ${name}`)}"`);
  const image = (kind, small, large, sizes, width, height, where) =>
    `<img src="/assets/projects/${id}/${kind}-${small}.webp" srcset="/assets/projects/${id}/${kind}-${small}.webp ${small}w, /assets/projects/${id}/${kind}-${large}.webp ${large}w"
                sizes="${sizes}" width="${width}" height="${height}" alt="${esc(`${name} ${where}`)}"${loading} decoding="async" />`;
  return `      <article class="project container" id="${id}" aria-labelledby="${id}-title">
        <div class="project-text">
          <p class="kicker">${esc(own.kicker)}</p>
          <h3 id="${id}-title">${esc(name)}</h3>
${own.text.map(text => `          <p>${esc(text)}</p>`).join('\n')}
          <p class="stack">${stack.map(esc).join(' · ')}</p>
          <p class="actions">
            ${link(url, t.open, 'button')}${code ? `\n            ${link(code, t.code, 'link')}` : ''}
          </p>
        </div>
        <div class="screens">
          <div class="browser">
            <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></div>
            ${image('desktop', 960, 1920, '(min-width: 1240px) 520px, (min-width: 900px) 44vw, 72vw', 1280, 800, t.desktop)}
          </div>
          <div class="phone">
            ${image('phone', 390, 780, '(min-width: 900px) 170px, (min-width: 600px) 22vw, 240px', 390, 844, t.phone)}
          </div>
        </div>
      </article>`;
}

const rows = list => list.map(([role, org, when, text]) => `          <li>
            <p class="row-head"><strong>${role}</strong><span>${when}</span></p>
            <p>${org}</p>${text ? `\n            <p class="row-text">${esc(text)}</p>` : ''}
          </li>`).join('\n');

export function homePage(lang) {
  const t = TEXT[lang];
  const nav = Object.entries(t.nav).map(([id, label]) => `<a href="#${id}">${label}</a>`).join('\n        ');

  return `<!DOCTYPE html>
<html lang="${lang}">

${head({ lang, page: 'home', title: t.title, description: t.description, structuredData: structuredData(lang) })}

<body>
  <a class="skip-link" href="#main">${t.skip}</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="#top" aria-label="${esc(t.toTop)}">${NAME}</a>
      <nav class="nav-links" aria-label="${t.mainNav}">
        ${nav}
      </nav>
      ${languageLink(lang, 'home')}
    </div>
  </header>

  <main id="main">
    <section class="hero container" id="top">
      <h1>${NAME}</h1>
      <p class="role">${esc(t.hero.role)}</p>
      <div class="summary" id="about">
        <p class="tagline">${esc(t.hero.title)}</p>
        <p>${esc(t.hero.text)}</p>
      </div>
      <p class="actions">
        <a class="button" href="#contact">${t.nav.contact}</a>
        <a class="link" href="${CV[lang]}" download hreflang="${lang}">${t.contact.cv}</a>
      </p>
    </section>

    <section id="work" aria-labelledby="work-title">
      <h2 class="container" id="work-title">${t.work.title}</h2>
${PROJECTS.map((project, i) => projectArticle(project, lang, i)).join('\n\n')}
    </section>

    <section class="container block" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">${t.experience.title}</h2>
      <ul class="rows">
${rows(t.experience.rows)}
      </ul>
    </section>

    <section class="container block" aria-labelledby="education-title">
      <h2 id="education-title">${t.education.title}</h2>
      <ul class="rows">
${rows(t.education.rows)}
      </ul>
    </section>

    <section class="container block" aria-labelledby="skills-title">
      <h2 id="skills-title">${t.skills.title}</h2>
      <dl>
${t.skills.rows.map(([name, list]) => `        <div><dt>${name}</dt><dd>${list}</dd></div>`).join('\n')}
      </dl>
    </section>

    <section class="container block" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">${t.contact.title}</h2>
      <div id="services">
        <p class="contact-lead">${esc(t.contact.lead)}</p>
        <p>${esc(t.contact.text)}</p>
        ${channels(lang)}
        <p class="actions"><a class="button" href="${CV[lang]}" download hreflang="${lang}">${t.contact.cv}</a></p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>© 2026 ${NAME}</p>
      <p>${brandLine(lang)}</p>
      <p><a href="${path(lang, 'links')}">${t.footer.links}</a></p>
    </div>
  </footer>

  <script type="module" src="/js/main.js"></script>
${analytics}
</body>

</html>
`;
}

export function linksPage(lang) {
  const t = TEXT[lang];
  const l = t.links;
  const cvs = lang === 'es' ? [['es', t.contact.cvEs], ['en', t.contact.cvEn]] : [['en', t.contact.cvEn], ['es', t.contact.cvEs]];

  return `<!DOCTYPE html>
<html lang="${lang}">

${head({ lang, page: 'links', title: l.title, description: l.description, extra: '\n  <link rel="stylesheet" href="/links/links.css" />' })}

<body>
  <a class="skip-link" href="#main">${t.skip}</a>
  <main class="links-wrap" id="main">
    <div class="links-top">
      ${languageLink(lang, 'links')}
    </div>

    <header class="links-header">
      <img src="/assets/favicon.svg" width="72" height="72" alt="" />
      <h1>${NAME}</h1>
      <p>${esc(t.hero.role)}</p>
      <a class="button" href="${path(lang, 'home')}">${l.portfolio}</a>
    </header>

    <section aria-labelledby="projects-title">
      <h2 id="projects-title">${l.projects}</h2>
      <ul class="entries">
${PROJECTS.map(p => `        <li>${ext(p.url, entry(`<img class="app-icon" src="/assets/projects/${p.id}/icon.webp" width="96" height="96" alt="" />`, p.name, p[lang].kicker))}</li>`).join('\n')}
      </ul>
    </section>

    <section aria-labelledby="contact-title">
      <h2 id="contact-title">${l.contact}</h2>
      ${channels(lang)}
    </section>

    <section aria-labelledby="cv-title">
      <h2 id="cv-title">${l.cv}</h2>
      <ul class="entries">
${cvs.map(([code, label]) => `        <li><a href="${CV[code]}" download hreflang="${code}">${entry(icon('file'), label, 'PDF')}</a></li>`).join('\n')}
      </ul>
    </section>

    <footer class="links-footer">
      <p>${brandLine(lang)}</p>
    </footer>
  </main>

  <script type="module" src="/js/main.js"></script>
${analytics}
</body>

</html>
`;
}

/** Served by Vercel for unknown addresses. The language is unknown there, so it answers in both. */
export function notFoundPage() {
  return `<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>404 | ${NAME}</title>
  <meta name="robots" content="noindex" />
  <meta name="color-scheme" content="dark" />
  <meta name="theme-color" content="#0b0e14" />

${ICONS}

${STYLES}
</head>

<body>
  <header class="site-header">
    <div class="container header-inner"><a class="brand" href="/">${NAME}</a></div>
  </header>
  <main class="container not-found">
${LANGS.map((lang, i) => `    <section lang="${lang}">
      <${i ? 'h2' : 'h1'}>${TEXT[lang].notFound.title}</${i ? 'h2' : 'h1'}>
      <p>${TEXT[lang].notFound.text}</p>
      <p class="actions"><a class="button" href="${path(lang, 'home')}">${TEXT[lang].notFound.home}</a></p>
    </section>`).join('\n')}
  </main>
</body>

</html>
`;
}

export function sitemap(lastmod) {
  const entries = ['home', 'links'].flatMap(page =>
    LANGS.map(
      lang => `  <url>
    <loc>${SITE + path(lang, page)}</loc>
    <lastmod>${lastmod}</lastmod>
${LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE + path(l, page)}" />`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE + (page === 'links' ? '/links' : '/')}" />
  </url>`,
    ),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}
