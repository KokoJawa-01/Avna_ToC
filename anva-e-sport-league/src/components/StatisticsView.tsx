import React, { useState } from 'react';
import { Team, Player } from '../types';
import { Award, Zap, Crosshair, Shield, TrendingUp, Search, SlidersHorizontal, BarChart2 } from 'lucide-react';

interface StatisticsViewProps {
  teams: Team[];
  players: Player[];
  onSelectTeam?: (teamId: string) => void;
}

export default function StatisticsView({ teams, players, onSelectTeam }: StatisticsViewProps) {
  const [activeRoleFilter, setActiveRoleFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'kills' | 'mvps' | 'rating' | 'assists'>('mvps');

  // Helper: Find team for a player
  const getPlayerTeam = (teamId: string) => teams.find(t => t.id === teamId);

  // Filter and sort players based on active operators
  const filteredPlayers = players
    .filter(p => {
      const matchesRole = activeRoleFilter === 'All' || p.role === activeRoleFilter;
      const matchesSearch = p.nickname.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRole && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'mvps') {
        if (b.mvps !== a.mvps) return b.mvps - a.mvps;
        return b.rating - a.rating;
      }
      if (sortBy === 'kills') {
        return b.kills - a.kills;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'assists') {
        return b.assists - a.assists;
      }
      return 0;
    });

  // Calculate MVP analytics
  const totalMvpsAwarded = players.reduce((sum, p) => sum + p.mvps, 0);
  const highestSingleMvps = Math.max(...players.map(p => p.mvps), 1);
  const mvpLeader = players.reduce((top, p) => p.mvps > top.mvps ? p : top, players[0]);

  return (
    <section className="bg-zinc-950 min-h-screen text-white py-8 px-4 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* HQ BROADCAST TELEMETRY HEAD */}
        <div className="relative border border-zinc-800 bg-neutral-950 p-6 rounded overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-2 font-mono text-[9px] text-cyan-400 border-l border-b border-zinc-800 tracking-wider">
            [ HUD SECTION: CORE_STANDARDS // STATS ]
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-950/40 border border-cyan-500 bg-gradient-to-t from-zinc-950 to-neutral-900 rounded">
              <Award className="h-8 w-8 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <p className="text-xs font-mono tracking-widest text-cyan-400 uppercase">[ AUTOMATED PER-PLAYER TELEMETRY ]</p>
              <h2 className="text-2xl font-bold tracking-tight uppercase font-mono mt-0.5">
                Statistik & MVP Tracking Leaderboards
              </h2>
              <p className="text-zinc-500 text-xs mt-1">
                Kalkulasi otomatis indeks performa rating roster, jumlah asis, total bunuh (kills), dan medali MVP terbanyak liga utama.
              </p>
            </div>
          </div>
        </div>

        {/* TOP ANALYTICS OVERVIEW CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
          
          {/* Card 1: MVP King */}
          <div className="bg-neutral-950 border border-zinc-850 p-5 rounded relative overflow-hidden flex items-center justify-between shadow-lg">
            <div className="space-y-1.5 z-10">
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest">[ TIMELINE LEAD MVP ]</p>
              <h4 className="text-base font-bold text-cyan-300 font-sans">
                {mvpLeader ? mvpLeader.nickname : "AWAITING FIXTURES"}
              </h4>
              <p className="text-[11px] text-zinc-400">
                Team: {mvpLeader ? getPlayerTeam(mvpLeader.teamId)?.name : 'N/A'}
              </p>
              <div className="pt-2 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-cyan-950 text-cyan-400 border border-cyan-900/50 rounded font-bold">
                  {mvpLeader ? mvpLeader.mvps : 0} MVP MEDALS
                </span>
                <span className="text-zinc-500">Rating {mvpLeader ? mvpLeader.rating : 0}</span>
              </div>
            </div>
            <div className="absolute right-3 opacity-15 rotate-12">
              <Zap className="h-20 w-20 text-yellow-500" />
            </div>
          </div>

          {/* Card 2: Combined Telemetry */}
          <div className="bg-neutral-950 border border-zinc-850 p-5 rounded relative overflow-hidden flex items-center justify-between shadow-lg">
            <div className="space-y-1.5 z-10">
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest">[ GLOBAL INDEPENDENT METRICS ]</p>
              <h4 className="text-base font-bold text-cyan-300 font-sans">Total Esports Telemetry</h4>
              <p className="text-[11px] text-zinc-400">Rata-rata Combat Rating Roster:</p>
              <div className="pt-2 flex items-center gap-3">
                <span className="text-lg font-bold text-white font-sans">
                  {(players.reduce((sum, p) => sum + p.rating, 0) / Math.max(players.length, 1)).toFixed(1)} / 9.9
                </span>
                <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">
                  <TrendingUp className="h-3 w-3" />
                  STABLE INDICES
                </span>
              </div>
            </div>
            <div className="absolute right-3 opacity-15 rotate-12">
              <Crosshair className="h-20 w-20 text-cyan-400" />
            </div>
          </div>

          {/* Card 3: Role Mastery */}
          <div className="bg-neutral-950 border border-zinc-850 p-5 rounded relative overflow-hidden flex items-center justify-between shadow-lg">
            <div className="space-y-1.5 z-10">
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest">[ ROSTER ROTATION MATRIX ]</p>
              <h4 className="text-base font-bold text-cyan-300 font-sans">Roster Composition</h4>
              <p className="text-[11px] text-zinc-400">Rasio sebaran berdasarkan draf PBESI:</p>
              <div className="pt-2 text-[10px] text-zinc-400 grid grid-cols-2 gap-x-4 gap-y-0.5 font-sans">
                <p>🔫 Junglers: {players.filter(p => p.role === 'Jungler').length}</p>
                <p>🛡️ Clash Lane: {players.filter(p => p.role === 'Clash Lane').length}</p>
                <p>⚡ Mid Lane: {players.filter(p => p.role === 'Mid Lane').length}</p>
                <p>👑 Roamers: {players.filter(p => p.role === 'Roamer').length}</p>
              </div>
            </div>
            <div className="absolute right-3 opacity-15 rotate-12">
              <Shield className="h-20 w-20 text-red-500" />
            </div>
          </div>

        </div>

        {/* INTERACTIVE BOARD CONTROLS */}
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 bg-neutral-950 p-4 border border-zinc-850 rounded font-mono text-xs shadow-lg">
          
          {/* Active Roles filter */}
          <div className="flex flex-wrap gap-1">
            {['All', 'Jungler', 'Clash Lane', 'Mid Lane', 'Farm Lane', 'Roamer', 'Coach'].map(role => (
              <button
                key={role}
                onClick={() => setActiveRoleFilter(role)}
                className={`px-3 py-1.5 font-medium rounded transition-colors cursor-pointer ${
                  activeRoleFilter === role 
                    ? 'bg-cyan-500 text-black font-bold' 
                    : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
                }`}
              >
                {role === 'All' ? 'ALL ROLES' : role.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Active Sort Selector */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex bg-zinc-900 border border-zinc-800 p-0.5 rounded gap-0.5">
              {[
                { id: 'mvps', label: '[ MEDAL MVP ]' },
                { id: 'kills', label: '[ KILLS ]' },
                { id: 'rating', label: '[ RATING ]' },
                { id: 'assists', label: '[ ASSISTS ]' },
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setSortBy(opt.id as any)}
                  className={`px-2 py-1 text-[10px] rounded cursor-pointer ${
                    sortBy === opt.id 
                      ? 'bg-neutral-950 text-cyan-400 border border-cyan-900 font-bold' 
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Quick search input */}
            <div className="relative">
              <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-zinc-500" />
              <input
                type="text"
                placeholder="Cari nama roster..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-neutral-900/80 border border-zinc-800 text-[11px] pl-8 pr-3 py-1.5 rounded focus:outline-none focus:border-cyan-500 text-white w-48 placeholder:text-zinc-650"
              />
            </div>
          </div>

        </div>

        {/* PRIMARY TELEMETRY GRID LEADERBOARD */}
        <div className="bg-neutral-950 border border-zinc-800 rounded overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-300 font-mono">
              <thead className="bg-neutral-900 border-b border-zinc-805 text-zinc-400 uppercase text-[9px] tracking-widest">
                <tr>
                  <th className="py-3 px-4 text-center w-12">RK</th>
                  <th className="py-3 px-4">ROSTER ATHLETE</th>
                  <th className="py-3 px-4">ESPORT DIVISION / TEAM</th>
                  <th className="py-3 px-4">TACTICAL ROLE</th>
                  <th className="py-3 px-4 text-center">KLLS</th>
                  <th className="py-3 px-4 text-center">DEATHS</th>
                  <th className="py-3 px-4 text-center">ASSTS</th>
                  <th className="py-3 px-4 text-center">KDA RATIO</th>
                  <th className="py-3 px-4 text-center font-bold text-yellow-400">MVP AWARDS</th>
                  <th className="py-3 px-4 text-center font-bold text-cyan-400">COMBAT RATING</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 text-xs">
                {filteredPlayers.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-10 text-center text-zinc-600 block bg-neutral-950 font-mono">
                      [ SEARCH UNRESOLVED: TELEMETRY NOT COUPLING ANY RECORDS ]
                    </td>
                  </tr>
                ) : (
                  filteredPlayers.map((player, idx) => {
                    const rank = idx + 1;
                    const team = getPlayerTeam(player.teamId);
                    const kda = player.deaths > 0 ? ((player.kills + player.assists) / player.deaths).toFixed(1) : (player.kills + player.assists).toFixed(1);

                    return (
                      <tr 
                        key={player.id} 
                        className={`hover:bg-zinc-900/50 transition-colors group ${
                          rank === 1 ? 'bg-yellow-950/5' : rank === 2 ? 'bg-cyan-950/5' : ''
                        }`}
                      >
                        <td className="py-3.5 px-4 text-center font-bold">
                          <span className={`inline-flex items-center justify-center h-5 w-5 rounded text-[10px] ${
                            rank === 1 ? 'bg-amber-400/20 text-amber-350 border border-amber-400/30 font-bold' :
                            rank === 2 ? 'bg-zinc-350/20 text-zinc-200 border border-zinc-350/30' :
                            rank === 3 ? 'bg-amber-800/10 text-amber-600 border border-amber-850/30' :
                            'bg-zinc-900/50 text-zinc-550'
                          }`}>
                            {rank}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-sans">
                          <div>
                            <span className="font-bold text-white block text-sm group-hover:text-cyan-400 transition-colors">{player.nickname}</span>
                            <span className="text-[10px] text-zinc-500 font-mono uppercase">{player.name}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => onSelectTeam && onSelectTeam(player.teamId)}
                            className="flex items-center gap-2 hover:underline cursor-pointer text-left"
                          >
                            <span className="text-base">{team?.logo}</span>
                            <div>
                              <span className="font-bold text-zinc-300">[{team?.tag}]</span>
                              <span className="text-zinc-500 block text-[10px] font-sans">{team?.name}</span>
                            </div>
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                          {player.role}
                        </td>
                        <td className="py-3.5 px-4 text-center text-zinc-300">{player.kills}</td>
                        <td className="py-3.5 px-4 text-center text-zinc-500">{player.deaths}</td>
                        <td className="py-3.5 px-4 text-center text-zinc-300">{player.assists}</td>
                        <td className="py-3.5 px-4 text-center font-bold text-zinc-400 bg-neutral-900/20">
                          {kda}
                        </td>
                        <td className="py-3.5 px-4 text-center font-bold text-amber-400">
                          <div className="flex items-center justify-center gap-1">
                            <span>⭐</span>
                            <span className="text-sm">{player.mvps}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-center font-bold text-sm text-cyan-400 bg-cyan-950/5">
                          {player.rating}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* TACTICAL GLOSSARY INFO */}
        <div className="bg-neutral-950 border border-zinc-800 p-5 rounded font-mono text-xs text-zinc-450 leading-relaxed shadow-lg">
          <h4 className="text-cyan-400 font-bold uppercase tracking-widest text-[10px] mb-2 flex items-center gap-2">
            <BarChart2 className="h-4 w-4 text-cyan-400 animate-pulse" />
            STANDAL TACTICAL COMBAT RATING FORMULA [MEMBER BOARD PBESI]
          </h4>
          <p>
            Combat rating dihitung secara real-time berdasarkan rumus bobot terintegrasi: <code className="text-zinc-200">Kills * 1.5 + Assists * 1.0 - Deaths * 0.8 + Match_Winning_Points * 0.5</code>. Telemetry ini dioperasikan sepenuhnya oleh stats panel di operator desk untuk menguji keabsahan atlet berhak menerima piala MVP utama di Gala penutupan 14 Juli 2026.
          </p>
        </div>

      </div>
    </section>
  );
}
