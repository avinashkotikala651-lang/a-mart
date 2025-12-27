
import React from 'react';
import { AppRoute } from '../types';

interface NavbarProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentRoute, setRoute, cartCount, onOpenCart }) => {
  return (
    <nav className="fk-blue-bg sticky top-0 z-50 text-white shadow-md">
      <div className="max-w-[1248px] mx-auto px-4 flex items-center h-14 gap-8">
        {/* Brand */}
        <div 
          className="flex flex-col cursor-pointer group shrink-0" 
          onClick={() => setRoute(AppRoute.HOME)}
        >
          <span className="text-xl italic font-bold leading-none tracking-tight">A-Kart</span>
          <div className="flex items-center gap-0.5 mt-0.5">
            <span className="text-[10px] italic font-medium text-slate-200">Explore</span>
            <span className="text-[10px] italic font-bold text-[#ffe500]">Plus</span>
            <i className="fas fa-plus text-[8px] text-[#ffe500]"></i>
          </div>
        </div>

        {/* Search */}
        <div className="flex-grow max-w-xl relative">
          <input 
            type="text" 
            placeholder="Search for products, brands and more" 
            className="w-full h-9 px-4 pr-10 rounded-sm text-black text-sm focus:outline-none shadow-sm"
          />
          <i className="fas fa-search absolute right-3 top-1/2 -translate-y-1/2 fk-blue-text"></i>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-8 font-semibold text-[15px]">
          <button className="bg-white fk-blue-text px-8 py-1 rounded-sm text-sm hover:bg-slate-50 transition-colors">
            Login
          </button>
          <button className="hidden lg:block whitespace-nowrap">Become a Seller</button>
          <button className="hidden lg:flex items-center gap-1">
            More <i className="fas fa-chevron-down text-[10px] mt-1"></i>
          </button>
          <button 
            onClick={onOpenCart}
            className="flex items-center gap-2 relative"
          >
            <i className="fas fa-shopping-cart"></i>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -left-2 bg-[#ff6161] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
