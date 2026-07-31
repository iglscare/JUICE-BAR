import React from 'react';

interface FitnessLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const FitnessLogo: React.FC<FitnessLogoProps> = ({ className = '', size = 'md', showText = true }) => {
  const sizes = {
    sm: 'h-10 w-10',
    md: 'h-14 w-14 md:h-16 md:w-16',
    lg: 'h-20 w-20 md:h-24 md:w-24',
  };

  return (
    <div className={`inline-flex items-center gap-3 cursor-pointer ${className}`}>
      {/* Enlarged Circular Fitness Juice Bar Badge Logo */}
      <img
        src="/fitness_juice_bar_circular_logo.png"
        alt="Fitness Juice Bar Circular Logo"
        className={`${sizes[size]} object-contain rounded-full drop-shadow-md hover:scale-105 transition-transform duration-300`}
      />
      {showText && (
        <div className="flex flex-col leading-none font-sans">
          <span className="text-[#051A24] font-black text-base md:text-lg tracking-wider uppercase">
            FITNESS
          </span>
          <span className="text-[11px] md:text-xs font-bold text-emerald-600 tracking-widest uppercase">
            JUICE BAR
          </span>
        </div>
      )}
    </div>
  );
};

export default FitnessLogo;
