
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?auto=format&fit=crop&q=60&w=800';
  };

  return (
    <div 
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col h-full"
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          onError={handleImageError}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
            New Arrival
          </span>
        )}
        {product.onSale && (
          <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
            Sale
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mb-2">
          <i className="fa-solid fa-star"></i>
          <span>{product.rating}</span>
          <span className="text-gray-400 font-normal">({product.reviewsCount})</span>
        </div>
        
        <h3 className="text-gray-900 font-semibold text-lg leading-tight mb-2 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Price</span>
            <span className="text-xl font-bold text-gray-900">${product.price.toLocaleString()}</span>
          </div>
          <button className="text-indigo-600 text-sm font-semibold hover:text-indigo-800 transition-colors group-hover:translate-x-1 duration-200">
            Details <i className="fa-solid fa-chevron-right ml-1 text-[10px]"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
