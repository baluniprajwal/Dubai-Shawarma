import { useRestaurant } from '../context/RestaurantContext';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  const { config, restaurantId } = useRestaurant();
  
  const isShawarma = restaurantId === 'shawarma';
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.address + ' ' + config.name)}`;

  return (
    <footer id="reserve" className="pt-20 md:pt-28 pb-8 md:pb-10 px-6 md:px-12 bg-[#faf8f0] border-t border-dark/10 relative overflow-hidden select-none">
      <div className="container mx-auto max-w-7xl relative z-10">
        
        {/* Minimalist 4-Column Info Panel - Clean, elegant spacing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 sm:gap-8 md:gap-12 lg:gap-16 xl:gap-20 mb-16 text-left">
          
          {/* Column 1: Brand / Restaurant Name */}
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 uppercase tracking-[0.3em] text-[9px] text-accent font-bold">
              <span>EST. 2024</span>
              <span className="opacity-30">•</span>
              <span>Authentic</span>
            </div>
            <div>
              <h3 className="font-display uppercase text-2xl font-bold text-dark tracking-tight leading-none mb-1">
                {config.name}
              </h3>
              <span className="font-sans text-xs uppercase tracking-widest text-[#eb9813] font-semibold">
                {config.badge}
              </span>
            </div>
          </div>

          {/* Column 2: Location & Directions */}
          <div className="space-y-3">
            <h4 className="font-sans uppercase tracking-[0.25em] text-[10px] text-dark/40 font-bold flex items-center gap-2">
              <MapPin size={12} className="text-accent" />
              Address
            </h4>
            <div className="leading-relaxed">
              <p className="font-sans text-sm font-semibold text-dark/85 uppercase tracking-wider">
                {config.address}
              </p>
              <a 
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 font-display uppercase text-[10px] text-accent hover:text-[#eb9813] transition-colors duration-300 tracking-[0.15em] font-semibold underline underline-offset-4"
              >
                Maps Directions
              </a>
            </div>
          </div>
          
          {/* Column 3: Clock / Hours */}
          <div className="space-y-3">
            <h4 className="font-sans uppercase tracking-[0.25em] text-[10px] text-dark/40 font-bold flex items-center gap-2">
              <Clock size={12} className="text-accent" />
              Kitchen Hours
            </h4>
            <div className="leading-relaxed font-sans text-sm uppercase tracking-wider text-dark/70">
              <p className="font-semibold text-dark/80">Monday — Sunday</p>
              <p className="font-mono text-xs text-accent font-semibold mt-0.5">11:30 AM — 11:00 PM</p>
            </div>
          </div>
   
          {/* Column 4: Contacts / Hotline */}
          <div className="space-y-3 md:text-right md:items-end flex flex-col">
            <h4 className="font-sans uppercase tracking-[0.25em] text-[10px] text-dark/40 font-bold flex items-center md:justify-end gap-2">
              <Phone size={12} className="text-accent" />
              Inquiries
            </h4>
            <div className="w-full">
              {isShawarma ? (
                <a href="tel:01634559886" className="font-display font-semibold uppercase text-xl sm:text-2xl tracking-wider text-dark/95 hover:text-accent transition-colors block leading-none md:text-right">
                  {config.phone}
                </a>
              ) : (
                <div className="space-y-1">
                  <a href="tel:07900128859" className="font-display font-semibold uppercase text-xl tracking-wider text-dark/95 hover:text-accent transition-colors block leading-tight md:text-right">
                    0790 012 8859
                  </a>
                  <a href="tel:07570511004" className="font-display font-semibold uppercase text-xl tracking-wider text-dark/95 hover:text-accent transition-colors block leading-tight md:text-right">
                    0757 051 1004
                  </a>
                </div>
              )}
              <span className="font-sans text-[8px] text-dark/40 uppercase tracking-widest mt-1 block md:text-right">Toll-free Hotline Desk</span>
            </div>
          </div>
        </div>

        {/* Minimal Bottom bar for elegant end page balance */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-dark/10 font-sans text-[10px] uppercase tracking-[0.2em] text-dark/40 gap-4">
          <p>© {new Date().getFullYear()} {config.name}. All rights reserved.</p>
          <div className="flex gap-6 font-semibold">
            <a href="#" className="hover:text-accent transition-colors duration-300">Instagram</a>
            <a href="#" className="hover:text-accent transition-colors duration-300">Facebook</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
