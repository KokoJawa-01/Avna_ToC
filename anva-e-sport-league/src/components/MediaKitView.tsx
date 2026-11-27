import React, { useState } from 'react';
import { Team, Player } from '../types';
import { Award, Download, Sparkles, Image, Check, Trophy, Heart, Shield, RefreshCw, Layers, Star, Zap, Eye } from 'lucide-react';

interface MediaKitViewProps {
  teams: Team[];
  players: Player[];
}

interface HokHero {
  id: string;
  name: string;
  title: string;
  role: string;
  emoji: string;
  image: string;
  colorClass: string;
  glowColor: string;
  quote: string;
}

const HOK_HEROES: HokHero[] = [
  {
    id: 'lam',
    name: 'Lam',
    title: 'The Azure Shark',
    role: 'Assassin / Jungler',
    emoji: '🦈',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600',
    colorClass: 'from-cyan-600 via-blue-900 to-zinc-950',
    glowColor: 'rgba(6, 182, 212, 0.45)',
    quote: 'Water flows, and so does the blood of my quiet prey.'
  },
  {
    id: 'arthur',
    name: 'Arthur',
    title: 'Unbreakable Justice',
    role: 'Tank / Clash Lane',
    emoji: '🛡️',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600',
    colorClass: 'from-amber-600 via-yellow-905 to-neutral-950',
    glowColor: 'rgba(234, 179, 8, 0.45)',
    quote: 'For honor, for justice, and for the eternal kingdom!'
  },
  {
    id: 'lady_sun',
    name: 'Lady Sun',
    title: 'Blazing Starburst',
    role: 'Marksman / Farm Lane',
    emoji: '🔫',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    colorClass: 'from-emerald-600 via-teal-900 to-zinc-950',
    glowColor: 'rgba(16, 185, 129, 0.45)',
    quote: 'Watch out! My cannonball has no respect for slow warriors.'
  },
  {
    id: 'angela',
    name: 'Angela',
    title: 'Blazing Scorcher',
    role: 'Mage / Mid Lane',
    emoji: '🔥',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=600',
    colorClass: 'from-rose-600 via-pink-900 to-zinc-950',
    glowColor: 'rgba(244, 63, 94, 0.45)',
    quote: 'My magic book holds cosmic secrets... and very high temperatures!'
  },
  {
    id: 'li_bai',
    name: 'Li Bai',
    title: 'Celestial Sword Sage',
    role: 'Assassin / Swordsman',
    emoji: '⚔️',
    image: 'https://images.unsplash.com/photo-1547891654-e66ed7edd96c?auto=format&fit=crop&q=80&w=600',
    colorClass: 'from-indigo-600 via-purple-900 to-neutral-950',
    glowColor: 'rgba(99, 102, 241, 0.45)',
    quote: 'A single cup of wine, a single strike of light, a hundred poets silenced.'
  },
  {
    id: 'lian_po',
    name: 'Lian Po',
    title: 'Earthshaking Vanguard',
    role: 'Tank / Support',
    emoji: '✊',
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=600',
    colorClass: 'from-orange-650 via-amber-950 to-neutral-950',
    glowColor: 'rgba(249, 115, 22, 0.45)',
    quote: 'I am the absolute anchor of this defense. Back down!'
  }
];

