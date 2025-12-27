
import React from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const mrpTotal = items.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0);
  const discountTotal = mrpTotal - total;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-[#f1f3f6] shadow-2xl animate-slide-left flex flex-col">
          <div className="bg-white px-6 py-4 flex items-center justify-between shadow-sm">
            <h2 className="text-lg font-bold text-slate-800">My Cart ({items.length})</h2>
            <button onClick={onClose} className="p-2 text-slate-400">
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {items.length === 0 ? (
              <div className="bg-white h-64 flex flex-col items-center justify-center text-center p-8 space-y-4 shadow-sm">
                <i className="fas fa-shopping-cart text-4xl text-slate-200"></i>
                <p className="text-slate-600 font-medium">Your cart is empty!</p>
                <button onClick={onClose} className="bg-fk-blue text-white px-8 py-2 rounded-sm text-sm font-bold">Shop Now</button>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="bg-white p-4 flex gap-4 shadow-sm">
                    <div className="w-16 h-16 bg-white flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 flex flex-col gap-1">
                      <h3 className="text-sm font-medium line-clamp-1">{item.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400 line-through text-xs">₹{item.originalPrice}</span>
                        <span className="text-sm font-bold">₹{item.price}</span>
                        <span className="text-[#388e3c] text-xs font-bold">{(Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100))}% Off</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                         <div className="flex items-center border border-slate-200 rounded-sm">
                            <button onClick={() => onUpdateQuantity(item.id, -1)} className="px-2 py-1 hover:bg-slate-50 border-r border-slate-200">-</button>
                            <span className="px-3 text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => onUpdateQuantity(item.id, 1)} className="px-2 py-1 hover:bg-slate-50 border-l border-slate-200">+</button>
                          </div>
                          <button onClick={() => onRemove(item.id)} className="text-xs font-bold hover:text-rose-500 uppercase tracking-wide">Remove</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="bg-white p-6 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Price Details</h3>
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span>Price ({items.length} items)</span>
                  <span>₹{mrpTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount</span>
                  <span className="text-[#388e3c]">- ₹{discountTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="text-[#388e3c]">FREE</span>
                </div>
                <div className="flex justify-between border-t border-dashed border-slate-200 pt-4 text-base font-bold">
                  <span>Total Amount</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>
              <p className="text-[#388e3c] text-sm font-bold mb-6 italic">You will save ₹{discountTotal.toLocaleString()} on this order</p>
              <button className="w-full py-4 bg-[#fb641b] text-white font-bold uppercase rounded-sm shadow-md">
                Place Order
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
