
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onClick: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onClick }) => {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div 
      className="bg-white p-4 group cursor-pointer hover:shadow-xl transition-shadow flex flex-col h-full border-r border-b border-slate-100 last:border-r-0"
      onClick={() => onClick(product.id)}
    >
      <div className="relative aspect-square mb-4 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
        <button className="absolute top-0 right-0 p-2 text-slate-300 hover:text-[#ff6161]">
          <i className="fas fa-heart"></i>
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-medium text-slate-900 line-clamp-1 group-hover:fk-blue-text transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-2">
          <div className="bg-[#388e3c] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm flex items-center gap-1">
            {product.rating} <i className="fas fa-star text-[8px]"></i>
          </div>
          <span className="text-slate-400 text-xs font-semibold">(2,450)</span>
          <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" alt="Assured" className="h-4 ml-1" />
        </div>

        <div className="flex items-center gap-2 mt-1">
          <span className="text-base font-bold text-slate-900">₹{product.price.toLocaleString()}</span>
          <span className="text-xs text-slate-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
          <span className="text-xs font-bold text-[#388e3c]">{discount}% off</span>
        </div>

        <p className="text-xs text-slate-500 mt-1">Free delivery</p>
        
        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
           <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-full py-2 bg-[#ff9f00] text-white font-bold text-xs uppercase rounded-sm shadow-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
