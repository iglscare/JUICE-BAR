import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface FooterProps {
  onOpenBooking?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const { ref, isInView } = useInViewAnimation<HTMLElement>();

  return (
    <footer
      ref={ref}
      className={`w-full max-w-[1200px] mx-auto px-6 py-12 bg-white ${
        isInView ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      style={{ animationDelay: '0.1s' }}
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pt-8 border-t border-slate-100">
        {/* Left Side: Primary Button */}
        <div>
          <Button
            variant="primary"
            onClick={onOpenBooking}
          >
            Start a chat
          </Button>
        </div>

        {/* Right Side: ArrowUpRight icon + two columns of links */}
        <div className="flex items-start gap-8 md:gap-12">
          <ArrowUpRight className="w-6 h-6 text-[#051A24] shrink-0 mt-1" />

          {/* Column 1: Anchor links */}
          <div className="flex flex-col gap-3">
            <a
              href="#catalog"
              className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
            >
              Elixirs
            </a>
            <a
              href="#pricing"
              className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
            >
              Subscriptions
            </a>
            <a
              href="#about"
              className="text-base text-[#051A24] hover:opacity-70 transition-opacity"
            >
              About
            </a>
          </div>

          {/* Column 2: External & Admin links */}
          <div className="flex flex-col gap-3">
            <a
              href="#admin"
              className="text-base text-black hover:opacity-70 transition-opacity font-semibold flex items-center gap-1"
            >
              <span>Admin Portal</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-black hover:opacity-70 transition-opacity"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-black hover:opacity-70 transition-opacity"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
