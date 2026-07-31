import React, { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

export const TestimonialSection: React.FC = () => {
  const { ref: sectionRef, isInView } = useInViewAnimation<HTMLDivElement>();
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [translateY, setTranslateY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (parallaxRef.current) {
            const rect = parallaxRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            // Determine progress of element through viewport (0 to 1)
            const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
            const clampedProgress = Math.max(0, Math.min(1, progress));
            // Max offset 200px: range from -100px to +100px
            const offset = (clampedProgress - 0.5) * 200;
            setTranslateY(offset);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="w-full py-12 px-6 bg-white overflow-hidden" id="about">
      <div
        ref={sectionRef}
        className="max-w-2xl mx-auto flex flex-col items-center text-center"
      >
        {/* Quote icon */}
        <div
          className={`${isInView ? 'animate-fade-in-up' : 'opacity-0'} mb-6`}
          style={{ animationDelay: '0.1s' }}
        >
          <Quote className="w-6 h-6 text-slate-900" />
        </div>

        {/* Large quote text */}
        <h2
          className={`text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight font-normal mb-6 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.2s' }}
        >
          I left corporate life to craft the <span className="font-serif font-normal">raw elixirs</span> I always wanted to fuel my body with
        </h2>

        {/* Author */}
        <p
          className={`italic text-sm text-[#273C46] mb-10 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.3s' }}
        >
          Viktor Oddy • Founder & Master Juicer
        </p>

        {/* Company logos displayed as text */}
        <div
          className={`flex items-center justify-center gap-8 md:gap-12 my-4 ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.4s' }}
        >
          <div className="w-[80px] text-[24px] font-medium text-slate-900 text-center tracking-tight">
            Equinox
          </div>
          <div className="w-[83px] text-[24px] font-medium text-slate-900 text-center tracking-tight">
            Nike
          </div>
          <div className="w-[110px] text-[24px] font-medium text-slate-900 text-center tracking-tight">
            Peloton
          </div>
        </div>

        {/* Parallax image container */}
        <div
          ref={parallaxRef}
          className={`mt-10 w-full flex justify-center ${
            isInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.5s' }}
        >
          <div
            className="transition-transform duration-75 ease-out will-change-transform"
            style={{ transform: `translateY(${translateY}px)` }}
          >
            <img
              src="https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80"
              alt="Cold-pressed organic green elixir by Viktor Oddy"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?auto=format&fit=crop&w=800&q=80';
              }}
              className="w-full max-w-xs h-80 object-cover rounded-2xl shadow-lg"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default TestimonialSection;