export default function MediaKitView({ teams, players }: MediaKitViewProps) {
  // Poster Generator States
  const [templatePreset, setTemplatePreset] = useState<'mvp' | 'victory' | 'roster' | 'crown'>('mvp');
  const [selectedHeroId, setSelectedHeroId] = useState<string>('lam');
  const [selectedTeamId, setSelectedTeamId] = useState<string>('t1');
  const [themeOverlay, setThemeOverlay] = useState<'cyber' | 'dragon' | 'frost' | 'imperial'>('cyber');

  // Stats controls
  const [pStatsKills, setPStatsKills] = useState(14);
  const [pStatsDeaths, setPStatsDeaths] = useState(2);
  const [pStatsAssists, setPStatsAssists] = useState(9);
  const [customRating, setCustomRating] = useState(14.8);
  const [customGpm, setCustomGpm] = useState(785);
  const [customDpm, setCustomDpm] = useState(8420);
  const [matchScore, setMatchScore] = useState('3 - 1');
  const [bannerTitle, setBannerTitle] = useState('VICTORY DECLARED');
  const [bannerSub, setBannerSub] = useState('GRAND MATCHDAY HIGHLIGHTS');

  const [isExporting, setIsExporting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Find active data
  const currentHero = HOK_HEROES.find(h => h.id === selectedHeroId) || HOK_HEROES[0];
  const activeTeam = teams.find(t => t.id === selectedTeamId) || teams[0];
  const activePlayers = players.filter(p => p.teamId === activeTeam.id);
  const [selectedPlayerId, setSelectedPlayerId] = useState(activePlayers[0]?.id || '');
  const activePlayer = activePlayers.find(p => p.id === selectedPlayerId) || activePlayers[0] || { id: '', nickname: 'No Player', name: 'No Name', role: 'Jungler' };

  const handleExport = (type: string) => {
    setIsExporting(true);
    setSuccessMessage('');
    setTimeout(() => {
      setIsExporting(false);
      setSuccessMessage(`✓ Poster successfully generated and initialized in the highest resolution block [4K ${type} Format]!`);
      setTimeout(() => setSuccessMessage(''), 6000);
    }, 2000);
  };

  const marketingDownloads = [
    { title: 'HoK official Esports Overlays pack', format: 'PSD Layers (4K Res)', size: '185 MB', premium: true },
    { title: 'Custom Stream transition kit HoK theme', format: 'WebM Transparent', size: '42 MB', premium: false },
    { title: 'Matchday Broadcast HUD (1080p60)', format: 'OBS Scene Blueprint', size: '12 MB', premium: true },
    { title: 'Social post template (Story & Grid)', format: 'Figma Community Pack', size: '18 MB', premium: false }
  ];

  return (
    <section className="bg-zinc-950 min-h-screen text-white py-10 px-4 border-t border-zinc-900 font-mono">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* TOP HUB HEADER */}
        <div className="relative border border-zinc-800 bg-neutral-950 p-6 rounded overflow-hidden shadow-2xl">
          {/* Decorative HoK inspired light bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-600 via-amber-500 to-cyan-500"></div>
          <div className="absolute top-1 right-2 font-mono text-[8px] text-zinc-550">
            SEC_AUTH: MARKETING_HQ_ENGINE
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3.5 bg-gradient-to-b from-yellow-500/10 to-red-500/10 border border-[#d4af37]/40 rounded-lg shrink-0">
                <Sparkles className="h-8 w-8 text-[#d4af37] animate-pulse" />
              </div>
              <div>
                <p className="text-[10px] tracking-widest text-[#d4af37] font-bold uppercase">[ HOK BRANDED MARKETING PORTAL & CREATOR ]</p>
                <h1 className="text-2xl font-black tracking-tight uppercase font-mono mt-1 text-white">
                  HoK Esports Pro Poster Generator
                </h1>
                <p className="text-zinc-400 text-xs mt-1 font-sans">
                  Kustomisasikan aset publikasi tim Anda dengan desain poster kelas premium bersertifikasi esports Honor of Kings. Pilih pahlawan legendaris, KDA kustom, tema warna spiritual, dan terbitkan sekarang!
                </p>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <span className="px-2.5 py-1 bg-red-950/40 text-red-400 border border-red-900 rounded font-mono text-[9px] uppercase tracking-wider flex items-center gap-1.5 font-bold">
                <span className="h-1.5 w-1.5 rounded-full bg-red-550 animate-ping"></span>
                Vite Layer Ready
              </span>
              <span className="px-2.5 py-1 bg-zinc-900 text-zinc-400 border border-zinc-850 rounded font-mono text-[9px] uppercase tracking-wider">
                Ratio: Multi-Platform
              </span>
            </div>
          </div>
        </div>

        {/* THREE COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* L: COMPREHENSIVE CONFIGURATION PANEL */}
          <div className="lg:col-span-5 bg-neutral-950 border border-zinc-900 p-6 rounded-lg space-y-6 shadow-xl text-xs">
            
            <div className="border-b border-zinc-900 pb-3 flex items-center justify-between">
              <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#d4af37] flex items-center gap-2">
                <Layers className="h-4 w-4" />
                Dapur Editor Poster (Wow Factor)
              </h3>
              <span className="text-[9px] text-zinc-500">Live Renderer v2.4</span>
            </div>

            {/* PRESET CHOOSE */}
            <div className="space-y-2">
              <label className="text-zinc-400 font-bold block uppercase tracking-wider text-[10px]">1. Jenis Template Publikasi:</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'mvp', label: '🎴 Player MVP Card', desc: 'Indikator KDA & GPM' },
                  { id: 'victory', label: '🏆 Victory Announcement', desc: 'Skor final tim kontestan' },
                  { id: 'roster', label: '👥 Team Roster Showcase', desc: 'Daftar nama komplit' },
                  { id: 'crown', label: '👑 Championship Crown', desc: 'Sertifikat Panggung Juara' }
                ].map(p => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setTemplatePreset(p.id as any);
                      if (p.id === 'mvp') {
                        setBannerTitle('MOST VALUABLE PLAYER');
                      } else if (p.id === 'victory') {
                        setBannerTitle('VICTORY DECLARED');
                      } else if (p.id === 'roster') {
                        setBannerTitle('OFFICIAL ROSTER SUBMISSION');
                      } else {
                        setBannerTitle('CHAMPIONS OF COVENANT');
                      }
                    }}
                    className={`p-2.5 rounded border text-left cursor-pointer transition-all ${
                      templatePreset === p.id 
                        ? 'bg-amber-950/40 border-[#d4af37] text-white' 
                        : 'bg-zinc-900/40 border-zinc-900 hover:border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <p className="font-bold text-[10px] uppercase">{p.label}</p>
                    <p className="text-[8px] text-zinc-550 font-normal font-sans mt-0.5">{p.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* HERO SELECTOR (HOK CORE) */}
            <div className="space-y-2">
              <label className="text-zinc-400 font-bold block uppercase tracking-wider text-[10px] flex items-center justify-between">
                <span>2. HERO BACKGROUND HOK:</span>
                <span className="text-[8px] text-cyan-400">Glow dynamic enabled</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {HOK_HEROES.map(hero => (
                  <button
                    key={hero.id}
                    onClick={() => setSelectedHeroId(hero.id)}
                    className={`py-2 px-1.5 rounded border text-center transition-all cursor-pointer ${
                      selectedHeroId === hero.id
                        ? 'border-cyan-500 bg-cyan-950/20 text-white'
                        : 'border-zinc-900 bg-neutral-900 hover:bg-zinc-850 text-zinc-400'
                    }`}
                  >
                    <span className="text-base block mb-1">{hero.emoji}</span>
                    <span className="font-bold text-[9px] block uppercase truncate">{hero.name}</span>
                    <span className="text-[7px] text-zinc-500 block truncate leading-none uppercase">{hero.role.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* TEAM & CONTROLLER SELECTOR */}
            <div className="grid grid-cols-2 gap-4 border-t border-zinc-900 pt-4">
              <div>
                <label className="text-zinc-450 font-bold block uppercase tracking-wider text-[9px] mb-1.5">3. Tim Terkait:</label>
                <select
                  value={selectedTeamId}
                  onChange={(e) => {
                    setSelectedTeamId(e.target.value);
                    const related = players.filter(p => p.teamId === e.target.value);
                    if (related.length > 0) {
                      setSelectedPlayerId(related[0].id);
                    }
                  }}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                >
                  {teams.filter(t => !t.isCustom).slice(0, 32).map(t => (
                    <option key={t.id} value={t.id}>[{t.tag}] {t.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-zinc-450 font-bold block uppercase tracking-wider text-[9px] mb-1.5">4. Tema Filter Efek:</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'cyber', label: '🔥 Inferno Flame' },
                    { id: 'dragon', label: '🐉 Golden Jade' },
                    { id: 'frost', label: '🌬️ Ice Frost' },
                    { id: 'imperial', label: '👑 Star Royal' }
                  ].map(f => (
                    <button
                      key={f.id}
                      onClick={() => setThemeOverlay(f.id as any)}
                      className={`py-1.5 px-1 bg-zinc-900 border text-[8px] rounded cursor-pointer uppercase ${
                        themeOverlay === f.id ? 'border-[#d4af37] text-white' : 'border-transparent text-zinc-400 hover:text-zinc-300'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* EDITABLE TEXT STRINGS */}
            <div className="space-y-4 border-t border-zinc-900 pt-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="text-[9px] text-zinc-500 font-bold block uppercase">Custom Tag Utama:</span>
                  <input
                    type="text"
                    value={bannerTitle}
                    onChange={(e) => setBannerTitle(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-zinc-500 font-bold block uppercase">Subtitle Poster:</span>
                  <input
                    type="text"
                    value={bannerSub}
                    onChange={(e) => setBannerSub(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white font-mono"
                  />
                </div>
              </div>
            </div>

            {/* STATS KNOBS (ONLY VISIBLE if MVP) */}
            {templatePreset === 'mvp' && (
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded space-y-4">
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block border-b border-zinc-900 pb-1.5">
                  🎛️ Meteran Statistik Pertandingan (Live Update)
                </span>
                
                {/* Selected Player Select */}
                <div className="space-y-1">
                  <span className="text-[8px] text-zinc-500 block">NAMA ATLET:</span>
                  <select
                    value={selectedPlayerId}
                    onChange={(e) => setSelectedPlayerId(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1.5 text-white"
                  >
                    {activePlayers.filter(p => p.role !== 'Coach').map(p => (
                      <option key={p.id} value={p.id}>{p.nickname} ({p.role})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <span className="text-[8px] text-zinc-505 block">KILLS:</span>
                    <input
                      type="number"
                      value={pStatsKills}
                      onChange={(e) => setPStatsKills(parseInt(e.target.value) || 0)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded p-1.5 text-center text-white font-bold"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[8px] text-zinc-505 block">DEATHS:</span>
                    <input
                      type="number"
                      value={pStatsDeaths}
                      onChange={(e) => setPStatsDeaths(parseInt(e.target.value) || 0)}
                      className="w-full bg-zinc-900 border border-zinc-805 rounded p-1.5 text-center text-rose-500 font-bold"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[8px] text-zinc-505 block">ASSISTS:</span>
                    <input
                      type="number"
                      value={pStatsAssists}
                      onChange={(e) => setPStatsAssists(parseInt(e.target.value) || 0)}
                      className="w-full bg-zinc-900 border border-zinc-801 rounded p-1.5 text-center text-white font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-2">
                  <div className="space-y-1">
                    <span className="text-[8px] text-zinc-500 block">GOLD PER MINUTE (GPM):</span>
                    <input
                      type="number"
                      value={customGpm}
                      onChange={(e) => setCustomGpm(parseInt(e.target.value) || 0)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded p-1.5 text-white font-bold text-center"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[8px] text-zinc-500 block">DAMAGE PER MINUTE (DPM):</span>
                    <input
                      type="number"
                      value={customDpm}
                      onChange={(e) => setCustomDpm(parseInt(e.target.value) || 0)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded p-1.5 text-white font-bold text-center"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[8px] text-zinc-550">
                    <span>INDEX PENILAIAN MVP:</span>
                    <span className="text-cyan-400 font-bold">{customRating} / 16.0</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="16"
                    step="0.1"
                    value={customRating}
                    onChange={(e) => setCustomRating(parseFloat(e.target.value) || 12)}
                    className="w-full accent-cyan-500"
                  />
                </div>
              </div>
            )}

            {/* WINNER SCORE INPUTS */}
            {templatePreset === 'victory' && (
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded space-y-3">
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block border-b border-zinc-900 pb-1.5">
                  🎲 Pengaturan Skor Pemenang Match
                </span>
                <div className="space-y-1">
                  <span className="text-[8px] text-zinc-505 block">SKOR DESIMAL (TULIS BEBAS):</span>
                  <input
                    type="text"
                    value={matchScore}
                    onChange={(e) => setMatchScore(e.target.value)}
                    placeholder="Contoh: 3 - 0"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white font-bold text-center"
                  />
                </div>
                <p className="text-[9px] text-zinc-550 italic leading-relaxed">
                  Skor di atas akan dimuat langsung ke canvas utama dengan rendering tumpuk logo tim lawan.
                </p>
              </div>
            )}

          </div>

          {/* M: THE WOW POSTER REVOLUTION DIRECTORY */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-4">
            
            <div className="text-center">
              <span className="text-[9px] text-[#d4af37] tracking-widest uppercase block animate-pulse">⚡ LIVE PRODUCTION ENGINE ⚡</span>
              <span className="text-[11px] text-zinc-500 capitalize block">Wysiwyg Frame aspect 1:1 Social Ratio</span>
            </div>

            {/* POSTER CANVAS (ASPECT 1:1 FOR HIGH GRAPHICS HOOP EFFECT) */}
            <div id="hok-main-banner" className={`w-80 h-[400px] border shadow-2xl relative overflow-hidden flex flex-col justify-between p-6 select-none transition-all duration-550 rounded-lg ${
              themeOverlay === 'cyber' ? 'border-amber-500/20 shadow-amber-500/5' :
              themeOverlay === 'dragon' ? 'border-emerald-500/30 shadow-emerald-500/5' :
              themeOverlay === 'frost' ? 'border-cyan-500/30 shadow-cyan-500/10' :
              'border-yellow-400/40 shadow-yellow-400/15'
            }`}
            style={{
              background: `linear-gradient(135deg, ${
                themeOverlay === 'cyber' ? 'rgba(153, 27, 27, 0.95)' :
                themeOverlay === 'dragon' ? 'rgba(6, 78, 59, 0.95)' :
                themeOverlay === 'frost' ? 'rgba(15, 23, 42, 0.95)' :
                'rgba(45, 27, 8, 0.95)'
              } 0%, rgba(10, 5, 20, 0.99) 70%, #030108 100%)`
            }}>
              
              {/* ABSTRACT GRID MOTIF OVERLAY */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

              {/* BRAND WATERMARK CORNERS */}
              <div className="absolute top-2 left-2 text-[6px] tracking-widest text-[#d4af37]/60 font-sans font-bold">
                [ ANVA SEASON 1 // HONOR OF KINGS ]
              </div>
              <div className="absolute top-2 right-2 text-[6px] tracking-widest text-zinc-650">
                CHAMPIONSHIP HUB
              </div>

              {/* POSTER TITLE SEGMENT */}
              <div className="text-center space-y-1 relative z-10 pt-2 border-b border-white/5 pb-2">
                <span className="text-[7px] tracking-[0.25em] text-[#d4af37] font-black uppercase font-mono block">
                  {bannerSub.toUpperCase()}
                </span>
                <h4 className="text-sm font-black tracking-widest text-white uppercase text-shadow-glow">
                  {bannerTitle.toUpperCase()}
                </h4>
              </div>

              {/* DYNAMIC MIDDLE GROUND (THE RENDERING SOULS) */}
              <div className="relative z-10 flex-1 flex flex-col justify-center items-center my-4 space-y-3">
                
                {/* Hero Illustration Background (Large & Opacity filter) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none overflow-hidden rounded-lg">
                  <span className="text-8xl scale-[2.2] select-none">{currentHero.emoji}</span>
                </div>

                {/* TEMPLATE DYNAMIC PATHWAY */}
                {templatePreset === 'mvp' && (
                  <div className="w-full text-center space-y-3 animate-fadeIn">
                    
                    {/* Hero Mascot Icon with Glowing Circle Frame */}
                    <div className="relative inline-block">
                      <div 
                        className="w-16 h-16 rounded-full border-2 flex items-center justify-center text-4xl shadow-2xl relative z-10 bg-neutral-900"
                        style={{ 
                          borderColor: currentHero.glowColor,
                          boxShadow: `0 0 20px ${currentHero.glowColor}` 
                        }}
                      >
                        {currentHero.emoji}
                      </div>
                      <span className="absolute -bottom-1 -right-1 bg-[#d4af37] text-black text-[9px] font-black h-5 w-5 rounded-full flex items-center justify-center shadow-lg border border-black animate-bounce">
                        MVP
                      </span>
                    </div>

                    {/* Athlete Name and Team Bio */}
                    <div className="space-y-0.5">
                      <span className="text-[#d4af37] text-[8px] font-black tracking-widest block font-sans">⚔️ UNSTOPPABLE ASSASSIN ⚔️</span>
                      <h4 className="text-base font-black text-white tracking-wide uppercase">
                        {activePlayer?.nickname || 'IKHSAN PRO'}
                      </h4>
                      <p className="text-[9px] text-[#d4af37]/90 font-bold uppercase">
                        {activeTeam.tag} • {activePlayer?.role || 'Jungler'}
                      </p>
                    </div>

                    {/* Esports Advanced Stats Matrix Grid */}
                    <div className="grid grid-cols-3 gap-1 px-4 py-2 bg-black/60 border border-zinc-800 rounded text-[9px] text-zinc-400">
                      <div className="border-r border-zinc-850 py-0.5">
                        <span className="text-[7px] text-zinc-550 block font-sans">K/D/A RATIO</span>
                        <span className="font-extrabold text-white text-[11px] font-mono select-none">
                          {pStatsKills}/{pStatsDeaths}/{pStatsAssists}
                        </span>
                      </div>
                      <div className="border-r border-zinc-850 py-0.5">
                        <span className="text-[7px] text-zinc-550 block font-sans">GOLD MIN (GPM)</span>
                        <span className="font-extrabold text-[#d4af37] text-[11px]">{customGpm}</span>
                      </div>
                      <div className="py-0.5">
                        <span className="text-[7px] text-zinc-550 block font-sans">MVP SCORE</span>
                        <span className="font-extrabold text-cyan-400 text-[11px]">{customRating}</span>
                      </div>
                    </div>

                    {/* Progress visual energy bar (DPM Gauge) */}
                    <div className="space-y-0.5 px-2">
                      <div className="flex justify-between text-[7px] text-zinc-450 font-sans">
                        <span>DAMAGE / MINUTE (DPM) INFLUENCE:</span>
                        <span className="font-bold text-white">{customDpm} pts</span>
                      </div>
                      <div className="h-1 w-full bg-neutral-900 rounded-full overflow-hidden border border-zinc-850">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan-400 to-[#d4af37] rounded-full transition-all duration-500" 
                          style={{ width: `${Math.min(100, (customDpm / 11000) * 100)}%` }}
                        ></div>
                      </div>
                    </div>

                  </div>
                )}

                {templatePreset === 'victory' && (
                  <div className="w-full text-center space-y-4 animate-fadeIn">
                    
                    {/* Double Shield representation */}
                    <div className="flex justify-center items-center gap-6">
                      <div className="p-3.5 bg-neutral-900 border border-zinc-800 rounded-lg shadow-xl relative">
                        <span className="text-4xl block font-bold">{activeTeam.logo}</span>
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-emerald-500 text-black text-[7px] rounded uppercase font-black tracking-widest leading-none">
                          WINNER
                        </span>
                      </div>
                      <div className="text-center font-sans font-black text-rose-500 text-xs">VS</div>
                      <div className="p-3.5 bg-neutral-900 border border-zinc-800 rounded-lg filter grayscale scale-90 opacity-60">
                        <span className="text-4xl block">🛡️</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider block font-sans">MAHKOTA KEMENANGAN MATCHDAY</span>
                      <h4 className="text-base font-black uppercase text-[#d4af37] tracking-wider mt-0.5">
                        {activeTeam.name.toUpperCase()}
                      </h4>
                      <p className="text-[8px] text-zinc-400 uppercase italic">
                        "Unrivalled tactical dominance on standard server pool."
                      </p>
                    </div>

                    {/* Huge scoreboard display */}
                    <div className="py-3 px-6 bg-black/80 border border-zinc-850 rounded-lg relative">
                      <div className="absolute top-0 left-0 p-1 font-mono text-[6px] text-zinc-600">[ SERIES_RESULT ]</div>
                      <span className="text-[8px] text-zinc-500 block font-sans">FINAL MATCH SCORE</span>
                      <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-amber-500 tracking-widest block font-mono">
                        {matchScore}
                      </span>
                    </div>

                  </div>
                )}

                {templatePreset === 'roster' && (
                  <div className="w-full space-y-3 px-4 text-left animate-fadeIn">
                    
                    <div className="flex items-center gap-3 border-b border-white/5 pb-2 justify-center">
                      <span className="text-2xl">{activeTeam.logo}</span>
                      <div className="leading-tight text-center">
                        <span className="text-[8px] text-zinc-500 block uppercase">CURRENT REPRESENTATIVE</span>
                        <h5 className="font-extrabold text-xs text-[#d4af37] tracking-wider uppercase">{activeTeam.name}</h5>
                      </div>
                    </div>

                    <div className="space-y-1 bg-black/50 p-2.5 rounded border border-zinc-900 font-mono text-[9px]">
                      {activePlayers.slice(0, 5).map((player, idx) => (
                        <div key={idx} className="flex justify-between items-center py-1 border-b border-zinc-905/40 last:border-0 opacity-90">
                          <span className="text-zinc-300 font-bold">
                            {idx + 1}. {player.nickname}
                          </span>
                          <span className={`px-1 rounded text-[7px] ${
                            player.role === 'Jungler' ? 'bg-red-950 text-red-400' :
                            player.role === 'Roamer' ? 'bg-indigo-950 text-indigo-400' :
                            player.role === 'Mid Lane' ? 'bg-purple-950 text-purple-400' :
                            'bg-zinc-900 text-zinc-400'
                          }`}>
                            {player.role.toUpperCase()}
                          </span>
                        </div>
                      ))}
                      {activePlayers.length === 0 && (
                        <p className="text-zinc-600 text-center italic py-2">Tidak ada data pemain terdaftar</p>
                      )}
                    </div>

                    <p className="text-[7.5px] text-zinc-550 leading-relaxed text-center font-sans">
                      Roster terdaftar resmi di bawah yurisdiksi kepelatihan liga reguler ANVA 2026.
                    </p>

                  </div>
                )}

                {templatePreset === 'crown' && (
                  <div className="w-full text-center space-y-4 animate-fadeIn">
                    
                    <div className="relative inline-block">
                      {/* Radiating visual ring */}
                      <div className="absolute inset-0 bg-yellow-500/10 rounded-full blur-xl animate-pulse"></div>
                      <Trophy className="h-16 w-16 text-yellow-500 mx-auto filter drop-shadow-[0_0_12px_rgba(245,158,11,0.5)] relative z-10" />
                    </div>

                    <div className="space-y-1">
                      <span className="px-2 py-0.5 bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 text-[8px] font-black tracking-widest inline-block uppercase font-sans">
                        THE SUPREME CHAMPION
                      </span>
                      <h4 className="text-lg font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-[#ffd54f] to-amber-600 tracking-wider">
                        {activeTeam.name.toUpperCase()}
                      </h4>
                      <p className="text-[8px] text-zinc-500 mt-1 uppercase max-w-[200px] mx-auto font-sans">
                        Telah mengalahkan 32 organisasi esports terbaik dalam pertarungan taktis murni Honor of Kings Season 1.
                      </p>
                    </div>

                    {/* Decorative shield icon */}
                    <div className="flex justify-center items-center gap-1.5 text-[8px] text-zinc-450 font-mono">
                      <Shield className="h-3 w-3 text-[#d4af37]" />
                      <span>SANCTIONED BY ANVA NATIONAL COMMITTEE</span>
                    </div>

                  </div>
                )}

              </div>

              {/* DYNAMIC POSTER QUOTE IN FOOTER */}
              <div className="border-t border-white/5 pt-3 relative z-10 flex flex-col items-center text-center space-y-1">
                <p className="text-[7.5px] text-zinc-600 italic tracking-wide truncate max-w-[280px]">
                  "{currentHero.quote}"
                </p>
                <div className="flex justify-between w-full items-center text-[7px] text-zinc-650">
                  <span>POSTER_ID: ANV-{selectedHeroId.toUpperCase()}</span>
                  <span>PREVIEW ENGINE V2</span>
                </div>
              </div>

            </div>

            {/* EXPORT OPTIONS PILLS */}
            <div className="w-80 grid grid-cols-2 gap-2">
              <button
                onClick={() => handleExport('Story 9:16')}
                disabled={isExporting}
                className="py-2.5 rounded bg-amber-500 hover:bg-amber-600 text-black text-[10px] font-bold uppercase cursor-pointer text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                {isExporting ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Layers className="h-3.5 w-3.5" />}
                export instagram (9:16)
              </button>
              <button
                onClick={() => handleExport('High-Res Poster')}
                disabled={isExporting}
                className="py-2.5 rounded bg-zinc-900 hover:bg-neutral-900 border border-zinc-800 text-white text-[10px] font-bold uppercase cursor-pointer text-center flex items-center justify-center gap-1.5 transition-all"
              >
                {isExporting ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
                Unduh Poster (1080px)
              </button>
            </div>

            {/* SUCCESS ANNOUNCEMENT FEEDBACK */}
            {successMessage && (
              <div className="w-80 p-3 bg-emerald-950/20 border border-emerald-900 rounded font-sans text-[10.5px] text-emerald-400 space-y-1 animate-fadeIn">
                <p className="font-bold flex items-center gap-1.5 uppercase font-mono">
                  <Star className="h-3.5 w-3.5 text-[#d4af37]" /> SUCCESS RESOLVED
                </p>
                <p>{successMessage}</p>
              </div>
            )}

          </div>

          {/* R: ADVANCED LAYERED DOWNLOADABLE ITEMS */}
          <div className="lg:col-span-3 bg-neutral-950 border border-zinc-900 p-5 rounded-lg space-y-5 shadow-xl font-mono text-xs">
            
            <div className="border-b border-zinc-900 pb-2 mb-1 flex items-center justify-between">
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-zinc-300">
                Premium Kits & Resources
              </h4>
              <Zap className="h-4 w-4 text-[#d4af37]" />
            </div>

            <p className="text-zinc-500 text-[10px] leading-relaxed font-sans">
              Tim desain media visual ANVA Esports menyediakan set mentah aset PSD & AI berlapis, lengkap dengan tipografi khusus dan mesh gradient agar siap diekspor ke format cetak baliho fisik.
            </p>

            <div className="space-y-3">
              {marketingDownloads.map((item, idx) => (
                <div 
                  key={idx} 
                  className="p-3 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-900 rounded flex flex-col justify-between gap-1.5 transition-all relative overflow-hidden group"
                >
                  <div className="flex justify-between items-start">
                    <p className="font-bold text-zinc-350 leading-tight text-[11px] max-w-[160px] group-hover:text-[#ffd54f] transition-colors">{item.title}</p>
                    {item.premium && (
                      <span className="text-[7px] px-1 py-0.5 bg-amber-950/50 border border-amber-900 text-amber-400 rounded shrink-0 uppercase font-bold">
                        PREMIUM
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between items-center text-[9px] text-zinc-500 mt-1">
                    <span>{item.format} | {item.size}</span>
                    <button 
                      onClick={() => {
                        alert(`Mulai pengunduhan otomatis paket aset: ${item.title}. Server mengarahkan ke cloud CDN penyedia.`);
                      }}
                      className="text-cyan-400 hover:underline hover:text-white cursor-pointer select-none font-bold"
                    >
                      DRAF PACK
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-neutral-900 p-3 rounded border border-zinc-901">
              <span className="text-[9px] text-zinc-400 block font-bold mb-1 uppercase">🔥 Panduan Singkat Media:</span>
              <p className="text-[9.5px] text-zinc-500 leading-normal font-sans">
                Gunakan jenis huruf <strong className="font-mono text-white text-[9px]">Inter</strong> atau <strong className="font-mono text-white text-[9px]">Space Grotesk</strong> bermargin tinggi untuk teks utama agar visual poster Anda identik dengan estetika kejuaraan resmi Honor of Kings di tingkat Asia Tenggara.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
