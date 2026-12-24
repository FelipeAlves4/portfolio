import test from 'node:test';
import assert from 'node:assert/strict';
import { motionMode } from '../src/scripts/motion/mode.ts';
import { shouldRun3D } from '../src/scripts/hero3d/gate.ts';

for (const [width, height, reducedMotion, expected] of [
  [1440, 900, true, 'none'],
  [375, 812, true, 'none'],
  [1440, 900, false, 'pinned'],
  [1024, 700, false, 'pinned'],
  [1366, 650, false, 'simple'],
  [375, 812, false, 'simple'],
] as const) {
  test(`${width}x${height}${reducedMotion ? ' reduzido' : ''} -> ${expected}`, () => {
    assert.equal(motionMode({ width, height, reducedMotion }), expected);
  });
}

const ok = { width: 1440, finePointer: true, reducedMotion: false, webgl: true };
test('3D liga no computador', () => assert.equal(shouldRun3D(ok), true));
for (const [name, change] of [
  ['tela estreita', { width: 1023 }],
  ['toque', { finePointer: false }],
  ['reduzir movimento', { reducedMotion: true }],
  ['sem WebGL', { webgl: false }],
] as const) {
  test(`3D desliga: ${name}`, () => assert.equal(shouldRun3D({ ...ok, ...change }), false));
}
