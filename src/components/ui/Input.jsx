import React from 'react';

export default function Input({
  label,
  id,
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  error = '',
  className = '',
}) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-[#8B90A8] select-none">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-[#22263A] text-[#F0F2FF] px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200 placeholder-[#8B90A8]/40 ${
          error ? 'border-red-500 focus:ring-red-500' : 'border-[#2E3348] focus:border-accent'
        }`}
      />
      {error && (
        <span className="text-xs text-red-500 font-medium mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
}
