# Portfólio V4 — Felipe Alves

Portfólio comercial construído com Astro 5, TypeScript e Tailwind CSS, focado em conversão e evidências concretas de projetos web.

## Desenvolvimento

```bash
npm ci
npm run dev
npm test            # dados e regras de animação
npm run build
npm run test:build  # confere o HTML gerado em dist/
npm run preview
```

## Como o conteúdo está organizado

- `src/data/projects.ts`: textos, links, nível (`principal` ou `outro`) e cores de cada projeto. Os principais aparecem na ordem da lista.
- `src/data/projectImages.ts` e `src/assets/projects/`: capturas, otimizadas pelo Astro no build.
- `src/components/home/`: abertura, vitrine dos projetos principais e lista dos outros trabalhos.
- `src/sections/`: avaliação, serviços, processo, sobre e dúvidas.
- `src/scripts/motion/`: animações com GSAP. Seções fixas só em telas a partir de 1024 × 700.
- `src/scripts/ring/`: galeria em círculo da abertura (GSAP Draggable). Gira ao arrastar; sem JavaScript fica parada.
- `src/styles/`: cores, letras e base.

Com "reduzir movimento" ligado no sistema, não há animação de rolagem, e a galeria gira só quando arrastada.

## Fotos e privacidade

Os retratos anteriores eram imagens geradas por IA. A V4 **não exibe retratos gerados por IA**. A seção Sobre agora utiliza a segunda foto real fornecida pelo Felipe, recortada e ajustada discretamente, sem modificar sua aparência. A versão compacta e otimizada para web está em `public/images/profile/felipe-real.webp`. Até lá, a apresentação visual utiliza somente capturas de projetos.

Os arquivos antigos não foram apagados para evitar perda irreversível de material; podem ser removidos após aprovação das novas fotos.

## Uso com 99Freelas

As informações e links de contato deste domínio independente **não devem ser copiados para campos do 99Freelas** que proíbem contato ou links externos. Negociações iniciadas na plataforma devem continuar nela, respeitando os termos vigentes.

## Cuidados de conteúdo

Não declarar vendas, aumento percentual de receita, métricas de performance ou clientes sem comprovação. Atualizar o campo `evidence` de cada case somente com resultados verificáveis.

**Foto selecionada:** segunda foto real enviada por Felipe, com fundo neutro e camiseta preta. A versão WebP é exibida na seção Sobre mim.

## Antes de publicar

- Testar `npm ci && npm run build`.
- Revisar capturas de tela para excluir dados sensíveis.
- Conferir links ao vivo e textos dos cases.
- Conferir a versão desktop e mobile.
- Verificar eventos de clique antes de ativar rastreamento analítico (não há trackers adicionados nesta versão).

## VÉRTICE — projeto adicionado ao portfólio

A VÉRTICE é um e-commerce **conceitual** em Next.js, publicado em https://vertice-eight-omega.vercel.app/. O case em `/projetos/vertice` apresenta as funcionalidades demonstrativas, tecnologias e limites do projeto. Não há vendas, pagamentos ou estoque real. A capa visual utiliza uma das fotografias editoriais geradas por IA para a marca, não uma captura de tela da loja.
