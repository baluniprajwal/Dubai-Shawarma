import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useRef } from 'react';
import { useRestaurant } from '../context/RestaurantContext';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textTitleRef = useRef<HTMLHeadingElement>(null);
  const { config, restaurantId } = useRestaurant();

  useGSAP(() => {
    const tl = gsap.timeline();

    // Image slowly scales up and brightens
    tl.fromTo(imageRef.current,
      { clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)', filter: 'brightness(0)' },
      { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', filter: 'brightness(0.6)', duration: 2.2, ease: 'power4.inOut' }
    );

    // Huge title reveals
    tl.fromTo(gsap.utils.toArray('.hero-char'), 
      { y: 300, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, stagger: 0.05, ease: 'power4.out' },
      "-=1.2"
    );

    // Fade in subtitles
    tl.fromTo('.hero-subtitle',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
      "-=0.5"
    );

    gsap.to(imageRef.current, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

  }, { scope: containerRef, dependencies: [restaurantId] });

  const title = restaurantId === 'grill' ? "PARK" : "DUBAI";
  
  const heroImage = restaurantId === 'grill'
    ? "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=2000"
    : "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&q=80&w=2000";

  const tags = restaurantId === 'grill'
    ? ["Skewers", "Kebab", "Mezze"]
    : ["Shawarma", "Falafel", "Pizza"];

  return (
    <section id="home" ref={containerRef} className="relative w-full h-screen bg-[#faf8f0] overflow-hidden flex items-center justify-center">
      <img
        ref={imageRef}
        src={heroImage}
        alt={config.name}
        className="absolute inset-0 w-full h-full object-cover z-0 brightness-110"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f0]/20 via-transparent to-[#faf8f0]/50 z-10" />

      <div className="relative z-20 flex flex-col items-center pointer-events-none w-full mt-20">
        <h1 ref={textTitleRef} className="font-display font-bold text-[25vw] sm:text-[20vw] leading-[0.8] tracking-tighter uppercase flex overflow-hidden">
          {title.split('').map((char, i) => (
            <span key={i} className={`hero-char inline-block ${i % 2 === 0 ? 'text-accent' : 'text-brand-yellow'}`}>{char}</span>
          ))}
        </h1>
        <h2 className="font-display font-semibold uppercase text-brand-yellow text-[10vw] sm:text-[6vw] leading-[0.8] tracking-wider drop-shadow-md opacity-0 hero-subtitle">
          {config.badge}
        </h2>
        <div className="hero-subtitle flex gap-8 md:gap-16 mt-8 md:mt-12 font-sans uppercase tracking-[0.3em] text-[10px] md:text-sm font-medium text-dark/60">
           {tags.map((tag, idx) => (
             <React.Fragment key={tag}>
               <span>{tag}</span>
               {idx < tags.length - 1 && <span className="text-brand-yellow">•</span>}
             </React.Fragment>
           ))}
        </div>
      </div>
      
      <div className="absolute bottom-10 left-6 md:left-12 z-20 font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] text-dark/50 hero-subtitle">
        Est. 2026 // {config.name}
      </div>
    </section>
  );
}

