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
    url: '/ethereal-shadows/pexels-3172290-12578348.jpg',
    aspect: 'portrait',
    date: '10 Outubro, 2025',
    location: 'São Paulo, SP',
    images: [
      {
        url: '/ethereal-shadows/pexels-3172290-12578348.jpg',
        title: 'QUALITY',
        caption: 'We understand quality as the interplay between material and craftsmanship. Only what is functionally convincing and aesthetically moving finds its place at SHAYE.',
        layout: 'narrow'
      },
      {
        url: '/ethereal-shadows/pexels-an-vuong-462540819-16896209.jpg',
        title: 'PARTNERSHIP & SENSE OF SPACE',
        caption: 'We choose our partners with the same care with which we design spaces - people who share our understanding of quality and our vision. Together, we create places that endure - in architecture, atmosphere, and feeling.',
        layout: 'wide'
      },
      {
        url: '/ethereal-shadows/pexels-axp-photography-500641970-18848761.jpg',
        layout: 'full'
      }
    ],
    caption: 'Compreendemos a fotografia como a interação entre a luz e a expressão. Somente o que captura genuinamente a essência humana encontra seu espaço nesta coleção.'
  },
  {
    id: 'neon-nights',
    title: 'Noites de Neon',
    category: 'Rua',
    url: '/neon-nights/hero_archive_1.jpg',
    aspect: 'landscape',
    date: '15 Novembro, 2025',
    location: 'Tokyo, JP',
    images: [
      '/neon-nights/hero_archive_1.jpg',
      '/neon-nights/pexels-aadhi-15521082.jpg',
    ],
    caption: 'O caos urbano ordenado pelas luzes neon. Uma exploração silenciosa da atmosfera e do ritmo da vida moderna nas metrópoles.'
  },
  {
    id: 'silent-peaks',
    title: 'Picos Silenciosos',
    category: 'Paisagem',
    url: '/silent-peaks/pexels-aden-ardenrich-181745-581299.jpg',
    aspect: 'portrait',
    date: '02 Dezembro, 2025',
    location: 'Patagonia, CL',
    images: [
      '/silent-peaks/pexels-aden-ardenrich-181745-581299.jpg',
      '/silent-peaks/pexels-anna-romanova-1406375-11538066.jpg',
    ]
  },
  {
    id: 'the-artisan',
    title: 'O Artesão',
    category: 'Retrato',
    url: '/the-artisan/pexels-alexisricardoalaurin-30085252.jpg',
    aspect: 'portrait',
    date: '10 Janeiro, 2026',
    location: 'Lisboa, PT',
    images: [
      '/the-artisan/pexels-alexisricardoalaurin-30085252.jpg',
      '/the-artisan/pexels-ante-emmanuel-3691197-31485509.jpg',
    ]
  },
  {
    id: 'monochrome-echo',
    title: 'Eco Monocromático',
    category: 'Arquitetura',
    url: '/monochrome-echo/pexels-alina-rossoshanska-338724645-31281265.jpg',
    aspect: 'landscape',
    date: '20 Fevereiro, 2026',
    location: 'New York, USA',
    images: [
      '/monochrome-echo/pexels-alina-rossoshanska-338724645-31281265.jpg',
      '/monochrome-echo/pexels-ario-stories-278509849-31516610.jpg',
    ]
  },
  {
    id: 'velvet-horizon',
    title: 'Horizonte de Veludo',
    category: 'Moda',
    url: '/velvet-horizon/pexels-ambientwalking-5391879.jpg',
    aspect: 'portrait',
    date: '05 Março, 2026',
    location: 'Paris, FR',
    images: [
      '/velvet-horizon/pexels-ambientwalking-5391879.jpg',
      '/velvet-horizon/pexels-arnie-papp-2150856619-31408340.jpg',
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
    cover: '/casamento-carol-e-bruno/c (1).jpg',
    images: [
      '/casamento-carol-e-bruno/c (1).jpg',
      '/casamento-carol-e-bruno/c (2).jpg',
      '/casamento-carol-e-bruno/c (3).jpg',
      '/casamento-carol-e-bruno/c (4).jpg',
      '/casamento-carol-e-bruno/c (5).jpg',
      '/casamento-carol-e-bruno/c (6).jpg'
    ]
  }
};
