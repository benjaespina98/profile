// @ts-check
import { showToast } from './toast.js';

/**
 * Clipboard API with a textarea fallback for insecure contexts.
 * @param {string} text
 */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    tmp.remove();
  }
}

/** Wires every `.btn-copy-email[data-email]` button. */
export function initCopyEmail() {
  document.querySelectorAll('.btn-copy-email').forEach(btn => {
    if (!(btn instanceof HTMLElement) || !btn.dataset.email) return;
    const { email, copied = '' } = btn.dataset;

    btn.addEventListener('click', async () => {
      await copyText(email);
      showToast(`${copied}: ${email}`);
    });
  });
}
