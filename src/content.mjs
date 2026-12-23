// Every visible text of the site, in both languages. `npm run pages` renders it into /es and /en.
// Voice: first person, sober and professional. Only facts from the résumés. No long dashes.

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
    nav: { about: 'Sobre mí', work: 'Proyectos', experience: 'Experiencia', contact: 'Contacto' },
    hero: {
      title: 'Soy Benjamin Espina, desarrollador de software en Argentina.',
      paragraphs: [
        'Hago software claro para procesos reales. Me ocupo de todo el recorrido: entender qué hace falta, diseñarlo, programarlo y ponerlo en producción.',
        'Hoy trabajo en Playa y Sol, donde estoy a cargo del sistema interno de presupuestos. También desarrollo aplicaciones propias, que se pueden ver y usar más abajo.',
      ],
    },
    about: {
      title: 'Sobre mí',
      paragraphs: [
        'Llegué al desarrollo desde el análisis funcional. En URG Urgencias hablaba con usuarios de centros médicos, convertía sus pedidos en requerimientos y probaba cada versión antes de que saliera a producción.',
        'De esa etapa me quedó una forma de trabajar: primero entiendo el problema y después escribo código. Lo que me importa es que el resultado resuelva algo concreto y le sirva a la persona que lo usa.',
        'Estudio Ingeniería en Sistemas de Información y la Licenciatura en Seguridad Informática en la Universidad Tecnológica Nacional.',
      ],
      skills: [
        ['Interfaces', 'React, Next.js, Angular, TypeScript'],
        ['Servidor', 'Node.js, Express'],
        ['Datos', 'SQL Server, PostgreSQL, MongoDB'],
        ['Idiomas', 'Español nativo, inglés B2'],
      ],
    },
    work: { title: 'Proyectos', open: 'Ver aplicación', code: 'Código' },
    projects: {
      rincones: {
        kicker: 'Bodega personal',
        alts: [
          'Rincones en computadora: seis vinos en stock con tipo, año, puntaje y cantidad',
          'Rincones en el celular: la misma lista de vinos',
        ],
        text: [
          'Lleva el registro de los vinos que tenés en casa, los que ya tomaste y los que querés probar. Para cargar uno alcanza con una foto de la etiqueta, y un sommelier con inteligencia artificial ayuda a elegir qué abrir.',
          'Es mi proyecto más grande: tiene cuentas de usuario, recomendaciones y un panel de administración.',
        ],
      },
      dollartracker: {
        kicker: 'Mercado argentino',
        alts: [
          'Dollar Tracker en computadora: compra, venta y variación del dólar oficial, blue, MEP, CCL, cripto y tarjeta',
          'Dollar Tracker en el celular: las mismas cotizaciones en una lista',
        ],
        text: [
          'Reúne en una pantalla el dólar oficial, blue, MEP, CCL, cripto y tarjeta, además de otras monedas, el riesgo país y los mercados.',
          'Guarda el histórico, se puede instalar en el celular y sigue disponible sin conexión.',
        ],
      },
      dividimos: {
        kicker: 'Gastos compartidos',
        alts: [
          'dividimos? en el celular: carga de un gasto y lista con asado, bebidas y nafta',
          'dividimos? en el celular: resultado con el saldo de cada persona y quién le paga a quién',
        ],
        text: [
          'Para cerrar las cuentas de una salida o un viaje. Se anota quién pagó cada cosa y la aplicación calcula cuánto le toca a cada persona y quién le paga a quién.',
          'El detalle se comparte por WhatsApp. No pide registro.',
        ],
      },
    },
    experience: {
      title: 'Experiencia',
      rows: [
        ['Desarrollador Full Stack', 'Playa y Sol S.A.S.', '2026 - Actualidad',
          'Diseño y desarrollo del sistema interno de gestión comercial: presupuestos en Word y PDF, armado de pedidos y consulta de precios y stock. Lo construyo con Next.js, TypeScript y PostgreSQL, y con pruebas automáticas de punta a punta.'],
        ['Analista Funcional Técnico', 'URG Urgencias, Grupo OSDE', 'Dic 2023 - Mar 2025',
          'Relevé requerimientos con usuarios de centros médicos y áreas internas, y los documenté para el equipo de desarrollo. Hice pruebas funcionales y consultas en SQL Server, y colaboré en la automatización de avisos por WhatsApp y email.'],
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
      text: 'Si tenés una idea, un proceso para ordenar o una propuesta de trabajo, escribime por email o por LinkedIn.',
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
    nav: { about: 'About', work: 'Projects', experience: 'Experience', contact: 'Contact' },
    hero: {
      title: 'I\'m Benjamin Espina, a software developer in Argentina.',
      paragraphs: [
        'I build clear software for real processes. I take care of the whole path: understanding what is needed, designing it, coding it and putting it into production.',
        'I currently work at Playa y Sol, where I am in charge of the internal quoting system. I also build my own apps, which you can see and use further down.',
      ],
    },
    about: {
      title: 'About me',
      paragraphs: [
        'I came to development from functional analysis. At URG Urgencias I talked with users at medical centers, turned their requests into requirements and tested each version before it went to production.',
        'That stage left me with a way of working: first I understand the problem, then I write code. What matters to me is that the result solves something specific and is useful to the person who uses it.',
        'I study Information Systems Engineering and a degree in Information Security at Universidad Tecnológica Nacional.',
      ],
      skills: [
        ['Interfaces', 'React, Next.js, Angular, TypeScript'],
        ['Server', 'Node.js, Express'],
        ['Data', 'SQL Server, PostgreSQL, MongoDB'],
        ['Languages', 'Native Spanish, B2 English'],
      ],
    },
    work: { title: 'Projects', open: 'View app', code: 'Source code' },
    projects: {
      rincones: {
        kicker: 'Personal wine cellar',
        alts: [
          'Rincones on desktop: six wines in stock with type, year, rating and quantity',
          'Rincones on a phone: the same list of wines',
        ],
        text: [
          'It keeps track of the wines you have at home, the ones you already drank and the ones you want to try. A photo of the label is enough to add one, and an AI sommelier helps you choose what to open.',
          'It is my largest project: it has user accounts, recommendations and an admin panel.',
        ],
      },
      dollartracker: {
        kicker: 'Argentine market',
        alts: [
          'Dollar Tracker on desktop: buy, sell and daily change for six Argentine dollar rates',
          'Dollar Tracker on a phone: the same rates as a list',
        ],
        text: [
          'It brings together on one screen the six dollar rates used in Argentina, plus other currencies, country risk and market data.',
          'It keeps the history, can be installed on a phone and stays available offline.',
        ],
      },
      dividimos: {
        kicker: 'Shared expenses',
        alts: [
          'dividimos? on a phone: adding an expense above the list of three expenses',
          'dividimos? on a phone: each person\'s balance and who pays whom',
        ],
        text: [
          'For settling up after a night out or a trip. You note who paid for what, and the app works out each person\'s share and who pays whom.',
          'The breakdown is shared over WhatsApp. No sign-up needed.',
        ],
      },
    },
    experience: {
      title: 'Experience',
      rows: [
        ['Full Stack Developer', 'Playa y Sol S.A.S.', '2026 - Present',
          'I design and develop the internal sales management system: quotes in Word and PDF, order building, and price and stock lookup. I build it with Next.js, TypeScript and PostgreSQL, with automated end-to-end tests.'],
        ['Technical Functional Analyst', 'URG Urgencias, Grupo OSDE', 'Dec 2023 - Mar 2025',
          'I gathered requirements from medical center users and internal teams, and documented them for the development team. I ran functional tests and SQL Server queries, and helped automate WhatsApp and email notices.'],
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
      text: 'If you have an idea, a process to put in order or a job offer, write to me by email or on LinkedIn.',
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
