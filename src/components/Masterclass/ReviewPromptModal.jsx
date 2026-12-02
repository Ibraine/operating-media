import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ExternalLink } from 'lucide-react';

const MotionDiv = motion.div;
const STORAGE_KEY = 'om_masterclass_review_prompt_dismissed';
const REVIEW_URL = 'https://g.page/r/Cfv9pJ5FGfbAEBM/review';

const ReviewPromptModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') return;
    } catch {
      // Ignore storage access errors in restricted environments
    }

    const mountedAt = Date.now();
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 20000);

    const handleMouseLeave = (e) => {
      if (Date.now() - mountedAt < 20000) return;
      if (e.clientY <= 0) {
        try {
          if (sessionStorage.getItem(STORAGE_KEY) === '1') return;
        } catch {
          // Ignore storage access errors
        }
        setIsOpen(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <MotionDiv
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-[#0f172a]/60 backdrop-blur-sm font-['Satoshi',sans-serif]"
          onClick={handleClose}
        >
          <MotionDiv
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-white border border-gray-200 shadow-2xl p-6 sm:p-8 text-center"
          >
            {/* Exit Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close review popup"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-[#0f172a] text-slate-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Operating Media Logo */}
            <img
              src="/images/OM-logo.png"
              alt="Operating Media"
              className="h-12 sm:h-14 w-auto object-contain mx-auto mb-4"
            />

            {/* 5-Star Visual */}
            <div className="flex items-center justify-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 fill-[#ECAB00] text-[#ECAB00]" />
              ))}
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-[#0f172a] leading-tight">
              Finding These Notes Helpful?
            </h3>
            <p className="mt-2.5 text-sm text-gray-600 leading-relaxed">
              Take 30 seconds to share your feedback on Google — your review helps other professionals discover Operating Media.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClose}
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl bg-[#ECAB00] hover:bg-[#0f172a] text-[#0f172a] hover:text-white font-bold text-sm shadow-md transition-colors duration-300"
              >
                <span>Give Review on Google</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="text-xs font-semibold text-gray-400 hover:text-gray-600 py-1.5 transition-colors cursor-pointer"
              >
                Maybe later
              </button>
            </div>
          </MotionDiv>
        </MotionDiv>
      )}
    </AnimatePresence>
  );
};

export default ReviewPromptModal;
