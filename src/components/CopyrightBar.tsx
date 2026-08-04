import React from 'react';

export const CopyrightBarComponent: React.FC = () => {
  return (
    <div className="w-full bg-white text-[#273C46] border-t border-slate-100 py-4 px-6 text-xs">
      <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <span className="font-medium text-[#051A24]">
          Fitness Juice Bar India Private Limited
        </span>
        <div className="flex items-center gap-4 text-[#273C46]">
          <span className="flex items-center gap-1.5">
            <span className="text-sm">🇮🇳</span> Mumbai & Bengaluru, India
          </span>
          <span>•</span>
          <a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-emerald-600 transition-colors">Terms & Conditions</a>
        </div>
      </div>
    </div>
  );
};

export const CopyrightBar = React.memo(CopyrightBarComponent);
export default CopyrightBar;
