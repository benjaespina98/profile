// The projects. To add one: copy a block, change its data and run
//   npm run capture -- <id> <url>   (images)
//   npm run pages                   (home and links pages, in both languages)
// The order here is the order on the pages. Every project gets the same layout.
// Images live in assets/projects/<id>/: desktop-960, desktop-1920, phone-390, phone-780 and icon (.webp).

/**
 * @typedef {{ kicker: string, text: string[] }} ProjectText
 *   kicker: what it is, in two or three words. text: one or two short paragraphs.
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
      text: [
        'Cotizaciones del dólar oficial, blue, MEP, CCL, cripto y tarjeta en una sola pantalla, junto con otras monedas, riesgo país y mercados.',
        'Incluye histórico, instalación en el celular y uso sin conexión.',
      ],
    },
    en: {
      kicker: 'Argentine market',
      text: [
        'The six dollar rates used in Argentina on a single screen, together with other currencies, country risk and market data.',
        'Includes history, installation on a phone and offline use.',
      ],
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
      text: [
        'División de gastos para salidas, viajes y grupos. A partir de quién pagó cada gasto, calcula el saldo de cada persona y quién le paga a quién.',
        'El detalle se comparte por WhatsApp y no requiere registro.',
      ],
    },
    en: {
      kicker: 'Shared expenses',
      text: [
        'Expense splitting for outings, trips and groups. From who paid for what, it works out each person\'s balance and who pays whom.',
        'The breakdown is shared over WhatsApp, with no sign-up.',
      ],
    },
  },
  {
    id: 'rincones',
    name: 'Rincones',
    stack: ['React', 'Node.js', 'MongoDB'],
    url: 'https://rincones.vercel.app',
    es: {
      kicker: 'Bodega personal',
      text: [
        'Gestión de una bodega personal de vinos: stock, botellas ya tomadas y vinos por probar, con carga a partir de una foto de la etiqueta.',
        'Incluye un sommelier con inteligencia artificial, cuentas de usuario y panel de administración.',
      ],
    },
    en: {
      kicker: 'Personal wine cellar',
      text: [
        'Management of a personal wine cellar: stock, bottles already opened and wines to try, with entry from a photo of the label.',
        'Includes an AI sommelier, user accounts and an admin panel.',
      ],
    },
  },
];
