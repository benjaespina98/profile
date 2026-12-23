// Takes the images of a project from its public address, with the Chrome installed on this computer.
//   npm run capture -- <id> <url>            all the images
//   npm run capture -- <id> <url> --icon     only the icon
//   npm run capture -- <id> <url> --force    replace existing images
// If the address asks for a sign-in, replace the images by hand keeping names and sizes. Use made-up data only.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT } from './build.mjs';

const args = process.argv.slice(2);
const [id, url] = args.filter(arg => !arg.startsWith('--'));
if (!id || !/^[a-z0-9-]+$/.test(id) || !url || !/^https?:\/\//.test(url)) {
  console.error('Usage: npm run capture -- <id> <url> [--icon] [--force]');
  process.exit(1);
}

const folder = join(ROOT, 'assets', 'projects', id);
const onlyIcon = args.includes('--icon');
if (existsSync(join(folder, onlyIcon ? 'icon.webp' : 'desktop-1920.webp')) && !args.includes('--force')) {
  console.error(`${folder} already has images. Add --force to replace them.`);
  process.exit(1);
}

const chromePath = [
  process.env.CHROME_PATH ?? '',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find(candidate => candidate && existsSync(candidate));
if (!chromePath) {
  console.error('Chrome was not found. Set CHROME_PATH to its executable.');
  process.exit(1);
}

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const port = 9300 + (process.pid % 600);
const chrome = spawn(chromePath, [
  '--headless=new', `--remote-debugging-port=${port}`, '--hide-scrollbars',
  `--user-data-dir=${join(tmpdir(), `capture-${process.pid}`)}`, 'about:blank',
], { stdio: 'ignore' });
const stop = message => {
  if (message) console.error(message);
  chrome.kill();
  process.exit(message ? 1 : 0);
};
setTimeout(() => stop('The page took too long.'), 60_000).unref();

/** @type {WebSocket | undefined} */
let socket;
for (let i = 0; i < 50 && !socket; i++) {
  await wait(200);
  try {
    const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    socket = new WebSocket(targets.find(target => target.type === 'page').webSocketDebuggerUrl);
  } catch { /* Chrome is still starting */ }
}
if (!socket) stop('Chrome did not start.');
await new Promise(resolve => socket.addEventListener('open', resolve));

let lastId = 0;
const pending = new Map();
socket.addEventListener('message', event => {
  const message = JSON.parse(event.data);
  pending.get(message.id)?.(message.result);
});
const send = (method, params = {}) => new Promise(resolve => {
  pending.set(++lastId, resolve);
  socket.send(JSON.stringify({ id: lastId, method, params }));
});

const open = async (address, width, height, scale) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: width === 390 });
  const { errorText } = await send('Page.navigate', { url: address });
  if (errorText) stop(`${address}: ${errorText}`);
  await wait(4500);
};
const save = async name => {
  const { data } = await send('Page.captureScreenshot', { format: 'webp', quality: 86 });
  writeFileSync(join(folder, `${name}.webp`), Buffer.from(data, 'base64'));
  console.log(`assets/projects/${id}/${name}.webp`);
};
const rescale = async (width, height, scale) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: width === 390 });
  await wait(600);
};

mkdirSync(folder, { recursive: true });
await open(url, 1280, 800, 1.5);
const { result } = await send('Runtime.evaluate', {
  expression: `(document.querySelector('link[rel="apple-touch-icon"]') ?? document.querySelector('link[rel~="icon"]'))?.href ?? new URL('/favicon.ico', location.href).href`,
});
if (!onlyIcon) {
  await save('desktop-1920');
  await rescale(1280, 800, 0.75);
  await save('desktop-960');
  await open(url, 390, 844, 2);
  await save('phone-780');
  await rescale(390, 844, 1);
  await save('phone-390');
}

const frame = `<style>body{margin:0;background:#17171a}img{display:block;width:96px;height:96px;object-fit:contain}</style><img src="${result.value}">`;
await open(`data:text/html,${encodeURIComponent(frame)}`, 96, 96, 1);
await save('icon');
stop();
