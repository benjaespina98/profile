import assert from 'node:assert/strict';
import test from 'node:test';
import { outputs, ROOT } from '../scripts/build.mjs';
import { resolveHeaders, resolveRedirect } from '../scripts/serve.mjs';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { LANGS, TEXT } from '../src/content.mjs';
import { PROJECTS } from '../src/projects.mjs';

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

test('every project is complete: data, both languages and images', () => {
  assert.equal(new Set(PROJECTS.map(p => p.id)).size, PROJECTS.length, 'repeated id');
  for (const project of PROJECTS) {
    assert.match(project.id, /^[a-z0-9-]+$/);
    assert.ok(project.name && project.stack.length, `${project.id}: name and stack`);
    for (const link of [project.url, project.code ?? project.url]) assert.match(link, /^https:\/\//, project.id);
    for (const lang of LANGS) assert.ok(project[lang].kicker && project[lang].text.length, `${project.id}: ${lang} texts`);
    for (const image of ['desktop-960', 'desktop-1920', 'phone-390', 'phone-780', 'icon']) {
      const file = `assets/projects/${project.id}/${image}.webp`;
      assert.ok(existsSync(join(ROOT, file)), `missing ${file}: npm run capture -- ${project.id} ${project.url}`);
    }
  }
});

test('Instagram always points to 200ok.dev', () => {
  for (const [file, html] of Object.entries(outputs())) {
    for (const [, account] of html.matchAll(/instagram\.com\/([^/"]+)/g)) assert.equal(account, '200ok.dev', file);
  }
});
