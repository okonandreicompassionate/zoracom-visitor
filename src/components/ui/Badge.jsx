import React from 'react';

export default function Badge({ variant = 'new', className = '', id }) {
  const isReturning = variant === 'returning';
  return (
    <span
      id={id}
      className={`inline-flex items-center rounded-full text-xs font-semibold px-3 py-1 select-none whitespace-nowrap ${
        isReturning
          ? 'bg-[#4F6EF7]/10 text-[#4F6EF7] border border-[#4F6EF7]/20'
          : 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20'
      } ${className}`}
    >
      {isReturning ? 'Returning Visitor' : 'New Visitor'}
    </span>
  );
}
