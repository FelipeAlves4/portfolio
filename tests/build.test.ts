import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const page = (path = 'index.html') => readFileSync(`dist/${path}`, 'utf8');

test('imagens leves', () => {
  const images = page().match(/<img [^>]*>/g) ?? [];
  const projectImages = images.filter((tag) => /projeto|PsiGestão|VÉRTICE/i.test(tag));
  assert.ok(projectImages.length >= 4);
  for (const tag of projectImages) {
    const src = tag.match(/ src="([^"]+)"/)![1];
    assert.match(src, /^\/_astro\//, tag);
    const files = [src, ...(tag.match(/\/_astro\/[^\s",]+/g) ?? [])];
    for (const file of files) assert.ok(statSync(`dist${file}`).size <= 250 * 1024, file);
  }
});

test('sem conteúdo escondido', () => {
  assert.doesNotMatch(page(), /class="[^"]*\b(reveal|motion-reveal)\b/);
});

test('sem efeitos antigos', () => {
  assert.doesNotMatch(page(), /site-noise|data-cursor-glow/);
});
