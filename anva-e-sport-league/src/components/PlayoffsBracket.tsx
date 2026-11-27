import React, { useState } from 'react';
import { GitFork, Trophy, Swords, Calendar, Clock, Edit3, ShieldAlert, Sparkles } from 'lucide-react';
import { Match, Team } from '../types';

interface PlayoffsBracketProps {
  matches: Match[];
  teams: Team[];
  onUpdateMatchScore?: (matchId: string, team1Score: number, team2Score: number, winnerId: string) => void;
  isAdmin: boolean;
}

export default function PlayoffsBracket({ matches, teams, onUpdateMatchScore, isAdmin }: PlayoffsBracketProps) {
  const [editingMatch, setEditingMatch] = useState<Match | null>(null);
  const [tempScore1, setTempScore1] = useState(0);
  const [tempScore2, setTempScore2] = useState(0);

  // Filter playoff matches
  const qfMatches = matches.filter(m => m.id === 'qf1' || m.id === 'qf2' || m.id === 'qf3' || m.id === 'qf4');
  const sfMatches = matches.filter(m => m.id === 'sf1' || m.id === 'sf2');
  const gfMatch = matches.find(m => m.id === 'gf');

  // Helper to extract team logo, name, tag
  const getTeam = (teamId: string) => {
    const found = teams.find(t => t.id === teamId);
    if (found) {
      return { 
        id: found.id,
        name: found.name, 
        tag: found.tag, 
        logo: found.logo, 
        isPlaceholder: false 
      };
    }
    // Is a placeholder like "Group A #1" or "Winner QF1"
    return { 
      id: '',
      name: teamId, 
      tag: teamId.split(' ')[0] || 'TBD', 
      logo: '✨', 
      isPlaceholder: true 
    };
  };

  const handleNodeClick = (match: Match) => {
    if (!isAdmin || !onUpdateMatchScore) return;
    setEditingMatch(match);
    setTempScore1(match.team1Score || 0);
    setTempScore2(match.team2Score || 0);
  };

  const submitScoreChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMatch || !onUpdateMatchScore) return;

    // Determine winner
    let winnerId = '';
    if (tempScore1 > tempScore2) {
      winnerId = editingMatch.team1Id;
    } else if (tempScore2 > tempScore1) {
      winnerId = editingMatch.team2Id;
    } else {
      alert("⚠️ Skor seri tidak diijinkan dalam fase gugur Playoffs (mesti ada pemenang)!");
      return;
    }

    onUpdateMatchScore(editingMatch.id, tempScore1, tempScore2, winnerId);
    
    // Automatically propagate winners to subsequent rounds if applicable
    // For example, QF1 + QF2 -> SF1, QF3 + QF4 -> SF2, SF1 + SF2 -> GF
    const updatedWinnerName = getTeam(winnerId).name;
    alert(`🏆 SKOR SIMULASI DISIMPAN!\n${getTeam(editingMatch.team1Id).name} vs ${getTeam(editingMatch.team2Id).name} diubah menjadi ${tempScore1}-${tempScore2}.\n${updatedWinnerName} resmi lolos!`);
    
    setEditingMatch(null);
  };

  // Helper to render a bracket nodeCard
  const renderMatchNode = (match: Match) => {
    const team1 = getTeam(match.team1Id);
    const team2 = getTeam(match.team2Id);
    
    const isT1Winner = match.isCompleted && match.winnerId === match.team1Id;
    const isT2Winner = match.isCompleted && match.winnerId === match.team2Id;

    return (
      <div 
        key={match.id}
        onClick={() => handleNodeClick(match)}
        className={`relative bg-neutral-950 border text-white p-4 rounded shadow-2xl transition-all duration-300 ${
          match.isCompleted 
            ? 'border-zinc-800' 
            : 'border-zinc-850 hover:border-cyan-500/50'
        } ${
          isAdmin ? 'cursor-pointer hover:-translate-y-1' : ''
        } select-none`}
      >
        {/* HUD ID Tag */}
        <div className="absolute -top-2.5 left-3 px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded font-mono text-[8px] text-zinc-500 flex items-center gap-1">
          <span className="h-1 w-1 rounded-full bg-cyan-400 animate-pulse"></span>
          <span>{match.id.toUpperCase()} • {match.stage.toUpperCase()}</span>
        </div>

        {/* Date / Time */}
        <div className="flex items-center justify-between text-[8px] font-mono text-zinc-650 mb-3 pt-1">
          <span className="flex items-center gap-1">
            <Calendar className="h-2.5 w-2.5 text-zinc-500" />
            {match.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-2.5 w-2.5 text-zinc-500" />
            {match.time}
          </span>
        </div>

        {/* Team 1 Node */}
        <div className={`flex items-center justify-between p-2 rounded transition-colors ${
          isT1Winner ? 'bg-emerald-950/20 text-emerald-350 border-l border-emerald-500' : 
          match.isCompleted && !isT1Winner ? 'opacity-40' : 'bg-neutral-900/40 border-l border-transparent'
        }`}>
          <div className="flex items-center gap-2">
            <span className="text-sm shrink-0">{team1.logo}</span>
            <div className="leading-tight">
              <p className={`font-mono font-bold text-[11px] truncate ${team1.isPlaceholder ? 'text-[#d4af37]' : 'text-white'}`}>
                {team1.isPlaceholder ? `🛡️ ${team1.name}` : team1.name}
              </p>
              {!team1.isPlaceholder && <span className="text-[9px] text-zinc-550 font-mono font-normal">TAG: {team1.tag}</span>}
            </div>
          </div>
          <span className={`font-sans font-black text-xs px-2 py-0.5 rounded ${
            isT1Winner ? 'bg-emerald-500 text-black font-extrabold' : 'text-zinc-400 font-bold bg-neutral-900'
          }`}>
            {match.isCompleted ? match.team1Score : '-'}
          </span>
        </div>

        {/* VS Separator */}
        <div className="h-px bg-zinc-900/60 my-2 relative">
          <span className="absolute left-1/2 -top-1.5 -translate-x-1/2 bg-neutral-950 text-[7px] text-zinc-700 px-1 uppercase font-mono">VS</span>
        </div>

        {/* Team 2 Node */}
        <div className={`flex items-center justify-between p-2 rounded transition-colors ${
          isT2Winner ? 'bg-emerald-950/20 text-emerald-350 border-l border-emerald-500' : 
          match.isCompleted && !isT2Winner ? 'opacity-40' : 'bg-neutral-900/40 border-l border-transparent'
        }`}>
          <div className="flex items-center gap-2">
            <span className="text-sm shrink-0">{team2.logo}</span>
            <div className="leading-tight">
              <p className={`font-mono font-bold text-[11px] truncate ${team2.isPlaceholder ? 'text-[#d4af37]' : 'text-white'}`}>
                {team2.isPlaceholder ? `🛡️ ${team2.name}` : team2.name}
              </p>
              {!team2.isPlaceholder && <span className="text-[9px] text-zinc-550 font-mono font-normal">TAG: {team2.tag}</span>}
            </div>
          </div>
          <span className={`font-sans font-black text-xs px-2 py-0.5 rounded ${
            isT2Winner ? 'bg-emerald-500 text-black font-extrabold' : 'text-zinc-400 font-bold bg-neutral-900'
          }`}>
            {match.isCompleted ? match.team2Score : '-'}
          </span>
        </div>

        {/* Additional Help Notes for Hover */}
        {isAdmin && (
          <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-900 text-[8px] font-mono text-cyan-400 px-1 uppercase rounded border border-cyan-500/20">
            Click to Edit
          </div>
        )}

        {/* Completed Indicator Tag */}
        {match.isCompleted && (
          <div className="absolute -bottom-2 right-3 font-mono text-[7px] bg-zinc-900 border border-emerald-900 text-emerald-400 px-1.5 rounded uppercase">
            ✓ APPROVED STATUS
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="bg-zinc-950 min-h-screen text-white py-8 px-4 border-t border-zinc-900 font-mono">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* HEADER INFORMATION HUD */}
        <div className="relative border border-zinc-800 bg-neutral-950 p-6 rounded overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-2 text-[9px] text-[#ffd54f] border-l border-b border-zinc-800 tracking-wider">
            [ ZONE: UPPER_DECK_BRACKETS ]
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-950/40 border border-[#d4af37]/60 bg-gradient-to-t from-zinc-950 to-neutral-900 rounded">
              <GitFork className="h-8 w-8 text-[#d4af37] animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] tracking-widest text-[#d4af37] uppercase font-bold">[ STRUKTUR BRACKET & PLAYOFFS ELIMINASI ]</p>
              <h2 className="text-2xl font-bold tracking-tight uppercase font-mono mt-1">
                Bagan Fase Gugur (Tournament Bracket)
              </h2>
              <p className="text-zinc-500 text-xs mt-1">
                Menyuguhkan peta pertempuran murni 32 tim yang memperebutkan peringkat Top 8 untuk bertanding satu sama lain di Quarter Finals, Semi Finals, sampai pertarungan akbar Grand Final.
              </p>
            </div>
          </div>
        </div>

        {/* QUICK ADMIN INSTRUCTION */}
        {isAdmin ? (
          <div className="p-4 bg-cyan-950/15 border border-cyan-800/40 rounded flex items-center justify-between text-xs font-sans text-cyan-300">
            <div className="flex items-center gap-3">
              <Edit3 className="h-5 w-5 text-cyan-400 shrink-0" />
              <p>
                <strong className="font-mono text-white">[MODE EDITOR AKTIF]:</strong> Klik salah satu kotak match di bawah untuk memasukkan nominal skor & menentukan pemenang secara instan! Bagan akan melakukan render otomatis.
              </p>
            </div>
          </div>
        ) : (
          <div className="p-4 bg-zinc-900/40 border border-zinc-850/60 rounded flex items-center gap-3 text-xs font-sans text-zinc-400">
            <Trophy className="h-5 w-5 text-[#d4af37] shrink-0" />
            <p>
              Sistem Bracket diperbarui secara live oleh panitia ANVA setelah pertandingan Group Stage berakhir. Administrator memiliki wewenang mengesahkan skor langsung di dashboard.
            </p>
          </div>
        )}

        {/* MAIN VISUAL BRACKET TREE */}
        <div className="relative overflow-x-auto pb-8 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-x-12 min-w-[900px] py-4 px-1">
            
            {/* ROUND 1: QUARTER FINALS */}
            <div className="space-y-12">
              <div className="border-b border-zinc-900 pb-2 text-center">
                <span className="text-[9px] text-zinc-650 block uppercase tracking-widest">ROUND 1</span>
                <span className="font-bold text-xs uppercase text-zinc-400 tracking-wide">QUARTER FINALS (BO5)</span>
              </div>
              <div className="space-y-10 flex flex-col justify-around h-full">
                {qfMatches.map(m => renderMatchNode(m))}
              </div>
            </div>

            {/* ROUND 2: SEMI FINALS */}
            <div className="space-y-12">
              <div className="border-b border-zinc-900 pb-2 text-center">
                <span className="text-[9px] text-[#ffd54f] block uppercase tracking-widest animate-pulse">📢 ROUND 2</span>
                <span className="font-bold text-xs uppercase text-zinc-300 tracking-wide">SEMI FINALS (BO5)</span>
              </div>
              <div className="space-y-10 flex flex-col justify-around h-full py-12">
                {sfMatches.map(m => renderMatchNode(m))}
              </div>
            </div>

            {/* ROUND 3: GRAND FINAL */}
            <div className="space-y-12">
              <div className="border-b border-zinc-900 pb-2 text-center">
                <span className="text-[9px] text-[#d4af37] block uppercase tracking-widest font-black">⭐ ULTIMATE SHIELD</span>
                <span className="font-bold text-xs uppercase text-[#d4af37] tracking-wider font-extrabold">GRAND FINAL (BO7)</span>
              </div>
              <div className="flex flex-col justify-center h-full py-24">
                {gfMatch ? (
                  <div className="relative group">
                    {/* Golden glow pulse around Grand Final */}
                    <div className="absolute inset-x-0 inset-y-0 bg-[#d4af37]/5 rounded-lg blur-lg group-hover:bg-[#d4af37]/10 transition-all pointer-events-none"></div>
                    {renderMatchNode(gfMatch)}

                    {gfMatch.isCompleted && gfMatch.winnerId && (
                      <div className="mt-6 p-4 rounded border border-[#d4af37] bg-gradient-to-r from-[#d4af37]/10 to-yellow-950/20 text-center space-y-2 animate-fadeIn relative">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-[8px] px-2 py-0.5 rounded uppercase font-black tracking-widest">
                          GRAND CHAMPION
                        </div>
                        <span className="text-2xl block">🏆</span>
                        <h5 className="font-black text-sm uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-250 via-[#d4af37] to-yellow-600">
                          {getTeam(gfMatch.winnerId).name}
                        </h5>
                        <p className="text-[10px] text-zinc-400">
                          Sanksi & Mahkota Supremasi Resmi ANVA League Season 1 - HoK 2026.
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-center text-zinc-650 italic">Data Finalists Tidak Ada</p>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* MODAL SCORE UPDATER */}
        {editingMatch && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-neutral-950 border border-zinc-800 p-6 rounded-md w-full max-w-md space-y-6 relative animate-scaleIn">
              <button 
                onClick={() => setEditingMatch(null)}
                className="absolute top-4 right-4 text-zinc-600 hover:text-white cursor-pointer"
              >
                ✕ Close
              </button>

              <div className="border-b border-zinc-900 pb-2">
                <span className="text-[9px] text-cyan-400 block uppercase tracking-widest">[ COVENANT JUDICIAL DECISION ]</span>
                <h4 className="font-bold text-sm text-white uppercase mt-0.5">Edit Skor Playoff & Otorisasi Lolos</h4>
              </div>

              <form onSubmit={submitScoreChange} className="space-y-4">
                <div className="space-y-3.5">
                  {/* Team 1 Row */}
                  <div className="flex items-center justify-between gap-4 font-mono">
                    <span className="text-zinc-300 text-xs truncate max-w-[200px]">
                      {getTeam(editingMatch.team1Id).logo} {getTeam(editingMatch.team1Id).name}
                    </span>
                    <input 
                      type="number" 
                      min="0" 
                      max="4"
                      required
                      value={tempScore1}
                      onChange={(e) => setTempScore1(parseInt(e.target.value) || 0)}
                      className="w-16 bg-zinc-900 border border-zinc-800 rounded p-1.5 text-center text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  {/* Team 2 Row */}
                  <div className="flex items-center justify-between gap-4 font-mono">
                    <span className="text-zinc-300 text-xs truncate max-w-[200px]">
                      {getTeam(editingMatch.team2Id).logo} {getTeam(editingMatch.team2Id).name}
                    </span>
                    <input 
                      type="number" 
                      min="0" 
                      max="4"
                      required
                      value={tempScore2}
                      onChange={(e) => setTempScore2(parseInt(e.target.value) || 0)}
                      className="w-16 bg-zinc-900 border border-zinc-800 rounded p-1.5 text-center text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="p-3.5 bg-neutral-900 border border-zinc-900 rounded font-sans text-[10px] text-zinc-500">
                  ⚠️ <strong className="font-mono text-zinc-400">Penting:</strong> Mengetuk tombol simpan skor akan secara otomatis menetapkan bendera kelulusan (*completed status*) dan memperbarui pemenang bagan agar maju ke pertandingan playoff berikutnya.
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 text-black font-sans font-black uppercase text-xs rounded cursor-pointer transition-colors"
                >
                  Sahkan & Terbitkan Pemenang
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
