import React, { useState, useEffect } from 'react';
import { Team, Match } from '../types';
import { Calendar, Play, Clock, Trophy, ChevronRight, Award, Flame, Filter, Zap, LayoutGrid, GitFork } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import PlayoffsBracket from './PlayoffsBracket';

interface LeagueViewerProps {
  teams: Team[];
  matches: Match[];
  onSelectTeam: (teamId: string) => void;
  isAdmin?: boolean;
  onUpdatePlayoffMatchScore?: (matchId: string, team1Score: number, team2Score: number, winnerId: string) => void;
}

function TeamBadge({ logo, tag }: { logo: string; tag: string }) {
  return (
    <div className="relative flex items-center justify-center w-10 h-10 select-none group/badge">
      {/* Outer Obsidian Shield with Gold border */}
      <svg className="absolute inset-0 w-full h-full drop-shadow-[0_2px_8px_rgba(212,175,55,0.15)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="badge-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2A3" />
            <stop offset="55%" stopColor="#C5A028" />
            <stop offset="100%" stopColor="#6E4E05" />
          </linearGradient>
          <linearGradient id="badge-obsidian" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1B1C22" />
            <stop offset="100%" stopColor="#0B0C0E" />
          </linearGradient>
        </defs>
        {/* Outer Shield Border */}
        <path d="M50 5 L88 25 L88 65 L50 95 L12 65 L12 25 Z" fill="url(#badge-obsidian)" stroke="url(#badge-gold)" strokeWidth="3" strokeLinejoin="round" />
        {/* Inner Gold Accents */}
        <path d="M50 12 L80 29 L80 61 L50 87 L20 61 L20 29 Z" stroke="url(#badge-gold)" strokeWidth="0.5" opacity="0.4" />
        {/* Decorative corner dots on the shield */}
        <circle cx="50" cy="90" r="1.5" fill="url(#badge-gold)" />
      </svg>
      {/* Centered Emoji */}
      <span className="relative text-lg z-10 group-hover/badge:scale-110 transition-transform duration-300 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
        {logo}
      </span>
      {/* Corner bracket glow reflection on hover */}
      <div className="absolute inset-0 bg-amber-500/0 group-hover/badge:bg-amber-500/5 transition-colors rounded-lg pointer-events-none duration-300"></div>
    </div>
  );
}

function MiniTeamBadge({ logo }: { logo: string }) {
  return (
    <div className="relative flex items-center justify-center w-7 h-7 shrink-0 select-none bg-[#111215] border border-[#d4af37]/45 rounded shadow-sm">
      <span className="text-xs filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">{logo}</span>
    </div>
  );
}

function HokRankBadge({ rank }: { rank: number }) {
  const rankColors: Record<number, { text: string; bg: string; border: string; label: string; sub: string; glow: string }> = {
    1: {
      text: '#FFDF00',
      bg: 'bg-gradient-to-b from-[#1F1707] to-[#0D0A03]',
      border: 'border-[#D4AF37]',
      label: 'GRANDMASTER',
      sub: 'Legend',
      glow: 'shadow-[0_0_12px_rgba(212,175,55,0.25)]'
    },
    2: {
      text: '#E5E4E2',
      bg: 'bg-gradient-to-b from-[#15171C] to-[#0A0B0E]',
      border: 'border-[#8A95A5]',
      label: 'DOMINATOR',
      sub: 'Master',
      glow: 'shadow-[0_0_10px_rgba(138,149,165,0.15)]'
    },
    3: {
      text: '#DDA0DD',
      bg: 'bg-gradient-to-b from-[#180F24] to-[#0A0512]',
      border: 'border-[#A855F7]',
      label: 'DIAMOND',
      sub: 'Mulia',
      glow: 'shadow-[0_0_8px_rgba(168,85,247,0.15)] font-semibold'
    },
    4: {
      text: '#4FD1C5',
      bg: 'bg-gradient-to-b from-[#0B1A1E] to-[#050C0E]',
      border: 'border-[#14B8A6]',
      label: 'PLATINUM',
      sub: 'Wira',
      glow: 'shadow-[0_0_8px_rgba(20,184,166,0.15)]'
    },
    5: {
      text: '#CD7F32',
      bg: 'bg-gradient-to-b from-[#1A120B] to-[#0A0704]',
      border: 'border-[#B45309]',
      label: 'GOLD',
      sub: 'Ksatria',
      glow: 'shadow-[0_0_6px_rgba(180,83,9,0.1)]'
    },
    6: {
      text: '#94A3B8',
      bg: 'bg-gradient-to-b from-[#111317] to-[#07080A]',
      border: 'border-[#475569]',
      label: 'SILVER',
      sub: 'Prajurit',
      glow: 'shadow-none'
    }
  };

  const config = rankColors[rank] || rankColors[6];

  return (
    <div className="flex items-center gap-3 select-none">
      <div className={`relative flex items-center justify-center w-11 h-11 rounded border ${config.bg} ${config.border} ${config.glow} overflow-hidden group-hover:scale-105 transition-all duration-300`}>
        <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 group-hover:animate-shine"></div>

        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          {rank === 1 && (
            <>
              <path d="M4 14C8 18 12 16 16 22M40 14C36 18 32 16 28 22" stroke="#D4AF37" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
              <polygon points="22,6 25,13 32,13 27,18 29,25 22,21 15,25 17,18 12,13 19,13" fill="#D4AF37" />
            </>
          )}
          {rank === 2 && (
            <>
              <path d="M22 6L36 20L22 34L8 20Z" stroke="#8A95A5" strokeWidth="1" strokeLinejoin="round" opacity="0.5" />
              <polygon points="22,12 24,17 29,17 25,20 27,25 22,22 17,25 19,20 15,17 20,17" fill="#8A95A5" />
            </>
          )}
          {rank === 3 && (
            <>
              <path d="M22 8L34 22L22 36L10 22Z" fill="url(#violet-grad)" opacity="0.2" />
              <path d="M22 8L34 22L22 36L10 22Z" stroke="#A855F7" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M22 14L30 22L22 30L14 22Z" stroke="#C084FC" strokeWidth="0.5" />
            </>
          )}
          {rank === 4 && (
            <>
              <path d="M12 10 L32 10 L32 24 L22 34 L12 24 Z" stroke="#14B8A6" strokeWidth="1.5" strokeLinejoin="round" />
              <circle cx="22" cy="20" r="4" fill="#14B8A6" />
            </>
          )}
          {rank === 5 && (
            <>
              <path d="M14 12 L30 12 L30 26 L22 32 L14 26 Z" stroke="#B45309" strokeWidth="1" />
              <polygon points="22,16 24,20 28,20 25,22 26,26 22,24 18,26 19,22 16,20 20,20" fill="#B45309" />
            </>
          )}
          {rank === 6 && (
            <>
              <circle cx="22" cy="22" r="10" stroke="#475569" strokeWidth="1.5" />
              <circle cx="22" cy="22" r="6" stroke="#475569" strokeWidth="0.5" opacity="0.5" />
            </>
          )}
          <defs>
            <linearGradient id="violet-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#7E22CE" />
            </linearGradient>
          </defs>
        </svg>

        <span 
          style={{ color: config.text }} 
          className="relative z-10 text-base font-extrabold font-mono filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
        >
          {rank}
        </span>
      </div>

      <div className="flex flex-col text-left">
        <span className="text-[10px] font-mono font-bold tracking-widest uppercase" style={{ color: config.text }}>
          {config.label}
        </span>
        <span className="text-[9px] text-zinc-500 font-sans tracking-wide">
          {config.sub}
        </span>
      </div>
    </div>
  );
}

