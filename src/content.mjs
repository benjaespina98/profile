// Every visible text of the site, in both languages. `npm run pages` renders it into /es and /en.
// Voice: short sentences, no long dashes, first person only in "About" and in experience.

export const SITE = 'https://benjaminespina.com';
export const EMAIL = 'benjaespina98@gmail.com';
export const NAME = 'Benjamin Espina';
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

// Order is the order on the page. `image` is the basename in /assets (-600.webp and -1200.webp);
// null keeps an empty frame until a screenshot with made-up data exists.
export const PROJECTS = [
  { id: 'playaysol', name: 'Playa y Sol', image: null },
  { id: 'rincones', name: 'Rincones', image: 'rincones', url: 'https://rincones.vercel.app' },
  {
    id: 'dollartracker', name: 'Dollar Tracker', image: 'dollartracker',
    url: 'https://dollartracker.vercel.app/', code: 'https://github.com/benjaespina98/dollartracker',
  },
  {
    id: 'dividimos', name: 'dividimos?', image: 'dividimos',
    url: 'https://dividimos.vercel.app/', code: 'https://github.com/benjaespina98/webdomain',
  },
];

export const TEXT = {
  es: {
    locale: 'es_AR',
    title: `${NAME} | Diseño y desarrollo de productos web`,
    description: 'Software claro para procesos reales. Diseño y desarrollo de productos web.',
    ogAlt: `${NAME}. Software claro para procesos reales.`,
    jobTitle: 'Desarrollador Full Stack',
    skip: 'Saltar al contenido',
    toTop: `${NAME}, volver arriba`,
    mainNav: 'Principal',
    menu: 'Menú',
    language: 'Idioma',
    otherLanguage: 'English',
    nav: { work: 'Trabajo', services: 'Capacidades', experience: 'Experiencia', about: 'Sobre mí', contact: 'Contacto' },
    hero: { title: 'Software claro para procesos reales.', lead: 'Diseño y desarrollo de productos web.' },
    work: {
      title: 'Trabajo seleccionado',
      lead: 'Una selección de productos diseñados y desarrollados de principio a fin.',
      labels: { context: 'Contexto', solution: 'Solución', detail: 'Detalle' },
      open: 'Abrir',
      code: 'Código fuente',
    },
    projects: {
      playaysol: {
        tagline: 'Presupuestos, precios y materiales en un solo sistema.',
        context: 'Cinco calculadoras separadas y un proceso manual.',
        solution: 'Un portal interno con historial por cliente y exportación a Word y PDF.',
        detail: 'En uso por el equipo para presupuestar.',
      },
      rincones: {
        tagline: 'Una bodega personal que empieza con una foto.',
        context: 'Cargar cada etiqueta a mano lleva tiempo.',
        solution: 'La etiqueta se fotografía y la ficha se completa.',
        detail: 'Lectura con Google Gemini y OCR de respaldo.',
        alt: 'Pantalla de acceso de Rincones',
      },
      dollartracker: {
        tagline: 'El mercado argentino en una sola pantalla.',
        context: 'Cotizaciones e indicadores repartidos en distintos sitios.',
        solution: 'Un panel pensado para el celular e instalable.',
        detail: 'Vercel Edge Functions como intermediario de las APIs.',
        alt: 'Panel de Dollar Tracker con cotizaciones del dólar',
      },
      dividimos: {
        tagline: 'Cuentas compartidas, resueltas en un enlace.',
        context: 'Dividir gastos suele terminar en planillas o chats largos.',
        solution: 'Sin registro ni backend, con envío por WhatsApp.',
        detail: 'El estado viaja comprimido en la URL.',
        alt: 'Resultado de una cuenta compartida en dividimos?, con el saldo de cada persona',
      },
    },
    capabilities: {
      title: 'Capacidades',
      items: [
        ['Análisis', 'Requerimientos, flujos y alcance.'],
        ['Diseño', 'Interfaces y recorridos de uso.'],
        ['Desarrollo', 'Aplicaciones web y PWA.'],
        ['Continuidad', 'Soporte, documentación y capacitación.'],
      ],
    },
    experience: {
      title: 'Experiencia y educación',
      jobs: [
        {
          when: 'Ene 2026 a la actualidad',
          role: 'Desarrollador Full Stack',
          org: 'Playa y Sol S.A.S., empresa familiar',
          points: [
            'Diseñé y desarrollé el Presupuestador, un sistema interno de la empresa. Incluye presupuestos en Word y PDF, renders de piscinas, armado de pedidos y consulta de precios y stock.',
            'También publiqué mis propias aplicaciones y PWA: Rincones, Dollar Tracker y dividimos?.',
          ],
        },
        {
          when: 'Dic 2023 a mar 2025',
          role: 'Analista Funcional Técnico',
          org: 'URG Urgencias, Grupo OSDE',
          points: [
            'Relevé requerimientos y los documenté como historias de usuario y flujos. Fui el nexo entre los usuarios y el equipo de desarrollo.',
            'Di soporte funcional y técnico a usuarios internos y externos: médicos, personal de ambulancias y clientes. Gestioné usuarios y permisos, capacité y preparé manuales de uso.',
            'Hice pruebas funcionales y UAT antes de cada release. Trabajé con SQL Server: consultas, procedimientos almacenados y Jobs.',
            'Colaboré con el equipo de RPA en una automatización de notificaciones por WhatsApp y email, usada en 5 centros médicos.',
            'Participé en la capacitación y la documentación para migrar el sistema monolítico de la empresa a microservicios.',
          ],
        },
      ],
      education: 'Educación',
      studies: [
        ['Ingeniería en Sistemas de Información', 'UTN FRC. Cursado y tesis aprobados. Finales pendientes.'],
        ['Licenciatura en Seguridad Informática', 'UTN. En curso.'],
      ],
    },
    about: {
      title: 'Sobre mí',
      text: 'Antes de escribir código, entiendo el proceso. Mi experiencia en análisis funcional define cómo trabajo: preguntas precisas, alcance claro y atención al detalle, desde la primera conversación hasta la puesta en producción.',
      tech: 'Tecnologías',
      photo: `Foto de ${NAME}`,
    },
    contact: {
      title: 'Conversemos.',
      lead: 'Para propuestas, proyectos o consultas.',
      subject: 'Contacto desde el portfolio',
      copy: 'Copiar email',
      copied: 'Email copiado',
      cvEs: 'CV en español (PDF)',
      cvEn: 'CV en inglés (PDF)',
    },
    footer: { brand: 'Productos y soluciones bajo 200ok.dev', links: 'Enlaces' },
    links: {
      title: `${NAME} | Enlaces`,
      description: 'Portfolio, CV, proyectos y contacto.',
      role: 'Diseño y desarrollo de productos web.',
      portfolio: 'Portfolio',
      main: 'Enlaces principales',
      projects: 'Proyectos',
      contact: 'Contacto',
    },
  },

  en: {
    locale: 'en_US',
    title: `${NAME} | Design and development of web products`,
    description: 'Clear software for real processes. Design and development of web products.',
    ogAlt: `${NAME}. Clear software for real processes.`,
    jobTitle: 'Full Stack Software Developer',
    skip: 'Skip to content',
    toTop: `${NAME}, back to top`,
    mainNav: 'Main',
    menu: 'Menu',
    language: 'Language',
    otherLanguage: 'Español',
    nav: { work: 'Work', services: 'Capabilities', experience: 'Experience', about: 'About', contact: 'Contact' },
    hero: { title: 'Clear software for real processes.', lead: 'Design and development of web products.' },
    work: {
      title: 'Selected work',
      lead: 'A selection of products designed and developed from start to finish.',
      labels: { context: 'Context', solution: 'Solution', detail: 'Detail' },
      open: 'Open',
      code: 'Source code',
    },
    projects: {
      playaysol: {
        tagline: 'Quotes, prices and materials in one system.',
        context: 'Five separate calculators and a manual process.',
        solution: 'An internal portal with client history and Word and PDF export.',
        detail: 'Used by the team to prepare quotes.',
      },
      rincones: {
        tagline: 'A personal cellar that starts with a photo.',
        context: 'Entering each label by hand takes time.',
        solution: 'Photograph the label and the entry fills itself in.',
        detail: 'Google Gemini reading with OCR fallback.',
        alt: 'Rincones sign-in screen',
      },
      dollartracker: {
        tagline: 'The Argentine market on a single screen.',
        context: 'Rates and indicators scattered across sites.',
        solution: 'An installable, mobile-first dashboard.',
        detail: 'Vercel Edge Functions as an API proxy.',
        alt: 'Dollar Tracker dashboard with dollar exchange rates',
      },
      dividimos: {
        tagline: 'Shared bills, settled in one link.',
        context: 'Splitting expenses often ends in spreadsheets or long chats.',
        solution: 'No sign-up or backend, with WhatsApp sharing.',
        detail: 'State travels compressed in the URL.',
        alt: 'Result of a shared bill in dividimos?, with the balance of each person',
      },
    },
    capabilities: {
      title: 'Capabilities',
      items: [
        ['Analysis', 'Requirements, flows and scope.'],
        ['Design', 'Interfaces and user flows.'],
        ['Development', 'Web apps and PWAs.'],
        ['Continuity', 'Support, documentation and training.'],
      ],
    },
    experience: {
      title: 'Experience and education',
      jobs: [
        {
          when: 'Jan 2026 to present',
          role: 'Full Stack Developer',
          org: 'Playa y Sol S.A.S., family business',
          points: [
            'I designed and built the Presupuestador, an internal company system. It covers quotes in Word and PDF, pool renders, order assembly and price and stock lookup.',
            'I also published my own apps and PWAs: Rincones, Dollar Tracker and dividimos?.',
          ],
        },
        {
          when: 'Dec 2023 to Mar 2025',
          role: 'Technical Functional Analyst',
          org: 'URG Urgencias, Grupo OSDE',
          points: [
            'I gathered requirements and documented them as user stories and flows. I was the link between users and the development team.',
            'I gave functional and technical support to internal and external users: doctors, ambulance staff and clients. I managed users and permissions, ran training and wrote user manuals.',
            'I did functional testing and UAT before each release. I worked with SQL Server: queries, stored procedures and Jobs.',
            'I collaborated with the RPA team on a WhatsApp and email notification automation used in 5 medical centers.',
            'I took part in the training and documentation to migrate the company’s monolithic system to microservices.',
          ],
        },
      ],
      education: 'Education',
      studies: [
        ['Information Systems Engineering', 'UTN FRC. Coursework and thesis approved. Final exams pending.'],
        ['B.Sc. in Information Security', 'UTN. In progress.'],
      ],
    },
    about: {
      title: 'About',
      text: 'Before writing code, I understand the process. My background in functional analysis shapes how I work: precise questions, clear scope and attention to detail, from the first conversation to production.',
      tech: 'Technologies',
      photo: `Photo of ${NAME}`,
    },
    contact: {
      title: 'Let’s talk.',
      lead: 'For opportunities, projects or questions.',
      subject: 'Contact from your portfolio',
      copy: 'Copy email',
      copied: 'Email copied',
      cvEs: 'Résumé in Spanish (PDF)',
      cvEn: 'Résumé in English (PDF)',
    },
    footer: { brand: 'Products and solutions under 200ok.dev', links: 'Links' },
    links: {
      title: `${NAME} | Links`,
      description: 'Portfolio, CV, projects and contact.',
      role: 'Design and development of web products.',
      portfolio: 'Portfolio',
      main: 'Main links',
      projects: 'Projects',
      contact: 'Contact',
    },
  },
};
