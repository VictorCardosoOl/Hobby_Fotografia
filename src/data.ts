export interface ProjectImage {
  url: string;
  title?: string;
  caption?: string;
  layout?: 'narrow' | 'wide' | 'full';
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  url: string;
  aspect: 'portrait' | 'landscape';
  date?: string;
  location?: string;
  images?: (ProjectImage | string)[];
  caption?: string;
}

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'ethereal-shadows',
    title: 'Sombras Etéreas',
    category: 'Editorial',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200&h=1600',
    aspect: 'portrait',
    date: '10 Outubro, 2025',
    location: 'São Paulo, SP',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200',
        title: 'QUALITY',
        caption: 'We understand quality as the interplay between material and craftsmanship. Only what is functionally convincing and aesthetically moving finds its place at SHAYE.',
        layout: 'narrow'
      },
      {
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200',
        title: 'PARTNERSHIP & SENSE OF SPACE',
        caption: 'We choose our partners with the same care with which we design spaces - people who share our understanding of quality and our vision. Together, we create places that endure - in architecture, atmosphere, and feeling.',
        layout: 'wide'
      },
      {
        url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200',
        layout: 'full'
      }
    ],
    caption: 'Compreendemos a fotografia como a interação entre a luz e a expressão. Somente o que captura genuinamente a essência humana encontra seu espaço nesta coleção.'
  },
  {
    id: 'neon-nights',
    title: 'Noites de Neon',
    category: 'Rua',
    url: '/hero_archive_1.jpg',
    aspect: 'landscape',
    date: '15 Novembro, 2025',
    location: 'Tokyo, JP',
    images: [
      '/hero_archive_1.jpg',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    ],
    caption: 'O caos urbano ordenado pelas luzes neon. Uma exploração silenciosa da atmosfera e do ritmo da vida moderna nas metrópoles.'
  },
  {
    id: 'silent-peaks',
    title: 'Picos Silenciosos',
    category: 'Paisagem',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200&h=1600',
    aspect: 'portrait',
    date: '02 Dezembro, 2025',
    location: 'Patagonia, CL',
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    ]
  },
  {
    id: 'the-artisan',
    title: 'O Artesão',
    category: 'Retrato',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200&h=1600',
    aspect: 'portrait',
    date: '10 Janeiro, 2026',
    location: 'Lisboa, PT',
    images: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200',
    ]
  },
  {
    id: 'monochrome-echo',
    title: 'Eco Monocromático',
    category: 'Arquitetura',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600&h=1200',
    aspect: 'landscape',
    date: '20 Fevereiro, 2026',
    location: 'New York, USA',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&q=80&w=1200',
    ]
  },
  {
    id: 'velvet-horizon',
    title: 'Horizonte de Veludo',
    category: 'Moda',
    url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200&h=1600',
    aspect: 'portrait',
    date: '05 Março, 2026',
    location: 'Paris, FR',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200',
    ]
  },
];

export const AWARDS = [
  { year: '2025', title: 'Fotógrafo do Ano', organization: 'Prêmios Internacionais de Fotografia' },
  { year: '2024', title: 'Melhor Editorial', organization: 'Awwwards Creative' },
  { year: '2023', title: 'Lente Visionária', organization: 'Conselho Global de Artes' },
];

export interface ClientGalleryInfo {
  title: string;
  date: string;
  location: string;
  pin: string;
  cover: string;
  images: string[];
}

export const CLIENT_GALLERIES: Record<string, ClientGalleryInfo> = {
  'casamento-carol-e-bruno': {
    title: 'Carol & Bruno',
    date: '24 de Outubro, 2025',
    location: 'Fazenda Vila Rica, SP',
    pin: '1234',
    cover: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2400',
    images: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1583939000240-690e8d0e49f2?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1544928147-79a2dbc1f389?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1607198179219-c09e3e7c81f7?auto=format&fit=crop&q=80&w=1200'
    ]
  }
};
