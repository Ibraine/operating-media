import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const MotionDiv = motion.div;

const navItems = [
  { label: 'AI Content & Marketing', to: '/ai-content-creation-and-marketing-masterclass/' },
  { label: 'Test 2', to: '/test-2' },
  { label: 'Test 3', to: '/test-3' },
  { label: 'Test 4', to: '/test-4' },
];

const TestHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-[999] bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm font-['Satoshi',sans-serif]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-14">
        <div className="flex items-center justify-between py-3.5 sm:py-4">
          {/* Brand Lockup: Operating Media × Groww Mutual Fund */}
          <Link
            to="/ai-content-creation-and-marketing-masterclass/"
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

          {/* Desktop Navigation: Test 1 - 4 */}
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const cleanPath = location.pathname.replace(/\/$/, '');
              const cleanTo = item.to.replace(/\/$/, '');
              const isActive =
                cleanPath === cleanTo ||
                (cleanTo === '/ai-content-creation-and-marketing-masterclass' &&
                  (cleanPath.startsWith('/ai-content-creation-and-marketing-masterclass') ||
                    cleanPath === '/test' ||
                    cleanPath === '/test-1'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                    isActive
                      ? 'bg-[#0f172a] text-white shadow-md'
                      : 'text-[#0f172a] hover:text-[#ECAB00] hover:bg-[#fcfaf2]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <MotionDiv
                      layoutId="cleanTestNavUnderline"
                      className="absolute -bottom-1 left-4 right-4 h-0.5 bg-[#ECAB00] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 rounded-xl bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <MotionDiv
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg"
          >
            {navItems.map((item) => {
              const cleanPath = location.pathname.replace(/\/$/, '');
              const cleanTo = item.to.replace(/\/$/, '');
              const isActive =
                cleanPath === cleanTo ||
                (cleanTo === '/ai-content-creation-and-marketing-masterclass' &&
                  (cleanPath.startsWith('/ai-content-creation-and-marketing-masterclass') ||
                    cleanPath === '/test' ||
                    cleanPath === '/test-1'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </MotionDiv>
        )}
      </AnimatePresence>
    </header>
  );
};

export default TestHeader;
