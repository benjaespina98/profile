// Renders src/ into the committed static pages. `outputs()` is also used by validate to detect stale files.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { LANGS } from '../src/content.mjs';
import { homePage, linksPage, notFoundPage, sitemap } from '../src/templates.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// Bump when the content changes; a fixed date keeps the build reproducible.
const LAST_MODIFIED = '2026-12-23';

/** @returns {Record<string, string>} relative path to file content */
export function outputs() {
  const files = { 'sitemap.xml': sitemap(LAST_MODIFIED), '404.html': notFoundPage() };
  for (const lang of LANGS) {
    files[`${lang}/index.html`] = homePage(lang);
    files[`${lang}/links/index.html`] = linksPage(lang);
  }
  return files;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = outputs();
  for (const [file, content] of Object.entries(files)) {
    mkdirSync(dirname(join(ROOT, file)), { recursive: true });
    writeFileSync(join(ROOT, file), content);
  }
  console.log(`${Object.keys(files).length} files written`);
}
