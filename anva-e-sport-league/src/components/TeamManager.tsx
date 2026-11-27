import React, { useState } from 'react';
import { Team, Player, Registration, Match } from '../types';
import ContractSigningOverlay from './ContractSigningOverlay';
import PlayerKdaChart from './PlayerKdaChart';
import { 
  Search, UserCheck, ShieldAlert, Sparkles, Send, Users, 
  Shield, Award, Eye, Heart, Swords, Plus, Trash2, Edit2, 
  Check, X, Trophy, Calendar, Clock, Sparkle, ArrowRight, RefreshCw, Zap, TrendingUp
} from 'lucide-react';

interface TeamManagerProps {
  teams: Team[];
  onAddCustomTeam: (newTeam: Team) => void;
  onUpdateTeams?: (newTeams: Team[]) => void;
  registrations: Registration[];
  onAddRegistration: (reg: Registration) => void;
  onUpdateRegistrations?: (newRegs: Registration[]) => void;
  players: Player[];
  onUpdatePlayers?: (newPlayers: Player[]) => void;
  isAdmin: boolean;
  matches: Match[];
}

const getPlayerKdaHistory = (player: Player, matches: Match[], teams: Team[]) => {
  const avgKda = (player.kills + player.assists) / Math.max(1, player.deaths);
  const teamMatches = matches.filter(m => m.isCompleted && (m.team1Id === player.teamId || m.team2Id === player.teamId));
  const points: { label: string; kda: number; date: string }[] = [];
  
  if (teamMatches.length === 0) {
    const mockOpponents = ['EVOS', 'RRQ', 'ONIC', 'BTR', 'AE'];
    for (let i = 1; i <= 5; i++) {
       const charCodeSum = player.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + i;
       const variation = ((charCodeSum % 10) - 5) / 10; // -0.5 to +0.4
       const kda = Math.max(0.5, parseFloat((avgKda + variation * avgKda).toFixed(2)));
       points.push({
         label: `Scr ${mockOpponents[i-1] || 'TBD'}`,
         kda: kda,
         date: `Scrim ${i}`
       });
    }
  } else {
    teamMatches.forEach((match, index) => {
      const opponentId = match.team1Id === player.teamId ? match.team2Id : match.team1Id;
      const opponentTeam = teams.find(t => t.id === opponentId);
      const label = `vs ${opponentTeam ? opponentTeam.tag : 'TBD'}`;
      
      const charCodeSum = player.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + index;
      const variation = ((charCodeSum % 12) - 6) / 10; // -0.6 to +0.5
      const kda = Math.max(0.5, parseFloat((avgKda + variation * avgKda).toFixed(2)));
      points.push({
        label: label,
        kda: kda,
        date: match.date
      });
    });
  }
  return points;
};

