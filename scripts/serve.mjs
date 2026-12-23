// Local preview that applies the redirects in vercel.json, so "/" behaves like production.
import { createReadStream, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const config = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.pdf': 'application/pdf',
};

/**
 * Destination of the first matching redirect, or null.
 * @param {URL} url
 * @param {Record<string, string | string[] | undefined>} headers
 */
export function resolveRedirect(url, headers = {}) {
  if (url.pathname !== '/' && url.pathname.endsWith('/')) {
    return { status: 308, location: url.pathname.slice(0, -1) + url.search };
  }
  const cookies = Object.fromEntries(String(headers.cookie ?? '').split(/;\s*/).map(pair => pair.split('=')));
  const read = {
    query: key => url.searchParams.get(key),
    cookie: key => cookies[key],
    header: key => headers[key],
  };
  const matches = condition => new RegExp(`^(?:${condition.value})$`).test(String(read[condition.type](condition.key) ?? ''));
  const rule = config.redirects.find(r => r.source === url.pathname && (r.has ?? []).every(matches));
  return rule ? { status: rule.permanent ? 308 : 307, location: rule.destination + url.search } : null;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT) || 4173;
  createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const redirect = resolveRedirect(url, req.headers);
    if (redirect) return res.writeHead(redirect.status, { Location: redirect.location }).end();

    const path = normalize(join(ROOT, decodeURIComponent(url.pathname)));
    const inside = path === normalize(ROOT + sep) || path.startsWith(ROOT + sep);
    const hidden = path.slice(ROOT.length).split(/[\\/]/).some(part => part.startsWith('.'));
    const file = [path, join(path, 'index.html')].find(candidate => {
      try {
        return statSync(candidate).isFile();
      } catch {
        return false;
      }
    });
    if (!inside || hidden || !file) return res.writeHead(404).end('Not found');
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  }).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
}
