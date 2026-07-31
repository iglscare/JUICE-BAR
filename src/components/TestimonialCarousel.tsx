import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

const baseTestimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Marcus Anderson',
    role: 'CEO',
    company: 'Data.storage',
    quote:
      'Fitness Juice Bar\'s cold-pressed elixirs keep our entire team energized through intensive daily sprints. Consistently spot on!',
    avatar:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 2,
    name: 'alexwu',
    role: 'Founder',
    company: 'Nexgate',
    quote:
      'Viktor led the formulation of our team\'s custom post-workout protein blend. The clean energy paired with zero sugar is unmatched!',
    avatar:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 3,
    name: 'James Mitchell',
    role: 'VP Product',
    company: 'LaunchPad',
    quote:
      'Working with Viktor transformed our nutrition routine into high performance. The Green Nitro elixir is a total game changer.',
    avatar:
      'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 4,
    name: 'Rachel Foster',
    role: 'Co-founder',
    company: 'Nexus Labs',
    quote:
      'The 5-day organic juice cleanse exceeded all expectations. Every bottle felt intentional, fresh, and deeply nourishing.',
    avatar:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 5,
    name: 'David Zhang',
    role: 'Head of Design',
    company: 'Paradigm Labs',
    quote:
      'Incredible quality from start to finish. Fast delivery without sacrificing raw taste or organic standards. A true elixir powerhouse.',
    avatar:
      'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

// Tripled for smooth infinite looping
const testimonials = [
  ...baseTestimonials.map((t) => ({ ...t, uniqueId: `1-${t.id}` })),
  ...baseTestimonials.map((t) => ({ ...t, uniqueId: `2-${t.id}` })),
  ...baseTestimonials.map((t) => ({ ...t, uniqueId: `3-${t.id}` })),
];

export const TestimonialCarousel: React.FC = () => {
  const { ref: sectionRef, isInView } = useInViewAnimation<HTMLDivElement>();
  const [currentIndex, setCurrentIndex] = useState(baseTestimonials.length); // Start in middle set
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // Auto-scroll every 3 seconds
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      handleNext();
    }, 3000);
    return () => clearInterval(timer);
  }, [isHovered, currentIndex]);

  const handleNext = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  };

  // Reset index seamlessly for infinite loop when reaching bounds
  const handleTransitionEnd = () => {
    if (currentIndex >= baseTestimonials.length * 2) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex - baseTestimonials.length);
    } else if (currentIndex < baseTestimonials.length) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex + baseTestimonials.length);
    }
  };

  return (
    <section className="w-full py-20 bg-white overflow-hidden" ref={sectionRef} id="reviews">
      {/* Header Row */}
      <div
        className={`w-full max-w-7xl mx-auto px-6 mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 ${
          isInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        style={{ animationDelay: '0.1s' }}
      >
        <h2 className="text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight font-normal">
          What <span className="font-serif">athletes</span> say
        </h2>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-black text-black"
                />
              ))}
            </div>
            <span className="font-medium text-[#0D212C] text-sm md:text-base ml-1">
              Clutch 5/5
            </span>
          </div>

          {/* Prev / Next controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#0D212C] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#0D212C] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Track */}
      <div
        className={`w-full px-6 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.2s' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="max-w-7xl mx-auto overflow-hidden py-4 [--card-width:calc(100vw-48px)] md:[--card-width:427.5px]">
          <div
            className="flex gap-6"
            style={{
              transform: `translateX(calc(-${currentIndex} * (var(--card-width, 427.5px) + 24px)))`,
              transition: isTransitioning
                ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
                : 'none',
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {testimonials.map((item, index) => {
              const isActive = index === currentIndex;
              return (
                <div
                  key={item.uniqueId}
                  className={`w-[calc(100vw-48px)] md:w-[427.5px] shrink-0 bg-white rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] px-6 md:pl-10 md:pr-24 py-8 flex flex-col justify-between transition-all duration-500 ${
                    isActive ? 'opacity-100 scale-100' : 'opacity-90 scale-[0.98]'
                  }`}
                  style={{
                    minHeight: '260px',
                  }}
                >
                  {/* Quote SVG */}
                  <div>
                    <svg
                      width="32"
                      height="24"
                      viewBox="0 0 32 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="mb-4 text-[#0D212C]"
                    >
                      <path
                        d="M0 24V14.1176L6.58824 0H14.1176L9.41176 13.1765H14.1176V24H0ZM17.8824 24V14.1176L24.4706 0H32L27.2941 13.1765H32V24H17.8824Z"
                        fill="currentColor"
                      />
                    </svg>

                    <p className="text-base text-[#0D212C] leading-relaxed mb-6">
                      "{item.quote}"
                    </p>
                  </div>

                  {/* Author Row */}
                  <div className="flex items-center gap-4 mt-auto">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
                      }}
                      className="w-12 h-12 rounded-full object-cover shrink-0"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="font-semibold text-sm text-black">
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#273C46] flex items-center gap-1">
                        <span>→</span> {item.role}, {item.company}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
export default TestimonialCarousel;
