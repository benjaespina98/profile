// @ts-check

const VISIBLE_MS = 2600;

/**
 * Clipboard API with a textarea fallback for insecure contexts and older browsers.
 * @param {string} text
 * @returns {Promise<boolean>} whether the text reached the clipboard
 */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(tmp);
    tmp.select();
    const copied = document.execCommand('copy');
    tmp.remove();
    return copied;
  }
}

/** Wires every `.copy-email[data-email]` button. The result replaces the label for a moment and is announced. */
export function initCopyEmail() {
  document.querySelectorAll('.copy-email').forEach(button => {
    const label = button.firstElementChild;
    if (!(button instanceof HTMLButtonElement) || !label) return;
    const { email = '', copied = '', failed = '' } = button.dataset;
    const idle = label.textContent;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    let timer;

    button.addEventListener('click', async () => {
      const done = await copyText(email);
      button.focus();
      label.textContent = done ? copied : failed;
      button.dataset.state = done ? 'done' : 'failed';
      clearTimeout(timer);
      timer = setTimeout(() => {
        label.textContent = idle;
        delete button.dataset.state;
      }, VISIBLE_MS);
    });
  });
}
