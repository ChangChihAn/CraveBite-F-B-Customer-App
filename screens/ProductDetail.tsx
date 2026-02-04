import React, { useState } from 'react';
import { Product } from '../types';
import { Button } from '../components/Button';
import { BottomSheet } from '../components/BottomSheet';
import { Badge } from '../components/Badge';
import { Heart, Minus, Plus, Clock, Flame } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  // Since we are moving to BottomSheet, the logic changes slightly.
  // The BottomSheet component now handles the structure.
  // However, because we want the image to "pop" out or have a specific header style,
  // we might want to customize the children of the BottomSheet.
  // The BottomSheet provided is a simple container. 
  // Let's adapt the design to fit neatly inside the sheet.

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  const footer = (
    <div className="flex gap-4">
       <div className="flex items-center gap-3 bg-slate-100 rounded-xl px-4">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 flex items-center justify-center text-slate-600 disabled:opacity-50"
              disabled={quantity <= 1}
            >
              <Minus size={18} />
            </button>
            <span className="font-bold text-slate-900 w-4 text-center">{quantity}</span>
            <button 
               onClick={() => setQuantity(quantity + 1)}
               className="w-8 h-8 flex items-center justify-center text-slate-600"
            >
              <Plus size={18} />
            </button>
       </div>
       <Button 
         fullWidth 
         size="lg" 
         onClick={handleAddToCart}
        >
         Add - ${(product.price * quantity).toFixed(2)}
       </Button>
    </div>
  );

  return (
    <BottomSheet isOpen={true} onClose={onClose} footer={footer}>
        {/* Image - Customized to fit in sheet scroll area */}
        <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6 group">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            <button 
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm"
            >
                <Heart size={20} fill={isFavorite ? "#ef4444" : "none"} className={isFavorite ? "text-red-500" : "text-slate-800"} />
            </button>
        </div>

        <div className="flex items-start justify-between mb-2">
            <h2 className="text-xl font-bold text-slate-900 leading-tight flex-1 mr-4">{product.name}</h2>
            <div className="text-xl font-bold text-primary-600 whitespace-nowrap">${product.price.toFixed(2)}</div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
            {product.calories && (
                <Badge variant="neutral" className="gap-1">
                    <Flame size={12} className="text-orange-500" />
                    {product.calories} kcal
                </Badge>
            )}
            <Badge variant="neutral" className="gap-1">
                 <Clock size={12} className="text-blue-500" />
                 20 min
            </Badge>
             {product.rating && (
                <Badge variant="neutral" className="gap-1">
                    <span className="text-yellow-500">★</span>
                    {product.rating}
                </Badge>
            )}
        </div>

        <p className="text-slate-600 text-sm leading-relaxed mb-6">
            {product.description}
        </p>

        <div className="space-y-4 mb-6">
            <h3 className="font-bold text-slate-900 text-sm">Size</h3>
            <div className="flex gap-3">
                {['S', 'M', 'L'].map((size, idx) => (
                    <button key={size} className={`flex-1 py-2.5 rounded-xl border font-semibold text-sm transition-all ${idx === 1 ? 'border-primary-500 bg-primary-50 text-primary-700 ring-1 ring-primary-500' : 'border-slate-200 text-slate-600'}`}>
                        {size}
                    </button>
                ))}
            </div>
        </div>

        <div className="space-y-3 mb-4">
             <h3 className="font-bold text-slate-900 text-sm">Add-ons</h3>
             <label className="flex items-center justify-between p-3 border border-slate-100 rounded-xl active:bg-slate-50">
                 <span className="text-slate-700 text-sm font-medium">Extra Cheese</span>
                 <div className="flex items-center gap-3">
                     <span className="text-slate-500 text-sm">+$1.50</span>
                     <div className="w-5 h-5 rounded-md border-2 border-slate-300"></div>
                 </div>
             </label>
             <label className="flex items-center justify-between p-3 border border-slate-100 rounded-xl active:bg-slate-50">
                 <span className="text-slate-700 text-sm font-medium">Bacon Bits</span>
                 <div className="flex items-center gap-3">
                     <span className="text-slate-500 text-sm">+$2.00</span>
                     <div className="w-5 h-5 rounded-md border-2 border-primary-500 bg-primary-500 flex items-center justify-center text-white text-xs">✓</div>
                 </div>
             </label>
        </div>
    </BottomSheet>
  );
};