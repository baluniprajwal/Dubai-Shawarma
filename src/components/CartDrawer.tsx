import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ColoredTitle } from './ColoredTitle';

export default function CartDrawer() {
  const { cart, addToCart, removeFromCart, total, isCartOpen, setIsCartOpen, clearCart } = useCart();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isCartOpen]);

  return (
    <div className={`fixed inset-0 z-[70] ${isCartOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div 
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ease-out ${
          isCartOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={() => setIsCartOpen(false)}
      />
      <div 
        className={`absolute top-0 right-0 h-full w-full max-w-md bg-[#faf8f0] border-l border-dark/10 shadow-2xl flex flex-col transform transition-transform duration-500 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-8 border-b border-dark/10 flex justify-between items-center bg-[#fbfbf9]">
          <h2 className="font-display text-4xl uppercase tracking-tighter text-dark">
            <ColoredTitle text="Your Order" />
          </h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-dark/60 hover:text-dark transition-colors p-2 -mr-2"
          >
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-8 relative">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center opacity-75 relative z-10 transition-all duration-300">
              <div className="w-16 h-[1px] bg-dark mb-6" />
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-dark font-medium font-bold">Your cart is empty</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-8 border border-dark/25 px-8 py-4 font-sans text-[10px] uppercase tracking-widest text-dark hover:bg-dark hover:text-light transition-colors font-bold"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-8 relative z-10">
              {cart.map((c) => (
                <div key={c.item.id} className="flex gap-6 group">
                  <div className="w-24 aspect-square bg-[#faf8f0] border border-dark/10 overflow-hidden flex-shrink-0">
                    <img 
                      src={c.item.image} 
                      alt={c.item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="flex flex-col flex-1 justify-between py-1">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="font-display text-sm uppercase text-dark font-semibold leading-tight tracking-wider">{c.item.title}</h3>
                      <span className="font-display text-accent text-lg">${parseFloat(c.item.price.replace('$', '')).toFixed(2)}</span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2 bg-dark/5 border border-dark/10 px-2 py-1">
                        <button 
                          onClick={() => removeFromCart(c.item.id)} 
                          className="p-1 text-dark/50 hover:text-dark transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-sans text-xs w-6 text-center text-dark font-semibold">{c.quantity}</span>
                        <button 
                          onClick={() => addToCart(c.item)} 
                          className="p-1 text-dark/50 hover:text-dark transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(c.item.id, true)} 
                        className="text-dark/40 hover:text-accent transition-colors p-2 -mr-2"
                        title="Remove Item"
                      >
                        <Trash2 size={16} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-8 border-t border-dark/10 bg-[#fbfbf9]">
            <div className="flex justify-between items-center mb-6">
               <button 
                 onClick={() => clearCart()}
                 className="font-sans text-[10px] uppercase tracking-widest text-dark/50 hover:text-dark transition-colors underline underline-offset-4 decoration-dark/25 font-bold"
               >
                 Clear Cart
               </button>
            </div>
            <div className="flex justify-between items-end mb-8">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-dark/60 font-semibold font-bold">Subtotal</span>
              <span className="font-display text-4xl text-accent leading-none">${total.toFixed(2)}</span>
            </div>
            
            <Link
              to="/checkout"
              onClick={() => {
                setIsCartOpen(false);
              }}
              className="relative overflow-hidden block group border border-dark px-8 py-5 font-sans tracking-[0.2em] uppercase text-xs w-full text-center bg-dark text-light font-bold hover:bg-[#faf8f0] hover:text-dark hover:border-dark/45 transition-colors"
            >
              Checkout Order
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
