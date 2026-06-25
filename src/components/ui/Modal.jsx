import React, { useEffect } from 'react';

export default function Modal({ isOpen, onClose, children, title, id }) {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      id={id}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content Frame */}
      <div className="relative bg-[#1A1D27] border border-[#2E3348] rounded-xl w-full max-w-lg shadow-2xl z-10 overflow-hidden transition-all duration-300">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2E3348]">
          {title && (
            <h3 className="text-lg font-semibold text-[#F0F2FF]">
              {title}
            </h3>
          )}
          <button
            onClick={onClose}
            className="text-[#8B90A8] hover:text-[#F0F2FF] transition-colors p-1.5 hover:bg-[#22263A] rounded-lg cursor-pointer"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Area */}
        <div className="p-6 max-h-[85vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
