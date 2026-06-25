import React from 'react';
import Badge from '../ui/Badge';

export default function VisitorRow({ visitor, onView, onSignOut, id }) {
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
    <tr id={id} className="hover:bg-[#22263A]/40 transition-colors duration-150 border-b border-[#2E3348]/40 group">
      {/* Name and Avatar */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#4F6EF7]/10 border border-[#4F6EF7]/20 text-accent flex items-center justify-center font-bold text-xs select-none group-hover:scale-105 transition-transform duration-200">
            {getInitials(visitor.name)}
          </div>
          <div>
            <div className="font-semibold text-[#F0F2FF]">{visitor.name}</div>
            <div className="text-xs text-[#8B90A8]">{visitor.company}</div>
          </div>
        </div>
      </td>

      {/* Contact information */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-xs">
          <div className="font-medium text-[#F0F2FF]">{visitor.email}</div>
          <div className="text-[#8B90A8] mt-0.5">{visitor.phone}</div>
        </div>
      </td>

      {/* Host */}
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="font-medium text-[#F0F2FF]">{visitor.host}</span>
      </td>

      {/* Check in time and status */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="text-[#8B90A8] w-7">Arr:</span>
            <span className="text-xs text-[#8B90A8] font-medium bg-[#22263A] px-2 py-0.5 rounded-md border border-[#2E3348]">
              {visitor.time || '11:00 AM'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="text-[#8B90A8] w-7">Dep:</span>
            {visitor.status === 'Signed Out' ? (
              <span className="text-red-400 bg-red-500/10 px-2 py-0.5 rounded-md border border-red-500/20 text-[11px] font-semibold">
                {visitor.departureTime || '12:00 PM'}
              </span>
            ) : (
              <span className="text-[#22C55E] bg-[#22C55E]/10 px-2 py-0.5 rounded-md border border-[#22C55E]/20 text-[11px] font-semibold flex items-center gap-1 select-none">
                <span className="w-1 h-1 rounded-full bg-[#22C55E] animate-pulse" />
                Active
              </span>
            )}
          </div>
        </div>
      </td>

      {/* Type badge */}
      <td className="px-6 py-4 whitespace-nowrap">
        <Badge variant={visitor.type} />
      </td>

      {/* Details and Sign out actions */}
      <td className="px-6 py-4 whitespace-nowrap text-right">
        <div className="inline-flex items-center gap-2">
          <button
            onClick={() => onView(visitor)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover bg-accent/10 hover:bg-accent/20 border border-[#4F6EF7]/10 hover:border-accent/30 rounded-lg px-3.5 py-1.5 transition-all cursor-pointer"
          >
            View
          </button>
          {visitor.status !== 'Signed Out' ? (
            <button
              onClick={() => onSignOut(visitor)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/10 hover:border-red-500/30 rounded-lg px-3 py-1.5 transition-all cursor-pointer"
            >
              Sign Out
            </button>
          ) : (
            <span className="text-xs text-[#8B90A8] italic select-none px-2">
              Completed
            </span>
          )}
        </div>
      </td>
    </tr>
  );
}
