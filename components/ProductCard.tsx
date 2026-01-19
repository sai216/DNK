import React from 'react';
import { FlowerProduct } from '../types';

interface ProductCardProps {
  product: FlowerProduct;
  onAddToCart?: (product: FlowerProduct) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group flex flex-col items-center bg-white border border-transparent p-4 transition-all duration-500 hover:shadow-xl hover:border-stone-100 rounded-lg">
      <div className="relative aspect-square w-full overflow-hidden mb-6 bg-stone-50 rounded-lg">
        {product.bestSeller && (
          <div className="absolute top-4 left-4 z-10 bg-indigo-500 text-white px-3 py-1.5 rounded-full text-[10px] font-bold italic shadow-lg">
            Best Seller!
          </div>
        )}
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      
      <div className="w-full px-2 flex flex-col flex-grow">
        <span className="block text-black font-extrabold text-[11px] uppercase tracking-tighter mb-1">
          SAME DAY DELIVERY
        </span>
        <h3 className="text-indigo-900 text-sm font-bold tracking-tight mb-2 group-hover:text-indigo-600 transition-colors flex-grow">
          {product.name}
        </h3>
        
        <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold mb-4">
          <span className="text-stone-700">SRP</span>
          <span className="text-stone-400 line-through">${product.srp.toFixed(2)}</span>
          <span className="text-indigo-900">${product.price.toFixed(2)}</span>
        </div>

        {onAddToCart && (
          <button
            onClick={() => onAddToCart(product)}
            className="w-full bg-indigo-600 text-white py-2 text-xs font-bold uppercase tracking-widest hover:bg-indigo-700 transition-colors rounded mt-auto"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;