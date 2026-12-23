// HTML templates. Pure functions of (language) so the output is reproducible and committed.
import { CV, EMAIL, LANGS, NAME, PROJECTS, ROLE, SITE, SOCIAL, TECH, TEXT } from './content.mjs';

const OG_VERSION = 7;

/** @param {unknown} value */
const esc = value =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** External link: always a new tab with no opener and no referrer. */
const ext = (href, label, attrs = '') =>
  `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer"${attrs}>${label}</a>`;

/** Footer line with the brand name linking to its Instagram. */
const brandLine = lang => TEXT[lang].footer.brand.replace('200ok.dev', ext(SOCIAL.brand, '200ok.dev'));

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
  <meta name="theme-color" content="#0c0c0e" />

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

/** Real screens of the app. The first alt describes the browser when there is one, then each phone. */
function screens({ screens: { browser, phones } }, alts, eager) {
  const loading = eager ? '' : ' loading="lazy"';
  const phoneAlts = browser ? alts.slice(1) : alts;
  const desktop = browser && `
          <div class="browser">
            <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></div>
            <img src="/assets/${browser}-960.webp" srcset="/assets/${browser}-960.webp 960w, /assets/${browser}-1920.webp 1920w"
              sizes="(min-width: 1180px) 560px, (min-width: 900px) 48vw, 80vw" width="1280" height="800"
              alt="${esc(alts[0])}"${loading} decoding="async" />
          </div>`;
  const mobile = phones.map((name, i) => `
          <div class="phone">
            <img src="/assets/${name}-390.webp" srcset="/assets/${name}-390.webp 390w, /assets/${name}-780.webp 780w"
              sizes="${browser ? '(min-width: 900px) 140px, (min-width: 600px) 160px, 240px' : '240px'}" width="390" height="844"
              alt="${esc(phoneAlts[i])}"${loading} decoding="async" />
          </div>`);
  return `        <div class="screens ${browser ? 'screens-desktop' : 'screens-phones'}">${desktop || ''}${mobile.join('')}
        </div>`;
}

function projectArticle(project, lang, index) {
  const t = TEXT[lang];
  const p = t.projects[project.id];
  const link = (href, text, style) => ext(href, text, ` class="${style}" aria-label="${esc(`${text}: ${project.name}`)}"`);
  const links = [link(project.url, t.work.open, 'button'), project.code && link(project.code, t.work.code, 'link')].filter(Boolean);
  return `      <article class="project" id="${project.id}" aria-labelledby="${project.id}-title">
        <div class="container project-inner">
          <div class="project-text">
            <h3 id="${project.id}-title">${esc(project.name)}</h3>
${paragraphs(p.text, 12)}
            <p class="stack">${project.stack}</p>
            <p class="actions">${links.join('\n              ')}</p>
          </div>
${screens(project, p.alts, index === 0)}
        </div>
      </article>`;
}

const paragraphs = (list, indent) => list.map(text => `${' '.repeat(indent)}<p>${esc(text)}</p>`).join('\n');

const rows = list => list.map(([role, org, when, text]) => `          <li><strong>${role}</strong><span>${org}</span><span>${when}</span>${text ? `<p>${esc(text)}</p>` : ''}</li>`).join('\n');

const copyButton = t =>
  `<button class="copy-email" type="button" data-email="${EMAIL}" data-copied="${t.contact.copied}" data-failed="${t.contact.copyFailed}"><span aria-live="polite">${t.contact.copy}</span></button>`;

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
      <h1>${esc(t.hero.title)}</h1>
${paragraphs(t.hero.paragraphs, 6)}
      <p class="actions">
        <a class="button" href="#contact">${t.nav.contact}</a>
        <a class="link" href="${CV[lang]}" download hreflang="${lang}">${t.contact.cv}</a>
      </p>
    </section>

    <section id="about" aria-labelledby="about-title">
      <div class="container block">
        <h2 id="about-title">${t.about.title}</h2>
        <div class="about-text">
${paragraphs(t.about.paragraphs, 10)}
          <dl>
${t.about.skills.map(([name, list]) => `            <div><dt>${name}</dt><dd>${list}</dd></div>`).join('\n')}
          </dl>
        </div>
      </div>
    </section>

    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" class="container">${t.work.title}</h2>
${PROJECTS.map((project, i) => projectArticle(project, lang, i)).join('\n\n')}
    </section>

    <section id="experience">
      <div class="container block">
        <h2>${t.experience.title}</h2>
        <ul class="rows">
${rows(t.experience.rows)}
        </ul>
      </div>
      <div class="container block">
        <h2>${t.education.title}</h2>
        <ul class="rows">
${rows(t.education.rows)}
        </ul>
      </div>
    </section>

    <section id="contact" aria-labelledby="contact-title">
      <div class="container block" id="services">
        <h2 id="contact-title">${t.contact.title}</h2>
        <div class="contact">
          <p class="contact-lead">${esc(t.contact.lead)}</p>
          <p>${esc(t.contact.text)}</p>
          <p class="mail"><a href="${mailto}">${EMAIL}</a>${copyButton(t)}</p>
          <p class="actions">
            <a class="button" href="${CV[lang]}" download hreflang="${lang}">${t.contact.cv}</a>
            ${ext(SOCIAL.linkedin, 'LinkedIn', ' class="link"')}
            ${ext(SOCIAL.github, 'GitHub', ' class="link"')}
          </p>
        </div>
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
  const item = (title, detail) => `<strong>${esc(title)}</strong>${detail ? `<span>${esc(detail)}</span>` : ''}`;

  return `<!DOCTYPE html>
<html lang="${lang}">

${head({ lang, page: 'links', title: l.title, description: l.description, extra: '\n  <link rel="stylesheet" href="/links/links.css" />' })}

<body class="links-page">
  <a class="skip-link" href="#main">${t.skip}</a>
  <main class="links-wrap" id="main">
    <div class="links-top">
      ${languageLink(lang, 'links')}
    </div>

    <header class="links-header">
      <h1>${NAME}</h1>
      <p lang="en">${ROLE}</p>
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
${PROJECTS.filter(p => p.url).map(p => `        <li>${ext(p.url, item(p.name, t.projects[p.id].kicker))}</li>`).join('\n')}
      </ul>
    </section>

    <section aria-labelledby="contact-title">
      <h2 id="contact-title">${l.contact}</h2>
      <ul class="links-list">
        <li class="with-copy"><a href="mailto:${EMAIL}">${item('Email', EMAIL)}</a>${copyButton(t)}</li>
        <li>${ext(SOCIAL.linkedin, item('LinkedIn'))}</li>
        <li>${ext(SOCIAL.github, item('GitHub'))}</li>
        <li>${ext(SOCIAL.instagram, item('Instagram', '@benjaespina_'))}</li>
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
  <meta name="theme-color" content="#0c0c0e" />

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
