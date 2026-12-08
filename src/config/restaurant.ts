export interface Testimonial {
  id: string;
  quote: string;
  rating: number;
  label: string;
}

export interface GastronomyPillar {
  number: string;
  title: string;
  description: string;
}

/**
 * Endereço oficial do Instagram do estabelecimento.
 * Altere estas constantes para atualizar todos os links do site automaticamente.
 */
export const INSTAGRAM_HANDLE = '@restaurantemanjericao.poa';
export const INSTAGRAM_PROFILE_URL =
  'https://www.instagram.com/restaurantemanjericao.poa/';

export const RESTAURANT_INFO = {
  name: 'Restaurante Manjericão',
  shortName: 'Manjericão',
  tagline: 'Gastronomia Caseira',
  neighborhood: 'Ipanema',
  city: 'Porto Alegre',
  state: 'RS',
  regionLabel: 'Zona Sul de Porto Alegre',
  addressLine: 'Av. Eduardo Prado, 1530',
  addressFull: 'Av. Eduardo Prado, 1530 — Ipanema, Porto Alegre — RS, 91751-000',
  postalCode: '91751-000',
  phoneDisplay: '+55 51 99878-3621',
  phoneDigits: '5551998783621',
  whatsappDefaultMessage:
    'Olá! Gostaria de saber mais sobre o Restaurante Manjericão.',
  ratingScore: '4,7',
  ratingMax: '5',
  ratingCount: 82,
  priceRange: 'R$ 20–40',
  priceLabel: 'por pessoa',
  instagramUrl: INSTAGRAM_PROFILE_URL,
  instagramHandle: INSTAGRAM_HANDLE,
  footerSignature:
    'Restaurante Manjericão — Gastronomia caseira na Zona Sul de Porto Alegre.',
} as const;

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Nossa Gastronomia', href: '#gastronomia' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Localização', href: '#localizacao' },
] as const;

export const GASTRONOMY_PILLARS: GastronomyPillar[] = [
  {
    number: '01',
    title: 'Gastronomia caseira',
    description: 'Sabores que remetem à comida feita em casa.',
  },
  {
    number: '02',
    title: 'Buffet',
    description: 'Uma experiência gastronômica para aproveitar o almoço.',
  },
  {
    number: '03',
    title: 'Ambiente acolhedor',
    description: 'Um espaço agradável para fazer suas refeições.',
  },
];

export const EXPERIENCE_HIGHLIGHTS = [
  {
    id: 'climatizado',
    label: 'Ambiente climatizado',
    detail: 'Conforto térmico em todas as estações do ano.',
  },
  {
    id: 'estacionamento',
    label: 'Estacionamento',
    detail: 'Praticidade para chegar e aproveitar seu almoço.',
  },
  {
    id: 'no-local',
    label: 'Refeições no local',
    detail: 'Salão agradável para almoçar com tranquilidade.',
  },
  {
    id: 'para-viagem',
    label: 'Opção para viagem',
    detail: 'O sabor caseiro para levar onde você precisar.',
  },
] as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'depoimento-1',
    quote:
      'Que comida maravilhosa. Todas!!!!! O doce de abóbora é divino. Único que já gostei na vida! Nunca me arrependo de vir aqui. Parabéns!',
    rating: 5,
    label: 'Comentário de cliente · Google',
  },
  {
    id: 'depoimento-2',
    quote:
      'Se você quer comida caseira de Vovó, pode ir lá. Voltarei mais vezes. O valor do buffet também é muito bom.',
    rating: 5,
    label: 'Comentário de cliente · Google',
  },
  {
    id: 'depoimento-3',
    quote: 'Comida saborosa, preço justo, ótimo atendimento. Ambiente acolhedor.',
    rating: 5,
    label: 'Comentário de cliente · Google',
  },
];
