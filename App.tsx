
import React, { useState, useCallback, useMemo } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AiAssistant from './components/AiAssistant';
import { AppRoute, Product, CartItem } from './types';
import { PRODUCTS, CATEGORIES } from './constants';

const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(AppRoute.HOME);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const updateCartQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const filteredProducts = useMemo(() => {
    return activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f1f3f6]">
      <Navbar 
        currentRoute={route} 
        setRoute={setRoute} 
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Category Strip */}
      <div className="bg-white border-b border-slate-200 shadow-sm mb-2 overflow-x-auto no-scrollbar">
        <div className="max-w-[1248px] mx-auto px-4 py-3 flex items-center justify-between md:justify-around min-w-[800px]">
          {CATEGORIES.map((cat) => (
            <div 
              key={cat} 
              onClick={() => { setActiveCategory(cat); setRoute(AppRoute.SHOP); }}
              className="flex flex-col items-center gap-1 cursor-pointer group"
            >
              <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-50 flex items-center justify-center border border-transparent group-hover:border-fk-blue transition-colors">
                 <img src={`https://picsum.photos/seed/${cat.toLowerCase()}/100/100`} alt={cat} className="w-12 h-12 object-contain" />
              </div>
              <span className={`text-[13px] font-bold ${activeCategory === cat ? 'fk-blue-text' : 'text-slate-700'}`}>{cat}</span>
            </div>
          ))}
        </div>
      </div>

      <main className="flex-grow max-w-[1248px] mx-auto w-full px-2 pb-12">
        {route === AppRoute.HOME && (
          <div className="space-y-4">
            {/* Banner */}
            <div className="w-full aspect-[4/1] bg-[#2874f0] overflow-hidden shadow-sm relative group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2070" 
                alt="Big Billion Banner" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                <span className="text-yellow-400 font-black text-xl md:text-3xl tracking-widest uppercase italic">The Festive Sale</span>
                <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter shadow-black drop-shadow-lg">LIVE NOW!</h2>
                <div className="mt-4 bg-white fk-blue-text px-6 py-2 rounded-sm font-bold uppercase text-sm">Shop the Gear</div>
              </div>
            </div>

            {/* Deals of the Day */}
            <div className="bg-white shadow-sm flex flex-col">
              <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <h2 className="text-xl font-bold">Best Deals on Electronics</h2>
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <i className="far fa-clock"></i>
                    <span>12h 45m remaining</span>
                  </div>
                </div>
                <button 
                  onClick={() => setRoute(AppRoute.SHOP)}
                  className="fk-blue-bg text-white px-4 py-2 rounded-sm text-xs font-bold uppercase shadow-md"
                >
                  View All
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 bg-slate-50">
                {PRODUCTS.slice(0, 6).map(product => (
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart} onClick={() => {}} />
                ))}
              </div>
            </div>

            {/* Banner 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[1, 2, 3].map(i => (
                 <div key={i} className="aspect-[3/2] overflow-hidden bg-white shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                    <img src={`https://picsum.photos/seed/promo${i}/600/400`} alt="Promo" className="w-full h-full object-cover" />
                 </div>
              ))}
            </div>
          </div>
        )}

        {route === AppRoute.SHOP && (
          <div className="flex flex-col lg:flex-row gap-4 mt-2">
            {/* Filters */}
            <aside className="w-full lg:w-60 bg-white shadow-sm p-4 h-fit sticky top-16">
               <h3 className="text-lg font-bold border-b border-slate-100 pb-2 mb-4">Filters</h3>
               <div className="space-y-6">
                 <div>
                   <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">Categories</span>
                   <div className="mt-2 space-y-2">
                     {CATEGORIES.map(cat => (
                       <label key={cat} className="flex items-center gap-2 text-sm cursor-pointer hover:fk-blue-text">
                         <input 
                           type="radio" 
                           name="cat" 
                           checked={activeCategory === cat} 
                           onChange={() => setActiveCategory(cat)}
                           className="accent-fk-blue"
                         />
                         {cat}
                       </label>
                     ))}
                   </div>
                 </div>
                 <div className="border-t border-slate-100 pt-4">
                   <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">Price Range</span>
                   <input type="range" className="w-full mt-4 accent-fk-blue" />
                   <div className="flex justify-between text-xs font-bold text-slate-500 mt-2">
                     <span>Min</span>
                     <span>Max</span>
                   </div>
                 </div>
                 <div className="border-t border-slate-100 pt-4">
                   <label className="flex items-center gap-2 text-sm cursor-pointer">
                     <input type="checkbox" checked className="accent-fk-blue" />
                     <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" alt="Assured" className="h-4" />
                   </label>
                 </div>
               </div>
            </aside>

            {/* Product Listing */}
            <div className="flex-1 bg-white shadow-sm">
               <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                 <div>
                   <h1 className="text-sm font-bold text-slate-800">
                    Showing 1 – {filteredProducts.length} of {filteredProducts.length} results for <span className="text-slate-400">"{activeCategory}"</span>
                   </h1>
                 </div>
                 <div className="flex items-center gap-4 text-sm font-medium">
                   <span className="text-slate-400">Sort By</span>
                   {['Relevance', 'Popularity', 'Price -- Low to High', 'Price -- High to Low'].map(sort => (
                     <button key={sort} className={`hover:fk-blue-text ${sort === 'Relevance' ? 'fk-blue-text border-b-2 border-fk-blue' : ''}`}>{sort}</button>
                   ))}
                 </div>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                 {filteredProducts.map(product => (
                   <ProductCard key={product.id} product={product} onAddToCart={addToCart} onClick={() => {}} />
                 ))}
               </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-[#172337] text-[#878787] pt-12 pb-8 mt-12">
        <div className="max-w-[1248px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 text-[11px] mb-8">
            <div>
              <h4 className="text-white font-medium uppercase mb-4 tracking-wider">About</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline">Contact Us</a></li>
                <li><a href="#" className="hover:underline">About Us</a></li>
                <li><a href="#" className="hover:underline">Careers</a></li>
                <li><a href="#" className="hover:underline">A-Kart Stories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium uppercase mb-4 tracking-wider">Help</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline">Payments</a></li>
                <li><a href="#" className="hover:underline">Shipping</a></li>
                <li><a href="#" className="hover:underline">Cancellation & Returns</a></li>
                <li><a href="#" className="hover:underline">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium uppercase mb-4 tracking-wider">Policy</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline">Return Policy</a></li>
                <li><a href="#" className="hover:underline">Terms Of Use</a></li>
                <li><a href="#" className="hover:underline">Security</a></li>
                <li><a href="#" className="hover:underline">Privacy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium uppercase mb-4 tracking-wider">Social</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:underline">Facebook</a></li>
                <li><a href="#" className="hover:underline">Twitter</a></li>
                <li><a href="#" className="hover:underline">YouTube</a></li>
              </ul>
            </div>
            <div className="col-span-2 border-l border-slate-700 pl-8">
               <h4 className="text-white font-medium uppercase mb-4 tracking-wider">Mail Us:</h4>
               <p className="text-white">A-Kart Internet Private Limited,<br/>Buildings Alyssa, Begonia &<br/>Clove Embassy Tech Village,<br/>Outer Ring Road, Devarabeesanahalli Village,<br/>Bengaluru, 560103, Karnataka, India</p>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center gap-6 text-white text-[11px]">
             <div className="flex items-center gap-8">
               <span className="flex items-center gap-1"><i className="fas fa-briefcase text-yellow-500"></i> Become a Seller</span>
               <span className="flex items-center gap-1"><i className="fas fa-star text-yellow-500"></i> Advertise</span>
               <span className="flex items-center gap-1"><i className="fas fa-gift text-yellow-500"></i> Gift Cards</span>
               <span className="flex items-center gap-1"><i className="fas fa-question-circle text-yellow-500"></i> Help Center</span>
             </div>
             <p>© 2007-2024 A-Kart.com</p>
             <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/payment-method_69e7bc.svg" alt="Payments" />
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemove={removeFromCart}
      />

      <AiAssistant />
    </div>
  );
};

export default App;
