import React from 'react';

export default function Card({ children, className = '', id }) {
  return (
    <div
      id={id}
      className={`bg-[#1A1D27] border border-[#2E3348] rounded-xl p-6 shadow-xl ${className}`}
    >
      {children}
    </div>
  );
}
