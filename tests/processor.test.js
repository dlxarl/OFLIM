// GPU processor: shader / uniform wiring and deterministic grain, checked without a GL context.
const test = require('node:test');
const assert = require('node:assert/strict');

global.buildToneCurveSpline = require('../engine/presets.js').buildToneCurveSpline;
const { OfllimProcessor } = require('../engine/processor.js');

test('every uniform the processor binds is declared in the shaders', () => {
  const source = OfllimProcessor.getVertexShaderSource() + OfllimProcessor.getFragmentShaderSource();
  for (const name of OfllimProcessor.UNIFORM_NAMES) {
    const bare = name.replace(/\[0\]$/, '');
    assert.match(source, new RegExp(`uniform\\s+\\w+\\s+${bare}\\b`), `${bare} is not declared`);
  }
});

test('every uniform declared in the fragment shader is bound', () => {
  const declared = [...OfllimProcessor.getFragmentShaderSource().matchAll(/uniform\s+\w+\s+(\w+)/g)].map(m => m[1]);
  const bound = OfllimProcessor.UNIFORM_NAMES.map(n => n.replace(/\[0\]$/, ''));
  for (const name of declared) assert.ok(bound.includes(name), `${name} is declared but never bound`);
});

test('shaders are GLSL ES 3.00', () => {
  assert.ok(OfllimProcessor.getVertexShaderSource().startsWith('#version 300 es'));
  assert.ok(OfllimProcessor.getFragmentShaderSource().startsWith('#version 300 es'));
});

test('grain noise is deterministic per seed and differs between seeds', () => {
  const a = new OfllimProcessor();
  const b = new OfllimProcessor();
  a.generateNoiseData(42);
  b.generateNoiseData(42);
  assert.deepEqual(a.noiseData, b.noiseData);

  b.generateNoiseData(43);
  assert.notDeepEqual(a.noiseData, b.noiseData);
});

test('grain noise is centred on mid-grey', () => {
  const p = new OfllimProcessor();
  p.generateNoiseData(1337);
  let sum = 0;
  for (const v of p.noiseData) sum += v;
  const mean = sum / p.noiseData.length;
  assert.ok(Math.abs(mean - 128) < 2, `mean ${mean}`);
});
