export interface PhotoSlot {
  /** Caminho da imagem real (ex.: '/src/assets/photos/hero-principal.jpg'). Deixe null enquanto a foto oficial não for adicionada. */
  src: string | null;
  alt: string;
  figureNumber: string;
  caption: string;
  slotTitle: string;
  recommendedFile: string;
  recommendedRatio: string;
}

/**
 * REGISTRO CENTRAL DE FOTOGRAFIAS — RESTAURANTE MANJERICÃO
 *
 * Para substituir qualquer espaço reservado pela fotografia real do restaurante:
 * 1. Salve a imagem nesta pasta (`src/assets/photos/`), mantendo o nome sugerido.
 * 2. Importe o arquivo no topo ou informe o caminho em `src` (ex.: '/src/assets/photos/hero-principal.jpg').
 * 3. O layout ajusta automaticamente enquadramento, proporção e legenda sem alterar os componentes.
 */
export const RESTAURANT_PHOTOS: Record<
  | 'heroPrincipal'
  | 'gastronomiaBuffet'
  | 'gastronomiaCaseira'
  | 'experienciaSalao'
  | 'experienciaDetalhe',
  PhotoSlot
> = {
  heroPrincipal: {
    src: null,
    alt: 'Fotografia principal do Restaurante Manjericão em Ipanema, Porto Alegre',
    figureNumber: 'Fig. 01',
    caption: 'Restaurante Manjericão — Ipanema, Porto Alegre',
    slotTitle: 'Fotografia principal',
    recommendedFile: 'hero-principal.jpg',
    recommendedRatio: '4:5 ou 5:6',
  },
  gastronomiaBuffet: {
    src: null,
    alt: 'Buffet de comida caseira do Restaurante Manjericão',
    figureNumber: 'Fig. 02',
    caption: 'Nosso buffet preparado para o almoço',
    slotTitle: 'Fotografia do buffet',
    recommendedFile: 'gastronomia-buffet.jpg',
    recommendedRatio: '4:3',
  },
  gastronomiaCaseira: {
    src: null,
    alt: 'Detalhes da gastronomia caseira do Restaurante Manjericão',
    figureNumber: 'Fig. 03',
    caption: 'O cuidado da cozinha caseira no dia a dia',
    slotTitle: 'Detalhe gastronômico',
    recommendedFile: 'gastronomia-caseira.jpg',
    recommendedRatio: '3:4',
  },
  experienciaSalao: {
    src: null,
    alt: 'Salão interno acolhedor do Restaurante Manjericão',
    figureNumber: 'Fig. 04',
    caption: 'Ambiente climatizado e acolhedor para sua refeição',
    slotTitle: 'Ambiente do salão',
    recommendedFile: 'experiencia-salao.jpg',
    recommendedRatio: '16:10',
  },
  experienciaDetalhe: {
    src: null,
    alt: 'Espaço e detalhes do Restaurante Manjericão',
    figureNumber: 'Fig. 05',
    caption: 'Simplicidade e carinho em cada detalhe do espaço',
    slotTitle: 'Detalhe do ambiente',
    recommendedFile: 'experiencia-detalhe.jpg',
    recommendedRatio: '4:5',
  },
};

export interface InstagramPostSlot {
  id: string;
  slotNumber: string;
  /** Caminho da foto real (ex.: '/src/assets/photos/instagram-01.jpg'). Deixe null enquanto a publicação real não for adicionada. */
  src: string | null;
  alt: string;
  recommendedFile: string;
  /** URL opcional da publicação específica no Instagram. Quando null, redireciona para o perfil oficial. */
  postUrl: string | null;
}

/**
 * GRADE DO INSTAGRAM (@restaurantemanjericao.poa)
 * Substitua `src` (e opcionalmente `postUrl`) quando as imagens reais forem fornecidas.
 */
export const INSTAGRAM_POSTS: InstagramPostSlot[] = [
  {
    id: 'ig-01',
    slotNumber: '01',
    src: null,
    alt: 'Espaço reservado para publicação 01 do Instagram do Restaurante Manjericão',
    recommendedFile: 'instagram-01.jpg',
    postUrl: null,
  },
  {
    id: 'ig-02',
    slotNumber: '02',
    src: null,
    alt: 'Espaço reservado para publicação 02 do Instagram do Restaurante Manjericão',
    recommendedFile: 'instagram-02.jpg',
    postUrl: null,
  },
  {
    id: 'ig-03',
    slotNumber: '03',
    src: null,
    alt: 'Espaço reservado para publicação 03 do Instagram do Restaurante Manjericão',
    recommendedFile: 'instagram-03.jpg',
    postUrl: null,
  },
];
