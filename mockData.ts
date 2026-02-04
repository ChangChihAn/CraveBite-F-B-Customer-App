import { Category, Product, User } from './types';

export const CURRENT_USER: User = {
  name: "Alex Johnson",
  points: 2450,
  avatar: "https://picsum.photos/100/100?random=user"
};

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All' },
  { id: 'burgers', name: 'Burgers' },
  { id: 'pizza', name: 'Pizza' },
  { id: 'bowls', name: 'Healthy Bowls' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'sides', name: 'Sides' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Truffle Mushroom Burger',
    description: 'Angus beef patty, truffle mayo, swiss cheese, caramelized onions on brioche.',
    price: 14.50,
    categoryId: 'burgers',
    image: 'https://picsum.photos/400/400?random=1',
    calories: 850,
    rating: 4.8,
    tags: ['Popular', 'Chef Choice']
  },
  {
    id: 'p2',
    name: 'Spicy Chicken Deluxe',
    description: 'Crispy fried chicken thigh, spicy slaw, pickles, house sauce.',
    price: 12.00,
    categoryId: 'burgers',
    image: 'https://picsum.photos/400/400?random=2',
    calories: 720,
    rating: 4.5,
    tags: ['Spicy']
  },
  {
    id: 'p3',
    name: 'Margherita Classic',
    description: 'San Marzano tomato sauce, fresh mozzarella, basil, extra virgin olive oil.',
    price: 16.00,
    categoryId: 'pizza',
    image: 'https://picsum.photos/400/400?random=3',
    calories: 900,
    rating: 4.6
  },
  {
    id: 'p4',
    name: 'Quinoa Power Bowl',
    description: 'Quinoa, roasted sweet potato, kale, avocado, tahini dressing.',
    price: 13.50,
    categoryId: 'bowls',
    image: 'https://picsum.photos/400/400?random=4',
    calories: 450,
    rating: 4.9,
    tags: ['Vegan', 'GF']
  },
  {
    id: 'p5',
    name: 'Double Smash Burger',
    description: 'Two smashed patties, american cheese, pickles, onions, mustard.',
    price: 11.00,
    categoryId: 'burgers',
    image: 'https://picsum.photos/400/400?random=5',
    calories: 950,
    rating: 4.7
  },
  {
    id: 'p6',
    name: 'Iced Matcha Latte',
    description: 'Premium matcha green tea, oat milk, agave syrup.',
    price: 6.50,
    categoryId: 'drinks',
    image: 'https://picsum.photos/400/400?random=6',
    calories: 220,
    rating: 4.8
  },
  {
    id: 'p7',
    name: 'Loaded Fries',
    description: 'Crispy fries topped with cheese sauce, bacon bits, and scallions.',
    price: 8.00,
    categoryId: 'sides',
    image: 'https://picsum.photos/400/400?random=7',
    calories: 600,
    rating: 4.4
  }
];