export default function TeamManager({ 
  teams, 
  onAddCustomTeam, 
  onUpdateTeams,
  registrations, 
  onAddRegistration, 
  onUpdateRegistrations,
  players,
  onUpdatePlayers,
  isAdmin,
  matches 
}: TeamManagerProps) {
  const [selectedGroup, setSelectedGroup] = useState<'A' | 'B' | 'C' | 'D' | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'rosters' | 'register'>('rosters');
  
  // Expandable Team Detail panel state
  const [expandedTeamId, setExpandedTeamId] = useState<string | null>(null);
  const [expandedPlayerId, setExpandedPlayerId] = useState<string | null>(null);
  const [detailsActiveTab, setDetailsActiveTab] = useState<'roster' | 'history'>('roster');

  // Interactive Form States (Registration)
  const [regTeamName, setRegTeamName] = useState('');
  const [regTeamTag, setRegTeamTag] = useState('');
  const [regCaptainName, setRegCaptainName] = useState('');
  const [regCaptainNick, setRegCaptainNick] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regDiscord, setRegDiscord] = useState('');
  const [p2Nickname, setP2Nickname] = useState('');
  const [p3Nickname, setP3Nickname] = useState('');
  const [p4Nickname, setP4Nickname] = useState('');
  const [p5Nickname, setP5Nickname] = useState('');
  const [formSuccessMessage, setFormSuccessMessage] = useState('');
  const [selectedRegForSigning, setSelectedRegForSigning] = useState<Registration | null>(null);

  // Admin player edits state
  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null);
  const [editNick, setEditNick] = useState('');
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState<'Clash Lane' | 'Farm Lane' | 'Mid Lane' | 'Jungler' | 'Roamer' | 'Coach' | 'Substitute'>('Jungler');
  const [editKills, setEditKills] = useState(0);
  const [editDeaths, setEditDeaths] = useState(0);
  const [editAssists, setEditAssists] = useState(0);
  const [editMvps, setEditMvps] = useState(0);
  const [editRating, setEditRating] = useState(6.0);

  // Admin new player state
  const [newPlayNick, setNewPlayNick] = useState('');
  const [newPlayName, setNewPlayName] = useState('');
  const [newPlayRole, setNewPlayRole] = useState<'Clash Lane' | 'Farm Lane' | 'Mid Lane' | 'Jungler' | 'Roamer' | 'Coach' | 'Substitute'>('Jungler');

  // Handle registration submission
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regTeamName || !regTeamTag || !regCaptainName || !regCaptainNick || !regEmail || !regPhone) {
      alert("Mohon lengkapi seluruh kolom wajib yang bertanda bintang (*).");
      return;
    }
    const newReg: Registration = {
      id: `reg-${Date.now()}`,
      teamName: regTeamName,
      teamTag: regTeamTag.toUpperCase(),
      email: regEmail,
      phone: regPhone,
      captainName: regCaptainName,
      captainNickname: regCaptainNick,
      players: [regCaptainNick, p2Nickname || 'Jungler_Guest', p3Nickname || 'Mid_Guest', p4Nickname || 'Clash_Guest', p5Nickname || 'Roamer_Guest'],
      discordId: regDiscord || '@guest_user',
      approved: false,
      registeredAt: new Date().toLocaleDateString('id-ID')
    };

    onAddRegistration(newReg);

    // Clear form
    setRegTeamName('');
    setRegTeamTag('');
    setRegCaptainName('');
    setRegCaptainNick('');
    setRegEmail('');
    setRegPhone('');
    setRegDiscord('');
    setP2Nickname('');
    setP3Nickname('');
    setP4Nickname('');
    setP5Nickname('');

    setSelectedRegForSigning(newReg);

    setFormSuccessMessage("🎉 Registrasi tim Anda berhasil dikirim! Panitia ANVA League akan segera menghubungi nomor WhatsApp Anda untuk proses verifikasi. Cek status pendaftaran Anda secara berkala di 'HQ Control' jika disetujui.");
    
    setTimeout(() => {
      setFormSuccessMessage('');
    }, 9000);
  };

  // Filter teams list
  const filteredTeams = teams.filter(t => {
    const matchesGroup = selectedGroup === 'All' || t.group === selectedGroup;
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  // Expand panel action handler
  const handleToggleExpandTeam = (teamId: string) => {
    if (expandedTeamId === teamId) {
      setExpandedTeamId(null);
    } else {
      setExpandedTeamId(teamId);
      // Reset edit modes
      setEditingPlayerId(null);
      // Clear forms
      setNewPlayNick('');
      setNewPlayName('');
      setNewPlayRole('Jungler');
    }
  };

  // Admin Approve & Promote Registration
  const handleApproveAndPromote = (reg: Registration) => {
    if (!onUpdateTeams || !onUpdateRegistrations || !onUpdatePlayers) return;

    // Create team
    const groupId = (['A', 'B', 'C', 'D'] as const)[Math.floor(Math.random() * 4)];
    const emojiLogo = (['🐉', '🐯', '🦅', '🦁', '⚔️', '🛡️', '⚡', '🦉', '❄️', '🔥'] as const)[Math.floor(Math.random() * 10)];
    
    const newTeamObj: Team = {
      id: `team-promoted-${Date.now()}`,
      name: reg.teamName,
      tag: reg.teamTag,
      logo: emojiLogo,
      group: groupId,
      played: 0,
      wins: 0,
      losses: 0,
      points: 0,
      roundsWon: 0,
      roundsLost: 0,
      bio: `Organisasi esports kancah nasional bentukan ${reg.captainNickname}, dipromosikan langsung oleh administrator ANVA League.`,
      isCustom: true
    };

    // Create 5 players
    const rolesList: ('Jungler' | 'Mid Lane' | 'Farm Lane' | 'Clash Lane' | 'Roamer')[] = [
      'Jungler', 'Mid Lane', 'Farm Lane', 'Clash Lane', 'Roamer'
    ];
    const newPlayersList: Player[] = reg.players.map((nick, idx) => ({
      id: `player-promoted-${Date.now()}-${idx}`,
      teamId: newTeamObj.id,
      name: idx === 0 ? reg.captainName : `Atlet Roster ${idx + 1}`,
      nickname: nick,
      role: rolesList[idx] || 'Clash Lane',
      kills: Math.floor(Math.random() * 15) + 1,
      deaths: Math.floor(Math.random() * 10) + 1,
      assists: Math.floor(Math.random() * 20) + 1,
      mvps: Math.random() > 0.7 ? Math.floor(Math.random() * 3) : 0,
      rating: parseFloat((5.5 + Math.random() * 4).toFixed(1))
    }));

    // Trigger state changes
    onAddCustomTeam(newTeamObj);
    onUpdatePlayers([...players, ...newPlayersList]);
    onUpdateRegistrations(registrations.map(r => r.id === reg.id ? { ...r, approved: true } : r));

    alert(`🏆 TIM DISETUJUI & DIPROMOSIKAN DI GRUP ${groupId}!\nTim ${newTeamObj.name} ([${newTeamObj.tag}]) resmi didaftarkan bersama 5 roster atlet ke dalam pangkalan data ANVA League.`);
  };

  // Save Player Stats change
  const handleSaveStats = (playerId: string) => {
    if (!onUpdatePlayers) return;
    onUpdatePlayers(players.map(p => {
      if (p.id === playerId) {
        return {
          ...p,
          nickname: editNick,
          name: editName,
          role: editRole,
          kills: editKills,
          deaths: editDeaths,
          assists: editAssists,
          mvps: editMvps,
          rating: editRating
        };
      }
      return p;
    }));
    setEditingPlayerId(null);
  };

  // Add new player to expanded team
  const handleAddPlayerToTeam = (teamId: string) => {
    if (!onUpdatePlayers || !newPlayNick || !newPlayName) {
      alert("Lengkapi info atlet baru (nickname dan nama asli) terlebih dahulu.");
      return;
    }
    const newP: Player = {
      id: `player-manual-${Date.now()}`,
      teamId: teamId,
      name: newPlayName,
      nickname: newPlayNick,
      role: newPlayRole,
      kills: 0,
      deaths: 0,
      assists: 0,
      mvps: 0,
      rating: 6.0
    };
    onUpdatePlayers([...players, newP]);
    setNewPlayNick('');
    setNewPlayName('');
    alert(`⚡ Atlet baru "${newPlayNick}" berhasil didaftarkan ke roster tim.`);
  };

  // Remove player from team
  const handleRemovePlayer = (playerId: string) => {
    if (!onUpdatePlayers) return;
    if (confirm("Apakah Anda yakin ingin mengeluarkan atlet ini dari pendaftaran tim resmi?")) {
      onUpdatePlayers(players.filter(p => p.id !== playerId));
    }
  };

  return (
    <section className="bg-zinc-950 min-h-screen text-white py-8 px-4 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* INTERACTIVE ACCESS ROLE HEADER BAR */}
        <div className="p-4 bg-neutral-950 border border-zinc-800 rounded-lg flex flex-col md:flex-row items-center justify-between gap-4 font-mono shadow-md">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3.5 w-3.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isAdmin ? 'bg-red-400' : 'bg-cyan-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${isAdmin ? 'bg-red-500' : 'bg-cyan-500'}`}></span>
            </span>
            <div>
              <p className="text-[9px] text-zinc-550 uppercase tracking-widest leading-none">OTENTIKASI DATABASE ANVA</p>
              <h4 className="font-bold text-xs uppercase mt-1 flex items-center gap-2">
                {isAdmin ? (
                  <>
                    <Shield className="h-4 w-4 text-red-500" />
                    ADMINISTRATOR SECURE CONSOLE (OTEM: PRIVILEGED)
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4 text-cyan-400" />
                    LIGA SPECTATOR VIEW PORTAL (READ-ONLY)
                  </>
                )}
              </h4>
            </div>
          </div>
          <div className="text-xs text-zinc-450 text-right">
            {isAdmin ? (
              <span className="text-red-400 font-black bg-red-950/20 px-3 py-1 rounded border border-red-900/50 text-[10px] tracking-wide">
                🔴 OPERATOR MODIFICATION ENABLED
              </span>
            ) : (
              <span className="text-cyan-400 font-bold bg-cyan-950/20 px-3 py-1 rounded border border-cyan-900/40 text-[10px] tracking-wide">
                🟢 DISKRESI INDEKS PUBLIK
              </span>
            )}
          </div>
        </div>

        {/* Tab Toggle Navigation: Viewer vs Register */}
        <div className="flex border-b border-zinc-850">
          <button
            onClick={() => setActiveSubTab('rosters')}
            className={`px-5 py-3 font-mono text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeSubTab === 'rosters'
                ? 'border-cyan-400 text-cyan-400 font-bold bg-zinc-950'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            📋 DATABASE TIM & PEMAIN (32 TIM)
          </button>
          <button
            onClick={() => setActiveSubTab('register')}
            className={`px-5 py-3 font-mono text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeSubTab === 'register'
                ? 'border-cyan-400 text-cyan-400 font-bold bg-zinc-950'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            🎟️ PORTAL PENDAFTARAN TIM BARU
          </button>
        </div>

        {activeSubTab === 'rosters' ? (
          <>
            {/* Control Panel: Filters & Search */}
            <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-neutral-950 p-4 border border-zinc-800 rounded font-mono">
              {/* Group Tabs */}
              <div className="flex flex-wrap gap-1">
                {(['All', 'A', 'B', 'C', 'D'] as const).map(g => (
                  <button
                    key={g}
                    onClick={() => setSelectedGroup(g)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded cursor-pointer transition-colors ${
                      selectedGroup === g
                        ? 'bg-cyan-500 text-black font-bold'
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {g === 'All' ? 'ALL GROUPS' : `GROUP ${g}`}
                  </button>
                ))}
              </div>

              {/* Search input bar */}
              <div className="relative max-w-sm w-full">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Cari tim atau tag (contoh: ANV)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-900/60 border border-zinc-800 rounded pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-cyan-500 text-white font-mono placeholder:text-zinc-650"
                />
              </div>
            </div>

            {/* EXPANDED TEAM DETAILS PANEL (DYNAMICALLY MOUNTED DIRECTLY IN THE FLOW) */}
            {expandedTeamId && (() => {
              const team = teams.find(t => t.id === expandedTeamId);
              if (!team) return null;
              
              // Filter player roster for this team
              const filteredPlayers = players.filter(p => p.teamId === team.id);

              // Gather history matches played by this team
              const matchHistory = matches.filter(m => m.team1Id === team.id || m.team2Id === team.id);

              return (
                <div className="bg-neutral-950 border-2 border-cyan-500/30 rounded-lg p-6 space-y-6 relative overflow-hidden shadow-2xl animate-fadeIn">
                  {/* Decorative glowing backbars */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-amber-500"></div>
                  
                  {/* Panel Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-850 pb-4">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl bg-zinc-900 p-3 rounded-md border border-zinc-800">{team.logo}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-mono font-black text-white text-lg uppercase tracking-wide">
                            [{team.tag}] {team.name}
                          </h3>
                          <span className="px-2 py-0.5 bg-cyan-950 border border-cyan-800 text-cyan-400 text-[9px] rounded uppercase font-bold font-mono">
                            Grup {team.group}
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-400 font-mono mt-1 italic font-sans max-w-2xl">
                          "{team.bio || 'Organisasi terakreditasi berlaga di kancah profesional Honor of Kings National Championship.'}"
                        </p>
                      </div>
                    </div>
                    
                    {/* Switcher Tab & Close */}
                    <div className="flex items-center gap-2 font-mono shrink-0">
                      <button
                        onClick={() => setDetailsActiveTab('roster')}
                        className={`px-3 py-1 text-[10px] font-bold rounded uppercase tracking-wider ${
                          detailsActiveTab === 'roster' ? 'bg-cyan-500 text-black' : 'bg-zinc-900 text-zinc-400 hover:text-white'
                        }`}
                      >
                        👥 Player stats (KDA Ratio)
                      </button>
                      <button
                        onClick={() => setDetailsActiveTab('history')}
                        className={`px-3 py-1 text-[10px] font-bold rounded uppercase tracking-wider ${
                          detailsActiveTab === 'history' ? 'bg-cyan-500 text-black' : 'bg-zinc-900 text-zinc-400 hover:text-white'
                        }`}
                      >
                        📜 Match History
                      </button>
                      <button
                        onClick={() => setExpandedTeamId(null)}
                        className="p-1 px-2.5 bg-zinc-900 hover:bg-neutral-900 border border-zinc-800 rounded font-bold text-xs text-zinc-400 hover:text-white"
                      >
                        ✕ CLOSE
                      </button>
                    </div>
                  </div>

                  {/* TAB CONTENT: PLAYER ROSTER + INDIVIDUAL STATS OR SEASON MATCH HISTORY */}
                  {detailsActiveTab === 'roster' ? (
                    <div className="space-y-6">
                      
                      {/* STATS TABLE HEADER */}
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-[#d4af37] tracking-widest font-black uppercase font-mono">
                          [ COVENANT ATHLETES INDIVIDUAL METRICS INDEX ]
                        </span>
                        {isAdmin && (
                          <span className="text-[9px] text-rose-500 font-semibold bg-rose-950/20 border border-rose-900/40 py-0.5 px-2 rounded font-mono animate-pulse">
                            ⚙️ ADMIN MODE: INSTANT ROW EDITING ENABLED
                          </span>
                        )}
                      </div>

                      {/* MAIN STATS GRID/LIST */}
                      <div className="border border-zinc-850 rounded-lg overflow-x-auto scrollbar-thin bg-black/40">
                        <table className="w-full text-left text-xs font-mono text-zinc-350">
                          <thead className="bg-[#0c0c11] border-b border-zinc-850 text-zinc-500 text-[9px] uppercase tracking-wider">
                            <tr>
                              <th className="py-2.5 px-3">NICKNAME / ATLET</th>
                              <th className="py-2.5 px-3 text-center">ROLE LANE</th>
                              <th className="py-2.5 px-3 text-center text-white">KILL</th>
                              <th className="py-2.5 px-3 text-center text-rose-400">DEATH</th>
                              <th className="py-2.5 px-3 text-center text-zinc-350">ASSIST</th>
                              <th className="py-2.5 px-3 text-center text-[#d4af37] font-extrabold font-mono">KDA RATIO</th>
                              <th className="py-2.5 px-3 text-center text-cyan-400">MVP COINS</th>
                              <th className="py-2.5 px-3 text-center text-cyan-300">RATING</th>
                              {isAdmin && <th className="py-2.5 px-3 text-right text-rose-500">OTORITAS</th>}
                            </tr>
                          </thead>
                          <tbody>
                            {filteredPlayers.map((player) => {
                              const isEditing = editingPlayerId === player.id;
                              const deathsVal = player.deaths || 0;
                              const kdaCalc = parseFloat(((player.kills + player.assists) / Math.max(1, deathsVal)).toFixed(2));
                              
                              // Stylize KDA ratio badge
                              let kdaColor = 'text-zinc-400';
                              if (kdaCalc >= 4.5) kdaColor = 'text-[#d4af37] font-black drop-shadow-[0_0_8px_rgba(212,175,55,0.2)] bg-yellow-950/20 border border-[#d4af37]/30 px-1.5 rounded';
                              else if (kdaCalc >= 3.0) kdaColor = 'text-cyan-400 font-bold';
                              else if (kdaCalc < 1.8) kdaColor = 'text-zinc-650 italic';

                              return (
                                <React.Fragment key={player.id}>
                                  {isEditing ? (
                                    <tr className="bg-zinc-900/80 border-l border-amber-500">
                                      {/* Nick / Name info in inputs */}
                                      <td className="py-2 px-3">
                                        <div className="space-y-1">
                                          <input
                                            type="text"
                                            placeholder="Nickname"
                                            value={editNick}
                                            onChange={(e) => setEditNick(e.target.value)}
                                            className="bg-black border border-zinc-700 rounded p-1 w-24 text-white text-[11px]"
                                          />
                                          <input
                                            type="text"
                                            placeholder="Nama Asli"
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            className="bg-black border border-zinc-800 rounded p-1 w-24 text-zinc-400 text-[10px]"
                                          />
                                        </div>
                                      </td>
                                      {/* Role select input */}
                                      <td className="py-2 px-3 text-center">
                                        <select
                                          value={editRole}
                                          onChange={(e) => setEditRole(e.target.value as any)}
                                          className="bg-black border border-zinc-700 text-white rounded p-1 text-[10px]"
                                        >
                                          <option value="Jungler">Jungler</option>
                                          <option value="Mid Lane">Mid Lane</option>
                                          <option value="Farm Lane">Farm Lane</option>
                                          <option value="Clash Lane">Clash Lane</option>
                                          <option value="Roamer">Roamer</option>
                                          <option value="Coach">Coach</option>
                                          <option value="Substitute">Substitute</option>
                                        </select>
                                      </td>
                                      {/* Score numerical inputs */}
                                      <td className="py-2 px-1 text-center">
                                        <input
                                          type="number"
                                          min="0"
                                          value={editKills}
                                          onChange={(e) => setEditKills(parseInt(e.target.value) || 0)}
                                          className="bg-black text-center w-12 border border-zinc-800 p-1 rounded"
                                        />
                                      </td>
                                      <td className="py-2 px-1 text-center">
                                        <input
                                          type="number"
                                          min="0"
                                          value={editDeaths}
                                          onChange={(e) => setEditDeaths(parseInt(e.target.value) || 0)}
                                          className="bg-black text-center w-12 border border-zinc-800 p-1 rounded"
                                        />
                                      </td>
                                      <td className="py-2 px-1 text-center">
                                        <input
                                          type="number"
                                          min="0"
                                          value={editAssists}
                                          onChange={(e) => setEditAssists(parseInt(e.target.value) || 0)}
                                          className="bg-black text-center w-12 border border-zinc-800 p-1 rounded"
                                        />
                                      </td>
                                      <td className="py-2 px-3 text-center">
                                        <span className="text-zinc-600 italic">Recalculating...</span>
                                      </td>
                                      <td className="py-2 px-1 text-center">
                                        <input
                                          type="number"
                                          min="0"
                                          value={editMvps}
                                          onChange={(e) => setEditMvps(parseInt(e.target.value) || 0)}
                                          className="bg-black text-center w-12 border border-zinc-800 p-1 rounded"
                                        />
                                      </td>
                                      <td className="py-2 px-1 text-center">
                                        <input
                                          type="number"
                                          min="0"
                                          step="0.1"
                                          value={editRating}
                                          onChange={(e) => setEditRating(parseFloat(e.target.value) || 6.0)}
                                          className="bg-black text-center w-14 border border-zinc-800 p-1 rounded text-cyan-400"
                                        />
                                      </td>
                                      <td className="py-2 px-3 text-right space-x-1.5 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                                        <button
                                          onClick={() => handleSaveStats(player.id)}
                                          className="px-2 py-1 bg-emerald-500 hover:bg-emerald-600 text-black rounded text-[10px] font-bold cursor-pointer"
                                        >
                                          SAVE
                                        </button>
                                        <button
                                          onClick={() => setEditingPlayerId(null)}
                                          className="px-2 py-1 bg-zinc-850 hover:bg-zinc-800 text-zinc-300 rounded text-[10px] font-bold cursor-pointer"
                                        >
                                          CANCEL
                                        </button>
                                      </td>
                                    </tr>
                                  ) : (
                                    <>
                                      <tr 
                                        className={`hover:bg-zinc-900/60 transition-colors cursor-pointer select-none ${expandedPlayerId === player.id ? 'bg-zinc-900/30 text-amber-500' : ''}`}
                                        onClick={() => {
                                          const isCoach = player.role === 'Coach';
                                          if (!isCoach) {
                                            setExpandedPlayerId(expandedPlayerId === player.id ? null : player.id);
                                          }
                                        }}
                                      >
                                        <td className="py-2.5 px-3">
                                          <div>
                                            <p className="font-bold text-white flex items-center gap-1.5 hover:text-amber-400 transition-colors">
                                              {player.nickname}
                                              {player.mvps >= 3 && <Sparkle className="h-2.5 w-2.5 text-yellow-400 animate-pulse" title="Elite MVP Specialist" />}
                                              {player.role !== 'Coach' && (
                                                <TrendingUp className={`h-3 w-3 ${expandedPlayerId === player.id ? 'text-amber-400 animate-pulse' : 'text-zinc-500'}`} />
                                              )}
                                            </p>
                                            <p className="text-[9px] text-zinc-550 lowercase">{player.name}</p>
                                          </div>
                                        </td>
                                        <td className="py-2 px-3 text-center">
                                          <span className={`px-2 py-0.5 rounded text-[8px] uppercase tracking-wide inline-block ${
                                            player.role === 'Jungler' ? 'bg-red-950/40 text-red-400 border border-red-900/30' :
                                            player.role === 'Farm Lane' ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/30' :
                                            player.role === 'Mid Lane' ? 'bg-purple-950/40 text-purple-400 border border-purple-900/30' :
                                            player.role === 'Clash Lane' ? 'bg-orange-950/40 text-orange-400 border border-orange-900/30' :
                                            player.role === 'Roamer' ? 'bg-indigo-950/40 text-indigo-400 border border-indigo-900/30' :
                                            'bg-zinc-900 text-zinc-500'
                                          }`}>
                                            {player.role}
                                          </span>
                                        </td>
                                        <td className="py-2 px-3 text-center text-white">{player.role === 'Coach' ? '-' : player.kills}</td>
                                        <td className="py-2 px-3 text-center text-zinc-500">{player.role === 'Coach' ? '-' : player.deaths}</td>
                                        <td className="py-2 px-3 text-center text-zinc-400">{player.role === 'Coach' ? '-' : player.assists}</td>
                                        <td className="py-2 px-3 text-center font-bold">
                                          {player.role === 'Coach' ? '-' : (
                                            <span className={kdaColor}>
                                              {kdaCalc.toFixed(2)} KDA
                                            </span>
                                          )}
                                        </td>
                                        <td className="py-2 px-3 text-center text-[#d4af37] font-semibold">{player.role === 'Coach' ? '-' : player.mvps} m</td>
                                        <td className="py-2 px-3 text-center font-black text-cyan-400">{player.role === 'Coach' ? '-' : player.rating}</td>
                                        {isAdmin && (
                                          <td className="py-2 px-3 text-right" onClick={(e) => e.stopPropagation()}>
                                            <div className="flex gap-1.5 justify-end">
                                              <button
                                                onClick={() => {
                                                  setEditingPlayerId(player.id);
                                                  setEditNick(player.nickname);
                                                  setEditName(player.name);
                                                  setEditRole(player.role);
                                                  setEditKills(player.kills);
                                                  setEditDeaths(player.deaths);
                                                  setEditAssists(player.assists);
                                                  setEditMvps(player.mvps);
                                                  setEditRating(player.rating);
                                                }}
                                                title="Sunting statistik roster"
                                                className="p-1 bg-zinc-900 hover:bg-neutral-900 border border-zinc-800 text-cyan-400 hover:text-white rounded cursor-pointer transition-colors"
                                              >
                                                <Edit2 className="h-3 w-3" />
                                              </button>
                                              <button
                                                onClick={() => handleRemovePlayer(player.id)}
                                                title="Keluarkan atlet dari kontestan ini"
                                                className="p-1 bg-zinc-900 hover:bg-rose-955 border border-zinc-800 text-rose-500 hover:text-white rounded cursor-pointer transition-colors"
                                              >
                                                <Trash2 className="h-3 w-3" />
                                              </button>
                                            </div>
                                          </td>
                                        )}
                                      </tr>
                                      
                                      {/* Sub-expandable player D3 KDA history chart row */}
                                      {expandedPlayerId === player.id && player.role !== 'Coach' && (
                                        <tr className="bg-[#09090b]/40 border-l-2 border-amber-500/50" onClick={(e) => e.stopPropagation()}>
                                          <td colSpan={isAdmin ? 9 : 8} className="py-3 px-4 border-b border-zinc-905">
                                            <div className="max-w-4xl mx-auto py-1">
                                              <PlayerKdaChart 
                                                player={player} 
                                                points={getPlayerKdaHistory(player, matches, teams)} 
                                              />
                                            </div>
                                          </td>
                                        </tr>
                                      )}
                                    </>
                                  )}
                                </React.Fragment>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      {/* INLINE ATLET REGISTRATION ADD FORM (ADMINISTRATOR LEVEL ONLY) */}
                      {isAdmin && (
                        <div className="p-4 bg-zinc-900/40 border border-zinc-850 rounded-lg space-y-3 font-mono">
                          <span className="text-[10px] text-cyan-400 font-bold block uppercase tracking-wider flex items-center gap-1">
                            <Plus className="h-3.5 w-3.5" />
                            Tambah Atlet Baru Ke Roster Tim:
                          </span>
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                            <div className="space-y-1">
                              <span className="text-[8px] text-zinc-500 block">NICKNAME (IG):</span>
                              <input
                                type="text"
                                value={newPlayNick}
                                onChange={(e) => setNewPlayNick(e.target.value)}
                                placeholder="Contoh: ACED_MAN"
                                className="w-full bg-black border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                              />
                            </div>
                            <div className="space-y-1">
                              <span className="text-[8px] text-zinc-500 block">NAMA ATLET:</span>
                              <input
                                type="text"
                                value={newPlayName}
                                onChange={(e) => setNewPlayName(e.target.value)}
                                placeholder="Contoh: Bambang Kusuma"
                                className="w-full bg-black border border-zinc-800 rounded px-2.5 py-1.5 text-white"
                              />
                            </div>
                            <div className="space-y-1">
                              <span className="text-[8px] text-zinc-500 block">POSISI LANE:</span>
                              <select
                                value={newPlayRole}
                                onChange={(e) => setNewPlayRole(e.target.value as any)}
                                className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5 text-white text-xs font-mono"
                              >
                                <option value="Jungler">Jungler</option>
                                <option value="Mid Lane">Mid Lane</option>
                                <option value="Farm Lane">Farm Lane</option>
                                <option value="Clash Lane">Clash Lane</option>
                                <option value="Roamer">Roamer</option>
                                <option value="Coach">Coach</option>
                                <option value="Substitute">Substitute</option>
                              </select>
                            </div>
                            <div className="flex items-end">
                              <button
                                onClick={() => handleAddPlayerToTeam(team.id)}
                                className="w-full p-2.5 bg-[#d4af37] text-black hover:bg-yellow-550 font-black font-sans uppercase text-[10px] rounded cursor-pointer leading-none"
                              >
                                Sahkan & Masukkan
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>
                  ) : (
                    /* SEASONAL TOURNEY MATCH HISTORY DIRECTORY */
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-[10px] text-[#ffd54f]">
                        <span className="uppercase tracking-widest block">[ SEASON 1 BATTLE RECORD HISTORY LOGS ]</span>
                        <span className="italic">Data diperbarui panitia langsung di server</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {matchHistory.map((match) => {
                          const isTeam1 = match.team1Id === team.id;
                          const opponentId = isTeam1 ? match.team2Id : match.team1Id;
                          const opponent = teams.find(t => t.id === opponentId) || { name: 'TBD Team', tag: 'TBD', logo: '🛡️' };
                          
                          let outcomeBadge = (
                            <span className="px-2 py-0.5 bg-zinc-900 text-zinc-500 border border-zinc-800 text-[8px] rounded uppercase font-bold">
                              UPCOMING
                            </span>
                          );

                          if (match.isCompleted) {
                            const isWinner = match.winnerId === team.id;
                            if (isWinner) {
                              outcomeBadge = (
                                <span className="px-2 py-0.5 bg-emerald-950/60 text-emerald-405 border border-emerald-500/40 text-[8px] rounded uppercase font-black tracking-wide flex items-center gap-1">
                                  <Trophy className="h-3 w-3 text-yellow-405" /> WIN
                                </span>
                              );
                            } else {
                              outcomeBadge = (
                                <span className="px-2 py-0.5 bg-rose-950/40 text-rose-455 border border-rose-500/30 text-[8px] rounded uppercase font-bold">
                                  LOSS
                                </span>
                              );
                            }
                          }

                          const scoreDisplay = match.isCompleted 
                            ? (isTeam1 ? `${match.team1Score} - ${match.team2Score}` : `${match.team2Score} - ${match.team1Score}`)
                            : 'vs';

                          return (
                            <div 
                              key={match.id} 
                              className="bg-[#0b0c11] border border-zinc-850 p-3.5 rounded flex items-center justify-between gap-4 shadow-lg hover:border-zinc-800 transition-colors"
                            >
                              <div className="space-y-1">
                                <span className="text-[7.5px] font-mono text-zinc-600 block uppercase">
                                  {match.stage.toUpperCase()} • ID: {match.id.toUpperCase()}
                                </span>
                                <div className="flex items-center gap-2">
                                  <span className="text-xl">{opponent.logo}</span>
                                  <div>
                                    <p className="font-bold text-[11px] text-white uppercase font-mono truncate max-w-[150px]">
                                      {opponent.name}
                                    </p>
                                    <p className="text-[8px] text-zinc-500">TAG: {opponent.tag}</p>
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-col items-end justify-center space-y-1.5 font-mono shrink-0">
                                <span className={`font-black text-xs px-2.5 py-0.5 rounded font-mono ${
                                  match.isCompleted ? 'bg-zinc-900 text-[#ffd54f]' : 'text-zinc-600'
                                }`}>
                                  {scoreDisplay}
                                </span>
                                {outcomeBadge}
                              </div>
                            </div>
                          );
                        })}

                        {matchHistory.length === 0 && (
                          <div className="col-span-2 text-center py-8 text-zinc-600 italic text-[11px] font-mono">
                            Belum ada riwayat pertempuran resmi yang tervalidasi untuk tim ini di Season 1.
                          </div>
                        )}
                      </div>

                    </div>
                  )}

                  {/* BOTTOM RECRUITING METRICS FLAG */}
                  <div className="border-t border-zinc-850/50 pt-4 flex flex-col sm:flex-row justify-between items-center text-[9px] text-zinc-550 gap-2 font-mono">
                    <span>TOURNAMENT DIRECTORY INTEGRITY ATTESTATION • SANCTION: REG-A99</span>
                    <span className="text-cyan-400">STATUS LIGA AKTIF</span>
                  </div>

                </div>
              );
            })()}

            {/* Teams Grid (32 Teams preloaded) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredTeams.map((team) => {
                const isExpanded = expandedTeamId === team.id;
                return (
                  <div
                    key={team.id}
                    onClick={() => handleToggleExpandTeam(team.id)}
                    className={`bg-neutral-950 transition-all border p-5 rounded relative group cursor-pointer shadow-lg hover:-translate-y-0.5 duration-200 ${
                      isExpanded 
                        ? 'border-cyan-400 ring-1 ring-cyan-400 bg-neutral-900/40' 
                        : 'border-zinc-800 hover:border-cyan-500/85 hover:bg-neutral-900/40'
                    }`}
                  >
                    <div className="absolute top-0 right-0 py-1 px-2.5 bg-zinc-900 text-[9px] font-mono text-zinc-500 border-l border-b border-zinc-850 rounded-bl group-hover:text-cyan-400 group-hover:border-cyan-900 font-bold">
                      GROUP {team.group}
                    </div>
                    
                    {/* Card Main Contents */}
                    <div className="flex flex-col items-center text-center space-y-3 pt-2">
                      <span className={`text-4xl p-3.5 rounded-full border transition-all ${
                        isExpanded ? 'bg-cyan-950/20 border-cyan-500' : 'bg-zinc-900/40 border-zinc-805/80'
                      }`}>
                        {team.logo}
                      </span>
                      <div>
                        <h4 className="font-bold text-white group-hover:text-cyan-400 transition-colors uppercase font-mono tracking-wider">
                          [{team.tag}] {team.name}
                        </h4>
                        <p className="text-[10px] text-[#ffd54f] font-mono mt-0.5 uppercase tracking-widest font-black">
                          Pts: {team.points} | WINS: {team.wins}
                        </p>
                      </div>
                      <p className="text-[10.5px] text-zinc-400 line-clamp-2 h-8 leading-relaxed font-sans">
                        {team.bio || "Menampilkan performa taktis tingkat elite nasional di arena turnamen Honor of Kings Championship."}
                      </p>
                      
                      {/* Foot Link Action Button */}
                      <div className="w-full pt-3 border-t border-zinc-900 text-[10px] font-mono flex items-center justify-center gap-1.5 transition-opacity">
                        <Zap className={`h-3.5 w-3.5 ${isExpanded ? 'text-amber-400 animate-pulse' : 'text-cyan-400'}`} />
                        <span className={`font-semibold uppercase tracking-wider ${isExpanded ? 'text-amber-400' : 'text-cyan-400'}`}>
                          {isExpanded ? 'SEMBUNYIKAN DETIL ROSTER' : 'LIHAT ANALISIS & ROSTER'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredTeams.length === 0 && (
              <div className="text-center py-16 bg-neutral-950 border border-zinc-900 rounded font-mono text-zinc-500 text-xs">
                [ TIDAK ADA TIM YANG MENCOCOKKAN PENCARIAN ATAU KRITERIA FILTER ]
              </div>
            )}
          </>
        ) : (
          /* Pendaftaran Tim Portal */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Form Section */}
            <div className="lg:col-span-2 bg-neutral-950 border border-zinc-800 p-6 rounded relative shadow-2xl">
              <div className="border-b border-zinc-800 pb-4 mb-6">
                <h3 className="font-bold text-lg font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                  <Swords className="h-5 w-5" />
                  Formulir Pendaftaran Liga Resmi
                </h3>
                <p className="text-xs text-zinc-500 mt-1">Harap lengkapi detail kontak perwakilan organisasi dan roster 5 pemain inti dengan benar.</p>
              </div>

              {formSuccessMessage && (
                <div className="mb-6 p-4 bg-cyan-950/70 border-l-4 border-cyan-400 text-cyan-300 rounded font-mono text-xs leading-relaxed animate-fadeIn">
                  {formSuccessMessage}
                </div>
              )}

              <form onSubmit={handleRegisterSubmit} className="space-y-5 font-mono text-xs">
                
                {/* Row 1: Team General */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-bold">Nama Tim Esports *</label>
                    <input
                      type="text"
                      placeholder="Contoh: Majapahit Legacy"
                      value={regTeamName}
                      onChange={(e) => setRegTeamName(e.target.value)}
                      required
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-bold">In-Game Tag Singkatan *</label>
                    <input
                      type="text"
                      maxLength={3}
                      placeholder="Maksimal 3 karakter, contoh: MJL"
                      value={regTeamTag}
                      onChange={(e) => setRegTeamTag(e.target.value)}
                      required
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white uppercase focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                {/* Row 2: Captain */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-zinc-900 pt-4">
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-bold">Nama Lengkap Kapten Tim *</label>
                    <input
                      type="text"
                      placeholder="Contoh: Raden Adi Kusuma"
                      value={regCaptainName}
                      onChange={(e) => setRegCaptainName(e.target.value)}
                      required
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-bold">In-Game Nickname Kapten *</label>
                    <input
                      type="text"
                      placeholder="Contoh: ADI 'ACES'"
                      value={regCaptainNick}
                      onChange={(e) => setRegCaptainNick(e.target.value)}
                      required
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                {/* Row 3: Contacts */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-zinc-900 pt-4">
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-bold">WhatsApp Perwakilan *</label>
                    <input
                      type="tel"
                      placeholder="Contoh: +62821234567"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      required
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-bold">Surel Komunikasi *</label>
                    <input
                      type="email"
                      placeholder="Contoh: manager@team.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      required
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-zinc-400">ID Discord (Opsional)</label>
                    <input
                      type="text"
                      placeholder="Contoh: adi_aces#1234"
                      value={regDiscord}
                      onChange={(e) => setRegDiscord(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                {/* Sub Rosters Nicknames */}
                <div className="border-t border-zinc-900 pt-4 space-y-3.5">
                  <label className="text-zinc-400 font-bold block">In-Game Nicknames Anggota Roster Lahir (Pemain 2 s/d 5):</label>
                  <p className="text-[10px] text-zinc-500">- Pemain 1 telah otomatis diisi oleh data In-Game Nickname Kapten di atas.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] text-zinc-500">Pemain 2 Nickname:</span>
                      <input
                        type="text"
                        placeholder="Contoh: JUNGLER_PRO"
                        value={p2Nickname}
                        onChange={(e) => setP2Nickname(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-white focus:outline-none focus:border-cyan-550"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] text-zinc-500">Pemain 3 Nickname:</span>
                      <input
                        type="text"
                        placeholder="Contoh: MID_MAGE"
                        value={p3Nickname}
                        onChange={(e) => setP3Nickname(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-white focus:outline-none focus:border-cyan-550"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] text-zinc-500">Pemain 4 Nickname:</span>
                      <input
                        type="text"
                        placeholder="Contoh: CLASH_DUELIST"
                        value={p4Nickname}
                        onChange={(e) => setP4Nickname(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-white focus:outline-none focus:border-cyan-550"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] text-zinc-500">Pemain 5 Nickname:</span>
                      <input
                        type="text"
                        placeholder="Contoh: ROAM_TANK"
                        value={p5Nickname}
                        onChange={(e) => setP5Nickname(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-white focus:outline-none focus:border-cyan-550"
                      />
                    </div>
                  </div>
                </div>

                {/* Regulations notice */}
                <div className="p-3 bg-zinc-900 border border-zinc-850 rounded flex gap-2.5 items-start">
                  <ShieldAlert className="h-4.5 w-4.5 text-yellow-500 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-zinc-500 leading-relaxed">
                    Dengan klik kirim pendaftaran, perwakilan kapten menyepakati kepatuhan penuh terhadap **Rulebook ANVA E-Sport League Season 1**, aturan ban & pick global, serta komitmen penyediaan device mandiri non-emulator.
                  </p>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded bg-cyan-500 hover:bg-cyan-600 font-bold text-black font-sans flex items-center gap-2 cursor-pointer transition-colors shadow-lg"
                  >
                    <Send className="h-4 w-4" />
                    KIRIM PENDAFTARAN RESMI
                  </button>
                </div>
              </form>
            </div>

            {/* General Info Side Panel */}
            <div className="space-y-6">
              
              {/* Prize Pool Poster panel mockup */}
              <div className="bg-gradient-to-b from-zinc-900 to-neutral-950 p-6 border border-cyan-800/40 rounded space-y-4 shadow-xl text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 h-16 w-16 bg-cyan-400/5 rotate-45 transform translate-x-8 -translate-y-8"></div>
                <Users className="h-8 w-8 text-cyan-400 mx-auto animate-pulse" />
                
                <h3 className="font-mono text-sm uppercase tracking-widest text-cyan-400 font-bold">INFO REE-REGISTRATION</h3>
                <div className="space-y-1.5">
                  <span className="text-[11px] text-zinc-500 uppercase tracking-widest block font-mono">SELEKSI NASIONAL BI-WEEKLY</span>
                  <p className="text-2xl font-bold font-mono text-white">Rp 250.000.000</p>
                  <p className="text-[11.5px] text-zinc-400">Total Hadiah Tunai & Kontrak Sinergi Profesional Akademi ANVA Esports.</p>
                </div>

                <div className="border border-zinc-800 p-3 bg-neutral-950/40 rounded text-left space-y-2 text-[11px] text-zinc-400 font-mono">
                  <p className="font-semibold text-zinc-300">Biaya Administrasi Jaminan:</p>
                  <p>Rp 500.000 per Tim (Dikembalikan jika status tim tidak lolos tahap verifikasi berkas administrasi utama).</p>
                </div>
              </div>

              {/* Status List Mockup showing latest registrations with ADMIN PROMOTION CALLBACKS */}
              <div className="bg-neutral-950 border border-zinc-800 p-5 rounded space-y-3 shadow-xl relative">
                <div className="border-b border-zinc-800 pb-2 mb-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-bold flex items-center gap-1.5">
                    <UserCheck className="h-4 w-4 text-cyan-400" />
                    Status Registrasi Terbaru
                  </h4>
                </div>
                <div className="space-y-4 divide-y divide-zinc-900 text-[11px] font-mono">
                  {registrations.length === 0 ? (
                    <div className="text-center py-4 text-zinc-650">Empty queue. Teams registering now appear here under review.</div>
                  ) : (
                    registrations.map((reg) => (
                      <div key={reg.id} className="pt-3 first:pt-0 space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-zinc-250">[{reg.teamTag}] {reg.teamName}</span>
                          <span className={`px-1.5 py-0.2 rounded font-mono text-[9px] font-bold ${
                            reg.approved 
                              ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-900/40' 
                              : 'bg-yellow-950/50 text-yellow-500 border border-yellow-905/30 animate-pulse'
                          }`}>
                            {reg.approved ? 'OFFICIAL_PRO' : 'UNDER_REVIEW'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-zinc-500 mt-1">
                          <span>Captain: {reg.captainNickname}</span>
                          <span>{reg.registeredAt}</span>
                        </div>
                        
                        {/* Admin Action Button to approve and compile team roster straight away */}
                        {isAdmin && !reg.approved && (
                          <button
                            onClick={() => handleApproveAndPromote(reg)}
                            className="w-full py-1.5 bg-[#d4af37]/15 hover:bg-[#d4af37]/35 text-[#d4af37] border border-[#d4af37]/35 hover:border-[#d4af37] font-sans font-extrabold uppercase text-[9px] rounded transition-all cursor-pointer text-center block"
                          >
                            ⭐ Approve & Sahkan Sebagai Tim Resmi
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* Honor of Kings Covenant Signing Overlay */}
        {selectedRegForSigning && (
          <ContractSigningOverlay
            registration={selectedRegForSigning}
            onClose={() => setSelectedRegForSigning(null)}
          />
        )}

      </div>
    </section>
  );
}
