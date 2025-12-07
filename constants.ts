import { TireProduct } from './types';

export const FACEBOOK_MARKETPLACE_URL = "https://www.facebook.com/marketplace/profile/100084845150552";

export const MOCK_INVENTORY: TireProduct[] = [
  {
    id: '1',
    title: 'Michelin Defender T+H',
    size: '205/55R16',
    price: 45,
    category: 'sedan',
    condition: '80% Tread',
    imageUrl: 'https://picsum.photos/400/300?grayscale',
  },
  {
    id: '2',
    title: 'BFGoodrich All-Terrain T/A KO2',
    size: '275/55R20',
    price: 120,
    category: 'truck',
    condition: 'Like New',
    imageUrl: 'https://picsum.photos/401/300?grayscale',
  },
  {
    id: '3',
    title: 'Continental VanContact',
    size: '235/65R16C',
    price: 85,
    category: 'commercial',
    condition: 'Good',
    imageUrl: 'https://picsum.photos/402/300?grayscale',
  },
  {
    id: '4',
    title: 'Bridgestone Blizzak WS90',
    size: '195/65R15',
    price: 50,
    category: 'sedan',
    condition: 'Winter Ready',
    imageUrl: 'https://picsum.photos/403/300?grayscale',
  },
  {
    id: '5',
    title: 'Goodyear Wrangler Duratrac',
    size: '265/70R17',
    price: 110,
    category: 'truck',
    condition: '70% Tread',
    imageUrl: 'https://picsum.photos/404/300?grayscale',
  },
  {
    id: '6',
    title: 'Michelin Agilis CrossClimate',
    size: '225/75R16C',
    price: 95,
    category: 'commercial',
    condition: 'High Load Rated',
    imageUrl: 'https://picsum.photos/405/300?grayscale',
  },
];