
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { getProductInsight } from '../services/geminiService';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [activeImage, setActiveImage] = useState(product.imageUrl);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingInsight(true);
      const insight = await getProductInsight(product);
      setAiInsight(insight);
      setLoadingInsight(false);
    };
    fetchInsight();
    setActiveImage(product.imageUrl);
  }, [product]);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?auto=format&fit=crop&q=60&w=800';
  };

  // Generate some thematic thumbnail variations using Unsplash features if it's an Unsplash URL
  const getThumbUrl = (index: number) => {
    if (product.imageUrl.includes('unsplash.com')) {
      // Append a small random offset or different crop to simulate gallery photos
      return `${product.imageUrl.split('?')[0]}?auto=format&fit=crop&q=60&w=300&sig=${index}`;
    }
    return `https://picsum.photos/300/300?random=${index + (product.id.length * 5)}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-8 font-medium transition-colors group"
      >
        <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i> Back to Products
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Gallery Section */}
        <div className="space-y-4">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-sm transition-all duration-300">
            <img 
              src={activeImage} 
              alt={product.name} 
              onError={handleImageError}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[product.imageUrl, ...Array(3).fill(null)].map((_, i) => {
              const url = i === 0 ? product.imageUrl : getThumbUrl(i);
              return (
                <div 
                  key={i} 
                  onClick={() => setActiveImage(url)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    activeImage === url ? 'border-indigo-600 shadow-md' : 'border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <img 
                    src={url} 
                    alt={`View ${i + 1}`} 
                    onError={handleImageError}
                    className="w-full h-full object-cover" 
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-wider">
              {product.category}
            </span>
            {product.isNew && (
              <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full uppercase tracking-wider">
                New
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            {product.name}
          </h1>

          <div className="flex items-center gap-6 mb-8">
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              {[1, 2, 3, 4, 5].map((s) => (
                <i key={s} className={`fa-solid fa-star ${s > Math.floor(product.rating) ? 'opacity-30' : ''}`}></i>
              ))}
              <span className="text-gray-900 ml-2">{product.rating}</span>
            </div>
            <span className="text-gray-400">|</span>
            <span className="text-gray-500 font-medium underline underline-offset-4 cursor-pointer hover:text-indigo-600 transition-colors">
              {product.reviewsCount} verified reviews
            </span>
          </div>

          <div className="text-4xl font-black text-indigo-600 mb-8">
            ${product.price.toLocaleString()}
          </div>

          <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 mb-8 relative overflow-hidden group">
            <div className="flex items-center gap-2 text-indigo-900 font-bold mb-2">
              <i className="fa-solid fa-sparkles text-indigo-600"></i>
              <span>AI Expert Insights</span>
            </div>
            <p className="text-indigo-800 text-sm leading-relaxed min-h-[40px]">
              {loadingInsight ? (
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-75"></span>
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-150"></span>
                  Generating fresh perspective...
                </span>
              ) : (
                aiInsight
              )}
            </p>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="space-y-4 mb-8">
            <h3 className="font-bold text-gray-900">Key Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-check text-[10px]"></i>
                  </div>
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <button className="flex-[2] bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-indigo-200 active:scale-95 flex items-center justify-center gap-3">
              Buy Now
            </button>
            <button className="flex-1 bg-white border-2 border-gray-200 hover:border-gray-900 text-gray-900 font-bold py-4 px-8 rounded-xl transition-all active:scale-95">
              Contact Sales
            </button>
            <button className="w-14 h-14 border-2 border-gray-200 hover:border-rose-500 hover:text-rose-500 flex items-center justify-center rounded-xl transition-all group">
              <i className="fa-regular fa-heart text-xl group-hover:scale-110 transition-transform"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Spec Table */}
      <div className="mt-20 border-t border-gray-100 pt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Technical Specifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 max-w-4xl">
          {Object.entries(product.specifications).map(([key, value]) => (
            <div key={key} className="flex justify-between py-4 border-b border-gray-50">
              <span className="text-gray-500 font-medium">{key}</span>
              <span className="text-gray-900 font-bold">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
