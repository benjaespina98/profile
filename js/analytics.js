// Queue for Vercel Analytics until its script loads. In a file because the security policy blocks inline scripts.
const w = /** @type {any} */ (window);
w.va = w.va || function () { (w.vaq = w.vaq || []).push(arguments); };
