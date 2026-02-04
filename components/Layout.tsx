import React from 'react';
import { ViewState } from '../types';
import { Home, Search, ShoppingBag, User } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewState;
  onChangeView: (view: ViewState) => void;
  cartCount: number;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeView, onChangeView, cartCount }) => {
  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto relative shadow-2xl overflow-hidden">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-40 pb-safe">
        <NavButton 
          icon={<Home size={24} />} 
          label="Home" 
          isActive={activeView === 'home'} 
          onClick={() => onChangeView('home')} 
        />
        <NavButton 
          icon={<Search size={24} />} 
          label="Menu" 
          isActive={activeView === 'menu'} 
          onClick={() => onChangeView('menu')} 
        />
        <div className="relative">
          <NavButton 
            icon={<ShoppingBag size={24} />} 
            label="Cart" 
            isActive={activeView === 'cart'} 
            onClick={() => onChangeView('cart')} 
          />
          {cartCount > 0 && (
            <span className="absolute -top-1 right-2 bg-primary-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full animate-bounce">
              {cartCount}
            </span>
          )}
        </div>
        <NavButton 
          icon={<User size={24} />} 
          label="Profile" 
          isActive={activeView === 'profile'} 
          onClick={() => onChangeView('profile')} 
        />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ icon, label, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
      isActive ? 'text-primary-600' : 'text-slate-400 hover:text-slate-600'
    }`}
  >
    {icon}
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);