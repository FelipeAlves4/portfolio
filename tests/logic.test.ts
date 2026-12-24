import test from 'node:test';
import assert from 'node:assert/strict';
import { motionMode } from '../src/scripts/motion/mode.ts';
import { ringPositions, CARD } from '../src/scripts/ring/positions.ts';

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

test('o primeiro cartão começa na frente, embaixo e no centro', () => {
  const [first, ...rest] = ringPositions(8, 0);
  assert.equal(Math.round(first.x), 50);
  assert.ok(rest.every((card) => card.y < first.y && card.z < first.z));
});

test('nenhum cartão sai do palco em qualquer giro', () => {
  for (let rotation = 0; rotation < 360; rotation += 3) {
    for (const { x, y } of ringPositions(8, rotation)) {
      assert.ok(x - CARD.width / 2 >= 0 && x + CARD.width / 2 <= 100, `x ${x} no giro ${rotation}`);
      assert.ok(y - CARD.height / 2 >= 0 && y + CARD.height / 2 <= 100, `y ${y} no giro ${rotation}`);
    }
  }
});

test('girar uma posição leva cada cartão ao lugar do seguinte', () => {
  const before = ringPositions(8, 0);
  const after = ringPositions(8, 45);
  assert.ok(Math.abs(after[0].x - before[1].x) < 1e-9 && Math.abs(after[0].y - before[1].y) < 1e-9);
});
