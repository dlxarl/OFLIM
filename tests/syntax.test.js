// Every shipped script parses, and the version shown in the app matches package.json.
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const SOURCES = ['main.js', 'preload.js', 'renderer.js', 'sw.js']
  .concat(['engine', 'ui'].flatMap(dir =>
    fs.readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.js')).map(f => `${dir}/${f}`)));

for (const file of SOURCES) {
  test(`${file} parses`, () => {
    execFileSync(process.execPath, ['--check', path.join(ROOT, file)], { stdio: 'pipe' });
  });
}

test('index.html loads only scripts that exist', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]);
  assert.ok(scripts.length > 0);
  for (const src of scripts) assert.ok(fs.existsSync(path.join(ROOT, src)), `missing ${src}`);
});

test('engine version in the app matches package.json', () => {
  const { version } = require('../package.json');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(html.includes(`OFLIM Core-Sensitometry v${version}`), `index.html does not show v${version}`);
});
