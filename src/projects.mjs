// The projects. To add one: copy a block, change its data and run
//   npm run capture -- <id> <url>   (images)
//   npm run pages                   (home and links pages, in both languages)
// The order here is the order on the pages. Every project gets the same layout.
// Images live in assets/projects/<id>/: desktop-960, desktop-1920, phone-390, phone-780 and icon (.webp).

/**
 * @typedef {{ kicker: string, text: string }} ProjectText
 *   kicker: what it is, in two or three words. text: one sentence.
 * @typedef {object} Project
 * @property {string} id       lowercase letters, numbers and hyphens: anchor and image folder
 * @property {string} name
 * @property {string[]} stack
 * @property {string} url      public address of the app
 * @property {string} [code]   public repository, when there is one
 * @property {ProjectText} es
 * @property {ProjectText} en
 */

/** @type {Project[]} */
export const PROJECTS = [
  {
    id: 'dollartracker',
    name: 'Dollar Tracker',
    stack: ['React', 'TypeScript', 'Vite'],
    url: 'https://dollartracker.vercel.app/',
    code: 'https://github.com/benjaespina98/dollartracker',
    es: {
      kicker: 'Mercado argentino',
      text: 'Cotizaciones del dólar, otras monedas y riesgo país en una sola pantalla, con histórico y uso sin conexión.',
    },
    en: {
      kicker: 'Argentine market',
      text: 'Dollar rates, other currencies and country risk on a single screen, with history and offline use.',
    },
  },
  {
    id: 'dividimos',
    name: 'dividimos?',
    stack: ['Angular', 'TypeScript'],
    url: 'https://dividimos.vercel.app/',
    code: 'https://github.com/benjaespina98/webdomain',
    es: {
      kicker: 'Gastos compartidos',
      text: 'Divide los gastos de un grupo, calcula quién le paga a quién y comparte el resultado por WhatsApp.',
    },
    en: {
      kicker: 'Shared expenses',
      text: 'Splits a group\'s expenses, works out who pays whom and shares the result over WhatsApp.',
    },
  },
  {
    id: 'rincones',
    name: 'Rincones',
    stack: ['React', 'Node.js', 'MongoDB'],
    url: 'https://rincones.vercel.app',
    es: {
      kicker: 'Bodega personal',
      text: 'Gestión de una bodega de vinos, con carga por foto de la etiqueta y un sommelier con inteligencia artificial.',
    },
    en: {
      kicker: 'Personal wine cellar',
      text: 'Wine cellar management, with entry from a photo of the label and an AI sommelier.',
    },
  },
];
