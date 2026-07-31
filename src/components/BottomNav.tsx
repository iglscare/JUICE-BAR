import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Button } from './Button';

interface BottomNavProps {
  onOpenBooking?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <div className="bg-white rounded-full px-6 md:px-8 py-2 shadow-[0_8px_32px_rgba(5,26,36,0.14),0_0_0_1px_rgba(0,0,0,0.05)] flex items-center gap-5 md:gap-6 backdrop-blur-md bg-white/95 border border-slate-100">
        <span className="font-serif text-2xl font-semibold text-[#051A24] leading-none select-none">
          V
        </span>
        <Button
          variant="primary"
          onClick={onOpenBooking}
          className="text-xs md:text-sm py-2 px-5 md:py-2.5 md:px-6 flex items-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Order Now</span>
        </Button>
      </div>
    </div>
  );
};
export default BottomNav;
