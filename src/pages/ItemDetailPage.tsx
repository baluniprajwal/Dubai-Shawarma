import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { menuData } from '../data';
import { useCart } from '../context/CartContext';

export default function ItemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  
  const item = menuData.find((menuItem) => menuItem.id === id);

  if (!item) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#faf8f0] text-center flex flex-col items-center justify-center">
        <h1 className="font-display font-bold text-4xl text-dark uppercase tracking-tighter mb-4">Item not found</h1>
        <Link to="/menu" className="font-sans text-xs tracking-widest uppercase text-dark/50 hover:text-dark transition-colors">
          Return to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#faf8f0]">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <button 
          onClick={() => navigate(-1)}
          className="mb-12 font-sans text-[10px] uppercase tracking-[0.2em] text-dark/50 hover:text-dark transition-colors"
        >
          ← Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="relative aspect-square md:aspect-[4/5] overflow-hidden bg-[#fbfbf9] border border-dark/10">
            <img 
              src={item.image} 
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            <div className="mb-6 flex flex-wrap gap-4 items-center">
              <span className="border border-dark/10 bg-[#faf8f0] px-3 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-dark/80 font-medium">
                {item.category}
              </span>
            </div>

            <h1 className="font-display uppercase font-bold text-5xl md:text-7xl text-dark mb-6 tracking-wide leading-none">
              {item.title}
            </h1>

            <div className="font-display text-4xl text-accent font-medium mb-12">
              {item.price}
            </div>
            
            <div className="h-[1px] w-16 bg-accent mb-8" />
            
            <p className="font-sans text-sm tracking-[0.2em] uppercase leading-relaxed text-dark/65 mb-12 max-w-lg font-medium">
              {item.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 mt-8">
               <button 
                 onClick={() => {
                   addToCart(item);
                   setIsCartOpen(true);
                 }}
                 className="relative overflow-hidden group border border-dark/20 text-dark px-12 py-5 font-sans tracking-[0.2em] uppercase text-xs hover:text-light hover:border-dark transition-colors duration-500 text-center"
               >
                 <span className="relative z-10 font-bold">Add to Order</span>
                 <div className="absolute inset-0 w-full h-full bg-dark scale-x-0 origin-right group-hover:origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out z-0" />
               </button>
               <Link 
                 to="/book"
                 className="font-sans text-[10px] uppercase tracking-[0.2em] text-dark/50 hover:text-dark transition-colors flex items-center justify-center border border-transparent hover:border-dark/10 px-8"
               >
                 Book a Table
               </Link>
            </div>

            <div className="mt-16 pt-8 border-t border-dark/10 flex gap-12 text-left">
              <div>
                <p className="font-sans text-[9px] uppercase tracking-widest text-dark/40 mb-2">Ingredients</p>
                <p className="font-sans text-xs tracking-wider text-dark/70 uppercase font-medium">Locally Sourced</p>
              </div>
              <div>
                <p className="font-sans text-[9px] uppercase tracking-widest text-dark/40 mb-2">Preparation</p>
                <p className="font-sans text-xs tracking-wider text-dark/70 uppercase font-medium">Wood Fired</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
