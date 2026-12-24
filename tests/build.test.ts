import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { mainProjects } from '../src/data/projects.ts';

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

test('ordem das seções', () => {
  const ids = [...page().matchAll(/<section[^>]* id="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids, ['inicio', 'projetos', 'outros', 'avaliacao', 'servicos', 'processo', 'sobre', 'duvidas', 'contato']);
});

test('quatro vitrines na ordem', () => {
  const slugs = [...page().matchAll(/<article[^>]*data-showcase="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(slugs, ['psigestao', 'vertice', 'doria-cucina-italiana', 'cafe-caramello']);
});

test('outros listam 7', () => {
  assert.equal(page().match(/data-other-project/g)?.length, 7);
});

test('links de contato', () => {
  const links = [...page().matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(links.length >= 3);
  for (const link of links) assert.match(link, /^https:\/\/wa\.me\/5514996954298\?text=/);
  assert.match(page(), /regras da plataforma/);
});

test('11 páginas de case', () => {
  assert.equal(readdirSync('dist/projetos').length, 11);
});

test('case usa a cor do projeto', () => {
  for (const { slug, theme } of mainProjects) {
    const html = page(`projetos/${slug}/index.html`);
    assert.match(html, new RegExp(`<body[^>]*style="--bg:${theme!.bg};--accent:${theme!.accent}`), slug);
    assert.ok(html.includes(`view-transition-name:tela-${slug}`), slug);
    assert.ok(page().includes(`view-transition-name:tela-${slug}`), slug);
  }
});

test('case sem captura avisa', () => {
  assert.match(page('projetos/observamarilia/index.html'), /Captura em preparação/);
});

test('abertura mostra a tela real da VÉRTICE, não a foto da campanha', () => {
  const tag = (page().match(/<img [^>]*>/g) ?? []).find((img) => img.includes('hero-screen') && img.includes('VÉRTICE'))!;
  assert.match(tag, / src="\/_astro\/vertice-loja\./);
});

test('imagem de compartilhamento leve', () => {
  for (const path of ['index.html', ...readdirSync('dist/projetos').map((slug) => `projetos/${slug}/index.html`)]) {
    const url = new URL(page(path).match(/property="og:image" content="([^"]+)"/)![1]);
    assert.match(url.pathname, /\.jpe?g$/, path);
    assert.ok(statSync(`dist${url.pathname}`).size <= 300 * 1024, `${path} ${url.pathname}`);
  }
});

test('galeria da abertura leva a 8 cases, os principais primeiro', () => {
  const slugs = [...page().matchAll(/<a[^>]*data-ring-card[^>]*href="\/projetos\/([^"]+)"/g)].map((m) => m[1]);
  assert.equal(slugs.length, 8);
  assert.deepEqual(slugs.slice(0, 4), mainProjects.map((p) => p.slug));
});

test('sem three no pacote', () => {
  for (const file of readdirSync('dist/_astro').filter((name) => name.endsWith('.js'))) {
    assert.ok(!readFileSync(`dist/_astro/${file}`, 'utf8').includes('WebGLRenderer'), file);
  }
});

test('a galeria não usa a classe "ring", que o Tailwind desenha como moldura', () => {
  const tag = page().match(/<div[^>]*data-ring(?![-\w])[^>]*>/)![0];
  assert.doesNotMatch(tag, /class="(?:[^"]*\s)?ring(?:\s[^"]*)?"/);
});

test('o título da abertura anima pelo CSS, sem o script escondê-lo depois de pintado', () => {
  const read = (ext: string) => readdirSync('dist/_astro').filter((name) => name.endsWith(ext)).map((name) => readFileSync(`dist/_astro/${name}`, 'utf8')).join('\n');
  assert.ok(!read('.js').includes('data-hero-title'), 'o script ainda mexe no título');
  const css = read('.css') + page();
  assert.match(css, /@keyframes hero-title-rise/);
  assert.match(css, /prefers-reduced-motion:\s*no-preference\)\{[^}]*\[data-hero-title\][^{]*\{animation:/);
});

test('depoimento do cliente Rogério aparece com as palavras dele e link para o case', () => {
  const section = page().match(/<section[^>]*id="avaliacao".*?<\/section>/s)![0];
  assert.match(section, /O Felipe me ajudou muito, estava precisando de algo para demonstrar meus serviços e ele resolveu essa dor! Agradeço ao Felipe, nota 5, com certeza vou fazer mais projetos com ele!/);
  assert.match(section, /href="\/projetos\/rogeiro-construtor"/);
  assert.equal(section.match(/Cinco de cinco estrelas/g)!.length, 2);
});
