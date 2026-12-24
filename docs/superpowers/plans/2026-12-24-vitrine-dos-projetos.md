# Vitrine dos Projetos: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesenhar o portfólio em torno dos projetos, com uma cor por projeto, animações com GSAP e uma abertura 3D com Three.js.

**Architecture:** Site estático em Astro. O HTML e o CSS mostram tudo sem JavaScript; GSAP e Three.js entram por cima, como melhoria. As decisões de "o que anima onde" ficam em funções puras testáveis.

**Tech Stack:** Astro 5, TypeScript, Tailwind 4, gsap ^3.15, three ^0.188 (+ @types/three), @fontsource-variable/bricolage-grotesque, @fontsource-variable/instrument-sans, `node:test` (sem biblioteca de teste nova).

**Spec:** `docs/superpowers/specs/2026-12-24-portfolio-redesign-design.md`

**Skills a consultar:** `gsap-core`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-performance`, `choreograph`, `animation-performance`, `frontend-design`.

## Global Constraints

- Não inventar vendas, métricas, clientes ou depoimentos. Sem retrato gerado por IA.
- Manter o aviso do 99Freelas e os endereços `/projetos/<slug>`, inclusive `rogeiro-construtor` (grafia atual).
- Base escura; laranja `#F24C00` nos botões e na marca; texto `#E7E7E7`.
- Títulos em Bricolage Grotesque, textos em Instrument Sans, hospedadas no próprio site.
- Todo texto visível sem JavaScript. Com "reduzir movimento", nada se move sozinho nem prende a rolagem.
- Three.js só é baixado no computador e só na página inicial.
- Lighthouse celular: desempenho ≥ 90, acessibilidade ≥ 95.
- Textos atuais permanecem, salvo o encurtamento da abertura. Português do Brasil.
- Trabalho na branch `feat/vitrine-dos-projetos`. Commits locais; sem push nem merge na `main` sem autorização.

## Review Focus

1. Notebook com tela baixa (altura < 700 px): a seção fixada cortaria texto e botão. Deve usar a entrada simples.
2. Clicar em "Sobre" ou "Serviços" no menu, depois das seções fixadas: deve parar no título certo.
3. Voltar do case para a página inicial: cores, posição e 3D corretos, sem tela em branco.
4. Redimensionar ou girar a tela cruzando 1024 px: sem espaços vazios nem texto preso invisível.
5. WebGL indisponível ou contexto perdido: a imagem parada continua aparecendo.

## Arquivos

- `src/data/projects.ts`: dados, nível (`principal`/`outro`) e cores.
- `src/data/projectImages.ts`: slug → imagem importada (separado para `projects.ts` rodar no Node).
- `src/assets/projects/`: capturas, movidas de `public/images/projects/`.
- `src/styles/`: `tokens.css`, `global.css` (base), com o estilo de cada bloco no próprio componente; `animations.css` sai.
- `src/components/home/`: `Hero`, `Showcase`, `ShowcaseItem`, `OtherProjects`.
- `src/scripts/`: `main.ts` (menu e inicialização), `motion/mode.ts`, `motion/index.ts`, `hero3d/gate.ts`, `hero3d/scene.ts`.
- `tests/`: `data.test.ts`, `logic.test.ts`, `build.test.ts` (lê `dist/`).

---

### Task 1: Branch, testes e modelo de dados

**Files:** Modify `src/data/projects.ts`, `package.json`, `.gitignore`, `src/sections/Projects.astro`; Create `tests/data.test.ts`

**Interfaces — Produces:**
```ts
export interface ProjectTheme { bg: string; accent: string } // hex #RRGGBB
export interface Project { /* campos atuais, sem `featured` e `image` */
  tier: 'principal' | 'outro'; hasImage: boolean; theme?: ProjectTheme }
export const mainProjects: Project[];  // na ordem de exibição
export const otherProjects: Project[];
```

- [ ] **Step 1:** `git switch -c feat/vitrine-dos-projetos`; acrescentar `.claude/` ao `.gitignore` (skills de terceiros não entram no repositório público); commit de `.gitignore` e `docs/`.
- [ ] **Step 2:** Adicionar `"test": "node --test \"tests/{data,logic}.test.ts\""` e `"test:build": "node --test tests/build.test.ts"` ao `package.json`.
- [ ] **Step 3:** Escrever `tests/data.test.ts`:
  - `principais na ordem`: slugs iguais a `['psigestao','vertice','doria-cucina-italiana','cafe-caramello']`.
  - `nenhum projeto some`: `projects.length === 11`, slugs únicos, todo projeto em um dos dois níveis.
  - `cores legíveis`: todo principal tem `theme`; contraste WCAG de `#E7E7E7` sobre `bg` ≥ 7 e de `accent` sobre `bg` ≥ 4.5.
