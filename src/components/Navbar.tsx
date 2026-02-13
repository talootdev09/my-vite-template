
import React from 'react';

interface NavbarProps {
  onHomeClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onHomeClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 py-4 px-6 md:px-12 flex items-center justify-between">
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={onHomeClick}
      >
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-indigo-700 transition-colors">
          G
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight text-gray-900 hidden sm:block leading-none">Google AI Studio</span>
          <span className="text-[10px] font-medium text-indigo-600 hidden sm:block leading-none">to CloudFlare live</span>
        </div>
      </div>

      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-gray-100 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm"
          />
          <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button className="text-gray-600 hover:text-indigo-600 font-medium text-sm transition-colors hidden sm:block">Categories</button>
        <button className="text-gray-600 hover:text-indigo-600 font-medium text-sm transition-colors hidden sm:block">Account</button>
        <button className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-indigo-700 transition-colors">
          Sign In
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
