import React from 'react';

export default function EmptyState({ icon, heading, subtext, id }) {
  const renderIcon = () => {
    switch (icon) {
      case 'search':
        return (
          <svg className="w-12 h-12 text-[#8B90A8]/30 mx-auto" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z" />
          </svg>
        );
      case 'users':
        return (
          <svg className="w-12 h-12 text-[#8B90A8]/30 mx-auto" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
          </svg>
        );
      default:
        return (
          <svg className="w-12 h-12 text-[#8B90A8]/30 mx-auto" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
          </svg>
        );
    }
  };

  return (
    <div id={id} className="text-center py-12 px-4 flex flex-col items-center justify-center bg-[#1A1D27]/20 border border-dashed border-[#2E3348] rounded-xl">
      <div className="mb-3">
        {renderIcon()}
      </div>
      <h4 className="text-base font-semibold text-[#F0F2FF] mb-1">
        {heading}
      </h4>
      {subtext && (
        <p className="text-xs text-[#8B90A8] max-w-sm mx-auto leading-relaxed">
          {subtext}
        </p>
      )}
    </div>
  );
}