export default function LeagueViewer({ 
  teams, 
  matches, 
  onSelectTeam,
  isAdmin = false,
  onUpdatePlayoffMatchScore
}: LeagueViewerProps) {
  const [viewMode, setViewMode] = useState<'standings' | 'playoffs'>('standings');
  const [activeGroupTab, setActiveGroupTab] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [scheduleFilter, setScheduleFilter] = useState<'all' | 'group' | 'playoffs' | 'completed'>('all');
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  // Track rank changes to animate rows and badges
  const [prevRanks, setPrevRanks] = useState<Record<string, number>>({});
  const [rankChangeIndicators, setRankChangeIndicators] = useState<Record<string, { type: 'up' | 'down'; prev: number; curr: number }>>({});

  useEffect(() => {
    // Calculate current rank for every team in its respective group
    const currentRanks: Record<string, number> = {};
    (['A', 'B', 'C', 'D'] as const).forEach(groupName => {
      const sorted = teams
        .filter(t => t.group === groupName)
        .sort((a, b) => {
          if (b.points !== a.points) return b.points - a.points;
          const diffA = a.roundsWon - a.roundsLost;
          const diffB = b.roundsWon - b.roundsLost;
          if (diffB !== diffA) return diffB - diffA;
          return a.name.localeCompare(b.name);
        });
      sorted.forEach((team, index) => {
        currentRanks[team.id] = index + 1;
      });
    });

    // Compare with previous ranks only if prevRanks is already populated
    if (Object.keys(prevRanks).length > 0) {
      const newIndicators: Record<string, { type: 'up' | 'down'; prev: number; curr: number }> = {};
      let hasChanges = false;

      for (const teamId in currentRanks) {
        const prev = prevRanks[teamId];
        const curr = currentRanks[teamId];
        if (prev !== undefined && prev !== curr) {
          newIndicators[teamId] = {
            type: curr < prev ? 'up' : 'down',
            prev,
            curr
          };
          hasChanges = true;
        }
      }

      if (hasChanges) {
        setRankChangeIndicators(prev => ({
          ...prev,
          ...newIndicators
        }));

        // Reset indicators after 5 seconds to clear the visual flash/highlight gracefully
        const timer = setTimeout(() => {
          setRankChangeIndicators(prev => {
            const copy = { ...prev };
            Object.keys(newIndicators).forEach(id => {
              delete copy[id];
            });
            return copy;
          });
        }, 5000);

        return () => clearTimeout(timer);
      }
    }

    setPrevRanks(currentRanks);
  }, [teams]);

  // Helper: Find team details
  const getTeam = (id: string) => teams.find(t => t.id === id);

  // Group sorting engine: Calculates ranks based on Points, then round wins difference, then tag alphabetically
  const getSortedGroupTeams = (groupName: 'A' | 'B' | 'C' | 'D') => {
    return teams
      .filter(t => t.group === groupName)
      .sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        const diffA = a.roundsWon - a.roundsLost;
        const diffB = b.roundsWon - b.roundsLost;
        if (diffB !== diffA) return diffB - diffA;
        return a.name.localeCompare(b.name);
      });
  };

  // Scheduled and finished matches filtered
  const filteredMatches = matches.filter(m => {
    if (scheduleFilter === 'all') return true;
    if (scheduleFilter === 'group') return m.stage === 'Group Stage';
    if (scheduleFilter === 'playoffs') return m.stage !== 'Group Stage';
    if (scheduleFilter === 'completed') return m.isCompleted;
    return true;
  });

  // Playoff nodes maps. We pull them dynamically.
  // Stage Match codes logic:
  // QF1 = m-qf1, QF2 = m-qf2... SF1 = m-sf1, SF2 = m-sf2, GF = m-gf
  const getPlayoffMatch = (id: string, defaultTeams: [string, string], time: string, date: string): Match => {
    const found = matches.find(m => m.id === id);
    if (found) {
      // Direct pass-through if team names are already loaded, or fill fallback strings
      return {
        ...found,
        team1Id: found.team1Id || defaultTeams[0],
        team2Id: found.team2Id || defaultTeams[1]
      };
    }
    return {
      id,
      team1Id: defaultTeams[0],
      team2Id: defaultTeams[1],
      stage: 'Quarter Finals' as any,
      date,
      time,
      isCompleted: false,
      team1Score: undefined,
      team2Score: undefined,
      winnerId: undefined
    };
  };

  // Setup hypothetical default slot labels representing our initial seeding draft:
  // QF1: Group A #1 vs Group B #2
  // QF2: Group C #1 vs Group D #2
  // QF3: Group B #1 vs Group A #2
  // QF4: Group D #1 vs Group C #2
  const sortedA = getSortedGroupTeams('A');
  const sortedB = getSortedGroupTeams('B');
  const sortedC = getSortedGroupTeams('C');
  const sortedD = getSortedGroupTeams('D');

  const qf1 = getPlayoffMatch('qf1', [sortedA[0]?.id || 't1', sortedB[1]?.id || 't8'], '14:00', '12 Juli 2026');
  const qf2 = getPlayoffMatch('qf2', [sortedC[0]?.id || 't13', sortedD[1]?.id || 't20'], '16:30', '12 Juli 2026');
  const qf3 = getPlayoffMatch('qf3', [sortedB[0]?.id || 't12', sortedA[1]?.id || 't6'], '19:00', '12 Juli 2026');
  const qf4 = getPlayoffMatch('qf4', [sortedD[0]?.id || 't19', sortedC[1]?.id || 't18'], '21:30', '12 Juli 2026');

  // Semi finals: Winner QF1 vs Winner QF2, Winner QF3 vs Winner QF4
  const sf1Team1 = qf1.isCompleted && qf1.winnerId ? qf1.winnerId : 'Winner QF1';
  const sf1Team2 = qf2.isCompleted && qf2.winnerId ? qf2.winnerId : 'Winner QF2';
  const sf2Team1 = qf3.isCompleted && qf3.winnerId ? qf3.winnerId : 'Winner QF3';
  const sf2Team2 = qf4.isCompleted && qf4.winnerId ? qf4.winnerId : 'Winner QF4';

  const sf1 = getPlayoffMatch('sf1', [sf1Team1, sf1Team2], '16:00', '13 Juli 2026');
  const sf2 = getPlayoffMatch('sf2', [sf2Team1, sf2Team2], '19:30', '13 Juli 2026');

  // Grand Finals: Winner SF1 vs Winner SF2
  const gfTeam1 = sf1.isCompleted && sf1.winnerId ? sf1.winnerId : 'Winner SF1';
  const gfTeam2 = sf2.isCompleted && sf2.winnerId ? sf2.winnerId : 'Winner SF2';
  const gf = getPlayoffMatch('gf', [gfTeam1, gfTeam2], '19:00', '14 Juli 2026');

  return (
    <section className="bg-[#07080a] min-h-screen text-[#EAECEF] py-8 px-4 font-sans relative overflow-hidden">
      {/* Absolute decorative ambient elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-12 right-1/4 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header HUD Box */}
        <div className="relative border border-[#d4af37]/20 bg-[#0f1015] p-6 rounded-lg overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.6)]">
          {/* Decorative gold angle brackets */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#d4af37]/45"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#d4af37]/45"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#d4af37]/45"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#d4af37]/45"></div>
          
          <div className="absolute top-0 right-0 py-1.5 px-3 font-mono text-[9px] text-[#d4af37] border-l border-b border-[#d4af37]/15 bg-[#07080a]/60 tracking-widest uppercase">
            [ arena: hok_champ_2026 ]
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-5">
            <div className="p-3.5 bg-gradient-to-b from-[#1c180e] to-[#0c0d12] border border-[#d4af37]/35 rounded shadow-[0_4px_12px_rgba(212,175,55,0.25)] shrink-0">
              <Trophy className="h-8 w-8 text-[#d4af37] animate-pulse" />
            </div>
            <div className="text-center md:text-left">
              <p className="text-[10px] font-mono tracking-[0.25em] text-[#d4af37] uppercase font-bold">[ Papan Klasemen & Bagan Playoff ]</p>
              <h2 className="text-2xl font-extrabold tracking-wide uppercase font-sans mt-1 text-white bg-clip-text">
                KLASEMEN REAL-TIME & JALUR MAHKOTA
              </h2>
              <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed font-sans max-w-3xl">
                Sistem menghitung poin kompetisi harian secara interaktif dan otomatis. Setiap tim bersaing dalam babak Group Stage BO3 untuk merebut Top 2 Seed agar lolos ke babak Fase Gugur (Playoffs Bracket) demi merebut takhta juara Honor of Kings Indonesian League Season 1!
              </p>
            </div>
          </div>
        </div>

        {/* Unified Tab Selector: Group Stage vs Playoff Bracket */}
        <div className="flex border-b border-zinc-900 font-mono text-xs">
          <button
            onClick={() => setViewMode('standings')}
            className={`px-6 py-3.5 border-b-2 font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              viewMode === 'standings'
                ? 'border-[#d4af37] text-[#d4af37] bg-white/5'
                : 'border-transparent text-zinc-400 hover:text-white hover:bg-white/2'
            }`}
          >
            <Trophy className="h-4 w-4" />
            Group Stage & Klasemen
          </button>
          <button
            onClick={() => setViewMode('playoffs')}
            className={`px-6 py-3.5 border-b-2 font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              viewMode === 'playoffs'
                ? 'border-[#d4af37] text-[#d4af37] bg-white/5'
                : 'border-transparent text-zinc-400 hover:text-white hover:bg-white/2'
            }`}
          >
            <GitFork className="h-4 w-4" />
            Bagan Playoffs (Interaktif)
          </button>
        </div>

        {viewMode === 'playoffs' ? (
          <div className="space-y-8 animate-fadeIn">
            <PlayoffsBracket 
              matches={matches}
              teams={teams}
              isAdmin={isAdmin}
              onUpdateMatchScore={onUpdatePlayoffMatchScore}
            />
          </div>
        ) : (
          <>
            {/* Section 1: Auto Standings */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Standing Table Layout (Spans 2 columns on large screens) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center bg-[#0f1015] border border-[#2b2518]/60 p-3 rounded-lg shadow-lg">
              <span className="font-mono text-xs uppercase tracking-widest text-[#b5a374] flex items-center gap-2 font-bold">
                <LayoutGrid className="h-4 w-4 text-[#d4af37]" />
                Daftar Klasemen Grup
              </span>
              <div className="flex gap-1.5">
                {(['A', 'B', 'C', 'D'] as const).map(g => (
                  <button
                    key={g}
                    onClick={() => setActiveGroupTab(g)}
                    className={`px-3 py-1.5 text-xs font-mono font-bold rounded cursor-pointer transition-all duration-300 ${
                      activeGroupTab === g 
                        ? 'bg-[#d4af37] text-black font-extrabold shadow-[0_0_12px_rgba(212,175,55,0.4)]' 
                        : 'bg-[#13141a] text-zinc-400 border border-[#2b2518]/30 hover:text-[#d4af37] hover:border-[#d4af37]/45'
                    }`}
                  >
                    GRUP {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Stands Table */}
            <div className="bg-[#0c0d12] border border-[#2b2518]/60 rounded-lg overflow-hidden shadow-[0_10px_25px_-5px_rgba(0,0,0,0.8)]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-zinc-300 font-mono">
                  <thead className="bg-[#12141a] border-b border-[#2b2518]/60 text-[#b5a374] uppercase text-[9px] tracking-widest font-bold">
                    <tr>
                      <th className="py-4 px-4 w-44">TIER / RANK</th>
                      <th className="py-4 px-4 text-left">NAMA TIM</th>
                      <th className="py-4 px-4 text-center">MN (PLAYED)</th>
                      <th className="py-4 px-4 text-center text-emerald-400">MENANG</th>
                      <th className="py-4 px-4 text-center text-rose-400">KALAH</th>
                      <th className="py-4 px-4 text-center">R-DIFF</th>
                      <th className="py-4 px-4 text-center text-[#d4af37]">PTS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900 bg-[#07080a]/40">
                    {getSortedGroupTeams(activeGroupTab).map((team, index) => {
                      const rank = index + 1;
                      const roundDiff = team.roundsWon - team.roundsLost;
                      const diffPrefix = roundDiff > 0 ? `+${roundDiff}` : roundDiff;
                      const isPlayoffBound = rank <= 2;
                      const indicator = rankChangeIndicators[team.id];

                      const rowHighlightClass = indicator 
                        ? indicator.type === 'up'
                          ? 'bg-[#10b981]/10 border-l-[#10b981] shadow-[inset_0_0_12px_rgba(16,185,129,0.15)]'
                          : 'bg-[#ef4444]/10 border-l-[#ef4444] shadow-[inset_0_0_12px_rgba(239,68,68,0.15)]'
                        : isPlayoffBound 
                          ? 'bg-[#1a170e]/45 border-l-[#d4af37]' 
                          : 'border-l-transparent';

                      return (
                        <motion.tr 
                          layout
                          transition={{
                            type: "spring",
                            stiffness: 140,
                            damping: 18,
                            mass: 0.9
                          }}
                          key={team.id}
                          className={`hover:bg-[#181b24] transition-all duration-500 group cursor-pointer border-l-2 ${rowHighlightClass}`}
                          onClick={() => onSelectTeam(team.id)}
                        >
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <HokRankBadge rank={rank} />
                              <AnimatePresence>
                                {indicator && (
                                  <motion.div
                                    initial={{ opacity: 0, x: -8, scale: 0.8 }}
                                    animate={{ opacity: 1, x: 0, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8, x: -4 }}
                                    className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold font-mono shrink-0 select-none ${
                                      indicator.type === 'up' 
                                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' 
                                        : 'bg-rose-500/15 text-rose-500 border border-rose-500/30'
                                    }`}
                                  >
                                    {indicator.type === 'up' ? (
                                      <>
                                        <motion.span animate={{ y: [1.5, -1.5, 1.5] }} transition={{ repeat: Infinity, duration: 1.5 }}>▲</motion.span>
                                        <span>{indicator.prev - indicator.curr}</span>
                                      </>
                                    ) : (
                                      <>
                                        <motion.span animate={{ y: [-1.5, 1.5, -1.5] }} transition={{ repeat: Infinity, duration: 1.5 }}>▼</motion.span>
                                        <span>{indicator.curr - indicator.prev}</span>
                                      </>
                                    )}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-sans font-medium text-white">
                            <div className="flex items-center gap-3">
                              <TeamBadge logo={team.logo} tag={team.tag} />
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-bold font-mono text-[#d4af37] tracking-wider">[{team.tag}]</span>
                                  <span className="text-[#EAECEF] font-semibold group-hover:text-[#fff2a3] transition-colors">{team.name}</span>
                                </div>
                                {isPlayoffBound && (
                                  <span className="text-[9px] bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/20 px-1.5 py-0.5 rounded font-mono uppercase tracking-wider mt-1 inline-block">
                                    ⚔️ PLAYOFF SEED
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-center font-mono text-zinc-300">{team.played}</td>
                          <td className="py-4 px-4 text-center font-mono text-emerald-400 font-bold">{team.wins}</td>
                          <td className="py-4 px-4 text-center font-mono text-rose-400">{team.losses}</td>
                          <td className="py-4 px-4 text-center font-mono text-zinc-400">{diffPrefix}</td>
                          <td className="py-4 px-4 text-center font-mono">
                            <span className="text-[#d4af37] bg-[#d4af37]/5 font-bold text-sm tracking-wide rounded border border-[#d4af37]/15 w-10 text-center py-1 mx-auto block shadow-sm">
                              {team.points}
                            </span>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Quick Informational Box / Group Rules */}
          <div className="bg-[#0f1015] border border-[#2b2518]/60 p-5 rounded-lg space-y-5 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-br from-[#d4af37]/10 to-transparent rounded-tr-lg"></div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#d4af37] flex items-center gap-2 font-bold">
              <Zap className="h-4 w-4 animate-pulse" />
              Sistem Klasifikasi
            </h3>
            <div className="space-y-4 text-xs text-zinc-400">
              <p className="leading-relaxed">
                Sistem kualifikasi **ANVA E-Sport League Season 1 (Honor of Kings Championship 2026)** didesain transparan berdasarkan standar PBESI.
              </p>
              
              <div className="p-3.5 bg-[#0b0c0f] border border-[#2b2518]/45 rounded-lg space-y-3.5">
                <div className="flex gap-3 items-start">
                  <div className="h-6 w-6 bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/25 font-bold font-mono rounded-full flex items-center justify-center shrink-0">1</div>
                  <div>
                    <h4 className="font-semibold text-zinc-200">Kemenangan 3 Poin</h4>
                    <p className="text-[11px] text-zinc-500 leading-normal mt-0.5">Memenangkan Game Match (Baik 2-0 atau 2-1) memberikan +3 Poin mutlak.</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="h-6 w-6 bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/25 font-bold font-mono rounded-full flex items-center justify-center shrink-0">2</div>
                  <div>
                    <h4 className="font-semibold text-zinc-200">Selisih Ronde (R-Diff)</h4>
                    <p className="text-[11px] text-zinc-500 leading-normal mt-0.5">Jika Poin akhir sama, urutan ditentukan selisih total ronde menang dikurangi ronde kalah.</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="h-6 w-6 bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/25 font-bold font-mono rounded-full flex items-center justify-center shrink-0">3</div>
                  <div>
                    <h4 className="font-semibold text-zinc-200">Tiebreak Crucial (11 Juli)</h4>
                    <p className="text-[11px] text-zinc-500 leading-normal mt-0.5">Pertandingan offline tambahan BO1 dikoordinasikan jika terjadi kebuntuan mutlak selisih poin.</p>
                  </div>
                </div>
              </div>

              <div className="border border-[#d4af37]/15 bg-[#14120e] p-3 rounded-lg flex items-center gap-3 shadow-inner">
                <Flame className="h-5 w-5 text-[#d4af37] animate-pulse" />
                <span className="text-[10px] text-[#A0AEC0] font-mono leading-relaxed">
                  Situs ini menampilkan kalkulasi skor instan saat wasit menekan tombol di HQ Control Panel.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Interactive Playoff Bracket (High fidelity Graphic Layout) */}
        <div className="space-y-6">
          <div className="border-b border-[#2b2518]/60 pb-3 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
            <div>
              <h3 className="font-mono text-base uppercase tracking-wider text-[#d4af37] flex items-center gap-2 font-bold">
                <Award className="h-5 w-5" />
                Bagan Fase Gugur Playoff (Top 8)
              </h3>
              <p className="text-xs text-zinc-500 font-sans mt-0.5">Diagram alir eliminasi perempat final (BO5), semi-final (BO5), dan Grand Final (BO7)</p>
            </div>
            <span className="text-[10px] bg-amber-500/10 text-[#d4af37] border border-[#d4af37]/30 px-3 py-1 rounded font-mono uppercase tracking-widest font-extrabold">
              Standard: Global Ban-Pick System Active
            </span>
          </div>

          {/* Graphical bracket layout using Grid & flex layouts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative bg-[#0c0d12] p-6 rounded-lg border border-[#2b2518]/60 overflow-x-auto min-w-[700px] shadow-[0_15px_30px_rgba(0,0,0,0.85)]">
            
            {/* Column 1: Quarter Finals */}
            <div className="space-y-8 flex flex-col justify-around">
              <div className="text-[10px] uppercase font-mono tracking-widest text-[#b5a374] border-b border-[#2b2518]/20 pb-1.5 font-bold text-center">
                Quarterfinals [BO5]
              </div>

              {/* Match QF1 */}
              <div className="space-y-4">
                {[qf1, qf2, qf3, qf4].map((qf, i) => {
                  const t1 = qf.team1Id.startsWith('t') ? getTeam(qf.team1Id) : null;
                  const t2 = qf.team2Id.startsWith('t') ? getTeam(qf.team2Id) : null;
                  const isCompleted = qf.isCompleted;

                  return (
                    <div key={qf.id} className="border border-[#2b2518]/45 bg-[#12141a]/60 hover:border-[#d4af37]/45 rounded-lg overflow-hidden shadow-lg relative transition-all duration-300">
                      <div className="bg-[#13151c] border-b border-[#2b2518]/25 px-3 py-1.5 flex justify-between items-center text-[10px] font-mono text-[#b5a374]">
                        <span>QF #{i + 1}</span>
                        <span>{qf.date}</span>
                      </div>
                      <div className="p-3.5 space-y-2.5 font-mono text-xs">
                        {/* Team 1 Row */}
                        <div className={`flex justify-between items-center ${qf.winnerId === qf.team1Id ? 'text-[#d4af37] font-bold' : 'text-zinc-400'}`}>
                          <div className="flex items-center gap-2.5">
                            <MiniTeamBadge logo={t1?.logo || '⚔️'} />
                            <span className="truncate max-w-[120px] font-sans font-semibold tracking-wide text-zinc-100">{t1?.name || qf.team1Id}</span>
                          </div>
                          <span>{isCompleted ? qf.team1Score : '-'}</span>
                        </div>
                        {/* Team 2 Row */}
                        <div className={`flex justify-between items-center ${qf.winnerId === qf.team2Id ? 'text-[#d4af37] font-bold' : 'text-zinc-400'}`}>
                          <div className="flex items-center gap-2.5">
                            <MiniTeamBadge logo={t2?.logo || '⚔️'} />
                            <span className="truncate max-w-[120px] font-sans font-semibold tracking-wide text-zinc-100">{t2?.name || qf.team2Id}</span>
                          </div>
                          <span>{isCompleted ? qf.team2Score : '-'}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Semifinals */}
            <div className="space-y-8 flex flex-col justify-around py-12 relative border-l border-[#2b2518]/20">
              <div className="text-[10px] uppercase font-mono tracking-widest text-[#b5a374] border-b border-[#2b2518]/20 pb-1.5 font-bold text-center">
                Semifinals [BO5]
              </div>

              <div className="space-y-16">
                {/* Match SF1 */}
                {[sf1, sf2].map((sf, i) => {
                  const t1 = sf.team1Id.startsWith('t') ? getTeam(sf.team1Id) : null;
                  const t2 = sf.team2Id.startsWith('t') ? getTeam(sf.team2Id) : null;
                  const isCompleted = sf.isCompleted;

                  return (
                    <div key={sf.id} className="border border-[#d4af37]/25 bg-[#12141c] rounded-lg overflow-hidden shadow-xl hover:border-[#d4af37]/50 transition-all duration-300">
                      <div className="bg-[#211d13] border-b border-[#2b2518]/30 px-3 py-1.5 flex justify-between items-center text-[10px] font-mono text-[#d4af37]">
                        <span>SF #{i + 1}</span>
                        <span>{sf.date}</span>
                      </div>
                      <div className="p-3.5 space-y-2.5 font-mono text-xs">
                        {/* Team 1 Row */}
                        <div className={`flex justify-between items-center ${sf.winnerId === sf.team1Id ? 'text-[#d4af37] font-bold' : 'text-zinc-400'}`}>
                          <div className="flex items-center gap-2.5">
                            <MiniTeamBadge logo={t1?.logo || '⚔️'} />
                            <span className="truncate max-w-[125px] font-sans font-semibold tracking-wide text-zinc-100">{t1?.name || sf.team1Id}</span>
                          </div>
                          <span>{isCompleted ? sf.team1Score : '-'}</span>
                        </div>
                        {/* Team 2 Row */}
                        <div className={`flex justify-between items-center ${sf.winnerId === sf.team2Id ? 'text-[#d4af37] font-bold' : 'text-zinc-400'}`}>
                          <div className="flex items-center gap-2.5">
                            <MiniTeamBadge logo={t2?.logo || '⚔️'} />
                            <span className="truncate max-w-[125px] font-sans font-semibold tracking-wide text-zinc-100">{t2?.name || sf.team2Id}</span>
                          </div>
                          <span>{isCompleted ? sf.team2Score : '-'}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Column 3: Grand Final */}
            <div className="space-y-8 flex flex-col justify-center py-16 relative border-l border-[#2b2518]/20">
              <div className="text-[10px] uppercase font-mono tracking-widest text-[#b5a374] border-b border-[#2b2518]/20 pb-1.5 font-bold text-center">
                Grand Final [BO7]
              </div>

              {/* Match GF */}
              <div>
                <div className="border border-[#d4af37] bg-[#12141c] rounded-lg overflow-hidden shadow-[0_0_30px_rgba(212,175,55,0.15)] relative">
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#d4af37] via-[#fff2a3] to-[#8a640f] text-black font-extrabold text-[9px] rounded-full font-mono uppercase tracking-widest shadow-md">
                    👑 Championship Match
                  </div>
                  <div className="bg-[#0b0c0f] border-b border-[#2b2518]/20 px-3 py-2.5 flex justify-between items-center text-[10px] font-mono text-zinc-400 mt-2">
                    <span>GF ID: {gf.id}</span>
                    <span>14 Juli 2026</span>
                  </div>
                  <div className="p-4 space-y-3.5 font-mono text-xs">
                    {/* Team 1 Row */}
                    <div className={`flex justify-between items-center ${gf.winnerId === gf.team1Id ? 'text-[#d4af37] font-extrabold text-sm' : 'text-zinc-400'}`}>
                      <div className="flex items-center gap-2.5">
                        <MiniTeamBadge logo={getTeam(gf.team1Id)?.logo || '🏆'} />
                        <span className="truncate max-w-[140px] uppercase tracking-wider font-sans font-bold">{getTeam(gf.team1Id)?.name || gf.team1Id}</span>
                      </div>
                      <span className="text-sm font-black">{gf.isCompleted ? gf.team1Score : '-'}</span>
                    </div>
                    
                    {/* Divider Versus */}
                    <div className="text-center font-bold text-zinc-600 text-[10px] font-sans">VS</div>

                    {/* Team 2 Row */}
                    <div className={`flex justify-between items-center ${gf.winnerId === gf.team2Id ? 'text-[#d4af37] font-extrabold text-sm' : 'text-zinc-400'}`}>
                      <div className="flex items-center gap-2.5">
                        <MiniTeamBadge logo={getTeam(gf.team2Id)?.logo || '🏆'} />
                        <span className="truncate max-w-[140px] uppercase tracking-wider font-sans font-bold">{getTeam(gf.team2Id)?.name || gf.team2Id}</span>
                      </div>
                      <span className="text-sm font-black">{gf.isCompleted ? gf.team2Score : '-'}</span>
                    </div>
                  </div>

                  {gf.isCompleted && gf.winnerId && (
                    <div className="bg-[#d4af37]/10 p-3 text-center border-t border-[#d4af37]/25 font-mono text-xs text-[#d4af37] uppercase tracking-widest font-bold">
                      🏆 CHAMPION: {getTeam(gf.winnerId)?.name} 🏆
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Section 3: Match Schedule Fixtures Table & Details */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0f1015] p-4 border border-[#2b2518]/60 rounded-lg shadow-lg">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#b5a374] flex items-center gap-2 font-bold">
                <Calendar className="h-4 w-4 text-[#d4af37]" />
                Daftar Jadwal & Riwayat Pertandingan harian
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-1">
              {[
                { id: 'all', label: 'Semua Pertandingan' },
                { id: 'group', label: 'Group Stage Only' },
                { id: 'playoffs', label: 'Playoffs Only' },
                { id: 'completed', label: 'Completed' }
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setScheduleFilter(btn.id as any)}
                  className={`px-3 py-1.5 text-xs font-mono font-bold rounded cursor-pointer transition-colors ${
                    scheduleFilter === btn.id
                      ? 'bg-[#1a170e] ring-1 ring-[#d4af37] text-[#d4af37]'
                      : 'bg-[#13141a] border border-[#2b2518]/30 text-zinc-400 hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* List of Matches Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMatches.slice(0, 18).map((match) => {
              const t1 = getTeam(match.team1Id);
              const t2 = getTeam(match.team2Id);

              return (
                <div 
                  key={match.id}
                  onClick={() => setSelectedMatch(match)}
                  className={`border transition-all duration-300 rounded-lg p-4 font-mono select-none cursor-pointer relative ${
                    match.isCompleted 
                      ? 'border-[#2b2518]/20 bg-[#0c0d10]/70 text-zinc-400 hover:border-[#d4af37]/35' 
                      : 'bg-[#101116] border border-[#2b2518]/45 hover:border-[#d4af37] hover:bg-[#15171e] hover:shadow-[0_4px_15px_rgba(212,175,55,0.15)]'
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] text-zinc-500 border-b border-[#2b2518]/25 pb-2 mb-3">
                    <span className="flex items-center gap-1 font-mono">
                      <Clock className="h-3 w-3 text-[#d4af37]/80" />
                      {match.date} @ {match.time}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      match.stage === 'Group Stage' 
                        ? 'bg-[#1a1710] text-[#d4af37] border border-[#d4af37]/15' 
                        : 'bg-[#e0b034] text-black font-extrabold'
                    }`}>
                      {match.stage === 'Group Stage' ? `Grup ${match.group}` : 'Playoffs'}
                    </span>
                  </div>

                  {/* Versus Teams layout */}
                  <div className="space-y-2.5 my-2">
                    <div className="flex justify-between items-center font-sans text-sm">
                      <div className="flex items-center gap-2.5">
                        <MiniTeamBadge logo={t1?.logo || '🛡️'} />
                        <span className={`font-sans font-medium text-xs ${match.winnerId === match.team1Id ? 'text-[#d4af37] font-bold' : 'text-zinc-350'}`}>{t1?.name || match.team1Id}</span>
                      </div>
                      <span className={`font-mono text-xs ${match.winnerId === match.team1Id ? 'text-[#d4af37] font-bold' : 'text-zinc-400'}`}>{match.isCompleted ? match.team1Score : '-'}</span>
                    </div>

                    <div className="flex justify-between items-center font-sans text-sm">
                      <div className="flex items-center gap-2.5">
                        <MiniTeamBadge logo={t2?.logo || '🛡️'} />
                        <span className={`font-sans font-medium text-xs ${match.winnerId === match.team2Id ? 'text-[#d4af37] font-bold' : 'text-zinc-350'}`}>{t2?.name || match.team2Id}</span>
                      </div>
                      <span className={`font-mono text-xs ${match.winnerId === match.team2Id ? 'text-[#d4af37] font-bold' : 'text-zinc-400'}`}>{match.isCompleted ? match.team2Score : '-'}</span>
                    </div>
                  </div>

                  {/* Brief Status Foot */}
                  <div className="flex justify-between items-center border-t border-[#2b2518]/25 pt-2.5 mt-3 text-[10px]">
                    <span className="text-zinc-500 font-mono text-[9px] truncate max-w-[200px]">ID: {match.id} | {match.isCompleted ? 'Finished' : 'Upcoming'}</span>
                    {match.isCompleted ? (
                      <span className="text-emerald-400 font-bold uppercase text-[9px]">Match Over</span>
                    ) : (
                      <span className="text-[#d4af37] font-bold uppercase text-[9px] flex items-center gap-1 animate-pulse">
                        <Flame className="h-3 w-3 animate-spin text-[#d4af37]" /> Live July
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          {filteredMatches.length === 0 && (
            <div className="text-center py-10 bg-[#0f1015]/60 rounded-lg border border-[#2b2518]/30 text-zinc-500 text-xs font-mono">
              [ NO MATCH DATA DETECTED UNDER SELECTED FILTER ]
            </div>
          )}
        </div>
        </>
        )}

        {/* Selected Match Details Modal Overlay */}
        {selectedMatch && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-[#0e1017] border border-[#2b2518]/60 rounded-lg max-w-lg w-full overflow-hidden shadow-2xl font-mono animate-scaleUp">
              <div className="bg-[#13151c] border-b border-[#2b2518]/30 px-4 py-3 flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/20 px-2.5 py-1 rounded">MATCH INTEGRITY SHEET</span>
                <button 
                  onClick={() => setSelectedMatch(null)}
                  className="text-zinc-500 hover:text-[#d4af37] font-bold cursor-pointer text-sm"
                >
                  ESC ✕
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                
                {/* Score Graphic Board */}
                <div className="grid grid-cols-3 items-center text-center py-5 bg-[#0b0c0f] border border-[#2b2518]/45 rounded-lg font-sans">
                  <div className="flex flex-col items-center">
                    <TeamBadge logo={getTeam(selectedMatch.team1Id)?.logo || '🛡️'} tag={getTeam(selectedMatch.team1Id)?.tag || ''} />
                    <span className="text-xs font-bold font-mono tracking-wider text-[#d4af37] block mt-1.5">
                      {getTeam(selectedMatch.team1Id)?.tag || selectedMatch.team1Id}
                    </span>
                    <span className="text-[10px] text-zinc-400 block truncate max-w-[120px]">{getTeam(selectedMatch.team1Id)?.name}</span>
                  </div>
                  
                  <div className="space-y-1">
                    {selectedMatch.isCompleted ? (
                      <div className="text-3xl font-extrabold font-mono text-[#d4af37] tracking-wider drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)]">
                        {selectedMatch.team1Score} - {selectedMatch.team2Score}
                      </div>
                    ) : (
                      <div className="text-xs font-mono uppercase tracking-widest text-[#d4af37] animate-pulse font-extrabold">VS SCHEDULED</div>
                    )}
                    <span className="text-[9px] text-[#b5a374] bg-[#d4af37]/10 px-2.5 py-0.5 rounded-full border border-[#d4af37]/15 font-mono tracking-wider uppercase block w-max mx-auto mt-2">
                      {selectedMatch.stage}
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <TeamBadge logo={getTeam(selectedMatch.team2Id)?.logo || '🛡️'} tag={getTeam(selectedMatch.team2Id)?.tag || ''} />
                    <span className="text-xs font-bold font-mono tracking-wider text-[#d4af37] block mt-1.5">
                      {getTeam(selectedMatch.team2Id)?.tag || selectedMatch.team2Id}
                    </span>
                    <span className="text-[10px] text-zinc-400 block truncate max-w-[120px]">{getTeam(selectedMatch.team2Id)?.name}</span>
                  </div>
                </div>

                {/* Logistics */}
                <div className="space-y-3.5 text-xs text-zinc-400 divide-y divide-zinc-900">
                  <div className="flex justify-between items-center pt-2">
                    <span>Waktu Mulai:</span>
                    <span className="text-zinc-200 font-semibold">{selectedMatch.date} @ {selectedMatch.time} WIB</span>
                  </div>
                  <div className="flex justify-between items-center pt-2.5">
                    <span>Aturan Pertandingan:</span>
                    <span className="text-zinc-200">BO3, Global Ban-Pick PBESI</span>
                  </div>
                  {selectedMatch.isCompleted && selectedMatch.winnerId && (
                    <div className="flex justify-between items-center pt-2.5">
                      <span className="text-zinc-500">Pemenang Pertandingan:</span>
                      <span className="text-emerald-400 font-extrabold uppercase tracking-widest text-xs flex items-center gap-1 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                        🏆 {getTeam(selectedMatch.winnerId)?.name}
                      </span>
                    </div>
                  )}
                  <div className="pt-2.5">
                    <span className="block mb-1 text-zinc-500">Catatan Hakim Garis/Wasit:</span>
                    <p className="bg-[#0b0c0f] p-3 rounded border border-[#2b2518]/45 text-[11px] text-zinc-300 leading-relaxed italic">
                      "{selectedMatch.notes || 'Integritas pertandingan dijamin oleh pengawasan tim IT ANVA. Semua log server tercatat aman.'}"
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2.5">
                  <button 
                    onClick={() => {
                      alert("Tautan live stream 4K akan aktif secara otomatis pada 1 Juli 2026. Stand siaran langsung menggunakan stream latency rendah.");
                    }}
                    className="flex-1 py-2.5 rounded bg-[#d4af37] hover:bg-[#ffe380] font-extrabold font-sans text-xs tracking-widest text-black flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                  >
                    <Play className="h-4 w-4 fill-black" />
                    SIMULASI SIARAN LANGSUNG (4K)
                  </button>
                  <button 
                    onClick={() => setSelectedMatch(null)}
                    className="px-4 py-2.5 rounded bg-[#1c1d24] hover:bg-zinc-800 border border-[#2b2518]/30 font-sans text-xs text-zinc-300 font-medium cursor-pointer transition-colors"
                  >
                    Tutup
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
