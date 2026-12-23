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
  instagram: 'https://www.instagram.com/benjaespina_/',
  brand: 'https://www.instagram.com/200ok.dev/',
};

export const CV = {
  es: '/cv/CV_Benjamin_Espina_FullStack_ES.pdf',
  en: '/cv/CV_Benjamin_Espina_FullStack_EN.pdf',
};

export const TECH = [
  'TypeScript', 'React', 'Angular', 'Next.js', 'Node.js', 'SQL Server',
  'PostgreSQL', 'MongoDB', 'Supabase', 'Vercel', 'Playwright',
];

// Order is the order on the page. `screens` picks the composition and the screenshots in /assets:
// a browser uses {name}-960.webp and {name}-1920.webp, a phone {name}-390.webp and {name}-780.webp.
export const PROJECTS = [
  {
    id: 'dollartracker', name: 'Dollar Tracker', stack: 'React · TypeScript · Vite',
    url: 'https://dollartracker.vercel.app/', code: 'https://github.com/benjaespina98/dollartracker',
    screens: { browser: 'dollartracker', phones: ['dollartracker-phone'] },
  },
  {
    id: 'dividimos', name: 'dividimos?', stack: 'Angular · TypeScript',
    url: 'https://dividimos.vercel.app/', code: 'https://github.com/benjaespina98/webdomain',
    screens: { phones: ['dividimos-load', 'dividimos-result'] },
  },
  {
    id: 'rincones', name: 'Rincones', stack: 'React · Node.js · MongoDB',
    url: 'https://rincones.vercel.app',
    screens: { browser: 'rincones', phones: ['rincones-phone'] },
  },
];

export const TEXT = {
  es: {
    locale: 'es_AR',
    title: `${NAME} | ${ROLE}`,
    description: 'Análisis, diseño y desarrollo de soluciones digitales.',
    ogAlt: `${NAME}. Software claro para procesos reales.`,
    skip: 'Saltar al contenido',
    toTop: `${NAME}, volver arriba`,
    mainNav: 'Principal',
    language: 'Idioma',
    nav: { work: 'Proyectos', experience: 'Experiencia', contact: 'Contacto' },
    hero: {
      title: 'Software claro para procesos reales.',
      lead: 'Análisis, diseño y desarrollo de soluciones digitales.',
    },
    work: { title: 'Proyectos', open: 'Ver aplicación', code: 'Código', index: 'Ir a un proyecto' },
    projects: {
      rincones: {
        kicker: 'Bodega personal',
        claim: 'La bodega completa, botella por botella.',
        alts: [
          'Rincones en computadora: seis vinos en stock con tipo, año, puntaje y cantidad',
          'Rincones en el celular: la misma lista de vinos',
        ],
        text: 'Aplicación web para gestionar una colección de vinos, con carga de etiquetas a partir de una foto.',
      },
      dollartracker: {
        kicker: 'Mercado argentino',
        claim: 'Seis cotizaciones del dólar en una pantalla.',
        alts: [
          'Dollar Tracker en computadora: compra, venta y variación del dólar oficial, blue, MEP, CCL, cripto y tarjeta',
          'Dollar Tracker en el celular: las mismas cotizaciones en una lista',
        ],
        text: 'Cotizaciones del dólar, riesgo país y mercados, con histórico y uso sin conexión.',
      },
      dividimos: {
        kicker: 'Gastos compartidos',
        claim: 'Tres gastos, dos transferencias, cuentas saldadas.',
        alts: [
          'dividimos? en el celular: carga de un gasto y lista con asado, bebidas y nafta',
          'dividimos? en el celular: resultado con el saldo de cada persona y quién le paga a quién',
        ],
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
      copyFailed: 'No se pudo copiar',
      cv: 'Descargar CV',
      cvEs: 'CV en español (PDF)',
      cvEn: 'CV en inglés (PDF)',
    },
    footer: { brand: 'Productos publicados bajo 200ok.dev', links: 'Enlaces' },
    notFound: { title: 'Esta página no existe.', text: 'El enlace puede estar incompleto o la página cambió de dirección.', home: 'Ir al inicio' },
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
    description: 'Analysis, design and development of digital solutions.',
    ogAlt: `${NAME}. Clear software for real processes.`,
    skip: 'Skip to content',
    toTop: `${NAME}, back to top`,
    mainNav: 'Main',
    language: 'Language',
    nav: { work: 'Projects', experience: 'Experience', contact: 'Contact' },
    hero: {
      title: 'Clear software for real processes.',
      lead: 'Analysis, design and development of digital solutions.',
    },
    work: { title: 'Projects', open: 'View app', code: 'Source code', index: 'Jump to a project' },
    projects: {
      rincones: {
        kicker: 'Personal wine cellar',
        claim: 'The whole cellar, bottle by bottle.',
        alts: [
          'Rincones on desktop: six wines in stock with type, year, rating and quantity',
          'Rincones on a phone: the same list of wines',
        ],
        text: 'Web app to manage a wine collection, with label entry from a photo.',
      },
      dollartracker: {
        kicker: 'Argentine market',
        claim: 'Six dollar rates on one screen.',
        alts: [
          'Dollar Tracker on desktop: buy, sell and daily change for six Argentine dollar rates',
          'Dollar Tracker on a phone: the same rates as a list',
        ],
        text: 'Dollar rates, country risk and market data, with history and offline use.',
      },
      dividimos: {
        kicker: 'Shared expenses',
        claim: 'Three expenses, two transfers, all settled.',
        alts: [
          'dividimos? on a phone: adding an expense above the list of three expenses',
          'dividimos? on a phone: each person\'s balance and who pays whom',
        ],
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
      copyFailed: 'Could not copy',
      cv: 'Download CV',
      cvEs: 'CV in Spanish (PDF)',
      cvEn: 'CV in English (PDF)',
    },
    footer: { brand: 'Products published under 200ok.dev', links: 'Links' },
    notFound: { title: 'This page does not exist.', text: 'The link may be incomplete or the page may have moved.', home: 'Go to the home page' },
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
