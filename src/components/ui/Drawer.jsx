import React, { useEffect, useState } from 'react';

export default function Drawer({ isOpen, onClose, children, title, id }) {
  const [mounted, setMounted] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      // Small timeout to allow transition to trigger
      const timer = setTimeout(() => setAnimate(true), 10);
      document.body.classList.add('overflow-hidden');
      return () => clearTimeout(timer);
    } else {
      setAnimate(false);
      const timer = setTimeout(() => setMounted(false), 300); // match duration
      document.body.classList.remove('overflow-hidden');
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!mounted) return null;

  return (
    <div
      id={id}
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Dark Overlay with fade transition */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-xs transition-opacity duration-300 ${
          animate ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Slide-out Panel */}
      <div
        className={`relative w-full max-w-xl bg-[#1A1D27] border-l border-[#2E3348] h-full shadow-2xl z-10 flex flex-col transition-transform duration-300 ease-out transform ${
          animate ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#2E3348]">
          {title && (
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#8B90A8] mb-0.5">Management Panel</span>
              <h3 className="text-xl font-bold text-[#F0F2FF] tracking-tight">
                {title}
              </h3>
            </div>
          )}
          <button
            onClick={onClose}
            className="text-[#8B90A8] hover:text-[#F0F2FF] transition-colors p-2 hover:bg-[#22263A] rounded-xl cursor-pointer"
            aria-label="Close drawer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
}