- [ ] **Step 4:** `npm test` → FAIL (`mainProjects` não existe).
- [ ] **Step 5:** Implementar o modelo. Tirar `bg` e `accent` de cada captura (tom escurecido no fundo). Ajustar `Projects.astro` e `ProjectCard.astro` para os campos novos, mantendo o visual.
- [ ] **Step 6:** `npm test` → PASS; `npm run build` → 13 páginas.
- [ ] **Step 7:** Commit `feat: níveis e cores dos projetos`.

### Task 2: Imagens otimizadas

**Files:** Create `src/data/projectImages.ts`, `tests/build.test.ts`; Move `public/images/projects/*` → `src/assets/projects/`; Modify `ProjectCard.astro`, `VerticePreview.astro`, `Hero.astro`, `[slug].astro`, `BaseLayout.astro`

**Interfaces — Produces:** `export const projectImages: Partial<Record<string, ImageMetadata>>` (chave = slug).

- [ ] **Step 1:** Teste `imagens leves`: em `dist/index.html`, todo `<img>` de projeto aponta para `/_astro/` e nenhum arquivo referenciado passa de 250 KB.
- [ ] **Step 2:** `npm run build && npm run test:build` → FAIL.
- [ ] **Step 3:** Usar `<Image>` de `astro:assets` (WebP, larguras responsivas). Imagem de compartilhamento via `getImage`. Os retratos em `public/images/profile/` ficam como estão. Duplicatas não usadas (`cafe-caramelo.jpg`, `master-food.jpg`) ficam.
- [ ] **Step 4:** Repetir → PASS. Commit `perf: imagens otimizadas pelo Astro`.

### Task 3: Identidade visual

**Files:** Create `src/styles/tokens.css`; Modify `global.css`, `BaseLayout.astro`, `Header.astro`, `Footer.astro`, `main.ts`; Delete `animations.css`

**Interfaces — Produces:** variáveis `--bg`, `--accent`, `--ink`, `--orange`, `--text`, `--muted`, `--font-display`, `--font-body`. `--bg` e `--accent` registradas com `@property` para transicionarem.

- [ ] **Step 1:** Testes em `build.test.ts`: `sem conteúdo escondido` (HTML sem classes `reveal`/`motion-reveal`) e `sem efeitos antigos` (sem `site-noise`, `data-cursor-glow`).
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Instalar as fontes; criar os tokens; remover brilho, ruído, inclinação, magnetismo e revelações por classe. `main.ts` fica com menu, cabeçalho rolado, barra de progresso e link ativo. Menu: Projetos, Serviços, Sobre; botão do WhatsApp visível também no celular.
- [ ] **Step 4:** Rodar → PASS. Conferir no navegador em 375 px e 1440 px. Commit `feat: nova identidade visual`.

### Task 4: Nova página inicial

**Files:** Create `src/components/home/{Hero,Showcase,ShowcaseItem,OtherProjects}.astro`; Modify `index.astro`, `Process.astro`, `SocialProof.astro`, `Services.astro`, `About.astro`, `FAQ.astro`, `ContactCTA.astro`; Delete `Hero.astro`, `Projects.astro`, `WhyMe.astro`, `Stack.astro` e os componentes/dados sem uso

**Interfaces — Produces:**
- Cada principal: `<article data-showcase data-bg="#…" data-accent="#…">` com filhos `data-showcase-screen` e `data-showcase-copy`.
- Abertura: `<h1 data-hero-title>` e `<div data-hero-stage>` com a composição parada em `data-hero-fallback`.

- [ ] **Step 1:** Testes: `ordem das seções` (ids `inicio, projetos, outros, avaliacao, servicos, processo, sobre, duvidas, contato`); `quatro vitrines` na ordem dos slugs; `outros listam 7`; `links` (todo CTA de WhatsApp usa `wa.me/5514996954298`; aviso do 99Freelas presente).
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Montar a página estática conforme o esboço do desenho. Abertura: título atual + uma frase ("Sites, sistemas web e automações sob medida, do planejamento à publicação.") + botão. Os 4 pontos do `WhyMe` entram em "Como trabalho". Outros trabalhos: lista; imagem ao passar o mouse ou focar; miniatura fixa sem mouse.
- [ ] **Step 4:** Rodar → PASS. Conferir 375 px e 1440 px com JavaScript desligado. Commit `feat: vitrine dos projetos`.

