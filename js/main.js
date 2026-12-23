// @ts-check
import { initCopyEmail } from './copy-email.js';
import { initCurrentSection } from './current-section.js';
import { initLanguage } from './language.js';

initLanguage();
initCopyEmail();
initCurrentSection();

// Queue that Vercel Web Analytics reads when its own script loads. It lives here because the
// content security policy (vercel.json) does not allow inline scripts.
if (!('va' in window)) {
  /** @type {unknown[][]} */
  const vaq = [];
  Object.assign(window, { vaq, va: (/** @type {unknown[]} */ ...args) => vaq.push(args) });
}
