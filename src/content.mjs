// Every visible text of the site except the projects (projects.mjs), in both languages. `npm run pages` renders it into /es and /en.
// Voice: sober, professional and impersonal. Only facts from the résumés. No long dashes.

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
      role: 'Desarrollador de software full stack',
      title: 'Software claro para procesos reales.',
      text: 'Análisis, diseño y desarrollo de soluciones digitales, desde el relevamiento de requerimientos hasta la puesta en producción. Formación en análisis funcional y experiencia en sistemas de gestión, aplicaciones web y bases de datos.',
    },
    work: { title: 'Proyectos', open: 'Ver aplicación', code: 'Código' },
    experience: {
      title: 'Experiencia',
      rows: [
        ['Desarrollador Full Stack', 'Playa y Sol S.A.S.', '2026 - Actualidad',
          'Diseño y desarrollo del sistema interno de gestión comercial: presupuestos en Word y PDF, armado de pedidos y consulta de precios y stock. Construido con Next.js, TypeScript y PostgreSQL, con pruebas automáticas de punta a punta.'],
        ['Analista Funcional Técnico', 'URG Urgencias, Grupo OSDE', 'Dic 2023 - Mar 2025',
          'Relevamiento de requerimientos con usuarios de centros médicos y áreas internas, y documentación para el equipo de desarrollo. Pruebas funcionales, consultas en SQL Server y participación en la automatización de avisos por WhatsApp y email.'],
      ],
    },
    education: {
      title: 'Formación',
      rows: [
        ['Ingeniería en Sistemas de Información', 'Universidad Tecnológica Nacional', 'En curso'],
        ['Licenciatura en Seguridad Informática', 'Universidad Tecnológica Nacional', 'En curso'],
      ],
    },
    skills: {
      title: 'Conocimientos',
      rows: [
        ['Frontend', 'React, Next.js, Angular, TypeScript'],
        ['Backend', 'Node.js, Express'],
        ['Datos', 'SQL Server, PostgreSQL, MongoDB'],
        ['Idiomas', 'Español nativo, inglés B2'],
      ],
    },
    contact: {
      title: 'Contacto',
      lead: 'Hablemos de tu proyecto.',
      text: 'Para consultas, propuestas laborales o nuevos proyectos, podés escribirme por el medio que prefieras.',
      subject: 'Contacto desde el portfolio',
      copy: 'Copiar',
      copied: 'Copiado',
      copyFailed: 'No se copió',
      copyLabel: 'Copiar email',
      cv: 'Descargar CV',
      cvEs: 'CV en español',
      cvEn: 'CV en inglés',
    },
    footer: { brand: 'Productos publicados bajo 200ok.dev', links: 'Enlaces' },
    notFound: { title: 'Esta página no existe.', text: 'El enlace puede estar incompleto o la página cambió de dirección.', home: 'Ir al inicio' },
    links: {
      title: `${NAME} | Enlaces`,
      description: 'Portfolio, proyectos, CV y contacto.',
      portfolio: 'Ver portfolio completo',
      projects: 'Proyectos',
      cv: 'Currículum',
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
      role: 'Full stack software developer',
      title: 'Clear software for real processes.',
      text: 'Analysis, design and development of digital solutions, from gathering requirements to production. Background in functional analysis and experience in management systems, web applications and databases.',
    },
    work: { title: 'Projects', open: 'View app', code: 'Source code' },
    experience: {
      title: 'Experience',
      rows: [
        ['Full Stack Developer', 'Playa y Sol S.A.S.', '2026 - Present',
          'Design and development of the internal sales management system: quotes in Word and PDF, order building, and price and stock lookup. Built with Next.js, TypeScript and PostgreSQL, with automated end-to-end tests.'],
        ['Technical Functional Analyst', 'URG Urgencias, Grupo OSDE', 'Dec 2023 - Mar 2025',
          'Requirements gathering with medical center users and internal teams, and documentation for the development team. Functional testing, SQL Server queries and participation in the automation of WhatsApp and email notices.'],
      ],
    },
    education: {
      title: 'Education',
      rows: [
        ['Information Systems Engineering', 'Universidad Tecnológica Nacional', 'In progress'],
        ['B.Sc. in Information Security', 'Universidad Tecnológica Nacional', 'In progress'],
      ],
    },
    skills: {
      title: 'Skills',
      rows: [
        ['Frontend', 'React, Next.js, Angular, TypeScript'],
        ['Backend', 'Node.js, Express'],
        ['Data', 'SQL Server, PostgreSQL, MongoDB'],
        ['Languages', 'Native Spanish, B2 English'],
      ],
    },
    contact: {
      title: 'Contact',
      lead: 'Let\'s talk about your project.',
      text: 'For questions, job offers or new projects, write to me through whichever channel you prefer.',
      subject: 'Contact from your portfolio',
      copy: 'Copy',
      copied: 'Copied',
      copyFailed: 'Not copied',
      copyLabel: 'Copy email',
      cv: 'Download CV',
      cvEs: 'CV in Spanish',
      cvEn: 'CV in English',
    },
    footer: { brand: 'Products published under 200ok.dev', links: 'Links' },
    notFound: { title: 'This page does not exist.', text: 'The link may be incomplete or the page may have moved.', home: 'Go to the home page' },
    links: {
      title: `${NAME} | Links`,
      description: 'Portfolio, projects, CV and contact.',
      portfolio: 'View full portfolio',
      projects: 'Projects',
      cv: 'Résumé',
      contact: 'Contact',
    },
  },
};
