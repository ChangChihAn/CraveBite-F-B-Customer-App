import React, { useState } from 'react';
import { Product } from '../types';
import { CATEGORIES, PRODUCTS } from '../mockData';
import { ProductCard } from '../components/ProductCard';
import { Input } from '../components/Input';
import { Search } from 'lucide-react';

interface MenuProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (e: React.MouseEvent, product: Product) => void;
}

export const Menu: React.FC<MenuProps> = ({ onProductClick, onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.categoryId === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pb-6 h-full flex flex-col">
      {/* Sticky Header with Search and Categories */}
      <div className="bg-white sticky top-0 z-20 pt-12 pb-2 shadow-sm">
        <div className="px-6 mb-4">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Our Menu</h1>
          <Input 
            placeholder="Search food, drinks..." 
            icon={<Search size={18} />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex overflow-x-auto no-scrollbar px-6 gap-2 pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                activeCategory === cat.id 
                  ? 'bg-slate-900 text-white' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map(p => (
            <ProductCard 
              key={p.id} 
              product={p} 
              onClick={onProductClick} 
              onAdd={onAddToCart}
            />
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Search size={48} className="text-slate-200 mb-4" />
            <p className="font-medium">No items found</p>
            <p className="text-xs mt-1">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};