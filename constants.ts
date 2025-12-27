
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'A-Kart Pro Watch v2',
    description: 'Advanced fitness tracking with AMOLED display.',
    price: 1999,
    originalPrice: 4999,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/watch1/400/400',
    rating: 4.2,
    featured: true
  },
  {
    id: '2',
    name: 'Sonic Boom Headphones',
    description: 'Noise cancelling over-ear headphones.',
    price: 2499,
    originalPrice: 5999,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/headphones/400/400',
    rating: 4.5,
    featured: true
  },
  {
    id: '3',
    name: 'Cotton Regular Fit T-Shirt',
    description: 'Pure cotton comfortable daily wear.',
    price: 499,
    originalPrice: 999,
    category: 'Fashion',
    image: 'https://picsum.photos/seed/shirt/400/400',
    rating: 3.9
  },
  {
    id: '4',
    name: 'Ergonomic Office Chair',
    description: 'High back support for long working hours.',
    price: 8999,
    originalPrice: 15999,
    category: 'Home',
    image: 'https://picsum.photos/seed/chair/400/400',
    rating: 4.4,
    featured: true
  },
  {
    id: '5',
    name: 'Smart LED Bulb (B22)',
    description: '16 million colors with WiFi control.',
    price: 399,
    originalPrice: 1299,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/bulb/400/400',
    rating: 4.1
  },
  {
    id: '6',
    name: 'Durable Travel Backpack',
    description: '30L capacity with laptop compartment.',
    price: 1299,
    originalPrice: 2499,
    category: 'Appliances',
    image: 'https://picsum.photos/seed/bag/400/400',
    rating: 4.3
  }
];

export const CATEGORIES = ['All', 'Mobiles', 'Fashion', 'Electronics', 'Home', 'Appliances', 'Beauty', 'Toys'];
