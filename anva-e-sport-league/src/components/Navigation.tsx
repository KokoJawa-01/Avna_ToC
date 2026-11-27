import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Award, Trophy, Users, Palette, ShieldCheck, Radio, Bell, Menu, X, Terminal, Volume2, Database, GitFork, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import AnvaLogo from './AnvaLogo';

interface NavigationProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isAdmin: boolean;
  onLogout: () => void;
  onTriggerMockLogin: () => void;
}

export default function Navigation({ currentTab, setCurrentTab, isAdmin, onLogout, onTriggerMockLogin }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format dates beautifully
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  };

  const navItems = [
    { id: 'home', label: 'Lobby', icon: LayoutDashboard },
    { id: 'viewer', label: 'Liga & Playoffs', icon: Trophy },
    { id: 'teams', label: 'Tim & Roster', icon: Users },
    { id: 'statistics', label: 'Statistik & MVP', icon: Award },
    { id: 'public-sponsor', label: 'Sponsor Resmi', icon: Award },
    { id: 'media', label: 'Galeri & Media', icon: Palette },
    ...(isAdmin ? [
      { id: 'workspace', label: 'Google Uplink', icon: Database },
      { id: 'sponsor', label: 'Sponsor & Uplink', icon: Radio },
      { id: 'guideline', label: 'Brand Book', icon: ShieldCheck },
    ] : []),
  ];

  const triggerSound = () => {
    if (!soundEnabled) return;
    try {
      const context = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.connect(gain);
      gain.connect(context.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, context.currentTime); // high pitched clean click sound
      gain.gain.setValueAtTime(0.01, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, context.currentTime + 0.1);
      osc.start();
      osc.stop(context.currentTime + 0.1);
    } catch (e) {
      // Ignore audio failure inside sandboxes
    }
  };

  return (
    <>
      {/* Top Ticker / Upper HUD Bar */}
      <header className="bg-neutral-950 border-b border-zinc-900 text-xs text-zinc-400 relative z-40 select-none">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap justify-between items-center gap-3">
          {/* Real Tournament Context & Clock */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 text-amber-500/90 font-mono text-[10px] tracking-widest uppercase font-semibold">
              <MapPin className="h-3.2 w-3.2" />
              <span>Grand Finals Jakarta</span>
            </div>
            <span className="text-zinc-850">•</span>
            <span className="text-zinc-400 font-mono text-[11.5px] font-medium">
              WIB {formatTime(currentTime)}
            </span>
          </div>

          {/* Flash Match Update Scroller - Redesigned with proper aesthetic spacing */}
          <div className="hidden md:flex items-center gap-2.5 max-w-lg bg-zinc-950 px-3.5 py-1 rounded border border-zinc-900">
            <Radio className="h-3 w-3 text-amber-500 animate-pulse shrink-0" />
            <div className="overflow-hidden relative w-96 h-4">
              <div className="absolute whitespace-nowrap text-[10.5px] tracking-wide text-zinc-400 font-mono flex gap-4 animate-marquee">
                <span className="text-amber-500 font-bold">[NEWS]</span> LIGA UTAMA: GRAND CHAMPIONSHIP 2026 DIMULAI • DAFTARKAN ORGANISASI PADA TAB TIM&nbsp;&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;&nbsp;GROUP STAGE: 32 KONTENDER BEREBUT POIN KLASEMEN
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Audio Toggle */}
            <button 
              onClick={() => { setSoundEnabled(!soundEnabled); triggerSound(); }} 
              className={`p-1 rounded cursor-pointer transition-colors ${soundEnabled ? 'text-amber-500 hover:bg-zinc-900/40' : 'text-zinc-600 hover:bg-zinc-900/40'}`}
              title={soundEnabled ? "Nonaktifkan Efek Suara" : "Aktifkan Efek Suara"}
            >
              <Volume2 className="h-3.5 w-3.5" />
            </button>

            {/* Quick Notify */}
            <div className="relative">
              <button 
                onClick={() => { setNotificationsOpen(!notificationsOpen); triggerSound(); }}
                className="p-1 text-zinc-400 hover:text-white rounded hover:bg-zinc-900/40 transition-colors relative cursor-pointer"
              >
                <Bell className="h-3.5 w-3.5" />
                <span className="absolute top-0 right-0 h-1.5 w-1.5 bg-amber-500 rounded-full"></span>
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2.5 w-72 bg-neutral-950 border border-zinc-800 rounded-lg shadow-2xl py-2 z-50 animate-fadeIn font-mono">
                  <div className="px-3.5 py-2 border-b border-zinc-900 flex justify-between items-center bg-zinc-950">
                    <span className="font-bold text-amber-500 text-[10px] tracking-widest uppercase">NOTIFIKASI AKTIVITAS</span>
                    <button className="text-[10px] text-zinc-400 hover:text-white" onClick={() => setNotificationsOpen(false)}>Tutup</button>
                  </div>
                  <div className="max-h-60 overflow-y-auto text-xs py-1 divide-y divide-zinc-900">
                    <div className="p-3 hover:bg-zinc-900/30 transition-colors">
                      <p className="text-amber-400 font-bold">[SYSTEM] Proposal Resmi Siap</p>
                      <p className="text-zinc-500 text-[10px] mt-0.5">Rincian proposal resmi 11 bab sirkuler berhasil disimpan.</p>
                    </div>
                    <div className="p-3 hover:bg-zinc-900/30 transition-colors">
                      <p className="text-amber-400 font-bold">[ADMIN] HQ Control Room Terbuka</p>
                      <p className="text-zinc-500 text-[10px] mt-0.5">Lakukan update skor & atlet secara live dari portal petugas.</p>
                    </div>
                    <div className="p-3 hover:bg-zinc-900/30 transition-colors">
                      <p className="text-zinc-300">[TIMELINE] Road to Grand Final</p>
                      <p className="text-zinc-500 text-[10px] mt-0.5">Honor of Kings Nasional dimulai Juli 2026.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Admin State Indicator */}
            {isAdmin ? (
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-amber-950/40 text-amber-500 border border-amber-900/40 text-[9.5px] font-mono">
                <Database className="h-3 w-3 text-amber-500" />
                <span className="font-bold uppercase tracking-wider">STAFF PORTAL</span>
                <button 
                  onClick={() => { onLogout(); triggerSound(); }} 
                  className="ml-1 text-[9px] underline text-amber-400 hover:text-white cursor-pointer"
                >
                  KLUAR
                </button>
              </div>
            ) : (
              <button 
                onClick={() => { onTriggerMockLogin(); triggerSound(); }}
                className="px-2.5 py-0.5 rounded bg-zinc-900/50 text-zinc-400 border border-zinc-850 hover:border-amber-500/50 hover:text-amber-500 text-[9.5px] font-mono cursor-pointer transition-all uppercase tracking-wide"
              >
                [ STAFF PORTAL ]
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Premium Navbar */}
      <nav className="bg-zinc-950 border-b border-zinc-900 sticky top-0 z-30 select-none">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo Section */}
            <div 
              onClick={() => { setCurrentTab('home'); triggerSound(); }} 
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative flex items-center justify-center w-11 h-11 border border-amber-500/20 bg-zinc-950 rounded-lg group-hover:border-amber-500/40 transition-all p-0.5 shadow-lg shadow-black/80">
                <AnvaLogo size="sm" className="w-8 h-8 drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]" />
                <span className="absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              </div>
              <div className="leading-tight">
                <h1 className="text-sm font-black tracking-widest text-white uppercase font-mono group-hover:text-amber-400 transition-colors">
                  ANVA LEAGUE
                </h1>
                <p className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase">
                  Honor of Kings Season 1
                </p>
              </div>
            </div>

            {/* Desktop Navigation Tabs: Now with horizontal single-row scroll on cramped screens + layout animation */}
            <div className="hidden md:flex items-center space-x-1.5 overflow-x-auto scrollbar-none flex-nowrap max-w-[70%] lg:max-w-none py-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { setCurrentTab(item.id); triggerSound(); }}
                    className={`relative flex items-center gap-2 px-3.5 py-2 text-xs font-mono uppercase tracking-widest rounded-md transition-all cursor-pointer select-none shrink-0 ${
                      isActive 
                        ? 'text-amber-400 font-bold bg-zinc-900/60' 
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30'
                    }`}
                  >
                    <Icon className={`h-3 w-3 transition-colors ${isActive ? 'text-amber-400' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                    <span className="relative z-10">{item.label}</span>
                    
                    {/* Exquisite gliding active pill underline indicator */}
                    {isActive && (
                      <motion.div 
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 rounded-full"
                        style={{ originY: '0px' }}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}

              {/* Special highlighting for Admin / Staff Control Center */}
              {isAdmin && (
                <button
                  onClick={() => { setCurrentTab('admin'); triggerSound(); }}
                  className={`relative flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-widest rounded-md transition-all cursor-pointer shrink-0 select-none ${
                    currentTab === 'admin' 
                      ? 'text-rose-400 font-bold bg-rose-950/15' 
                      : 'text-zinc-400 hover:text-rose-400 hover:bg-rose-950/10'
                  }`}
                >
                  <Terminal className="h-3 w-3 text-rose-500" />
                  <span className="relative z-10">HQ Control</span>
                  {currentTab === 'admin' && (
                    <motion.div 
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-rose-600 via-rose-400 to-rose-600 rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              )}
            </div>

            {/* Mobile Menu Button toggle */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => { setMobileMenuOpen(!mobileMenuOpen); triggerSound(); }}
                className="p-1.5 rounded text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Fullscreen Navigation overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-neutral-950 border-b border-zinc-900 py-3 px-4 font-mono animate-slideDown">
            <div className="flex flex-col space-y-1.5 pb-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      setMobileMenuOpen(false);
                      triggerSound();
                    }}
                    className={`flex items-center gap-3 w-full px-3.5 py-3 text-xs uppercase tracking-widest text-left rounded-lg cursor-pointer transition-all ${
                      isActive 
                        ? 'text-amber-400 bg-zinc-900/60 border-l-2 border-amber-500 font-bold' 
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-amber-400' : 'text-zinc-500'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {isAdmin && (
                <button
                  onClick={() => {
                    setCurrentTab('admin');
                    setMobileMenuOpen(false);
                    triggerSound();
                  }}
                  className={`flex items-center gap-3 w-full px-3.5 py-3 text-xs uppercase tracking-widest text-left rounded-lg cursor-pointer transition-all ${
                    currentTab === 'admin' 
                      ? 'text-rose-400 bg-rose-950/15 border-l-2 border-rose-500 font-bold' 
                      : 'text-zinc-400 hover:text-rose-400 hover:bg-rose-950/5'
                  }`}
                >
                  <Terminal className="h-4 w-4 text-rose-500" />
                  <span>HQ Control [ADMIN]</span>
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

