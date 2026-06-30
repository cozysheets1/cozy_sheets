import React from 'react';
import { Product, Category, CurrencyCode, formatCurrency } from '../types.ts';
import { Layers, ArrowUpRight, Check } from 'lucide-react';

interface ProductCardProps {
  key?: string;
  product: Product;
  categories: Category[];
  currency: CurrencyCode;
  onSelect: (id: string) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  isInCart: boolean;
}

export default function ProductCard({ product, categories, currency, onSelect, onAddToCart, isInCart }: ProductCardProps) {
  const categoryName = categories.find(c => c.id === product.category)?.name || 'Digital Tool';

  return (
    <div
      onClick={() => onSelect(product.id)}
      className="group bg-white border border-gray-150 hover:border-slate-400 rounded overflow-hidden transition-all duration-150 cursor-pointer flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] h-full"
    >
      {/* Banner / Cover - lower height for high density */}
      <div className="aspect-[16/10] w-full bg-slate-50 border-b border-gray-150 overflow-hidden relative">
        <img
          src={product.thumbnail}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=400&q=80";
          }}
        />
        
        {/* Category Badge overlay */}
        <span className="absolute top-2 left-2 bg-slate-900/90 text-[8.5px] font-medium text-white px-1.5 py-0.5 rounded font-mono uppercase tracking-wider">
          {categoryName}
        </span>

        {/* Status override for Drafts / Archives */}
        {product.status !== 'Published' && (
          <span className="absolute top-2 right-2 bg-amber-500 text-slate-950 font-bold text-[8.5px] px-1.5 py-0.5 rounded uppercase font-mono">
            {product.status}
          </span>
        )}
      </div>

      {/* Info Body */}
      <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-1 text-[9.5px] font-mono text-slate-400">
            <span>VERSION {product.version}</span>
            {product.demoLink && (
              <span className="flex items-center gap-1 text-emerald-600 font-bold text-[8.5px] uppercase tracking-wider">
                <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                Live Demo
              </span>
            )}
          </div>
          
          <h3 className="font-sans font-bold text-[11.5px] text-slate-900 leading-snug group-hover:text-blue-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
          
          <p className="text-[10.5px] text-slate-500 leading-normal line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-100 pt-2.5 mt-2 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider leading-none">License Fee</span>
            <span className="text-[11.5px] font-mono font-bold text-slate-950 block mt-0.5">
              {formatCurrency(product.price, currency)}
            </span>
          </div>

          <button
            onClick={(e) => onAddToCart(product, e)}
            className={`text-[9.5px] font-mono font-bold px-2.5 py-1.5 rounded cursor-pointer transition-colors flex items-center gap-1 ${
              isInCart 
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-150 hover:bg-emerald-100' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="h-3 w-3" />
                In Bag
              </>
            ) : (
              'Get System'
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
