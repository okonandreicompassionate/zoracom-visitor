import React from 'react';
import Badge from '../ui/Badge';
import { Mail, Phone } from 'lucide-react';

export default function VisitorCard({ visitor }) {
  if (!visitor) return null;

  const getInitials = (name) => {
    if (!name) return '??';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="bg-[#22263A] border border-[#2E3348] rounded-xl p-5 flex flex-col items-center text-center gap-4 relative overflow-hidden group hover:border-[#4F6EF7]/40 transition-colors">
      <div className="absolute top-4 right-4">
        <Badge variant={visitor.type} />
      </div>

      {/* Avatar circle */}
      <div className="w-16 h-16 rounded-full bg-[#4F6EF7]/20 border-2 border-accent text-accent flex items-center justify-center font-bold text-xl select-none mt-2 transition-transform group-hover:scale-105">
        {getInitials(visitor.name)}
      </div>

      <div>
        <h3 className="text-lg font-bold text-[#F0F2FF] leading-tight">
          {visitor.name}
        </h3>
        <p className="text-sm font-medium text-accent mt-1">
          {visitor.company}
        </p>
      </div>

      {/* Details layout */}
      <div className="w-full border-t border-[#2E3348]/60 pt-4 flex flex-col gap-2.5 text-left text-sm text-[#8B90A8]">
        <div className="flex items-center gap-2.5">
          <Mail className="w-4 h-4 text-accent shrink-0" />
          <span className="truncate">{visitor.email}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Phone className="w-4 h-4 text-accent shrink-0" />
          <span>{visitor.phone}</span>
        </div>
      </div>
    </div>
  );
}
