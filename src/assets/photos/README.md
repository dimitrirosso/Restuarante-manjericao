# Fotografias do Restaurante Manjericão

Esta pasta centraliza as fotografias oficiais do estabelecimento para facilitar a substituição sem alterar a estrutura das seções.

## Como adicionar as fotos reais

1. Coloque os arquivos de imagem otimizados (`.jpg` ou `.webp`) nesta pasta:
   - `hero-principal.jpg` — Fotografia principal da seção inicial (proporção recomendada `4:5` ou `5:6`).
   - `gastronomia-buffet.jpg` — Fotografia do buffet na seção Nossa Gastronomia (`4:3`).
   - `gastronomia-caseira.jpg` — Fotografia complementar na seção Nossa Gastronomia (`3:4`).
   - `experiencia-salao.jpg` — Fotografia principal do salão na seção Experiência (`16:10`).
   - `experiencia-detalhe.jpg` — Fotografia de detalhe do ambiente na seção Experiência (`4:5`).
   - `instagram-01.jpg` a `instagram-06.jpg` — Fotografias das 6 publicações exibidas na seção Nosso Instagram (`1:1`, quadradas).

2. Abra o arquivo `src/assets/photos/index.ts` e preencha a propriedade `src` de cada item com o caminho correspondente (por exemplo, `'/src/assets/photos/hero-principal.jpg'`). Para as publicações do Instagram, você também pode informar a URL direta do post em `postUrl`.
