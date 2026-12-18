// Web build: manifest, icons and the service worker's offline cache stay in step with the app.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const html = read('index.html');
const sw = read('sw.js');
const manifest = JSON.parse(read('manifest.webmanifest'));

// Paths listed in the service worker's ASSETS array
const precached = JSON.parse(
  sw.match(/const ASSETS = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"').replace(/,\s*\]/, ']')
);

function pngSize(file) {
  const buf = fs.readFileSync(path.join(ROOT, file));
  assert.equal(buf.toString('ascii', 1, 4), 'PNG', `${file} is not a PNG`);
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}

test('manifest describes an installable standalone app', () => {
  assert.equal(manifest.name, 'OFLIM');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, './');
  assert.ok(manifest.icons.some(i => i.sizes === '192x192' && i.purpose === 'any'));
  assert.ok(manifest.icons.some(i => i.sizes === '512x512' && i.purpose === 'any'));
  assert.ok(manifest.icons.some(i => i.sizes === '512x512' && i.purpose === 'maskable'));
});

test('manifest icons exist at their stated size', () => {
  for (const icon of manifest.icons) {
    const [w, h] = pngSize(icon.src);
    assert.equal(`${w}x${h}`, icon.sizes, icon.src);
  }
});

test('index.html links the manifest and icons that exist', () => {
  const links = [...html.matchAll(/<link[^>]+rel="(?:manifest|icon|apple-touch-icon)"[^>]+href="([^"]+)"/g)].map(m => m[1]);
  for (const href of ['manifest.webmanifest', 'favicon.ico', 'assets/pwa/apple-touch-icon.png']) {
    assert.ok(links.includes(href), `index.html does not link ${href}`);
  }
  for (const href of links) assert.ok(fs.existsSync(path.join(ROOT, href)), `missing ${href}`);
  assert.deepEqual(pngSize('assets/pwa/apple-touch-icon.png'), [180, 180]);
});

test('every precached file exists', () => {
  for (const file of precached) {
    if (file === './') continue;
    assert.ok(fs.existsSync(path.join(ROOT, file)), `sw.js precaches missing ${file}`);
  }
});

test('the offline cache holds every script, style, font and icon the page uses', () => {
  const used = [
    ...[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]),
    ...[...html.matchAll(/<link[^>]+href="([^"]+)"/g)].map(m => m[1]),
    ...[...read('style.css').matchAll(/url\('([^']+)'\)/g)].map(m => m[1]),
    ...manifest.icons.map(i => i.src)
  ];
  for (const file of used) assert.ok(precached.includes(file), `sw.js does not precache ${file}`);
});

test('service worker cache is versioned with the app', () => {
  const { version } = require('../package.json');
  assert.ok(sw.includes(`const VERSION = '${version}';`), `sw.js VERSION is not ${version}`);
});
