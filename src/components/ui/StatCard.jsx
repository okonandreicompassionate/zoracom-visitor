import React from 'react';
import { Users, UserCheck, UserX } from 'lucide-react';

export default function StatCard({ label, value, icon, id }) {
  const getIconConfig = () => {
    switch (icon) {
      case 'users':
        return {
          Component: Users,
          colorClass: 'text-[#4F6EF7]',
          bgClass: 'bg-[#4F6EF7]/10',
          borderClass: 'border-[#4F6EF7]/20',
          hoverBorder: 'hover:border-[#4F6EF7]/40'
        };
      case 'user-plus':
        return {
          Component: UserCheck,
          colorClass: 'text-[#22C55E]',
          bgClass: 'bg-[#22C55E]/10',
          borderClass: 'border-[#22C55E]/20',
          hoverBorder: 'hover:border-[#22C55E]/40'
        };
      case 'refresh':
        return {
          Component: UserX,
          colorClass: 'text-red-400',
          bgClass: 'bg-red-500/10',
          borderClass: 'border-red-500/20',
          hoverBorder: 'hover:border-red-500/40'
        };
      default:
        return {
          Component: Users,
          colorClass: 'text-[#4F6EF7]',
          bgClass: 'bg-[#4F6EF7]/10',
          borderClass: 'border-[#4F6EF7]/20',
          hoverBorder: 'hover:border-[#4F6EF7]/40'
        };
    }
  };

  const { Component, colorClass, bgClass, borderClass, hoverBorder } = getIconConfig();

  return (
    <div 
      id={id} 
      className={`bg-[#1A1D27] border border-[#2E3348] rounded-xl p-5 flex items-center gap-4 shadow-md transition-all duration-250 ${hoverBorder} group`}
    >
      <div className={`w-12 h-12 rounded-xl ${bgClass} flex items-center justify-center shrink-0 border ${borderClass} transition-transform duration-250 group-hover:scale-105`}>
        <Component className={`w-6 h-6 ${colorClass}`} />
      </div>
      <div className="text-left">
        <div className="text-2xl font-black text-[#F0F2FF] tracking-tight">{value}</div>
        <div className="text-[10px] font-bold text-[#8B90A8] uppercase tracking-wider mt-1">{label}</div>
      </div>
    </div>
  );
}
