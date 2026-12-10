// Audits the generated pages: up to date with src/, links and anchors resolve, copy rules hold.
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { outputs, ROOT } from './build.mjs';

const errors = [];
let checked = 0;

const isFile = path => {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
};
// "/" and "/links" are redirects (vercel.json); "/es" and friends resolve to their index.html.
const exists = ref => ref === '/' || ref === '/links' || isFile(join(ROOT, ref)) || isFile(join(ROOT, ref, 'index.html'));

for (const [file, expected] of Object.entries(outputs())) {
  const actual = isFile(join(ROOT, file)) ? readFileSync(join(ROOT, file), 'utf8').replace(/\r\n/g, '\n') : '';
  if (actual !== expected) errors.push(`${file}: out of date, run "npm run pages"`);
  if (!file.endsWith('.html')) continue;

  const ids = new Set([...actual.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  const refs = [...actual.matchAll(/\b(?:href|src)="([^"]+)"/g)].map(m => m[1]);
  for (const [, list] of actual.matchAll(/\bsrcset="([^"]+)"/g)) {
    refs.push(...list.split(',').map(candidate => candidate.trim().split(/\s+/)[0]));
  }
  for (const [, path] of actual.matchAll(/content="https:\/\/benjaminespina\.com(\/assets\/[^"]+)"/g)) refs.push(path);

  for (const ref of refs) {
    if (/^(?:[a-z]+:|\/\/)/i.test(ref)) continue;
    checked++;
    if (ref.startsWith('#')) {
      if (!ids.has(ref.slice(1))) errors.push(`${file}: broken anchor ${ref}`);
      continue;
    }
    const path = ref.split(/[?#]/)[0];
    if (path.startsWith('/_vercel/')) continue; // injected by the host at deploy time
    if (!path.startsWith('/')) errors.push(`${file}: relative path ${ref}`);
    else if (!exists(path)) errors.push(`${file}: missing ${path}`);
  }

  for (const [tag] of actual.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    if (!tag.includes('rel="noopener noreferrer"')) errors.push(`${file}: external link without rel ${tag}`);
  }

  const anchors = actual.match(/<a\b[\s\S]*?<\/a>/g) ?? [];
  // 200ok.dev is not a domain of ours: when it is a link, it goes to its Instagram.
  if (anchors.some(anchor => anchor.includes('200ok') && !anchor.includes('href="https://www.instagram.com/200ok.dev/"'))) {
    errors.push(`${file}: 200ok.dev may only link to its Instagram`);
  }

  // Copy rules apply to what people and search engines read, not to code.
  const readable = actual.replace(/<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, '');
  const attributes = [...readable.matchAll(/\b(?:content|alt|aria-label|data-copied)="([^"]*)"/g)].map(m => m[1]);
  const copy = [readable.replace(/<[^>]*>/g, ' '), ...attributes].join(' ');
  if (/—|–|--/.test(copy)) errors.push(`${file}: long dash or double hyphen in text`);
  if (actual.includes('Benjamín')) errors.push(`${file}: the name is written without accent`);
}

for (const message of errors) console.error(`error ${message}`);
console.log(`${checked} local references checked: ${errors.length} errors`);
process.exit(errors.length ? 1 : 0);
