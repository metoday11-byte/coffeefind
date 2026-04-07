import { Bean } from '../types';

export const BEANS: Bean[] = [
  {
    id: '1',
    name: 'Ethiopia Yirgacheffe',
    origin: 'Ethiopia',
    roastLevel: 'Light',
    acidity: 5,
    body: 2,
    flavorNotes: ['Jasmine', 'Lemon', 'Peach'],
    price: 24000,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2070&auto=format&fit=crop',
    description: 'A classic washed Yirgacheffe with bright floral notes and a clean, tea-like body.',
    brewingGuide: [
      { step: 1, title: 'Measure', description: 'Use 20g of medium-fine ground coffee.' },
      { step: 2, title: 'Bloom', description: 'Pour 40g of 92°C water and wait 30 seconds.' },
      { step: 3, title: 'Pour', description: 'Gently pour remaining 260g in circular motions.' }
    ]
  },
  {
    id: '2',
    name: 'Colombia Huila',
    origin: 'Colombia',
    roastLevel: 'Medium',
    acidity: 3,
    body: 4,
    flavorNotes: ['Caramel', 'Chocolate', 'Red Apple'],
    price: 22000,
    image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=1974&auto=format&fit=crop',
    description: 'Balanced and sweet, this Huila offering is perfect for everyday brewing.',
    brewingGuide: [
      { step: 1, title: 'Measure', description: 'Use 18g of medium ground coffee.' },
      { step: 2, title: 'Bloom', description: 'Pour 36g of 94°C water and wait 40 seconds.' },
      { step: 3, title: 'Pour', description: 'Pour in two stages for maximum sweetness.' }
    ]
  },
  {
    id: '3',
    name: 'Brazil Cerrado',
    origin: 'Brazil',
    roastLevel: 'Dark',
    acidity: 1,
    body: 5,
    flavorNotes: ['Roasted Nut', 'Dark Chocolate', 'Molasses'],
    price: 20000,
    image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=2070&auto=format&fit=crop',
    description: 'Low acidity and heavy body. Ideal for those who love a traditional, bold cup.',
    brewingGuide: [
      { step: 1, title: 'Measure', description: 'Use 22g of medium-coarse ground coffee.' },
      { step: 2, title: 'Bloom', description: 'Pour 50g of 90°C water and wait 30 seconds.' },
      { step: 3, title: 'Pour', description: 'Slow, steady pour to emphasize the heavy body.' }
    ]
  },
  {
    id: '4',
    name: 'Kenya AA Nyeri',
    origin: 'Kenya',
    roastLevel: 'Light',
    acidity: 5,
    body: 3,
    flavorNotes: ['Blackcurrant', 'Grapefruit', 'Tomato'],
    price: 28000,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop',
    description: 'Intense acidity and complex fruit notes. A vibrant experience for adventurous palates.',
    brewingGuide: [
      { step: 1, title: 'Measure', description: 'Use 20g of fine ground coffee.' },
      { step: 2, title: 'Bloom', description: 'Pour 40g of 96°C water and wait 30 seconds.' },
      { step: 3, title: 'Pour', description: 'Fast pour to highlight the bright acidity.' }
    ]
  }
];
