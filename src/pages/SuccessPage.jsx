import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function SuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0F1117] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-full max-w-sm flex flex-col items-center gap-6 bg-[#1A1D27] border border-[#2E3348] rounded-xl p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#22C55E]" />

        {/* Animated Checkmark SVG Container */}
        <div className="w-24 h-24 rounded-full bg-[#22C55E]/10 flex items-center justify-center mb-1 select-none">
          <svg className="w-16 h-16 animate-scale-in" viewBox="0 0 52 52" fill="none">
            <circle
              className="animate-draw-circle"
              cx="26"
              cy="26"
              r="24"
              stroke="#22C55E"
              strokeWidth="3.5"
              fill="none"
            />
            <path
              className="animate-draw-check"
              stroke="#22C55E"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.1 27.2l7.1 7.2 16.7-16.8"
            />
          </svg>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-extrabold text-[#F0F2FF] tracking-tight">
            You're checked in!
          </h1>
          <p className="text-sm text-[#8B90A8] leading-relaxed max-w-[280px]">
            Your host has been notified. Please take a seat in the lounge.
          </p>
        </div>

        {/* Departure Reminder Block */}
        <div className="w-full bg-red-500/10 border border-red-500/20 rounded-lg p-3.5 flex items-start gap-3 text-left">
          <div className="shrink-0 text-red-400 mt-0.5">
            <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-bold text-[#F0F2FF] uppercase tracking-wider">Departure Reminder</span>
            <p className="text-xs text-[#8B90A8] leading-normal font-medium">
              Please ensure you report back to reception to <strong className="text-red-400 font-bold">Sign Out</strong> and log your departure time when you are leaving the building.
            </p>
          </div>
        </div>

        <Button
          variant="ghost"
          onClick={() => navigate('/check-in')}
          className="mt-2 text-accent border-accent hover:bg-accent/10"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Home
        </Button>
      </div>
    </div>
  );
}
