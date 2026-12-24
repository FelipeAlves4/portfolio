# Redesenho do portfólio: "Vitrine dos projetos"

Data: 24/12/2026. Situação: aguardando aprovação do Felipe.

Os itens marcados com **(proposta)** são decisões minhas, ainda não confirmadas por você.

## Objetivo

Deixar o portfólio muito mais bonito, com cara própria e boas animações. **(proposta)** O propósito é conseguir clientes: donos de negócio e profissionais que precisam de um site ou sistema. A ação principal do visitante é chamar no WhatsApp.

**Deu certo se:** o visitante vê um trabalho real logo na abertura, entende o que você faz sem rolar muito e acha o WhatsApp de qualquer ponto da página.

**Fora do escopo:** blog, painel de administração, outro idioma, troca de framework ou de domínio, novos projetos.

**Seria um fracasso se:** a animação atrapalhasse a leitura, o celular ficasse lento ou a página parecesse um modelo pronto.

## Restrições (vêm do projeto atual)

- Não inventar vendas, métricas, clientes ou depoimentos.
- Não usar retrato gerado por IA. Só a sua foto real.
- Manter o aviso sobre as regras do 99Freelas.
- Manter os endereços `/projetos/<nome>`, para não quebrar links já enviados.
- Manter Astro, TypeScript e Tailwind.

## Caminhos considerados

| Caminho | Ganha | Perde |
|---|---|---|
| A. Polir o atual | Rápido e de baixo risco | Muda pouco |
| **B. Vitrine dos projetos (escolhido)** | Identidade própria, com o trabalho em primeiro plano | Mais trabalho; exige boas capturas |
| C. Experiência 3D completa | Impressiona mais | Pesa no celular e distrai quem quer contratar |

Você escolheu o B.

## Identidade visual (proposta)

- **Ideia central:** cada projeto principal tem a própria cor, tirada da tela dele. Ao rolar até o projeto, o fundo e os detalhes da página assumem essa cor. A identidade vem do seu trabalho, não de um enfeite.
- **Base:** escura, como hoje. O laranja `#F24C00` continua sendo a sua cor, nos botões e na marca.
- **Letras:** Bricolage Grotesque nos títulos e Instrument Sans nos textos, hospedadas no próprio site.
- **Retirar:** brilho que segue o mouse, ruído de fundo, inclinação em todos os cartões e botões "magnéticos". Muitos efeitos pequenos competem com o principal.

## A página, de cima para baixo

```
┌──────────────────────────────────────────────┐
│ FA.          Projetos  Serviços  Sobre  [Zap]│
│                                              │
│  Título grande                  ▱ ▱          │
│  Uma frase sobre o que faço    ▱ ▱  telas    │
│  [Conversar no WhatsApp]        ▱ ▱  em 3D   │
├──────────────────────────────────────────────┤
│  PsiGestão          ┌─────────────────────┐  │
│  problema, solução  │    tela do projeto  │  │ ← fundo na cor
│  [Ver case]         └─────────────────────┘  │   do projeto
│  (repete: VÉRTICE, Doria, Café Caramello)    │
├──────────────────────────────────────────────┤
│  Outros trabalhos: lista compacta            │
│  Avaliação do 99Freelas                      │
│  Serviços: site ou sistema                   │
│  Como trabalho (4 passos)                    │
│  Sobre, com a foto real                      │
│  Dúvidas                                     │
│  Contato                                     │
└──────────────────────────────────────────────┘
```

- **Abertura:** mantém a mensagem atual ("mais do que um site bonito") com menos texto. **(proposta)**
- **Projetos principais:** PsiGestão, VÉRTICE, Doria Cucina Italiana e Café Caramello, nessa ordem.
- **Outros trabalhos:** os demais, inclusive o TechLearn (hoje em destaque), em lista. A imagem aparece ao passar o mouse; no celular, miniatura fixa. Nenhum projeto é apagado.
- **Fusão:** a seção "Mais do que entregar código" entra em "Como trabalho", para não repetir a ideia. **(proposta)**
- **Páginas de cada projeto:** mesma identidade e cor do projeto, mesmo conteúdo. A tela desliza da lista para a página (transição do próprio navegador; onde não houver suporte, troca normal).

## Animações

- **Abertura em 3D (Three.js):** as telas reais dos projetos flutuam em perspectiva e reagem de leve ao mouse. É o único efeito 3D. Carrega depois do texto. No celular, com "reduzir movimento" ou sem WebGL, aparece uma imagem parada.
- **Título:** entra linha por linha (GSAP SplitText), em menos de 1 segundo.
- **Projetos (GSAP ScrollTrigger):** no computador, a seção fica fixa enquanto a tela se monta e o texto entra. No celular, entrada simples, sem travar a rolagem.
- **Resto da página:** entradas curtas e discretas.

## Regras técnicas

- Todo o texto aparece mesmo se o JavaScript falhar. Hoje a abertura fica invisível até o script rodar.
- Com "reduzir movimento" ativado, nada se move sozinho nem fica preso na rolagem.
- Imagens convertidas e redimensionadas pelo Astro. Hoje algumas têm cerca de 2 MB.
- Three.js só é baixado no computador, e só na página inicial.
- Meta no Lighthouse para celular: desempenho 90 ou mais, acessibilidade 95 ou mais.
- Dependências novas: `gsap`, `three` e as duas fontes.

## Como conferir

- `npm run build` sem erros.
- Teste no navegador em tamanho de computador e de celular, com e sem "reduzir movimento".
- Todos os links de WhatsApp, projetos e redes abrindo o destino certo.
- Lighthouse dentro da meta.
- Trabalho em uma branch separada; a `main` só muda quando você aprovar.

## Fica a critério de quem construir

Tamanhos, espaçamentos, curvas e duração das animações, o tom exato de cada projeto (mantendo contraste legível) e a organização dos componentes. Componentes e estilos sem uso (como `Stack.astro`) podem sair.

## O que você pode melhorar depois

- Uma foto sua em resolução maior daria mais presença à seção "Sobre".
- Depoimentos de clientes reais, quando houver.

## Mudança aprovada depois da primeira versão

A abertura em 3D (Three.js) deu lugar a uma galeria em círculo com 8 telas, inspirada no "Circle Gallery" do React Bits Pro, que é pago. A versão do site foi escrita do zero com GSAP, sem React. Onde o texto acima fala em 3D ou Three.js, vale esta seção.
