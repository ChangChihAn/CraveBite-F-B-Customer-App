import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { PRODUCTS } from '../mockData';
import { Button } from '../components/Button';
import { Select } from '../components/Select';
import { Card } from '../components/Card';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';

interface CreateOrderProps {
  onBack: () => void;
  onSubmit: () => void;
}

const BRANCHES = [
  { value: 'b1', label: 'Downtown Hub' },
  { value: 'b2', label: 'Westfield Mall' },
  { value: 'b3', label: 'Airport Terminal 1' },
  { value: 'b4', label: 'Northside Drive-Thru' },
];

export const CreateOrder: React.FC<CreateOrderProps> = ({ onBack, onSubmit }) => {
  const [branch, setBranch] = useState('b1');
  // Initialize with some mock data to show UI state
  const [items, setItems] = useState<CartItem[]>([
    { ...PRODUCTS[0], quantity: 2, cartId: 'mock1' },
    { ...PRODUCTS[2], quantity: 1, cartId: 'mock2' }
  ]);

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleAddItem = (productId: string) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    setItems(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item => item.id === productId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1, cartId: Math.random().toString() }];
    });
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setItems(prev => prev.map(item => {
      if (item.cartId === cartId) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const productOptions = [
    { value: '', label: 'Select a product to add...' },
    ...PRODUCTS.map(p => ({ value: p.id, label: `${p.name} - $${p.price}` }))
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 animate-in slide-in-from-right">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 bg-white border-b border-slate-100 shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-600">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold text-slate-900">Create Order</h1>
        </div>
        
        <Select 
          label="Select Branch"
          options={BRANCHES}
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-40">
        
        {/* Product Selector */}
        <div className="mb-8">
           <label className="block text-xs font-semibold text-slate-700 mb-2 ml-1">
              Add Products
            </label>
           <select 
             className="w-full bg-white text-slate-900 text-sm rounded-xl border border-slate-200 py-3 px-4 focus:ring-2 focus:ring-primary-500/20 outline-none"
             onChange={(e) => {
               if(e.target.value) {
                 handleAddItem(e.target.value);
                 e.target.value = ''; // Reset select
               }
             }}
           >
              {productOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
           </select>
        </div>

        {/* Selected Items List */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
             <h2 className="font-bold text-slate-900">Selected Items</h2>
             <span className="text-xs text-slate-500">{items.length} items</span>
          </div>
          
          {items.length === 0 ? (
            <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
              <ShoppingBag size={32} className="mx-auto text-slate-300 mb-2" />
              <p className="text-slate-400 text-sm">No items selected</p>
            </div>
          ) : (
            items.map((item) => (
              <Card key={item.cartId} padding="md" className="flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{item.name}</h3>
                    <p className="text-slate-500 text-xs">${item.price.toFixed(2)} / unit</p>
                  </div>
                  <span className="font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                   <button onClick={() => handleUpdateQuantity(item.cartId, -100)} className="text-xs text-red-500 font-medium flex items-center gap-1">
                      <Trash2 size={12} /> Remove
                   </button>
                   <div className="flex items-center gap-3">
                      <button 
                        onClick={() => handleUpdateQuantity(item.cartId, -1)}
                        className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-bold text-slate-900 w-6 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => handleUpdateQuantity(item.cartId, 1)}
                        className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800"
                      >
                        <Plus size={16} />
                      </button>
                   </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Footer Summary */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-6 z-30 max-w-md mx-auto shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-center mb-4">
          <span className="text-slate-500 text-sm">Total Amount</span>
          <span className="text-2xl font-bold text-slate-900">${subtotal.toFixed(2)}</span>
        </div>
        <Button fullWidth size="lg" onClick={onSubmit} disabled={items.length === 0}>
          Confirm Order
        </Button>
      </div>
    </div>
  );
};