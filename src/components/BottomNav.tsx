import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Button } from './Button';

interface BottomNavProps {
  onOpenBooking?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <div className="bg-white/95 rounded-full p-1.5 shadow-[0_12px_36px_rgba(5,26,36,0.18),0_0_0_1px_rgba(0,0,0,0.06)] flex items-center backdrop-blur-md border border-slate-100">
        <Button
          variant="primary"
          onClick={onOpenBooking}
          className="text-xs md:text-sm py-2.5 px-6 md:px-7 flex items-center gap-2 rounded-full shadow-md"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Order Now</span>
        </Button>
      </div>
    </div>
  );
};
export default BottomNav;
