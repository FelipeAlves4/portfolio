import test from 'node:test';
import assert from 'node:assert/strict';
import * as data from '../src/data/projects.ts';

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('principais na ordem', () => {
  assert.deepEqual(data.mainProjects.map((p) => p.slug), ['psigestao', 'vertice', 'doria-cucina-italiana', 'cafe-caramello']);
});

test('nenhum projeto some', () => {
  assert.equal(data.projects.length, 11);
  assert.equal(new Set(data.projects.map((p) => p.slug)).size, 11);
  assert.equal(data.mainProjects.length + data.otherProjects.length, 11);
});

test('cores legíveis', () => {
  for (const { slug, theme } of data.mainProjects) {
    assert.ok(theme, `${slug} sem tema`);
    assert.ok(contrast('#E7E7E7', theme.bg) >= 7, `${slug}: texto sobre fundo`);
    assert.ok(contrast(theme.accent, theme.bg) >= 4.5, `${slug}: destaque sobre fundo`);
  }
});
