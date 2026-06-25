import React from 'react';
import Drawer from '../ui/Drawer';
import Badge from '../ui/Badge';
import VisitTimeline from './VisitTimeline';
import EmptyState from '../ui/EmptyState';

export default function VisitorModal({ visitor, isOpen, onClose, onSignOut }) {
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

  const hasHistory = visitor.visitHistory && visitor.visitHistory.length > 0;

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Visitor Profile">
      <div className="flex flex-col gap-6">
        {/* Profile Card Header */}
        <div className="flex items-center gap-4 bg-[#22263A]/40 border border-[#2E3348]/60 p-4 rounded-xl">
          <div className="w-14 h-14 rounded-full bg-[#4F6EF7]/20 border border-accent/40 text-accent flex items-center justify-center font-bold text-lg select-none shrink-0">
            {getInitials(visitor.name)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-base font-bold text-[#F0F2FF] truncate">
                {visitor.name}
              </h4>
              <Badge variant={visitor.type} />
            </div>
            <p className="text-sm font-semibold text-accent mt-0.5">
              {visitor.company}
            </p>
          </div>
        </div>

        {/* Data Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex flex-col gap-1 p-3 bg-[#1A1D27] border border-[#2E3348]/40 rounded-lg">
            <span className="text-xs text-[#8B90A8] uppercase font-semibold tracking-wider">Email Address</span>
            <span className="text-[#F0F2FF] font-medium break-all">{visitor.email}</span>
          </div>
          <div className="flex flex-col gap-1 p-3 bg-[#1A1D27] border border-[#2E3348]/40 rounded-lg">
            <span className="text-xs text-[#8B90A8] uppercase font-semibold tracking-wider">Phone Number</span>
            <span className="text-[#F0F2FF] font-medium">{visitor.phone}</span>
          </div>
          <div className="flex flex-col gap-1 p-3 bg-[#1A1D27] border border-[#2E3348]/40 rounded-lg">
            <span className="text-xs text-[#8B90A8] uppercase font-semibold tracking-wider">Current Host</span>
            <span className="text-[#F0F2FF] font-medium">{visitor.host || 'Reception'}</span>
          </div>
          <div className="flex flex-col gap-1 p-3 bg-[#1A1D27] border border-[#2E3348]/40 rounded-lg">
            <span className="text-xs text-[#8B90A8] uppercase font-semibold tracking-wider">Arrival Time</span>
            <span className="text-[#F0F2FF] font-medium">{visitor.time || '10:00 AM'}</span>
          </div>
        </div>

        {/* Status & Actions Bar */}
        <div className="bg-[#1A1D27]/60 border border-[#2E3348]/40 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-[#8B90A8] uppercase font-semibold tracking-wider">Status</span>
            <div className="mt-1 flex items-center gap-2">
              {visitor.status === 'Signed Out' ? (
                <>
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="text-sm font-semibold text-[#F0F2FF]">Signed Out at {visitor.departureTime}</span>
                </>
              ) : (
                <>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] animate-pulse" />
                  <span className="text-sm font-semibold text-[#F0F2FF]">Checked-In / Active</span>
                </>
              )}
            </div>
          </div>

          {visitor.status !== 'Signed Out' && onSignOut && (
            <button
              onClick={() => {
                onSignOut(visitor);
                onClose();
              }}
              className="inline-flex items-center justify-center gap-2 text-xs font-bold text-[#F0F2FF] bg-red-600 hover:bg-red-700 active:bg-red-800 border border-transparent rounded-lg px-4 py-2.5 transition-all cursor-pointer shadow-lg shadow-red-600/10 hover:scale-[1.02]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
              </svg>
              Sign Out Visitor
            </button>
          )}
        </div>

        {/* Visit history timeline section */}
        <div className="border-t border-[#2E3348] pt-5">
          <h5 className="text-xs font-bold text-[#F0F2FF] uppercase tracking-wider mb-4 flex items-center gap-2">
            <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Previous Visits Log
          </h5>
          {hasHistory ? (
            <VisitTimeline visits={visitor.visitHistory} />
          ) : (
            <EmptyState
              icon="users"
              heading="First-Time Visitor"
              subtext="This visitor has no previous logs stored in our system. Welcome them as a first-time registered guest!"
            />
          )}
        </div>
      </div>
    </Drawer>
  );
}
