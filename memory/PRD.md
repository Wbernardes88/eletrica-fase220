# Fase 220 — Landing page

## Original problem statement
"Crie uma landing page: Essa página foi criada por um outra gente, ou melhor, uma outra IA. E eu quero que você melhore ela 100%. Deixe ela minha cara, realmente, deixar algo bem, bem bacaninha. Tira aquela imagem minha do início ali, da minha foto, porque não parece eu. Só alguns traços, mas não é eu, não parece. Sei lá, coloca então um-- uma imagem de uma outra pessoa ou a-- eu de costa, né? E melhore. Olha as bordas como que estão grossas, desse site do início ao fim. Então, para ficar ma-mais fácil pra você, pegue toda a estrutura do HTML, que é minha, o que você precisar, esse é o código, tá? E faz o melhor possível."
Choices: eletricista de costas no quadro; estilo industrial e forte; WhatsApp 11955550473; novo nome (sugerido: Fase 220).

## Architecture
React only (frontend) — framer-motion + lenis. Components in src/components/site/*, config in src/lib/site.js, images in public/img/. No backend use.

## Implemented (2026-12-04)
- Hero with masked line-by-line headline, clip reveal + 3D tilt + parallax on AI-generated electrician-from-behind image, telemetry badges
- Slow outline marquee, services bento (7/5 + 5/7), diferenciais grid, WhatsApp quote builder with live preview + copy, giant outline footer, floating WhatsApp
- 1px hairline borders everywhere, new logo + SVG favicon, pt-BR meta
- (2026-12-04) SEO: title/description focados em "eletricista Mogi/Suzano/Poá", OG/Twitter, JSON-LD Electrician (telefone, cidades, horário, serviços), noscript, robots.txt, llms.txt, apple-touch-icon
- Pending: canonical, og:url, og:image (1200x630), sitemap.xml — need production domain

## Backlog
- P1: real job photos gallery, customer testimonials (need real ones), FAQ
- P2: SEO/Google Business, analytics
