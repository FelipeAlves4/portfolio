import test from 'node:test';
import assert from 'node:assert/strict';
import { motionMode } from '../src/scripts/motion/mode.ts';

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