### Task 5: Animações com GSAP

**Files:** Create `src/scripts/motion/{mode,index}.ts`, `tests/logic.test.ts`; Modify `main.ts`

**Interfaces — Produces:**
```ts
export type MotionMode = 'pinned' | 'simple' | 'none';
export function motionMode(env: { width: number; height: number; reducedMotion: boolean }): MotionMode;
export function initMotion(): void;
```

- [ ] **Step 1:** Testes: `reducedMotion → 'none'`; `1440×900 → 'pinned'`; `1024×700 → 'pinned'`; `1366×650 → 'simple'`; `375×812 → 'simple'`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar. Usar `gsap.matchMedia()` com as mesmas condições, para desfazer ao redimensionar. Título com `SplitText` por linha, total < 1 s, só depois de `document.fonts.ready`. `pinned`: fixa cada vitrine e monta a tela com `scrub`. `simple`: entrada curta sem fixar. Nos três modos, a vitrine no centro define `--bg`/`--accent` (em `none`, sem transição). Fora das vitrines, volta à cor base. Demais seções (`data-enter`): entrada curta e discreta, só em `pinned` e `simple`, sem esconder nada por CSS.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** No navegador: conferir os itens 1, 2 e 4 do Review Focus e "reduzir movimento". Commit `feat: animações de rolagem`.

### Task 6: Abertura 3D

**Files:** Create `src/scripts/hero3d/{gate,scene}.ts`; Modify `main.ts`, `home/Hero.astro`, `tests/logic.test.ts`, `tests/build.test.ts`

**Interfaces — Produces:**
```ts
export function shouldRun3D(env: { width: number; finePointer: boolean; reducedMotion: boolean; webgl: boolean }): boolean;
export function mountHeroScene(stage: HTMLElement, textureUrls: string[]): () => void; // retorna a limpeza
```

- [ ] **Step 1:** Testes: verdadeiro só com `width ≥ 1024`, `finePointer`, `!reducedMotion`, `webgl` (um caso falso para cada condição); em `build.test.ts`, `three só sob demanda`: nenhum `<script src>` ou `modulepreload` das páginas aponta para o pacote do three.
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Implementar com `import()` dinâmico após o carregamento. Quatro planos com as telas principais em perspectiva, flutuação lenta, inclinação leve pelo mouse. Pixel ratio máximo 2; parar o laço fora da tela e com a aba oculta. A imagem parada só some depois do primeiro quadro; em erro ou `webglcontextlost`, ela volta. Limpar em `pagehide` e remontar em `pageshow`.
- [ ] **Step 4:** Rodar → PASS. No navegador: itens 3 e 5 do Review Focus; rede em 375 px sem o three. Commit `feat: abertura 3D`.

### Task 7: Páginas dos projetos

**Files:** Modify `src/pages/projetos/[slug].astro`, `404.astro`, `ShowcaseItem.astro`, `OtherProjects.astro`, `global.css`

**Interfaces — Consumes:** `Project.theme`, `projectImages`.

- [ ] **Step 1:** Testes: `11 páginas de case` geradas; `case usa a cor do projeto` (`--bg` do tema no HTML de cada principal); ObservaMarília sem imagem mostra o aviso de captura.
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Aplicar identidade e cor. `@view-transition { navigation: auto; }` e `view-transition-name: tela-<slug>` na captura da lista e do case; desligado com "reduzir movimento".
- [ ] **Step 4:** Rodar → PASS. Commit `feat: páginas de case com a cor do projeto`.

### Task 8: Verificação final

**Files:** Modify `README.md`, `.github/workflows/build.yml`

- [ ] **Step 1:** CI: rodar `npm test`, `npm run build`, `npm run test:build`.
- [ ] **Step 2:** Localmente, os três → PASS.
- [ ] **Step 3:** `npm run preview` e `npx lighthouse http://localhost:4321 --only-categories=performance,accessibility` (celular) → ≥ 90 e ≥ 95. Abaixo disso, corrigir a causa e repetir.
- [ ] **Step 4:** Percorrer a página em 375, 768 e 1440 px, com e sem "reduzir movimento"; conferir todos os links externos.
- [ ] **Step 5:** Atualizar o README (organização nova, testes). Commit `docs: atualiza README e CI`.
