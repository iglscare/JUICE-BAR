import React from 'react';

export const CopyrightBar: React.FC = () => {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 py-4 bg-white">
      <div className="flex flex-row justify-between items-center text-sm text-[#051A24] border-t border-slate-100 pt-4">
        <span>Fitness Juice Bar Limited</span>
        <span>Austin, USA</span>
      </div>
    </div>
  );
};
export default CopyrightBar;
