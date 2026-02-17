
import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import { Product, View } from './types';
import { PRODUCTS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('list');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar 
        onHomeClick={handleBackToList} 
      />

      <main className="flex-1">
        {currentView === 'list' ? (
          <div className="max-w-7xl mx-auto px-6 py-8 md:py-12">
            <header className="mb-12">
              <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                Premium <span className="text-indigo-600">Accessories</span>
              </h1>
              <p className="text-gray-500 max-w-2xl text-lg leading-relaxed">
                Elevate your daily ensemble with our curated collection of artisanal eyewear and precision-crafted timepieces for the discerning individual.
              </p>
            </header>

            {/* Category Filter */}
            <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-10 no-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    activeCategory === cat 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                      : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onClick={handleProductClick}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                <i className="fa-solid fa-box-open text-4xl text-gray-300 mb-4"></i>
                <p className="text-gray-500 font-medium">No products found in this category.</p>
              </div>
            )}
          </div>
        ) : (
          selectedProduct && (
            <ProductDetail 
              product={selectedProduct} 
              onBack={handleBackToList}
            />
          )
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">G</div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-gray-900 leading-none">Google AI Studio</span>
                  <span className="text-[10px] font-medium text-indigo-600 leading-none">to CloudFlare live</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Redefining elegance and precision with cutting-edge craftsmanship and premium customer care.
              </p>
              <div className="flex gap-4">
                <i className="fa-brands fa-twitter text-gray-400 hover:text-indigo-600 cursor-pointer"></i>
                <i className="fa-brands fa-instagram text-gray-400 hover:text-indigo-600 cursor-pointer"></i>
                <i className="fa-brands fa-linkedin text-gray-400 hover:text-indigo-600 cursor-pointer"></i>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-gray-900 mb-6">Collections</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li className="hover:text-indigo-600 cursor-pointer">Eyewear Series</li>
                <li className="hover:text-indigo-600 cursor-pointer">Luxury Timepieces</li>
                <li className="hover:text-indigo-600 cursor-pointer">New Arrivals</li>
                <li className="hover:text-indigo-600 cursor-pointer">Limited Edition</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li className="hover:text-indigo-600 cursor-pointer">Warranty Policy</li>
                <li className="hover:text-indigo-600 cursor-pointer">Shipping & Returns</li>
                <li className="hover:text-indigo-600 cursor-pointer">Sizing Guide</li>
                <li className="hover:text-indigo-600 cursor-pointer">Contact Us</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-6">Newsletter</h4>
              <p className="text-sm text-gray-500 mb-4">Subscribe for exclusive early access to our seasonal collections.</p>
              <div className="flex gap-2">
                <input type="text" placeholder="Email address" className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm flex-1 focus:ring-2 focus:ring-indigo-500 outline-none" />
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors">Join</button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs">© 2024 Google AI Studio to CloudFlare live. All rights reserved.</p>
            <div className="flex gap-8 text-xs font-medium text-gray-400">
              <span className="hover:text-indigo-600 cursor-pointer">Privacy Policy</span>
              <span className="hover:text-indigo-600 cursor-pointer">Terms of Service</span>
              <span className="hover:text-indigo-600 cursor-pointer">Cookie Settings</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
