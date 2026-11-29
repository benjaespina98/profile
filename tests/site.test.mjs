import assert from 'node:assert/strict';
import test from 'node:test';
import { outputs } from '../scripts/build.mjs';
import { resolveRedirect } from '../scripts/serve.mjs';
import { LANGS, PROJECTS, TEXT } from '../src/content.mjs';

const go = (path, headers) => resolveRedirect(new URL(path, 'http://localhost'), headers)?.location;

test('root resolves by query, then cookie, then browser language, then English', () => {
  for (const [base, suffix] of [['/', ''], ['/links', '/links']]) {
    assert.equal(go(base), `/en${suffix}`);
    assert.equal(go(base, { 'accept-language': 'es-AR,es;q=0.9,en;q=0.8' }), `/es${suffix}`);
    assert.equal(go(base, { 'accept-language': 'en-US,es;q=0.5' }), `/en${suffix}`);
    assert.equal(go(base, { cookie: 'lang=en', 'accept-language': 'es-AR' }), `/en${suffix}`);
    assert.equal(go(`${base}?lang=es`, { cookie: 'lang=en' }), `/es${suffix}?lang=es`);
  }
  assert.equal(go('/links/'), '/links');
  assert.equal(go('/es'), undefined);
});

test('both languages carry the same structure and keep the old anchors', () => {
  const shape = value =>
    value && typeof value === 'object'
      ? Object.fromEntries(Object.entries(value).map(([key, child]) => [key, shape(child)]))
      : typeof value;
  assert.deepEqual(shape(TEXT.es), shape(TEXT.en));

  const anchors = ['main', 'top', 'work', 'services', 'experience', 'about', 'contact', ...PROJECTS.map(p => p.id)];
  const pages = outputs();
  for (const lang of LANGS) {
    for (const id of anchors) assert.match(pages[`${lang}/index.html`], new RegExp(`id="${id}"`), `${lang} #${id}`);
  }
});
