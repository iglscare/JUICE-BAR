import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const juiceThumbnails = [
  'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=400&q=80',
];

interface TrailItem {
  id: number;
  url: string;
  x: number;
  y: number;
  rotation: number;
  createdAt: number;
}

interface PartnerSectionProps {
  onOpenBooking?: () => void;
}

export const PartnerSection: React.FC<PartnerSectionProps> = ({ onOpenBooking }) => {
  const { ref: sectionRef, isInView } = useInViewAnimation<HTMLDivElement>();
  const containerRef = useRef<HTMLDivElement>(null);
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const lastSpawnTime = useRef<number>(0);
  const imageIndex = useRef<number>(0);
  const animFrameId = useRef<number | null>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastSpawnTime.current < 80) return; // 80ms minimum spacing

    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const imgUrl = juiceThumbnails[imageIndex.current % juiceThumbnails.length];
    imageIndex.current += 1;
    const rotation = (Math.random() - 0.5) * 20; // -10 to +10 deg

    const newItem: TrailItem = {
      id: now + Math.random(),
      url: imgUrl,
      x,
      y,
      rotation,
      createdAt: now,
    };

    lastSpawnTime.current = now;
    setTrail((prev) => [...prev.slice(-15), newItem]);
  }, []);

  // RequestAnimationFrame cleanup loop for fading out items over 1000ms
  useEffect(() => {
    const cleanup = () => {
      const now = Date.now();
      setTrail((prev) => prev.filter((item) => now - item.createdAt < 1000));
      animFrameId.current = requestAnimationFrame(cleanup);
    };

    animFrameId.current = requestAnimationFrame(cleanup);

    return () => {
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, []);

  return (
    <section className="w-full py-12 px-6 bg-white">
      <div
        ref={sectionRef}
        className={`w-full ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        style={{ animationDelay: '0.1s' }}
      >
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="max-w-7xl mx-auto py-32 md:py-48 rounded-[40px] shadow-[0_4px_30px_rgba(0,0,0,0.06)] relative overflow-hidden flex flex-col items-center justify-center text-center bg-white border border-slate-100 cursor-pointer select-none"
        >
          {/* Mouse trail images */}
          {trail.map((item) => {
            const age = Date.now() - item.createdAt;
            const progress = Math.min(1, age / 1000);
            const opacity = 1 - progress;
            const scale = 1 - progress * 0.5; // Scale down

            return (
              <img
                key={item.id}
                src={item.url}
                alt="Elixir preview thumbnail"
                className="absolute pointer-events-none w-32 h-20 md:w-44 md:h-28 object-cover rounded-xl shadow-xl z-10 transition-transform duration-75"
                style={{
                  left: `${item.x}px`,
                  top: `${item.y}px`,
                  transform: `translate(-50%, -50%) rotate(${item.rotation}deg) scale(${scale})`,
                  opacity: opacity,
                }}
              />
            );
          })}

          {/* Heading */}
          <h2 className="font-serif text-[48px] md:text-[64px] lg:text-[80px] leading-[1.05] text-black tracking-tight mb-12 relative z-20">
            Partner with us
          </h2>

          {/* CTA Button */}
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center bg-black text-white rounded-full px-6 py-2.5 md:px-7 md:py-3 shadow-primary-btn hover:bg-zinc-800 transition-all duration-300 transform active:scale-95 z-20 cursor-pointer"
          >
            <img
              src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
              alt="Chris"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
              }}
              className="w-10 h-10 rounded-full object-cover mr-3 border border-white/20 shrink-0"
            />
            <span className="font-medium text-sm md:text-base">
              Start chat with Chris
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
export default PartnerSection;
