import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Deep Fried Chicken Portions (2 Pcs)',
    description: 'Crispy and juicy deep-fried chicken portions brined overnight in aromatic herbs and fried to a golden crunch.',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chicken',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '2',
    name: 'Golden Roasted Chicken Portion (1/4)',
    description: 'Tender, herb-infused oven-roasted chicken portion, finished on the flame grill for a smoky, succulent skin.',
    price: 14000,
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chicken',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '3',
    name: 'Crispy French Fries (Chips)',
    description: 'Generous portion of classic, hand-cut, double-cooked golden french fries. Crispy on the outside, fluffy inside.',
    price: 6000,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chips',
    hasSpiciness: false,
    hasExtras: true
  },
  {
    id: '4',
    name: 'Aromatic Beef Pilau Dish',
    description: 'Slow-cooked, spiced Ugandan pilau rice packed with fragrant cardamom, cumin, black pepper, and tender chunks of beef.',
    price: 9000,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Pilau',
    hasSpiciness: false,
    hasExtras: true
  },
  {
    id: '5',
    name: 'Chicken Pilau Specialty',
    description: 'A rich serving of our aromatic beef pilau rice paired with a succulent portion of roasted or fried chicken.',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Pilau',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '6',
    name: 'Local Layered Chapatis (2 Pcs)',
    description: 'Ugandan street-style layered chapatis, handmade, flaky, and griddled fresh on the tawa to perfect golden spots.',
    price: 4000,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chapatis',
    hasSpiciness: false,
    hasExtras: false
  },
  {
    id: '7',
    name: 'Chicken Rolex Rolled Wrap',
    description: 'An iconic rolled chapati wrap filled with a two-egg omelette, shredded cabbage, fresh sliced tomatoes, and chopped fried chicken.',
    price: 7500,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Chapatis',
    hasSpiciness: true,
    hasExtras: true
  },
  {
    id: '8',
    name: 'Takeaway Chicken Tikka Pizza',
    description: 'Quick-baked takeaway pizza topped with tender tikka spiced chicken, green bell peppers, red onions, and gooey mozzarella.',
    price: 24000,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Pizzas',
    hasSpiciness: true,
    hasExtras: false
  },
  {
    id: '9',
    name: 'Classic Margherita Pizza',
    description: 'Our fast-baked takeaway pizza featuring rich Italian-style herb tomato sauce, mozzarella cheese, and fresh basil oil.',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Pizzas',
    hasSpiciness: false,
    hasExtras: false
  },
  {
    id: '10',
    name: 'Chilled Glass-Bottle Soda',
    description: 'Ice-cold Coca-Cola, Fanta, Sprite, or Novida (350ml glass bottle) to perfectly accompany your quick-bite meals.',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&h=400&q=80',
    category: 'Drinks',
    hasSpiciness: false,
    hasExtras: false
  }
];
