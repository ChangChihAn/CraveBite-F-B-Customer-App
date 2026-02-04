import React from 'react';
import { User, Product } from '../types';
import { PRODUCTS } from '../mockData';
import { ProductCard } from '../components/ProductCard';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Input } from '../components/Input';
import { Bell, Search, QrCode, PlusCircle } from 'lucide-react';

interface HomeProps {
  user: User;
  onProductClick: (product: Product) => void;
  onAddToCart: (e: React.MouseEvent, product: Product) => void;
  onNavigateToCreateOrder?: () => void;
}

export const Home: React.FC<HomeProps> = ({ user, onProductClick, onAddToCart, onNavigateToCreateOrder }) => {
  // Use all products for the list section demonstration
  const products = PRODUCTS; 

  return (
    <div className="pb-6 relative">
      {/* Header */}
      <header className="px-6 pt-12 pb-4 bg-white sticky top-0 z-30 border-b border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Hello, {user.name.split(' ')[0]} 👋</h1>
            <p className="text-xs text-slate-500">Let's find something delicious</p>
          </div>
          <button className="p-2 bg-slate-50 rounded-full text-slate-600 relative hover:bg-slate-100 transition-colors">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
        <Input 
            placeholder="What are you craving?" 
            icon={<Search size={18} />} 
            className="shadow-sm"
        />
      </header>

      <div className="px-6 space-y-8 mt-6">
        
        {/* 1. Loyalty / Point section (top) */}
        <section>
            <Card className="bg-slate-900 text-white border-none shadow-xl shadow-slate-900/20 relative overflow-hidden" padding="lg">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-500/20 rounded-full -ml-10 -mb-10 blur-3xl pointer-events-none"></div>
                
                <div className="relative z-10 flex flex-col gap-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Total Points</p>
                            </div>
                            <h2 className="text-4xl font-bold text-white tracking-tight">{user.points.toLocaleString()}</h2>
                        </div>
                        <Badge variant="warning" className="bg-yellow-400 text-yellow-950 ring-0 shadow-lg shadow-yellow-400/20">Gold Tier</Badge>
                    </div>

                    <div className="bg-white p-3 rounded-xl flex items-center justify-between gap-4 shadow-sm">
                        <div className="flex-1">
                            <p className="text-slate-400 text-[10px] uppercase font-bold mb-0.5">Member Code</p>
                            <p className="text-slate-900 font-mono font-bold tracking-widest text-lg">8824-1092</p>
                        </div>
                        <div className="h-10 w-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-900">
                            <QrCode size={24} />
                        </div>
                    </div>
                    
                    <div className="flex items-center justify-center gap-2 text-slate-500">
                        <span className="text-[10px] uppercase tracking-widest">Scan at Checkout</span>
                    </div>
                </div>
            </Card>
        </section>

        {/* Categories Scroller (Optional but improves UX) */}
        <section>
          <div className="flex justify-between items-end mb-4">
             <h2 className="text-lg font-bold text-slate-900">Explore</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {[
              { name: 'Burgers', icon: '🍔' },
              { name: 'Pizza', icon: '🍕' },
              { name: 'Bowls', icon: '🥗' },
              { name: 'Drinks', icon: '🥤' },
              { name: 'Sides', icon: '🍟' },
            ].map((cat, i) => (
              <button key={i} className="flex flex-col items-center gap-2 min-w-[64px] group">
                <div className="w-14 h-14 rounded-full bg-white border border-slate-100 flex items-center justify-center text-xl shadow-sm group-active:scale-95 transition-transform">
                  {cat.icon}
                </div>
                <span className="text-xs font-medium text-slate-600">{cat.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 2. Product List section (bottom) */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-slate-900">Recommended For You</h2>
            <button className="text-primary-600 text-xs font-semibold hover:text-primary-700">View All</button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {products.map(p => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onClick={onProductClick} 
                onAdd={onAddToCart}
              />
            ))}
          </div>
        </section>
      </div>

      {/* FAB for Create Order */}
      {onNavigateToCreateOrder && (
        <button 
          onClick={onNavigateToCreateOrder}
          className="fixed bottom-24 right-6 w-14 h-14 bg-slate-900 text-white rounded-full shadow-xl shadow-slate-900/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40"
        >
          <PlusCircle size={28} />
        </button>
      )}
    </div>
  );
};