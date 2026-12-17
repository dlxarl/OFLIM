// Film preset catalog: every preset carries a complete, well-formed process definition.
const test = require('node:test');
const assert = require('node:assert/strict');
const { FILM_PRESETS, FILM_SIZES, COLOUR_FILTERS, buildToneCurveSpline } = require('../engine/presets.js');

const HUES = ['red', 'orange', 'yellow', 'green', 'aqua', 'blue', 'purple', 'magenta'];
const GRAIN_KEYS = [
  'blurRadius', 'grainFilterSize', 'scaling',
  'shadowIntensity', 'midIntensity', 'highlightIntensity',
  'shadowResponse', 'midResponse', 'highlightResponse'
];
const BLEND_MODES = ['Lighten', 'Soft Light', 'Addition'];

test('catalog has 19 presets with unique ids and codes', () => {
  assert.equal(FILM_PRESETS.length, 19);
  assert.equal(new Set(FILM_PRESETS.map(p => p.id)).size, 19);
  assert.equal(new Set(FILM_PRESETS.map(p => p.code)).size, 19);
});

test('every preset has display metadata', () => {
  for (const p of FILM_PRESETS) {
    for (const key of ['id', 'code', 'name', 'brand', 'year']) {
      assert.equal(typeof p[key], 'string', `${p.code}.${key}`);
      assert.ok(p[key].length > 0, `${p.code}.${key} is empty`);
    }
    assert.ok(Number.isFinite(p.iso) && p.iso > 0, `${p.code}.iso`);
  }
});

for (const p of FILM_PRESETS) {
  test(`${p.code}: process definition`, () => {
    const proc = p.process;
    assert.ok(proc, 'process block missing');

    for (const key of ['contrast', 'highlights', 'shadows', 'texture']) {
      const v = proc.baseControls[key];
      assert.ok(Number.isFinite(v) && v >= -100 && v <= 100, `baseControls.${key} = ${v}`);
    }

    assert.equal(proc.toneCurve.length, 5, 'tone curve has 5 points');
    let lastX = -1;
    for (const [x, y] of proc.toneCurve) {
      assert.ok(x >= 0 && x <= 255 && y >= 0 && y <= 255, `point [${x}, ${y}] out of range`);
      assert.ok(x > lastX, 'tone curve inputs must increase');
      lastX = x;
    }

    assert.deepEqual(Object.keys(proc.colorMix).sort(), [...HUES].sort());
    for (const h of HUES) {
      const v = proc.colorMix[h];
      assert.ok(Number.isFinite(v) && v >= -100 && v <= 100, `colorMix.${h} = ${v}`);
    }

    const pf = proc.physicalFilm;
    assert.ok(BLEND_MODES.includes(pf.highlightBlendMode), `blend mode ${pf.highlightBlendMode}`);
    for (const key of ['gelatinBlur', 'gelatinIntensity', 'gelatinThreshold', 'highlightBlur', 'highlightIntensity', 'highlightThreshold']) {
      assert.ok(Number.isFinite(pf[key]) && pf[key] >= 0 && pf[key] <= 100, `physicalFilm.${key} = ${pf[key]}`);
    }

    for (const size of FILM_SIZES) {
      const def = proc.filmSizes[size.id] && proc.filmSizes[size.id].grainDef;
      assert.ok(def, `grain definition for ${size.id} missing`);
      for (const key of GRAIN_KEYS) {
        assert.ok(Number.isFinite(def[key]) && def[key] >= 0, `${size.id}.${key} = ${def[key]}`);
      }
      assert.ok(def.scaling > 0, `${size.id}.scaling must be positive`);
    }
  });
}

test('film sizes are 135, 120 and 4x5', () => {
  assert.deepEqual(FILM_SIZES.map(s => s.id), ['135', '120', '4x5']);
});

test('colour filters: "none" first, normalisable weights, hex colours', () => {
  assert.equal(COLOUR_FILTERS[0].id, 'none');
  assert.equal(new Set(COLOUR_FILTERS.map(f => f.id)).size, COLOUR_FILTERS.length);
  for (const f of COLOUR_FILTERS) {
    assert.equal(f.weights.length, 3, f.id);
    assert.ok(f.weights.every(w => w >= 0), `${f.id} has a negative weight`);
    assert.ok(f.weights.reduce((a, b) => a + b, 0) > 0, `${f.id} weights sum to zero`);
    assert.match(f.hex, /^#[0-9a-f]{6}$/i, f.id);
  }
});

test('tone curve spline passes through its control points and stays in 0..1', () => {
  for (const p of FILM_PRESETS) {
    const curve = buildToneCurveSpline(p.process.toneCurve);
    for (const [x, y] of p.process.toneCurve) {
      assert.ok(Math.abs(curve(x / 255) - y / 255) < 1e-6, `${p.code} misses [${x}, ${y}]`);
    }
    for (let i = 0; i <= 255; i++) {
      const v = curve(i / 255);
      assert.ok(v >= 0 && v <= 1, `${p.code} curve(${i}) = ${v}`);
    }
  }
});
