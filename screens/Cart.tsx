import React from 'react';
import { CartItem } from '../types';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({ items, onUpdateQuantity, onCheckout }) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const delivery = 2.99;
  const total = subtotal + tax + delivery;

  if (items.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center pt-20">
        <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
          <Trash2 className="text-slate-300" size={40} />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 max-w-[200px]">Looks like you haven't added anything to your cart yet.</p>
        <Button onClick={onCheckout} variant="secondary">Browse Menu</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full pt-12">
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-slate-900">My Order</h1>
        <p className="text-slate-500 text-sm">{items.length} items</p>
      </div>

      {/* Cart Items List */}
      <div className="flex-1 overflow-y-auto px-6 space-y-4">
        {items.map((item) => (
          <Card key={item.cartId} padding="sm" className="flex gap-4">
            <img src={item.image} className="w-20 h-20 rounded-xl object-cover bg-gray-100" alt={item.name} />
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-900 text-sm pr-2 line-clamp-1">{item.name}</h3>
                <span className="font-bold text-slate-900 text-sm">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
              <p className="text-xs text-slate-400 line-clamp-1 mb-2">No special instructions</p>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => onUpdateQuantity(item.cartId, -1)}
                  className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50"
                >
                  <Minus size={14} />
                </button>
                <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateQuantity(item.cartId, 1)}
                  className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Summary Section */}
      <div className="bg-white border-t border-slate-100 p-6 space-y-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-slate-500">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-slate-500">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-slate-500">
            <span>Delivery Fee</span>
            <span>${delivery.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-slate-900 pt-2 border-t border-slate-100 mt-2">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <Button fullWidth size="lg" className="flex justify-between items-center group">
          <span>Checkout</span>
          <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-lg text-sm">
             ${total.toFixed(2)}
             <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </Button>
      </div>
    </div>
  );
};