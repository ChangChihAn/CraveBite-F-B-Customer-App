export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
  calories?: number;
  rating?: number;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
}

export interface CartItem extends Product {
  quantity: number;
  cartId: string; // unique id for the cart entry
}

export type ViewState = 'login' | 'register' | 'home' | 'menu' | 'cart' | 'profile' | 'create-order' | 'order-history' | 'order-detail';

export interface User {
  name: string;
  points: number;
  avatar: string;
}