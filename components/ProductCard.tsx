import React from 'react';
import { Product } from '../types';
import { Plus } from 'lucide-react';
import { Button } from './Button';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  onAdd: (e: React.MouseEvent, product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, onAdd }) => {
  return (
    <div 
      onClick={() => onClick(product)}
      className="group relative bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex flex-col gap-3 active:scale-[0.99] transition-transform duration-200 cursor-pointer overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {product.rating && (
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
            <span>★</span> {product.rating}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <h3 className="font-bold text-slate-800 line-clamp-1 mb-1">{product.name}</h3>
        <p className="text-slate-500 text-xs line-clamp-2 mb-3 leading-relaxed">{product.description}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold text-lg text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          <Button 
            variant="primary" 
            size="icon" 
            className="rounded-full h-8 w-8 shadow-none"
            onClick={(e) => onAdd(e, product)}
          >
            <Plus size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};