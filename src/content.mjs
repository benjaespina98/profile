// Every visible text of the site, in both languages. `npm run pages` renders it into /es and /en.
// Voice: sober and impersonal. No first person, no long dashes.

export const SITE = 'https://benjaminespina.com';
export const EMAIL = 'benjaespina98@gmail.com';
export const NAME = 'Benjamin Espina';
export const ROLE = 'Software Developer';
export const LANGS = /** @type {const} */ (['es', 'en']);

export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/in/benjamin-espina/',
  github: 'https://github.com/benjaespina98/',
  instagram: 'https://www.instagram.com/200ok.dev/',
};

export const CV = {
  es: '/cv/CV_Benjamin_Espina_FullStack_ES.pdf',
  en: '/cv/CV_Benjamin_Espina_FullStack_EN.pdf',
};

export const TECH = [
  'TypeScript', 'React', 'Angular', 'Next.js', 'Node.js', 'SQL Server',
  'PostgreSQL', 'MongoDB', 'Supabase', 'Vercel', 'Playwright',
];

// Order is the order on the page. `domain`: own domain, shown as the link.
// Screenshots in /assets/shots, AVIF and WebP: {id}-desktop (8:5), {id}-phone (main screen) and {id}-detail (a second one).
export const PROJECTS = [
  {
    id: 'dollartracker', name: 'DollarTracker', stack: 'React · TypeScript · Vite',
    url: 'https://dollartracker.com.ar/', domain: 'dollartracker.com.ar', code: 'https://github.com/benjaespina98/dollartracker',
  },
  {
    id: 'dividimos', name: 'dividimos?', stack: 'Angular · TypeScript',
    url: 'https://dividimos.vercel.app/', code: 'https://github.com/benjaespina98/webdomain',
  },
  { id: 'rincones', name: 'Rincones', stack: 'React · Node.js · MongoDB', url: 'https://rincones.vercel.app' },
];

export const TEXT = {
  es: {
    locale: 'es_AR',
    title: `${NAME} | ${ROLE}`,
    description: 'Desarrollo web, apps y sistemas a medida. Software simple para problemas reales.',
    ogAlt: `${NAME}. Software simple para problemas reales.`,
    skip: 'Saltar al contenido',
    toTop: `${NAME}, volver arriba`,
    mainNav: 'Principal',
    language: 'Idioma',
    nav: { work: 'Proyectos', experience: 'Experiencia', contact: 'Contacto' },
    hero: {
      tagline: 'Software simple para problemas reales.',
      lead: 'Desarrollo web, apps y sistemas a medida, desde el análisis hasta la puesta en producción.',
    },
    work: { title: 'Proyectos', open: 'Ver aplicación', code: 'Código', desktop: 'en computadora', phone: 'en el celular' },
    projects: {
      rincones: {
        kicker: 'Bodega personal',
        text: 'Aplicación web para gestionar una colección de vinos, con carga de etiquetas a partir de una foto.',
      },
      dollartracker: {
        kicker: 'Economía argentina',
        text: 'Cotizaciones del dólar, conversor, inflación con calculadora, UVA y riesgo país, con histórico y uso sin conexión.',
      },
      dividimos: {
        kicker: 'Gastos compartidos',
        text: 'División de gastos grupales y envío del detalle por WhatsApp, sin registro.',
      },
    },
    experience: {
      title: 'Experiencia',
      rows: [
        ['Desarrollador Full Stack', 'Playa y Sol S.A.S.', '2026 - Actualidad'],
        ['Analista Funcional Técnico', 'URG Urgencias, Grupo OSDE', 'Dic 2023 - Mar 2025'],
      ],
    },
    education: {
      title: 'Formación',
      rows: [
        ['Ingeniería en Sistemas de Información', 'Universidad Tecnológica Nacional', 'En curso'],
        ['Licenciatura en Seguridad Informática', 'Universidad Tecnológica Nacional', 'En curso'],
      ],
    },
    contact: {
      title: 'Contacto',
      lead: 'Hablemos de tu proyecto.',
      subject: 'Contacto desde el portfolio',
      copy: 'Copiar email',
      copied: 'Email copiado',
      cv: 'Descargar CV',
      cvEs: 'CV en español (PDF)',
      cvEn: 'CV en inglés (PDF)',
    },
    footer: { brand: 'Productos publicados bajo', logo: '200ok.dev en Instagram', links: 'Enlaces' },
    links: {
      title: `${NAME} | Enlaces`,
      description: 'Portfolio, CV, proyectos y contacto.',
      portfolio: 'Portfolio',
      main: 'Enlaces principales',
      projects: 'Proyectos',
      contact: 'Contacto',
    },
  },

  en: {
    locale: 'en_US',
    title: `${NAME} | ${ROLE}`,
    description: 'Web development, apps and custom systems. Simple software for real problems.',
    ogAlt: `${NAME}. Simple software for real problems.`,
    skip: 'Skip to content',
    toTop: `${NAME}, back to top`,
    mainNav: 'Main',
    language: 'Language',
    nav: { work: 'Projects', experience: 'Experience', contact: 'Contact' },
    hero: {
      tagline: 'Simple software for real problems.',
      lead: 'Web development, apps and custom systems, from analysis to production.',
    },
    work: { title: 'Projects', open: 'View app', code: 'Source code', desktop: 'on desktop', phone: 'on a phone' },
    projects: {
      rincones: {
        kicker: 'Personal wine cellar',
        text: 'Web app to manage a wine collection, with label entry from a photo.',
      },
      dollartracker: {
        kicker: 'Argentine economy',
        text: 'Dollar rates, converter, inflation calculator, UVA index and country risk, with history and offline use.',
      },
      dividimos: {
        kicker: 'Shared expenses',
        text: 'Group expense splitting with the breakdown shared over WhatsApp, no sign-up.',
      },
    },
    experience: {
      title: 'Experience',
      rows: [
        ['Full Stack Developer', 'Playa y Sol S.A.S.', '2026 - Present'],
        ['Technical Functional Analyst', 'URG Urgencias, Grupo OSDE', 'Dec 2023 - Mar 2025'],
      ],
    },
    education: {
      title: 'Education',
      rows: [
        ['Information Systems Engineering', 'Universidad Tecnológica Nacional', 'In progress'],
        ['B.Sc. in Information Security', 'Universidad Tecnológica Nacional', 'In progress'],
      ],
    },
    contact: {
      title: 'Contact',
      lead: 'Let\'s talk about your project.',
      subject: 'Contact from your portfolio',
      copy: 'Copy email',
      copied: 'Email copied',
      cv: 'Download CV',
      cvEs: 'CV in Spanish (PDF)',
      cvEn: 'CV in English (PDF)',
    },
    footer: { brand: 'Products published under', logo: '200ok.dev on Instagram', links: 'Links' },
    links: {
      title: `${NAME} | Links`,
      description: 'Portfolio, CV, projects and contact.',
      portfolio: 'Portfolio',
      main: 'Main links',
      projects: 'Projects',
      contact: 'Contact',
    },
  },
};
