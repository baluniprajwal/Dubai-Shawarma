import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

import { ColoredTitle } from './ColoredTitle';

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray('.process-card');
    
    gsap.fromTo('.process-title', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.process-title', start: 'top 80%' }}
    );

    cards.forEach((card: any, i) => {
      gsap.fromTo(card,
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          delay: i * 0.1, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%'
          }
        }
      );
    });
  }, { scope: containerRef });

  const steps = [
    {
      num: '01',
      title: 'The Sourcing',
      desc: 'We partner exclusively with legacy farms. Each cut must meet our uncompromising standards before entering the vault.',
      img: 'https://images.unsplash.com/photo-1607305387299-a3d9611cd469?auto=format&fit=crop&q=80&w=1200'
    },
    {
      num: '02',
      title: 'The Vault',
      desc: 'Time is an ingredient. Our subterranean dry-aging vault controls humidity and temperature to concentrate flavor over 45 to 90 days.',
      img: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=1200'
    },
    {
      num: '03',
      title: 'The Hearth',
      desc: 'Iron and oak. We cook strictly over live fire and embers, allowing the primal elements to impart an irreplaceable smokey depth.',
      img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200'
    }
  ];

  return (
    <section ref={containerRef} id="discipline" className="relative w-full bg-[#faf8f0] py-24 md:py-32 border-t border-dark/5">
      <div className="container mx-auto px-6 lg:px-12">
        <h2 className="process-title font-display text-4xl md:text-6xl lg:text-7xl uppercase font-bold text-dark mb-20 md:mb-24 tracking-tighter text-center">
          <ColoredTitle text="The Discipline" />
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <div key={i} className="process-card flex flex-col group">
              <div className="relative w-full aspect-[4/5] overflow-hidden mb-8 border border-dark/10 bg-[#faf8f0]/50 shadow-sm">
                <img 
                  src={step.img} 
                  alt={step.title} 
                  className="absolute inset-0 w-full h-full object-cover brightness-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute bottom-6 left-6 font-display text-accent text-6xl md:text-7xl font-bold leading-none drop-shadow-md">
                  {step.num}
                </span>
              </div>
              
              <h3 className="font-display uppercase text-2xl md:text-3xl font-bold text-dark mb-4">
                {step.title}
              </h3>
              <div className="h-[1px] w-12 bg-dark/15 mb-6 group-hover:w-full group-hover:bg-accent transition-all duration-500 ease-out" />
              <p className="font-sans text-xs tracking-[0.2em] uppercase leading-relaxed text-dark/60 font-medium">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
