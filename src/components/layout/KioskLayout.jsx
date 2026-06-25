import React from 'react';
import logo from '../../assets/logo.svg';
import Card from '../ui/Card';

export default function KioskLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0F1117] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="flex flex-col gap-6 border-[#2E3348] bg-[#1A1D27]/80 backdrop-blur-md relative overflow-hidden">
          {/* Subtle gradient light background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
          
          <div className="flex justify-center mb-1">
            <img src={logo} alt="Zoracom Logo" className="h-10 select-none pointer-events-none" referrerPolicy="no-referrer" />
          </div>
          {children}
        </Card>
      </div>
    </div>
  );
}
