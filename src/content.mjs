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

// Order is the order on the page. Screenshots in /assets: {id}-600.webp, {id}-1280.webp and {id}-phone.webp.
// `domain`: own domain, shown as the link. `featured`: wider layout, which also needs {id}-1920.webp.
export const PROJECTS = [
  {
    id: 'dollartracker', name: 'DollarTracker', stack: 'React · TypeScript · Vite', featured: true,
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
    description: 'Benjamin Espina, al frente de 200 OK, estudio de desarrollo de software. Proyectos a medida, experiencia y CV.',
    ogAlt: `${NAME}, al frente de 200 OK, estudio de desarrollo de software.`,
    skip: 'Saltar al contenido',
    toTop: `${NAME}, volver arriba`,
    mainNav: 'Principal',
    language: 'Idioma',
    nav: { work: 'Proyectos', experience: 'Experiencia', contact: 'Contacto' },
    hero: {
      tagline: 'Software claro para procesos reales.',
      studio: 'Al frente de 200 OK, estudio de desarrollo de software.',
      offer: 'Disponible para sumarse a un equipo o desarrollar un proyecto a medida.',
      brand: '200 OK en Instagram, @200ok.dev',
    },
    work: { title: 'Proyectos', open: 'Ver aplicación', code: 'Código', desktop: 'en computadora', phone: 'en el celular' },
    projects: {
      rincones: {
        kicker: 'Bodega personal',
        text: 'Para saber qué vinos hay en casa y cuál abrir: guarda cada botella a partir de una foto de la etiqueta y recomienda con un sommelier de IA.',
      },
      dollartracker: {
        kicker: 'Economía argentina',
        text: 'Para saber a cuánto está el dólar y cuánto cambió el valor de la plata: cotizaciones, conversor, inflación con calculadora, UVA y riesgo país en una sola pantalla, sin registro.',
      },
      dividimos: {
        kicker: 'Gastos compartidos',
        text: 'Para cerrar las cuentas de un grupo: calcula quién le paga a quién con la menor cantidad de transferencias y envía el detalle por WhatsApp, sin registro.',
      },
    },
    experience: {
      title: 'Experiencia',
      rows: [
        ['Desarrollador Full Stack', 'Playa y Sol S.A.S.', '2026 - Actualidad'],
        ['Analista Funcional Técnico', 'URG Urgencias, Grupo OSDE', 'Dic 2023 - Mar 2025'],
        ['Ingeniería en Sistemas de Información', 'Universidad Tecnológica Nacional', 'En curso'],
        ['Licenciatura en Seguridad Informática', 'Universidad Tecnológica Nacional', 'En curso'],
      ],
    },
    contact: {
      title: 'Contacto',
      lead: '¿Buscás sumar a alguien a tu equipo o necesitás un desarrollo? Hablemos.',
      subject: 'Contacto desde el portfolio',
      copy: 'Copiar email',
      copied: 'Email copiado',
      cv: 'Descargar CV',
      cvEs: 'CV en español (PDF)',
      cvEn: 'CV en inglés (PDF)',
    },
    footer: { brand: '200ok.dev, estudio de desarrollo de software', links: 'Enlaces' },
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
    description: 'Benjamin Espina, the developer behind 200 OK, a software development studio. Custom projects, experience and CV.',
    ogAlt: `${NAME}, the developer behind 200 OK, a software development studio.`,
    skip: 'Skip to content',
    toTop: `${NAME}, back to top`,
    mainNav: 'Main',
    language: 'Language',
    nav: { work: 'Projects', experience: 'Experience', contact: 'Contact' },
    hero: {
      tagline: 'Clear software for real processes.',
      studio: 'The developer behind 200 OK, a software development studio.',
      offer: 'Available to join a team or to build a custom project.',
      brand: '200 OK on Instagram, @200ok.dev',
    },
    work: { title: 'Projects', open: 'View app', code: 'Source code', desktop: 'on desktop', phone: 'on a phone' },
    projects: {
      rincones: {
        kicker: 'Personal wine cellar',
        text: 'For knowing which wines are at home and which one to open: it saves each bottle from a photo of the label and recommends with an AI sommelier.',
      },
      dollartracker: {
        kicker: 'Argentine economy',
        text: 'For knowing the dollar rate in Argentina and what inflation did to your money: rates, converter, inflation calculator, UVA index and country risk on one screen, no sign-up.',
      },
      dividimos: {
        kicker: 'Shared expenses',
        text: 'For settling up a group: it works out who pays whom with the fewest transfers and sends the breakdown over WhatsApp, no sign-up.',
      },
    },
    experience: {
      title: 'Experience',
      rows: [
        ['Full Stack Developer', 'Playa y Sol S.A.S.', '2026 - Present'],
        ['Technical Functional Analyst', 'URG Urgencias, Grupo OSDE', 'Dec 2023 - Mar 2025'],
        ['Information Systems Engineering', 'Universidad Tecnológica Nacional', 'In progress'],
        ['B.Sc. in Information Security', 'Universidad Tecnológica Nacional', 'In progress'],
      ],
    },
    contact: {
      title: 'Contact',
      lead: 'Hiring for your team or need something built? Let\'s talk.',
      subject: 'Contact from your portfolio',
      copy: 'Copy email',
      copied: 'Email copied',
      cv: 'Download CV',
      cvEs: 'CV in Spanish (PDF)',
      cvEn: 'CV in English (PDF)',
    },
    footer: { brand: '200ok.dev, a software development studio', links: 'Links' },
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
