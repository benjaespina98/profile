import assert from 'node:assert/strict';
import test from 'node:test';
import { outputs } from '../scripts/build.mjs';
import { resolveHeaders, resolveRedirect } from '../scripts/serve.mjs';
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

test('nothing on the pages needs an exception to the content security policy', () => {
  assert.match(resolveHeaders('/es')['Content-Security-Policy'], /default-src 'self'/);
  assert.doesNotMatch(resolveHeaders('/es')['Content-Security-Policy'], /unsafe/);
  assert.match(resolveHeaders('/assets/fonts/x.woff2')['Cache-Control'], /immutable/);
  assert.equal(resolveHeaders('/es')['Cache-Control'], undefined);
  for (const [file, html] of Object.entries(outputs())) {
    assert.doesNotMatch(html, /<script(?![^>]*(?:src=|application\/ld\+json))|<style|\sstyle="|\son\w+="/, file);
  }
});

test('the 404 page answers in both languages and stays out of search results', () => {
  const page = outputs()['404.html'];
  assert.match(page, /content="noindex"/);
  for (const lang of LANGS) {
    assert.ok(page.includes(TEXT[lang].notFound.title));
    assert.match(page, new RegExp(`href="/${lang}"`));
  }
});

test('every screenshot has its own description', () => {
  for (const { id, screens } of PROJECTS) {
    const count = screens.phones.length + (screens.browser ? 1 : 0);
    for (const lang of LANGS) assert.equal(new Set(TEXT[lang].projects[id].alts).size, count, `${lang} ${id}`);
  }
});
