// HTML templates. Pure functions of (language) so the output is reproducible and committed.
import { CV, EMAIL, LANGS, NAME, PROJECTS, ROLE, SITE, SOCIAL, TECH, TEXT } from './content.mjs';

const OG_VERSION = 10;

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

function head({ lang, page, title, description, structuredData = '', preload = '' }) {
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
  <meta name="color-scheme" content="light" />
  <meta name="theme-color" content="#fafaf8" />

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

  <link rel="icon" href="/assets/favicon.ico" sizes="any" />
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon-16x16.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
  <link rel="manifest" href="/assets/site.webmanifest" />

  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/source-serif-4-latin-wght-normal.woff2" crossorigin />
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/inter-latin-wght-normal.woff2" crossorigin />${preload}
  <link rel="stylesheet" href="/styles.css" />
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
      {
        '@type': 'Organization',
        '@id': `${SITE}/#studio`,
        name: '200 OK',
        alternateName: '200ok.dev',
        logo: `${SITE}/assets/brand/200ok-mark-256.png`,
        founder: { '@id': `${SITE}/#person` },
        sameAs: [SOCIAL.instagram],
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
  <script type="module" src="/js/analytics.js"></script>
  <script defer src="/_vercel/insights/script.js"></script>`;

function shots(project, lang, first) {
  const t = TEXT[lang];
  const lazy = first ? '' : ' loading="lazy"';
  const large = project.featured ? `, /assets/${project.id}-1920.webp 1920w` : '';
  const sizes = project.featured ? '(min-width: 1080px) 860px, 80vw' : '(min-width: 1080px) 560px, 90vw';
  return `        <div class="shots">
          <div class="browser">
            <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i>${project.domain ? `<span>${project.domain}</span>` : ''}</div>
            <img src="/assets/${project.id}-1280.webp"
              srcset="/assets/${project.id}-600.webp 600w, /assets/${project.id}-1280.webp 1280w${large}"
              sizes="${sizes}" width="1280" height="800"
              alt="${esc(`${project.name} ${t.work.desktop}`)}"${lazy} decoding="async" />
          </div>
          <div class="phone">
            <img src="/assets/${project.id}-phone.webp" width="390" height="844" alt="${esc(`${project.name} ${t.work.phone}`)}"${lazy} decoding="async" />
          </div>
        </div>`;
}

function projectArticle(project, lang, index) {
  const t = TEXT[lang];
  const p = t.projects[project.id];
  const link = (href, text) => ext(href, text, ` aria-label="${esc(`${text}: ${project.name}`)}"`);
  const open = project.domain ? ext(project.url, project.domain) : link(project.url, t.work.open);
  const links = [open, project.code && link(project.code, t.work.code)].filter(Boolean);
  return `      <article class="room${project.featured ? ' room-featured' : ''}" id="${project.id}" aria-labelledby="${project.id}-title">
        <div class="container room-inner">
        <div class="room-text">
          <p class="kicker">${p.kicker}</p>
          <h3 id="${project.id}-title">${esc(project.name)}</h3>
          <p>${esc(p.text)}</p>
          <p class="stack">${project.stack}</p>
          <p class="link-row">${links.join(' ')}</p>
        </div>
${shots(project, lang, index === 0)}
        </div>
      </article>`;
}

export function homePage(lang) {
  const t = TEXT[lang];
  const nav = Object.entries(t.nav).map(([id, label]) => `<a href="#${id}">${label}</a>`).join('\n        ');
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(t.contact.subject)}`;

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
      <p class="kicker" lang="en">${ROLE}</p>
      <h1>${NAME}</h1>
      <p class="statement">${esc(t.hero.tagline)}</p>
      <p class="lead">${esc(t.hero.studio)}<br />${esc(t.hero.offer)}</p>
      ${ext(SOCIAL.instagram, `<img src="/assets/brand/200ok-logo-light.svg" width="126" height="22" alt="${esc(t.hero.brand)}" />`, ' class="studio"')}
    </section>

    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" class="visually-hidden">${t.work.title}</h2>
${PROJECTS.map((project, i) => projectArticle(project, lang, i)).join('\n\n')}
    </section>

    <section id="experience" class="container block" aria-labelledby="experience-title">
      <h2 id="experience-title" class="label">${t.experience.title}</h2>
      <ul>
${t.experience.rows.map(([role, org, when]) => `        <li class="row"><strong>${role}</strong><span>${org}</span><span class="when">${when}</span></li>`).join('\n')}
      </ul>
    </section>

    <section id="contact" class="container block" aria-labelledby="contact-title">
      <h2 id="contact-title" class="label">${t.contact.title}</h2>
      <div id="services">
        <p class="statement" id="about">${esc(t.contact.lead)}</p>
        <p class="link-row"><a href="${mailto}">${EMAIL}</a></p>
        <p class="link-row">
          <a href="${CV[lang]}" download hreflang="${lang}">${t.contact.cv}</a>
          ${ext(SOCIAL.linkedin, 'LinkedIn')}
          ${ext(SOCIAL.github, 'GitHub')}
        </p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>© 2026 ${NAME} · ${brandLine(lang)}</p>
      <p class="link-row"><a href="${path(lang, 'links')}">${t.footer.links}</a></p>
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
  const item = (title, detail) => `<strong>${esc(title)}</strong>${detail ? `<span>${esc(detail)}</span>` : ''}`;

  return `<!DOCTYPE html>
<html lang="${lang}">

${head({ lang, page: 'links', title: l.title, description: l.description, preload: '\n  <link rel="stylesheet" href="/links/links.css" />' })}

<body class="links-page">
  <a class="skip-link" href="#main">${t.skip}</a>
  <main class="links-wrap" id="main">
    <div class="links-top">
      <a href="${path(lang, 'home')}">${l.portfolio}</a>
      ${languageLink(lang, 'links')}
    </div>

    <header class="links-header">
      <h1>${NAME}</h1>
      <p lang="en">${ROLE}</p>
      <p>${esc(t.hero.studio)}</p>
    </header>

    <nav aria-label="${l.main}">
      <ul class="links-list">
        <li><a href="${path(lang, 'home')}">${item(l.portfolio)}</a></li>
${cvs.map(([code, label]) => `        <li><a href="${CV[code]}" download hreflang="${code}">${item(label)}</a></li>`).join('\n')}
      </ul>
    </nav>

    <section aria-labelledby="projects-title">
      <h2 id="projects-title">${l.projects}</h2>
      <ul class="links-list">
${PROJECTS.filter(p => p.url).map(p => `        <li>${ext(p.url, item(p.name, p.domain ?? t.projects[p.id].kicker))}</li>`).join('\n')}
      </ul>
    </section>

    <section aria-labelledby="contact-title">
      <h2 id="contact-title">${l.contact}</h2>
      <ul class="links-list">
        <li><a href="mailto:${EMAIL}">${item('Email', EMAIL)}</a></li>
        <li><button class="text-button btn-copy-email" type="button" data-email="${EMAIL}" data-copied="${t.contact.copied}">${t.contact.copy}</button></li>
        <li>${ext(SOCIAL.linkedin, item('LinkedIn'))}</li>
        <li>${ext(SOCIAL.github, item('GitHub'))}</li>
        <li>${ext(SOCIAL.instagram, item('Instagram', '@200ok.dev'))}</li>
      </ul>
    </section>

    <footer class="links-footer">
      <p>${brandLine(lang)}</p>
    </footer>
  </main>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script type="module" src="/js/links.js"></script>
${analytics}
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
