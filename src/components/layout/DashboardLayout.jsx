import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.svg';
import { 
  LayoutDashboard, 
  History, 
  BookOpen, 
  Menu, 
  X, 
  ArrowLeftRight,
  ShieldCheck,
  UserCheck
} from 'lucide-react';

export default function DashboardLayout({ children, activeTab, setActiveTab }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    {
      id: 'registry',
      label: 'Registry Console',
      description: 'Active visitor check-ins',
      icon: LayoutDashboard,
    },
    {
      id: 'history',
      label: 'Visitor History Logs',
      description: 'Complete visit archives',
      icon: History,
    },
    {
      id: 'instructions',
      label: 'Desk Instructions',
      description: 'Policies & clearance protocols',
      icon: BookOpen,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F1117] flex flex-col md:flex-row text-[#F0F2FF] font-sans antialiased">
      
      {/* MOBILE NAVBAR HEADER */}
      <header className="md:hidden bg-[#1A1D27] border-b border-[#2E3348] h-16 px-6 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Zoracom Logo" className="h-7 select-none pointer-events-none" referrerPolicy="no-referrer" />
          <span className="text-[10px] font-bold tracking-wider text-accent uppercase bg-accent/10 px-2 py-0.5 rounded-md border border-accent/20">Admin</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/check-in"
            className="flex items-center justify-center p-2 rounded-lg bg-[#22263A] border border-[#2E3348] text-accent hover:bg-accent/10 hover:border-accent/25 transition-all"
            title="Visitor Kiosk"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 bg-[#22263A] border border-[#2E3348] rounded-lg text-[#F0F2FF] hover:bg-[#2E3348]/70 transition-all cursor-pointer"
            aria-label="Open sidebar menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* MOBILE SIDEBAR OVERLAY/DRAWER */}
      {isSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            onClick={() => setIsSidebarOpen(false)} 
            className="fixed inset-0 bg-black/80 backdrop-blur-xs transition-opacity duration-300"
          />
          {/* Drawer container */}
          <aside className="relative flex flex-col w-72 max-w-[80vw] h-full bg-[#1A1D27] border-r border-[#2E3348] z-10 p-5 shadow-2xl animate-in slide-in-from-left duration-250">
            <div className="flex items-center justify-between pb-6 mb-4 border-b border-[#2E3348]/60">
              <div className="flex items-center gap-2.5">
                <img src={logo} alt="Zoracom Logo" className="h-8" referrerPolicy="no-referrer" />
                <span className="text-sm font-bold tracking-tight">ZORACOM</span>
              </div>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="p-1.5 bg-[#22263A]/60 border border-[#2E3348]/40 text-[#8B90A8] hover:text-[#F0F2FF] rounded-lg cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Nav Menu Items */}
            <div className="flex-1 space-y-2.5">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsSidebarOpen(false);
                    }}
                    className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-accent/15 border-accent text-accent shadow-lg shadow-accent/5' 
                        : 'bg-transparent border-transparent text-[#8B90A8] hover:text-[#F0F2FF] hover:bg-[#22263A]/30'
                    }`}
                  >
                    <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${isActive ? 'text-accent' : 'text-[#8B90A8]'}`} />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold leading-tight">{item.label}</span>
                      <span className="text-[10px] text-[#8B90A8] mt-0.5 leading-tight">{item.description}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer buttons / Status */}
            <div className="pt-4 border-t border-[#2E3348]/60 mt-auto flex flex-col gap-3">
              <div className="bg-[#22263A]/40 border border-[#2E3348]/40 p-3 rounded-lg flex items-center gap-2.5 text-left">
                <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#F0F2FF] font-bold">Kiosk Terminals</span>
                  <span className="text-[9px] text-[#8B90A8]">Status: Operational</span>
                </div>
              </div>
              <Link
                to="/check-in"
                className="flex items-center justify-center gap-2 text-xs font-bold text-accent hover:text-accent-hover bg-accent/10 hover:bg-accent/15 border border-[#4F6EF7]/20 hover:border-accent/30 py-3.5 rounded-xl transition-all"
              >
                Launch Kiosk
                <ArrowLeftRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* DESKTOP SIDEBAR PANEL */}
      <aside className="hidden md:flex flex-col w-80 shrink-0 h-screen bg-[#1A1D27] border-r border-[#2E3348] sticky top-0 p-6 z-30">
        {/* Header Title */}
        <div className="flex items-center gap-3 pb-6 border-b border-[#2E3348]">
          <div className="bg-accent p-2 rounded-lg">
            <img src={logo} alt="Zoracom Logo" className="h-6 w-6 select-none pointer-events-none filter invert" referrerPolicy="no-referrer" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-[#F0F2FF]">ZORACOM</h1>
            <p className="text-[10px] text-accent uppercase font-bold tracking-widest leading-none mt-0.5">Reception Admin</p>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 py-8 space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#8B90A8] block px-2 mb-4">CONSOLE MODULES</span>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full text-left flex items-start gap-3.5 p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-accent/10 border-accent/40 text-accent shadow-lg shadow-accent/5' 
                    : 'bg-transparent border-transparent text-[#8B90A8] hover:text-[#F0F2FF] hover:bg-[#22263A]/40'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${isActive ? 'text-accent' : 'text-[#8B90A8]'}`} />
                <div className="flex flex-col">
                  <span className="text-xs font-bold leading-tight">{item.label}</span>
                  <span className="text-[10px] text-[#8B90A8] mt-0.5 leading-tight">{item.description}</span>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Footer info/controls */}
        <div className="pt-6 border-t border-[#2E3348] flex flex-col gap-4">
          <div className="bg-[#22263A]/40 border border-[#2E3348]/40 p-4 rounded-xl flex items-center gap-3">
            <div className="bg-[#22C55E]/10 p-1.5 rounded-lg border border-[#22C55E]/20">
              <span className="block w-2.5 h-2.5 rounded-full bg-[#22C55E] animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-[#F0F2FF] font-bold uppercase tracking-wider">Lobby Terminal</span>
              <span className="text-[11px] text-[#22C55E] font-medium mt-0.5">Kiosk Active & Safe</span>
            </div>
          </div>

          <Link
            to="/check-in"
            className="flex items-center justify-center gap-2 w-full text-xs font-bold text-[#F0F2FF] bg-accent hover:bg-accent-hover py-3.5 rounded-xl transition-all cursor-pointer hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-accent/15"
          >
            Launch Visitor Kiosk
            <ArrowLeftRight className="w-4 h-4" />
          </Link>
        </div>
      </aside>

      {/* WORKSPACE AREA */}
      <main className="flex-1 min-w-0 flex flex-col h-full overflow-y-auto">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}

