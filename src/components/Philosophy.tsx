import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useRestaurant } from '../context/RestaurantContext';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const { config } = useRestaurant();
  
  useGSAP(() => {
    // Parallax background
    gsap.to('.phil-bg', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    // Reveal text
    gsap.fromTo('.phil-text',
      { scale: 0.8, opacity: 0, y: 50 },
      { 
        scale: 1, 
        opacity: 1, 
        y: 0,
        duration: 1.5,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top 60%'
        }
      }
    );
  });

  return (
    <section ref={triggerRef} className="relative h-[75vh] bg-[#faf8f0] overflow-hidden flex items-center justify-center py-32 border-t border-dark/5">
      <div className="relative z-20 text-center flex flex-col items-center px-4 w-full max-w-5xl">
        <h2 className="phil-text font-display font-bold text-[12vw] sm:text-[10vw] tracking-tighter uppercase leading-[0.85] w-full text-dark">
          <span className="text-accent">Purists</span>
          <br />
          <span className="text-dark">At </span><span className="text-brand-yellow">Heart</span>
        </h2>
        <div className="mt-12 max-w-xl mx-auto px-4">
          <div className="w-8 h-[1px] bg-brand-yellow mx-auto mb-6" />
          <p className="font-sans text-xs md:text-sm text-dark/65 uppercase tracking-[0.2em] leading-loose text-center font-medium">
            {config.description || "We believe in authentic Middle Eastern flavors. No shortcuts. Just the raw power of traditional spices and fresh ingredients meeting time-honored recipes."}
          </p>
        </div>
      </div>
    </section>
  );
}
