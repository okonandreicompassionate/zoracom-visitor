import React from 'react';

export default function Button({
  variant = 'primary',
  children,
  onClick,
  disabled = false,
  type = 'button',
  className = '',
  id,
}) {
  const baseClasses = "w-full rounded-lg py-3 font-medium transition-all duration-200 select-none flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-accent text-[#F0F2FF] hover:bg-accent-hover active:scale-[0.98]",
    ghost: "bg-transparent border border-accent text-accent hover:bg-accent/10 active:scale-[0.98]",
    danger: "bg-red-600 text-[#F0F2FF] hover:bg-red-700 active:scale-[0.98]",
  };
  const disabledClasses = "opacity-50 cursor-not-allowed active:scale-100 pointer-events-none";

  return (
    <button
      id={id}
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant] || variants.primary} ${disabled ? disabledClasses : ''} ${className}`}
    >
      {children}
    </button>
  );
}
