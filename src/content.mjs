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
};

export const CV = {
  es: '/cv/CV_Benjamin_Espina_FullStack_ES.pdf',
  en: '/cv/CV_Benjamin_Espina_FullStack_EN.pdf',
};

export const TECH = [
  'TypeScript', 'React', 'Angular', 'Next.js', 'Node.js', 'SQL Server',
  'PostgreSQL', 'MongoDB', 'Supabase', 'Vercel', 'Playwright',
];

// Order is the order on the page. Screenshots in /assets: {id}-600.webp, {id}-1200.webp and {id}-phone.webp.
export const PROJECTS = [
  { id: 'rincones', name: 'Rincones', stack: 'React · Node.js · MongoDB', url: 'https://rincones.vercel.app' },
  {
    id: 'dollartracker', name: 'Dollar Tracker', stack: 'React · TypeScript · Vite',
    url: 'https://dollartracker.vercel.app/', code: 'https://github.com/benjaespina98/dollartracker',
  },
  {
    id: 'dividimos', name: 'dividimos?', stack: 'Angular · TypeScript',
    url: 'https://dividimos.vercel.app/', code: 'https://github.com/benjaespina98/webdomain',
  },
];

export const TEXT = {
  es: {
    locale: 'es_AR',
    title: `${NAME} | ${ROLE}`,
    description: 'Desarrollo de aplicaciones web y análisis funcional, desde el relevamiento de requerimientos hasta la puesta en producción.',
    ogAlt: `${NAME}. Software claro para procesos reales.`,
    skip: 'Saltar al contenido',
    toTop: `${NAME}, volver arriba`,
    mainNav: 'Principal',
    language: 'Idioma',
    nav: { work: 'Proyectos', experience: 'Experiencia', contact: 'Contacto' },
    hero: {
      title: 'Software claro para procesos reales.',
      lead: 'Desarrollo de aplicaciones web y análisis funcional, desde el relevamiento de requerimientos hasta la puesta en producción.',
    },
    work: { title: 'Proyectos', open: 'Ver aplicación', code: 'Código', desktop: 'en computadora', phone: 'en el celular' },
    projects: {
      rincones: {
        kicker: 'Bodega personal',
        text: 'Aplicación web para gestionar una colección de vinos, con carga de etiquetas a partir de una foto.',
      },
      dollartracker: {
        kicker: 'Mercado argentino',
        text: 'Cotizaciones del dólar, riesgo país y mercados, con histórico y uso sin conexión.',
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
        ['Ingeniería en Sistemas de Información', 'UTN, FRC', 'Tesis aprobada'],
        ['Licenciatura en Seguridad Informática', 'UTN', 'En curso'],
      ],
    },
    about: { title: 'Enfoque', text: 'El análisis funcional define el método: preguntas precisas, alcance claro y atención al detalle.' },
    contact: {
      title: 'Contacto',
      subject: 'Contacto desde el portfolio',
      copy: 'Copiar email',
      copied: 'Email copiado',
      cv: 'Descargar CV',
      cvEs: 'CV en español (PDF)',
      cvEn: 'CV en inglés (PDF)',
    },
    footer: { brand: 'Productos publicados bajo 200ok.dev', links: 'Enlaces' },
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
    description: 'Web application development and functional analysis, from requirements gathering to production release.',
    ogAlt: `${NAME}. Clear software for real processes.`,
    skip: 'Skip to content',
    toTop: `${NAME}, back to top`,
    mainNav: 'Main',
    language: 'Language',
    nav: { work: 'Projects', experience: 'Experience', contact: 'Contact' },
    hero: {
      title: 'Clear software for real processes.',
      lead: 'Web application development and functional analysis, from requirements gathering to production release.',
    },
    work: { title: 'Projects', open: 'View app', code: 'Source code', desktop: 'on desktop', phone: 'on a phone' },
    projects: {
      rincones: {
        kicker: 'Personal wine cellar',
        text: 'Web app to manage a wine collection, with label entry from a photo.',
      },
      dollartracker: {
        kicker: 'Argentine market',
        text: 'Dollar rates, country risk and market data, with history and offline use.',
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
        ['Information Systems Engineering', 'UTN, FRC', 'Thesis approved'],
        ['B.Sc. in Information Security', 'UTN', 'In progress'],
      ],
    },
    about: { title: 'Approach', text: 'Functional analysis sets the method: precise questions, clear scope and attention to detail.' },
    contact: {
      title: 'Contact',
      subject: 'Contact from your portfolio',
      copy: 'Copy email',
      copied: 'Email copied',
      cv: 'Download CV',
      cvEs: 'CV in Spanish (PDF)',
      cvEn: 'CV in English (PDF)',
    },
    footer: { brand: 'Products published under 200ok.dev', links: 'Links' },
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
