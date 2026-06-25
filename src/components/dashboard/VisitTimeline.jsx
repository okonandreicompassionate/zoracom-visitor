import React from 'react';

export default function VisitTimeline({ visits, id }) {
  if (!visits || visits.length === 0) return null;

  return (
    <div id={id} className="relative pl-6 border-l-2 border-[#2E3348] ml-3 flex flex-col gap-6 py-1">
      {visits.map((visit, index) => (
        <div key={index} className="relative group">
          {/* Node Dot */}
          <div className="absolute -left-[32px] top-1 w-3.5 h-3.5 rounded-full bg-[#1A1D27] border-2 border-accent flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:border-accent">
            <div className="w-1 h-1 rounded-full bg-accent group-hover:bg-[#1A1D27]" />
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <div className="font-semibold text-sm text-[#F0F2FF] group-hover:text-accent transition-colors duration-200">
              {visit.date}
            </div>
            <div className="text-xs font-semibold text-[#8B90A8] flex items-center gap-1.5 bg-[#22263A] border border-[#2E3348] px-2 py-0.5 rounded-md self-start sm:self-auto select-none">
              <span className="text-[#8B90A8]/60">Host:</span>
              <span className="text-accent">{visit.host}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
