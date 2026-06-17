import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Marquee scroll
    gsap.to(marqueeRef.current, {
      xPercent: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });

    // Image reveal
    gsap.fromTo('.about-img', 
      { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)', scale: 1.1 },
      { 
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        scale: 1, 
        duration: 1.8,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.about-img',
          start: 'top 80%'
        }
      }
    );

    // Text fade in
    gsap.fromTo('.about-text',
      { y: 50, opacity: 0 },
      {
         y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out',
         scrollTrigger: {
            trigger: '.about-text',
            start: 'top 85%'
         }
      }
    );

  }, { scope: sectionRef });

  return (
    <section id="origin" ref={sectionRef} className="py-32 bg-[#faf8f0] text-dark overflow-hidden relative border-t border-dark/5">
      <div className="border-t border-b border-dark/10 py-4 md:py-8 mb-24 lg:mb-32 overflow-hidden whitespace-nowrap flex select-none pointer-events-none">
        <div ref={marqueeRef} className="font-display text-[10vw] lg:text-[8vw] uppercase font-bold tracking-tighter shrink-0 flex items-center gap-8 md:gap-16">
          <span className="text-accent">Prime Cuts</span>
          <span className="text-dark/15">•</span>
          <span className="text-brand-yellow">Dry Aged 45 Days</span>
          <span className="text-dark/15">•</span>
          <span className="text-accent">Wood Fired</span>
          <span className="text-dark/15">•</span>
          <span className="text-brand-yellow">Prime Cuts</span>
          <span className="text-dark/15">•</span>
          <span className="text-accent">Dry Aged 45 Days</span>
          <span className="text-dark/15">•</span>
          <span className="text-brand-yellow">Wood Fired</span>
          <span className="text-dark/15">•</span>
          <span className="text-accent">Prime Cuts</span>
          <span className="text-dark/15">•</span>
          <span className="text-brand-yellow">Dry Aged 45 Days</span>
          <span className="text-dark/15">•</span>
          <span className="text-accent">Wood Fired</span>
          <span className="text-dark/15">•</span>
          <span className="text-brand-yellow">Prime Cuts</span>
          <span className="text-dark/15">•</span>
          <span className="text-accent">Dry Aged 45 Days</span>
          <span className="text-dark/15">•</span>
          <span className="text-brand-yellow">Wood Fired</span>
          <span className="text-dark/15">•</span>
        </div>
      </div>
 
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200" 
            alt="Chef preparing premium meat" 
            className="about-img w-full min-h-[60vh] lg:h-[80vh] object-cover brightness-95"
          />
          {/* subtle blood red underglow */}
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent rounded-full blur-[120px] opacity-15 pointer-events-none" />
        </div>
        
        <div className="flex flex-col gap-10">
          <h2 className="about-text font-display text-5xl md:text-7xl leading-[1.1] uppercase font-bold tracking-tight text-dark">
            Born from fire. <br /> Crafted by smoke.
          </h2>
          <p className="about-text font-sans text-lg text-dark/65 leading-relaxed font-light max-w-md">
            We source the finest primal cuts from ethically raised cattle. Every steak is meticulously dry-aged in-house for a minimum of 45 days, locking in intense flavor and unmatched tenderness before kissing the open flame of our wood-fired hearth.
          </p>
          <div className="about-text h-[1px] w-full bg-dark/10 mt-8" />
          <div className="about-text flex justify-between items-center text-sm font-sans uppercase tracking-[0.2em] text-dark/40">
            <span>The Forge</span>
            <span className="text-dark font-medium">Est. 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
