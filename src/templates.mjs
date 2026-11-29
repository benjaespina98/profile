// HTML templates. Pure functions of (language) so the output is reproducible and committed.
import { CV, EMAIL, LANGS, NAME, PROJECTS, SITE, SOCIAL, TECH, TEXT } from './content.mjs';

const OG_VERSION = 1;

/** @param {unknown} value */
const esc = value =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** External link: always a new tab with no opener and no referrer. */
const ext = (href, label, attrs = '') =>
  `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer"${attrs}>${label}</a>`;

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
  <!-- Reveal and the collapsible menu are opt-in, so everything stays visible without JS -->
  <script>document.documentElement.classList.add('js');</script>${structuredData}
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
        image: `${SITE}/assets/Profile.jpg`,
        jobTitle: t.jobTitle,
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
  return `<a class="lang-link" href="${path(to, page)}" hreflang="${to}" lang="${to}" data-set-lang="${to}">${TEXT[lang].otherLanguage}</a>`;
};

const analytics = `  <!-- Vercel Web Analytics -->
  <script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
  <script defer src="/_vercel/insights/script.js"></script>`;

function media(project, lang, index) {
  if (!project.image) return '<div class="media media--empty" aria-hidden="true"></div>';
  const img = `<img src="/assets/${project.image}-1200.webp"
            srcset="/assets/${project.image}-600.webp 600w, /assets/${project.image}-1200.webp 1200w"
            sizes="(min-width: 1200px) 1104px, 90vw" width="1200" height="630"
            alt="${esc(TEXT[lang].projects[project.id].alt)}"${index > 1 ? ' loading="lazy"' : ''} decoding="async" />`;
  return `<div class="media">
          ${img}
        </div>`;
}

function projectArticle(project, lang, index) {
  const t = TEXT[lang];
  const p = t.projects[project.id];
  const links = [
    project.url && ext(project.url, `${t.work.open} ${esc(project.name)}`),
    project.code && ext(project.code, t.work.code, ` aria-label="${esc(`${t.work.code}: ${project.name}`)}"`),
  ].filter(Boolean);
  return `      <article class="project fade-in" id="${project.id}" aria-labelledby="${project.id}-title">
        ${media(project, lang, index)}
        <header class="project-head">
          <h3 id="${project.id}-title">${esc(project.name)}</h3>
          <p>${esc(p.tagline)}</p>
        </header>
        <dl class="project-facts">
${['context', 'solution', 'detail']
  .map(key => `          <div><dt>${t.work.labels[key]}</dt><dd>${esc(p[key])}</dd></div>`)
  .join('\n')}
        </dl>${links.length ? `\n        <p class="project-links">${links.join(' ')}</p>` : ''}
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
      <nav class="nav-links" id="mainNav" aria-label="${t.mainNav}">
        ${nav}
      </nav>
      <div class="header-actions">
        ${languageLink(lang, 'home')}
        <button class="nav-toggle" id="navToggle" type="button" aria-expanded="false" aria-controls="mainNav">${t.menu}</button>
      </div>
    </div>
  </header>

  <main id="main">
    <section class="hero container" id="top">
      <h1>${esc(t.hero.title)}</h1>
      <p>${esc(t.hero.lead)}</p>
    </section>

    <section id="work" class="section container" aria-labelledby="work-title">
      <header class="section-head">
        <h2 id="work-title">${t.work.title}</h2>
        <p>${esc(t.work.lead)}</p>
      </header>

${PROJECTS.map((project, i) => projectArticle(project, lang, i)).join('\n\n')}
    </section>

    <section id="services" class="section container" aria-labelledby="services-title">
      <h2 id="services-title" class="section-head">${t.capabilities.title}</h2>
      <ul class="capabilities fade-in">
${t.capabilities.items.map(([name, line]) => `        <li><h3>${name}</h3><p>${line}</p></li>`).join('\n')}
      </ul>
    </section>

    <section id="experience" class="section container" aria-labelledby="experience-title">
      <h2 id="experience-title" class="section-head">${t.experience.title}</h2>
${t.experience.jobs
  .map(
    job => `      <article class="row fade-in">
        <p class="row-label">${job.when}</p>
        <div>
          <h3>${job.role}</h3>
          <p class="row-org">${job.org}</p>
          <ul>
${job.points.map(point => `            <li>${esc(point)}</li>`).join('\n')}
          </ul>
        </div>
      </article>`,
  )
  .join('\n')}
      <div class="row fade-in">
        <p class="row-label">${t.experience.education}</p>
        <div>
${t.experience.studies.map(([title, detail]) => `          <h3>${title}</h3>\n          <p class="row-org">${detail}</p>`).join('\n')}
        </div>
      </div>
    </section>

    <section id="about" class="section container about" aria-labelledby="about-title">
      <picture class="about-photo fade-in">
        <source srcset="/assets/Profile.webp" type="image/webp" />
        <img src="/assets/Profile.jpg" alt="${esc(t.about.photo)}" width="440" height="440" loading="lazy" decoding="async" />
      </picture>
      <div class="fade-in">
        <h2 id="about-title">${t.about.title}</h2>
        <p class="about-text">${esc(t.about.text)}</p>
        <h3 class="about-tech-title">${t.about.tech}</h3>
        <p>${TECH.join(', ')}</p>
      </div>
    </section>

    <section id="contact" class="section container contact" aria-labelledby="contact-title">
      <h2 id="contact-title">${t.contact.title}</h2>
      <p>${t.contact.lead}</p>
      <p class="contact-email"><a href="${mailto}">${EMAIL}</a></p>
      <button class="text-button btn-copy-email" type="button" data-email="${EMAIL}" data-copied="${t.contact.copied}">${t.contact.copy}</button>
      <ul class="contact-links">
        <li><a href="${CV.es}" download hreflang="es">${t.contact.cvEs}</a></li>
        <li><a href="${CV.en}" download hreflang="en">${t.contact.cvEn}</a></li>
        <li>${ext(SOCIAL.linkedin, 'LinkedIn')}</li>
        <li>${ext(SOCIAL.github, 'GitHub')}</li>
      </ul>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>© 2026 ${NAME}. ${t.footer.brand}</p>
      <p><a href="${path(lang, 'links')}">${t.footer.links}</a></p>
    </div>
  </footer>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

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
      <img src="/assets/Profile-192.webp" alt="${esc(t.about.photo)}" width="96" height="96" />
      <h1>${NAME}</h1>
      <p>${l.role}</p>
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
${PROJECTS.filter(p => p.url).map(p => `        <li>${ext(p.url, item(p.name, t.projects[p.id].tagline))}</li>`).join('\n')}
      </ul>
    </section>

    <section aria-labelledby="contact-title">
      <h2 id="contact-title">${l.contact}</h2>
      <ul class="links-list">
        <li><a href="mailto:${EMAIL}">${item('Email', EMAIL)}</a></li>
        <li><button class="text-button btn-copy-email" type="button" data-email="${EMAIL}" data-copied="${t.contact.copied}">${t.contact.copy}</button></li>
        <li>${ext(SOCIAL.linkedin, item('LinkedIn'))}</li>
        <li>${ext(SOCIAL.github, item('GitHub'))}</li>
        <li>${ext(SOCIAL.instagram, item('Instagram', '@benjaespina_'))}</li>
      </ul>
    </section>

    <footer class="links-footer">
      <p>${t.footer.brand}</p>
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
