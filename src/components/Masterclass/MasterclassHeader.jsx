import React from 'react';
import { Link } from 'react-router-dom';

const MasterclassHeader = ({ navLabel = 'Masterclass Notes', homeTo = '#overview' }) => {
  return (
    <header className="sticky top-0 z-[999] bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm font-['Satoshi',sans-serif]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-14">
        <div className="flex items-center justify-between py-3.5 sm:py-4 gap-4">
          {/* Brand Lockup: Operating Media × Groww Mutual Fund */}
          <Link
            to={homeTo}
            className="flex items-center gap-3 sm:gap-4 shrink-0 group"
          >
            <img
              src="/images/OM-logo.png"
              alt="Operating Media"
              className="h-14 md:h-16 w-auto object-contain"
            />
            <span className="text-[#ECAB00] font-black text-xl sm:text-2xl select-none">×</span>
            <img
              src="/logo/groww-logo.png"
              alt="Groww Mutual Fund"
              className="h-9 md:h-11 w-auto object-contain"
            />
          </Link>

          {/* Active Course Label Pill */}
          <div className="hidden sm:flex items-center">
            <div className="relative px-5 py-2.5 rounded-xl text-sm font-bold bg-[#0f172a] text-white shadow-md">
              <span>{navLabel}</span>
              <div className="absolute -bottom-1 left-4 right-4 h-0.5 bg-[#ECAB00] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default MasterclassHeader;
