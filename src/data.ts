export const PORTFOLIO = [
  {
    id: 1,
    title: 'Ethereal Shadows',
    category: 'Editorial',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200&h=1600',
    aspect: 'portrait',
  },
  {
    id: 2,
    title: 'Neon Nights',
    category: 'Street',
    url: 'https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&q=80&w=1600&h=1200',
    aspect: 'landscape',
  },
  {
    id: 3,
    title: 'Silent Peaks',
    category: 'Landscape',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200&h=1600',
    aspect: 'portrait',
  },
  {
    id: 4,
    title: 'The Artisan',
    category: 'Portrait',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200&h=1600',
    aspect: 'portrait',
  },
  {
    id: 5,
    title: 'Monochrome Echo',
    category: 'Architecture',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600&h=1200',
    aspect: 'landscape',
  },
  {
    id: 6,
    title: 'Velvet Horizon',
    category: 'Fashion',
    url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200&h=1600',
    aspect: 'portrait',
  },
];

export const AWARDS = [
  { year: '2025', title: 'Photographer of the Year', organization: 'International Photo Awards' },
  { year: '2024', title: 'Best Editorial', organization: 'Awwwards Creative' },
  { year: '2023', title: 'Visionary Lens', organization: 'Global Arts Council' },
];

export const CLIENT_GALLERIES: Record<string, any> = {
  'casamento-carol-e-bruno': {
    title: 'Carol & Bruno',
    date: '24 de Outubro, 2025',
    location: 'Fazenda Vila Rica, SP',
    pin: '1234', // PIN de acesso para o cliente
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
