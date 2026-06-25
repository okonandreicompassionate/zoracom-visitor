import React, { useState, useMemo, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import StatCard from '../components/ui/StatCard';
import VisitorTable from '../components/dashboard/VisitorTable';
import VisitorModal from '../components/dashboard/VisitorModal';
import Modal from '../components/ui/Modal';
import { VISITORS } from '../data/visitors';
import { 
  Users, 
  UserCheck, 
  UserMinus, 
  Calendar, 
  Search, 
  FileDown, 
  BookOpen, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  PhoneCall, 
  CheckCircle,
  TrendingUp,
  RotateCcw,
  SlidersHorizontal,
  Layers,
  HelpCircle
} from 'lucide-react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('registry');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [visitorToSignOut, setVisitorToSignOut] = useState(null);
  const [departureTime, setDepartureTime] = useState('');
  
  // Advanced filters
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);
  
  const yesterdayStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().split('T')[0];
  }, []);

  const twoDaysAgoStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() - 2);
    return d.toISOString().split('T')[0];
  }, []);

  const [customDate, setCustomDate] = useState(todayStr);
  const [showExportToast, setShowExportToast] = useState(false);

  // Manage visitor records dynamically with localStorage state and proper relative dates
  const [visitorsList, setVisitorsList] = useState(() => {
    const saved = localStorage.getItem('zoracom_visitors');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Guarantee everyone has a relative date field assigned
        return parsed.map((v) => {
          if (!v.date) {
            if (v.id === 'v-001') return { ...v, date: todayStr };
            if (v.id === 'v-002') return { ...v, date: yesterdayStr };
            if (v.id === 'v-003') return { ...v, date: twoDaysAgoStr };
            return { ...v, date: todayStr };
          }
          return v;
        });
      } catch (e) {
        // Fall back to seed
      }
    }
    const seed = VISITORS.map((v) => {
      if (v.id === 'v-001') return { ...v, date: todayStr };
      if (v.id === 'v-002') return { ...v, date: yesterdayStr };
      if (v.id === 'v-003') return { ...v, date: twoDaysAgoStr };
      return { ...v, date: todayStr };
    });
    localStorage.setItem('zoracom_visitors', JSON.stringify(seed));
    return seed;
  });

  // Export Toast timer helper
  useEffect(() => {
    if (showExportToast) {
      const timer = setTimeout(() => {
        setShowExportToast(false);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [showExportToast]);

  // Sync back to localStorage whenever visitorList changes
  useEffect(() => {
    localStorage.setItem('zoracom_visitors', JSON.stringify(visitorsList));
  }, [visitorsList]);

  const filteredVisitors = useMemo(() => {
    let list = visitorsList;

    // Apply Search Input Filter (name, company, email, host)
    if (searchQuery.trim()) {
      const lowerQuery = searchQuery.toLowerCase().trim();
      list = list.filter((visitor) => {
        const matchName = visitor.name ? visitor.name.toLowerCase().includes(lowerQuery) : false;
        const matchEmail = visitor.email ? visitor.email.toLowerCase().includes(lowerQuery) : false;
        const matchCompany = visitor.company ? visitor.company.toLowerCase().includes(lowerQuery) : false;
        const matchHost = visitor.host ? visitor.host.toLowerCase().includes(lowerQuery) : false;
        return matchName || matchEmail || matchCompany || matchHost;
      });
    }

    // Apply Visitor Type Filter
    if (typeFilter !== 'all') {
      list = list.filter((v) => v.type === typeFilter);
    }

    // Apply Departure Status Filter
    if (statusFilter !== 'all') {
      if (statusFilter === 'active') {
        list = list.filter((v) => v.status !== 'Signed Out');
      } else if (statusFilter === 'signed-out') {
        list = list.filter((v) => v.status === 'Signed Out');
      }
    }

    // Apply Date Filter
    if (dateFilter !== 'all') {
      if (dateFilter === 'today') {
        list = list.filter((v) => v.date === todayStr);
      } else if (dateFilter === 'yesterday') {
        list = list.filter((v) => v.date === yesterdayStr);
      } else if (dateFilter === 'custom' && customDate) {
        list = list.filter((v) => v.date === customDate);
      }
    }

    return list;
  }, [visitorsList, searchQuery, typeFilter, statusFilter, dateFilter, customDate, todayStr, yesterdayStr]);

  const handleViewVisitor = (visitor) => {
    // Keep the dynamic state of the visitor synced
    const latestVisitor = visitorsList.find(v => v.id === visitor.id) || visitor;
    setSelectedVisitor(latestVisitor);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVisitor(null);
  };

  // Trigger departure dialogue prefilled with the current time
  const handleSignOutClick = (visitor) => {
    setVisitorToSignOut(visitor);
    const currentTimeString = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setDepartureTime(currentTimeString);
  };

  // Record departure and sync state + storage
  const handleConfirmSignOut = () => {
    if (!visitorToSignOut) return;

    const updatedList = visitorsList.map((v) =>
      v.id === visitorToSignOut.id
        ? { ...v, status: 'Signed Out', departureTime: departureTime || '12:00 PM' }
        : v
    );

    setVisitorsList(updatedList);

    // Update the active detail modal view if open
    if (selectedVisitor && selectedVisitor.id === visitorToSignOut.id) {
      setSelectedVisitor({
        ...selectedVisitor,
        status: 'Signed Out',
        departureTime: departureTime || '12:00 PM',
      });
    }

    setVisitorToSignOut(null);
  };

  // Reset demo logs helper
  const handleResetDemoData = () => {
    const seed = VISITORS.map((v) => {
      if (v.id === 'v-001') return { ...v, date: todayStr };
      if (v.id === 'v-002') return { ...v, date: yesterdayStr };
      if (v.id === 'v-003') return { ...v, date: twoDaysAgoStr };
      return { ...v, date: todayStr };
    });
    setVisitorsList(seed);
  };

  // Trigger a professional simulated CSV log download notification
  const handleExportCSV = () => {
    setShowExportToast(true);
  };

  // Derive counts dynamically
  const totalRegisteredCount = filteredVisitors.length;
  const activeCount = filteredVisitors.filter((v) => v.status !== 'Signed Out').length;
  const signedOutCount = filteredVisitors.filter((v) => v.status === 'Signed Out').length;

  const dynamicStats = [
    { label: 'Total Registered', value: totalRegisteredCount, icon: 'users' },
    { label: 'Active Inside', value: activeCount, icon: 'user-plus' },
    { label: 'Signed Out Today', value: signedOutCount, icon: 'refresh' },
  ];

  const NigeriaFormattedDate = new Date().toLocaleDateString('en-NG', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="flex flex-col gap-6 md:gap-8">
        
        {/* EXPORT NOTIFICATION BANNER */}
        {showExportToast && (
          <div className="fixed top-4 right-4 z-50 bg-[#1A1D27] border-2 border-accent/60 text-[#F0F2FF] p-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 max-w-sm">
            <div className="bg-accent/10 p-2 rounded-lg text-accent">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold">CSV Export Generated</span>
              <span className="text-[10px] text-[#8B90A8] mt-0.5">Visitor logs successfully compiled for security audits.</span>
            </div>
          </div>
        )}

        {/* TOP GREETING HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-[#1A1D27]/20 border border-[#2E3348]/40 p-5 rounded-2xl">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-[#F0F2FF] tracking-tight flex items-center gap-2">
              Lobby Reception Admin <span className="animate-bounce">👋</span>
            </h2>
            <p className="text-xs md:text-sm text-[#8B90A8] mt-1 font-medium">
              {NigeriaFormattedDate} — Live Front Desk Security Console
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleResetDemoData}
              className="px-3 py-2 rounded-xl bg-[#22263A]/60 hover:bg-[#22263A] border border-[#2E3348] text-xs font-bold text-[#8B90A8] hover:text-[#F0F2FF] flex items-center gap-1.5 transition-all cursor-pointer"
              title="Restore standard dummy visitor entries"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Seeds
            </button>
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 rounded-xl bg-accent hover:bg-accent-hover text-xs font-bold text-[#F0F2FF] flex items-center gap-1.5 transition-all shadow-lg shadow-accent/10 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5" />
              Export Logs
            </button>
          </div>
        </div>

        {/* MAIN TAB CONTENT RENDERING */}
        {activeTab === 'registry' && (
          <div className="flex flex-col gap-6 md:gap-8 animate-in fade-in duration-300">
            {/* Statistics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
              {dynamicStats.map((stat, i) => (
                <StatCard
                  key={i}
                  label={stat.label}
                  value={stat.value}
                  icon={stat.icon}
                />
              ))}
            </div>

            {/* Filter Section & Visitor Registry Table */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base md:text-lg font-extrabold text-[#F0F2FF] tracking-tight">
                    Registry Console
                  </h3>
                  <span className="text-[10px] text-[#8B90A8] font-bold bg-[#1A1D27] border border-[#2E3348] px-2.5 py-1 rounded-full flex items-center gap-1 select-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                    Live Sync
                  </span>
                </div>

                {/* Main Search Bar */}
                <div className="w-full md:max-w-xs relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8B90A8]/50">
                    <Search className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search name, host, company..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#1A1D27] border border-[#2E3348] text-[#F0F2FF] pl-9 pr-4 py-2 rounded-lg focus:outline-none focus:ring-1.5 focus:ring-accent focus:border-accent transition-all placeholder-[#8B90A8]/30 text-xs font-semibold"
                  />
                </div>
              </div>

              {/* Advanced Interactive Filters Frame */}
              <div className="bg-[#1A1D27]/40 border border-[#2E3348]/40 p-4 rounded-xl flex flex-col gap-4">
                {/* Heading */}
                <div className="flex items-center gap-2 text-[#8B90A8] font-bold text-[10px] uppercase tracking-wider pb-2.5 border-b border-[#2E3348]/40">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-accent" />
                  Console Filter Controls
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                  {/* Status buttons */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-[#8B90A8] font-bold uppercase tracking-wider">Departure Status:</span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        onClick={() => setStatusFilter('all')}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                          statusFilter === 'all'
                            ? 'bg-accent text-[#F0F2FF] border-accent'
                            : 'bg-[#1A1D27] text-[#8B90A8] border-[#2E3348] hover:text-[#F0F2FF]'
                        }`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => setStatusFilter('active')}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                          statusFilter === 'active'
                            ? 'bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/40'
                            : 'bg-[#1A1D27] text-[#8B90A8] border-[#2E3348] hover:text-[#22C55E]'
                        }`}
                      >
                        <span className="w-1 h-1 rounded-full bg-[#22C55E]" />
                        Active
                      </button>
                      <button
                        onClick={() => setStatusFilter('signed-out')}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                          statusFilter === 'signed-out'
                            ? 'bg-red-500/15 text-red-400 border-red-500/40'
                            : 'bg-[#1A1D27] text-[#8B90A8] border-[#2E3348] hover:text-red-400'
                        }`}
                      >
                        <span className="w-1 h-1 rounded-full bg-red-500" />
                        Signed Out
                      </button>
                    </div>
                  </div>

                  {/* Type buttons */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-[#8B90A8] font-bold uppercase tracking-wider">Registration Type:</span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        onClick={() => setTypeFilter('all')}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                          typeFilter === 'all'
                            ? 'bg-accent text-[#F0F2FF] border-accent'
                            : 'bg-[#1A1D27] text-[#8B90A8] border-[#2E3348] hover:text-[#F0F2FF]'
                        }`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => setTypeFilter('new')}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                          typeFilter === 'new'
                            ? 'bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/40'
                            : 'bg-[#1A1D27] text-[#8B90A8] border-[#2E3348] hover:text-[#22C55E]'
                        }`}
                      >
                        New Guest
                      </button>
                      <button
                        onClick={() => setTypeFilter('returning')}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                          typeFilter === 'returning'
                            ? 'bg-[#4F6EF7]/15 text-[#4F6EF7] border-[#4F6EF7]/40'
                            : 'bg-[#1A1D27] text-[#8B90A8] border-[#2E3348] hover:text-[#4F6EF7]'
                        }`}
                      >
                        Returning
                      </button>
                    </div>
                  </div>

                  {/* Date Filters (The requested "apply to all info" filter) */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-[#8B90A8] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-accent" />
                      Date Filtering:
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        onClick={() => setDateFilter('all')}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                          dateFilter === 'all'
                            ? 'bg-accent text-[#F0F2FF] border-accent'
                            : 'bg-[#1A1D27] text-[#8B90A8] border-[#2E3348] hover:text-[#F0F2FF]'
                        }`}
                      >
                        All Dates
                      </button>
                      <button
                        onClick={() => setDateFilter('today')}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                          dateFilter === 'today'
                            ? 'bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/40'
                            : 'bg-[#1A1D27] text-[#8B90A8] border-[#2E3348] hover:text-success'
                        }`}
                      >
                        Today
                      </button>
                      <button
                        onClick={() => setDateFilter('yesterday')}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                          dateFilter === 'yesterday'
                            ? 'bg-[#4F6EF7]/15 text-[#4F6EF7] border-[#4F6EF7]/40'
                            : 'bg-[#1A1D27] text-[#8B90A8] border-[#2E3348] hover:text-[#4F6EF7]'
                        }`}
                      >
                        Yesterday
                      </button>
                      
                      {/* Custom Picker Trigger */}
                      <button
                        onClick={() => setDateFilter('custom')}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                          dateFilter === 'custom'
                            ? 'bg-purple-500/15 text-purple-400 border-purple-500/40'
                            : 'bg-[#1A1D27] text-[#8B90A8] border-[#2E3348] hover:text-purple-400'
                        }`}
                      >
                        Custom Pick
                      </button>
                    </div>

                    {/* Show Custom date input field if custom filter chosen */}
                    {dateFilter === 'custom' && (
                      <input
                        type="date"
                        value={customDate}
                        onChange={(e) => setCustomDate(e.target.value)}
                        className="mt-2 w-full bg-[#1A1D27] border border-[#2E3348] text-[#F0F2FF] px-2.5 py-1.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-accent text-xs font-semibold"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Table rendering */}
              <div className="bg-[#1A1D27]/20 border border-[#2E3348]/40 p-1 rounded-xl">
                <VisitorTable
                  visitors={filteredVisitors}
                  onViewVisitor={handleViewVisitor}
                  onSignOutVisitor={handleSignOutClick}
                />
              </div>
            </div>
          </div>
        )}

        {/* DETAILED VISITOR HISTORY LOGS TAB */}
        {activeTab === 'history' && (
          <div className="flex flex-col gap-6 md:gap-8 animate-in fade-in duration-300">
            {/* History Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#161922] border border-[#2E3348]/80 p-4 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-[#8B90A8] tracking-widest block">Total Archive Count</span>
                <span className="text-2xl font-black text-[#F0F2FF] mt-1 block">{visitorsList.length} Logs</span>
                <span className="text-[10px] text-accent font-semibold mt-1 block">Full digital trace history</span>
              </div>
              <div className="bg-[#161922] border border-[#2E3348]/80 p-4 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-[#8B90A8] tracking-widest block">Lobby Busy Hours</span>
                <span className="text-2xl font-black text-amber-400 mt-1 block">10 AM - 12 PM</span>
                <span className="text-[10px] text-[#8B90A8] font-semibold mt-1 block">Peak receptionist flow</span>
              </div>
              <div className="bg-[#161922] border border-[#2E3348]/80 p-4 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-[#8B90A8] tracking-widest block">Compliance Rate</span>
                <span className="text-2xl font-black text-[#22C55E] mt-1 block">100% Secure</span>
                <span className="text-[10px] text-[#22C55E] font-semibold mt-1 block">All guests signed out safely</span>
              </div>
              <div className="bg-[#161922] border border-[#2E3348]/80 p-4 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-[#8B90A8] tracking-widest block">Active Hosts today</span>
                <span className="text-2xl font-black text-purple-400 mt-1 block">Sarah & Victor</span>
                <span className="text-[10px] text-[#8B90A8] font-semibold mt-1 block">Most checked in hosts</span>
              </div>
            </div>

            {/* Complete Interactive Timeline Logs list */}
            <div className="bg-[#1A1D27]/20 border border-[#2E3348]/40 p-5 rounded-2xl flex flex-col gap-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-extrabold text-[#F0F2FF] tracking-tight">
                    Visitor History Timeline
                  </h3>
                  <p className="text-xs text-[#8B90A8] mt-0.5">Comprehensive audit ledger of all registered lobby check-ins.</p>
                </div>

                {/* Filter presets specifically for history */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] text-[#8B90A8] font-bold uppercase tracking-wider mr-1">Predefined Limits:</span>
                  <button 
                    onClick={() => { setDateFilter('all'); setTypeFilter('all'); setStatusFilter('all'); setSearchQuery(''); }}
                    className="px-2.5 py-1.5 rounded-lg bg-[#22263A] hover:bg-[#2E3348] border border-[#2E3348] text-[10px] font-bold text-[#F0F2FF] cursor-pointer"
                  >
                    Reset Filters
                  </button>
                  <button 
                    onClick={() => setDateFilter('today')}
                    className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-bold cursor-pointer transition-all ${dateFilter === 'today' ? 'bg-accent text-[#F0F2FF] border-accent' : 'bg-transparent text-[#8B90A8] border-[#2E3348]'}`}
                  >
                    Today
                  </button>
                  <button 
                    onClick={() => setDateFilter('yesterday')}
                    className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-bold cursor-pointer transition-all ${dateFilter === 'yesterday' ? 'bg-accent text-[#F0F2FF] border-accent' : 'bg-transparent text-[#8B90A8] border-[#2E3348]'}`}
                  >
                    Yesterday
                  </button>
                </div>
              </div>

              {/* Advanced search and inline picker */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#1A1D27]/50 p-4 rounded-xl border border-[#2E3348]/40">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#8B90A8]/50 absolute left-3 top-3.5" />
                  <input
                    type="text"
                    placeholder="Search logs by guest name, company or host..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#1A1D27] border border-[#2E3348] text-[#F0F2FF] pl-9 pr-4 py-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-accent text-xs font-semibold"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#8B90A8] font-semibold whitespace-nowrap">Jump to Date:</span>
                    <input
                      type="date"
                      value={customDate}
                      onChange={(e) => {
                        setDateFilter('custom');
                        setCustomDate(e.target.value);
                      }}
                      className="w-full bg-[#1A1D27] border border-[#2E3348] text-[#F0F2FF] px-3 py-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-accent text-xs font-semibold"
                    />
                  </div>
                </div>
              </div>

              {/* Feed/List rendering */}
              <div className="space-y-4">
                {filteredVisitors.length === 0 ? (
                  <div className="text-center py-12 border border-[#2E3348]/40 border-dashed rounded-xl bg-[#1A1D27]/10">
                    <Calendar className="w-10 h-10 text-[#8B90A8]/40 mx-auto mb-3" />
                    <h4 className="text-sm font-bold text-[#F0F2FF]">No Historical Logs Found</h4>
                    <p className="text-xs text-[#8B90A8] mt-1">Try resetting search queries or changing date filters.</p>
                  </div>
                ) : (
                  filteredVisitors.map((v) => (
                    <div 
                      key={v.id} 
                      className="p-4 bg-[#1E212F]/40 hover:bg-[#1E212F]/70 border border-[#2E3348]/40 hover:border-[#2E3348] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className={`p-2 rounded-xl shrink-0 ${
                          v.status === 'Signed Out' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20'
                        }`}>
                          {v.status === 'Signed Out' ? <UserMinus className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
                        </div>
                        <div className="flex flex-col text-left">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#F0F2FF]">{v.name}</span>
                            <span className="text-[9px] px-2 py-0.5 rounded-md bg-[#22263A] text-[#8B90A8] font-bold border border-[#2E3348]">
                              {v.type === 'returning' ? 'Returning' : 'New'}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#8B90A8] mt-1">
                            Representing <strong className="text-[#F0F2FF] font-semibold">{v.company}</strong> — Host: <strong className="text-[#F0F2FF] font-semibold">{v.host}</strong>
                          </span>
                          <span className="text-[10px] text-[#8B90A8]/70 mt-0.5">
                            ID: {v.id}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:items-end text-left sm:text-right gap-1.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#8B90A8]">
                          <Calendar className="w-3.5 h-3.5 text-accent" />
                          <span>{v.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2.5 py-1 rounded-lg bg-[#22263A] text-[#8B90A8] font-semibold flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#22C55E]" />
                            In: {v.time}
                          </span>
                          {v.status === 'Signed Out' ? (
                            <span className="text-[10px] px-2.5 py-1 rounded-lg bg-red-500/15 text-red-400 font-semibold flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Out: {v.departureTime || '12:00 PM'}
                            </span>
                          ) : (
                            <button
                              onClick={() => handleSignOutClick(v)}
                              className="text-[10px] px-2.5 py-1 rounded-lg bg-[#22C55E] hover:bg-[#16a34a] text-[#F0F2FF] font-bold transition-all cursor-pointer shadow-sm shadow-[#22C55E]/10"
                            >
                              Sign Out Guest
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* RECEPTION GUIDELINES / INSTRUCTIONS TAB */}
        {activeTab === 'instructions' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 animate-in fade-in duration-300">
            {/* Left instructions frame */}
            <div className="lg:col-span-2 flex flex-col gap-6 md:gap-8">
              {/* Mandatory instructions */}
              <div className="bg-[#1A1D27]/20 border border-[#2E3348]/40 p-6 rounded-2xl flex flex-col gap-5 text-left">
                <div className="flex items-center gap-3">
                  <div className="bg-red-500/15 p-2 rounded-xl text-red-400 border border-red-500/25">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-[#F0F2FF] tracking-tight">
                      Lobby Sign-Out Mandate & Protocols
                    </h3>
                    <p className="text-xs text-[#8B90A8]">Enforcing 100% compliance on visitor checkout times.</p>
                  </div>
                </div>

                <div className="p-4 bg-red-500/5 border border-red-500/10 rounded-xl flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-[#8B90A8] leading-relaxed">
                    <strong className="text-red-400 font-bold uppercase tracking-wider block mb-1">Mandatory Policy</strong>
                    All visitors MUST log their departure before leaving the premises. Neglecting sign-out times compromises fire marshal headcount integrity and premises security. Ensure all departing guests report back to the front desk.
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-extrabold text-[#F0F2FF] uppercase tracking-widest text-accent">Receptionist Checklist</h4>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-[#1A1D27]/40 border border-[#2E3348]/40 rounded-xl hover:bg-[#1A1D27]/60 transition-all">
                      <div className="shrink-0 text-[#22C55E] mt-0.5">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-[#F0F2FF]">Verify Identity & Host</span>
                        <p className="text-[11px] text-[#8B90A8] leading-relaxed">Ensure newly arriving visitors enter their valid credentials and specify an active host on the Lobby Kiosk.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-[#1A1D27]/40 border border-[#2E3348]/40 rounded-xl hover:bg-[#1A1D27]/60 transition-all">
                      <div className="shrink-0 text-[#22C55E] mt-0.5">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-[#F0F2FF]">Issue Lobby Badge</span>
                        <p className="text-[11px] text-[#8B90A8] leading-relaxed">Assign a physical, color-coded visitor pass to the guest corresponding to their clearance guidelines.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-[#1A1D27]/40 border border-[#2E3348]/40 rounded-xl hover:bg-[#1A1D27]/60 transition-all">
                      <div className="shrink-0 text-[#22C55E] mt-0.5">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-[#F0F2FF]">Mandatory Checkout Reminder</span>
                        <p className="text-[11px] text-red-400/95 leading-relaxed font-semibold">Strictly instruct guests: "Please report back to me at this desk to sign out and hand back your clearance badge before you leave the building."</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-[#1A1D27]/40 border border-[#2E3348]/40 rounded-xl hover:bg-[#1A1D27]/60 transition-all">
                      <div className="shrink-0 text-[#22C55E] mt-0.5">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-[#F0F2FF]">Log Departure in Registry</span>
                        <p className="text-[11px] text-[#8B90A8] leading-relaxed">When the guest returns, find their name in the Registry list and click "Sign Out Guest" to log their exit time.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fire safety guidelines */}
              <div className="bg-[#1A1D27]/20 border border-[#2E3348]/40 p-6 rounded-2xl flex flex-col gap-4 text-left">
                <h4 className="text-sm font-bold text-[#F0F2FF] tracking-tight">Emergency Assembly Points</h4>
                <p className="text-xs text-[#8B90A8] leading-relaxed">
                  In the event of a fire drill or real building alarm, the receptionist must pull the active lobby visitor registry file or launch the admin tablet to guide guests to the designated assembly point:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-2">
                  <div className="p-3.5 bg-[#1F212F]/40 border border-[#2E3348]/40 rounded-xl">
                    <span className="text-xs font-bold text-[#F0F2FF] block">Primary Assembly Zone A</span>
                    <span className="text-[11px] text-[#8B90A8] block mt-1">Lobby Main Carpark (Front gates area)</span>
                  </div>
                  <div className="p-3.5 bg-[#1F212F]/40 border border-[#2E3348]/40 rounded-xl">
                    <span className="text-xs font-bold text-[#F0F2FF] block">Secondary Assembly Zone B</span>
                    <span className="text-[11px] text-[#8B90A8] block mt-1">North Wing Garden side (Recreation center)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar info frame */}
            <div className="flex flex-col gap-6 md:gap-8">
              {/* Terminal contacts */}
              <div className="bg-[#1A1D27]/30 border border-[#2E3348]/40 p-5 rounded-xl text-left flex flex-col gap-4">
                <span className="text-[10px] font-bold text-[#8B90A8] tracking-widest uppercase block">Terminal Security Contacts</span>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#22263A] rounded-lg text-accent">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[#F0F2FF]">Lobby Facilities Lead</span>
                      <span className="text-[10px] text-[#8B90A8] font-mono mt-0.5">+234 (0) 803 111 0001</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#22263A] rounded-lg text-accent">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[#F0F2FF]">Information Security Desk</span>
                      <span className="text-[10px] text-[#8B90A8] font-mono mt-0.5">+234 (0) 803 111 0002</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#22263A] rounded-lg text-accent">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[#F0F2FF]">Premises Security Control</span>
                      <span className="text-[10px] text-[#8B90A8] font-mono mt-0.5">Ext. 220 / Lobby Intercom</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lobby Guidelines Checklist */}
              <div className="bg-[#161922] border border-[#2E3348] p-5 rounded-xl text-left flex flex-col gap-3">
                <span className="text-[10px] font-bold text-accent uppercase tracking-wider">Access Badges Policy</span>
                <p className="text-xs text-[#8B90A8] leading-relaxed">
                  Lobby passes are categorized into 3 permissions:
                </p>
                <div className="space-y-2 mt-1 text-[11px]">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-[#1A1D27] border-l-2 border-red-500">
                    <span className="font-bold text-[#F0F2FF]">Red Badge</span>
                    <span className="text-[#8B90A8]">Restricted Areas</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-[#1A1D27] border-l-2 border-[#4F6EF7]">
                    <span className="font-bold text-[#F0F2FF]">Blue Badge</span>
                    <span className="text-[#8B90A8]">General Offices</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-[#1A1D27] border-l-2 border-amber-500">
                    <span className="font-bold text-[#F0F2FF]">Yellow Badge</span>
                    <span className="text-[#8B90A8]">Conference Zone</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Visitor Profile Details Drawer (Right Slideout) */}
        <VisitorModal
          visitor={selectedVisitor}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSignOut={(v) => {
            handleSignOutClick(v);
            handleCloseModal();
          }}
        />

        {/* Sign Out Confirmation Modal */}
        {visitorToSignOut && (
          <Modal
            isOpen={!!visitorToSignOut}
            onClose={() => setVisitorToSignOut(null)}
            title="Sign Out Visitor"
          >
            <div className="flex flex-col gap-5 text-left">
              <div className="text-center bg-red-500/10 border border-red-500/20 p-4 rounded-xl">
                <svg className="w-10 h-10 text-red-500 mx-auto mb-2" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                </svg>
                <h3 className="text-lg font-bold text-[#F0F2FF]">Confirm Departure</h3>
                <p className="text-xs text-[#8B90A8] mt-1">
                  You are about to sign out <strong className="text-red-400">{visitorToSignOut.name}</strong> from <strong className="text-red-400">{visitorToSignOut.company}</strong>.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#8B90A8] uppercase tracking-wider mb-2">
                    Time of Departure
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8B90A8]/50">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      value={departureTime}
                      onChange={(e) => setDepartureTime(e.target.value)}
                      placeholder="e.g. 04:30 PM"
                      className="w-full bg-[#1A1D27] border border-[#2E3348] text-[#F0F2FF] pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all text-sm font-semibold animate-none"
                    />
                  </div>
                  <p className="text-[10px] text-[#8B90A8] mt-1.5 italic">
                    Current local time has been pre-filled. You can modify this time if the guest departed earlier.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setVisitorToSignOut(null)}
                  className="flex-1 px-4 py-3 rounded-lg bg-[#22263A] border border-[#2E3348] text-sm font-bold text-[#8B90A8] hover:text-[#F0F2FF] transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmSignOut}
                  className="flex-1 px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-bold text-[#F0F2FF] transition-all cursor-pointer shadow-lg shadow-red-600/10"
                >
                  Sign Out Guest
                </button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </DashboardLayout>
  );
}
