import React, { useState } from 'react';
import { Team, Match, Registration, Player } from '../types';
import { 
  Terminal, Shield, Edit, Save, ArrowRight, Check, Trash2, 
  Database, RefreshCw, Upload, Download, Sparkles, User, 
  Lock, Eye, AlertTriangle, UserCheck, ShieldAlert, Key, 
  Activity, Award, ShieldCheck
} from 'lucide-react';

interface AdminPortalProps {
  teams: Team[];
  matches: Match[];
  registrations: Registration[];
  players: Player[];
  onUpdateTeams: (newTeams: Team[]) => void;
  onUpdateMatches: (newMatches: Match[]) => void;
  onUpdateRegistrations: (newRegs: Registration[]) => void;
  onUpdatePlayers: (newPlayers: Player[]) => void;
  onResetDatabase: () => void;
  onImportDatabase: (jsonData: string) => void;
  changeLogs: string[];
  onAddLog: (action: string) => void;
}

interface Operator {
  id: string;
  name: string;
  title: string;
  code: string;
  avatar: string;
  clearance: 'ROOT_CRITICAL' | 'FIELD_COMMIT' | 'LOGS_ANALYTICS';
  color: string;
}

const OPERATORS: Operator[] = [
  {
    id: 'op-1',
    name: 'Major General Hariman',
    title: 'General Commander ANVA Esports Group',
    code: 'ANVA-COM-99',
    avatar: '👨‍✈️',
    clearance: 'ROOT_CRITICAL',
    color: 'text-red-400 border-red-900/60 bg-red-950/20'
  },
  {
    id: 'op-2',
    name: 'Suryo Pranoto',
    title: 'Principal Arbitrator / Referee Chief',
    code: 'ANVA-REF-01',
    avatar: '⚖️',
    clearance: 'FIELD_COMMIT',
    color: 'text-cyan-400 border-cyan-900/60 bg-cyan-950/20'
  },
  {
    id: 'op-3',
    name: 'Rian Wijaya',
    title: 'Chief Esports Analytics Officer',
    code: 'ANVA-ANA-77',
    avatar: '🧙‍♂️',
    clearance: 'LOGS_ANALYTICS',
    color: 'text-yellow-400 border-yellow-905/60 bg-yellow-950/20'
  }
];

export default function AdminPortal({
  teams,
  matches,
  registrations,
  players,
  onUpdateTeams,
  onUpdateMatches,
  onUpdateRegistrations,
  onUpdatePlayers,
  onResetDatabase,
  onImportDatabase,
  changeLogs,
  onAddLog
}: AdminPortalProps) {
  
  // Tactical Operator Session State
  const [activeOperator, setActiveOperator] = useState<Operator | null>(() => {
    const saved = localStorage.getItem('anva_active_operator');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    return null;
  });

  // Login Form states
  const [selectedOpId, setSelectedOpId] = useState(OPERATORS[0].id);
  const [passphrase, setPassphrase] = useState('');
  const [authError, setAuthError] = useState('');

  // Tab selectors
  const [activeAdminTab, setActiveAdminTab] = useState<'matches' | 'players' | 'teams' | 'registrations' | 'users' | 'ops'>('matches');

  // Match edit score states
  const [selectedMatchToScore, setSelectedMatchToScore] = useState<Match | null>(null);
  const [editScore1, setEditScore1] = useState(0);
  const [editScore2, setEditScore2] = useState(0);
  const [editNotes, setEditNotes] = useState('');

  // Team edit profiles states
  const [selectedTeamToEdit, setSelectedTeamToEdit] = useState<Team | null>(null);
  const [teamEditName, setTeamEditName] = useState('');
  const [teamEditTag, setTeamEditTag] = useState('');
  const [teamEditGroup, setTeamEditGroup] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [teamEditBio, setTeamEditBio] = useState('');

  // Player edit profile states (Database Player)
  const [selectedPlayerTeamId, setSelectedPlayerTeamId] = useState<string>('t1');
  const [selectedPlayerToEdit, setSelectedPlayerToEdit] = useState<Player | null>(null);
  const [playerEditName, setPlayerEditName] = useState('');
  const [playerEditNickname, setPlayerEditNickname] = useState('');
  const [playerEditRole, setPlayerEditRole] = useState<Player['role']>('Jungler');
  const [playerEditKills, setPlayerEditKills] = useState(0);
  const [playerEditDeaths, setPlayerEditDeaths] = useState(0);
  const [playerEditAssists, setPlayerEditAssists] = useState(0);
  const [playerEditMvps, setPlayerEditMvps] = useState(0);
  const [playerEditRating, setPlayerEditRating] = useState(0);

  // JSON Import manual state
  const [jsonImportText, setJsonImportText] = useState('');

  // Handle Handshake validation (Login)
  const handleOperatorHandshake = (e: React.FormEvent) => {
    e.preventDefault();
    const op = OPERATORS.find(o => o.id === selectedOpId);
    if (!op) return;

    if (passphrase === op.code) {
      setActiveOperator(op);
      localStorage.setItem('anva_active_operator', JSON.stringify(op));
      setPassphrase('');
      setAuthError('');
      onAddLog(`[SESSION] Operator ${op.name} (${op.clearance}) successfully authenticated and assumed HQ station controls.`);
    } else {
      setAuthError(`INVALID DECRYPT KEY! Core gateway rejected access code for ${op.name}.`);
    }
  };

  // Logout session
  const handleOperatorLogout = () => {
    if (activeOperator) {
      onAddLog(`[SESSION] Operator ${activeOperator.name} logged out from Command Station.`);
    }
    setActiveOperator(null);
    localStorage.removeItem('anva_active_operator');
  };

  // Settle Score and Recalculate Standings & Playoffs
  const handleSaveMatchScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMatchToScore) return;
    if (!activeOperator) {
      alert("Autentikasi operator kedaluwarsa!");
      return;
    }

    if (activeOperator.clearance === 'LOGS_ANALYTICS') {
      alert("⚠️ LEVEL CLEARANCE ANDA (LOGS_ANALYTICS) TIDAK CUKUP UNTUK MENULIS DATA SKOR LIGA! HARAP GUNAKAN AKUN WASIT UTAMA ATAU GENERAL COMMANDER.");
      return;
    }

    const m = selectedMatchToScore;
    const s1 = editScore1;
    const s2 = editScore2;
    const prevIsCompleted = m.isCompleted;
    const prevWinnerId = m.winnerId;

    const t1Id = m.team1Id;
    const t2Id = m.team2Id;
    const winnerId = s1 > s2 ? t1Id : s1 < s2 ? t2Id : undefined;

    if (!winnerId) {
      alert("Format turnamen esport tidak diperkenankan skor imbang! Seri harus diselesaikan dengan game penentu (tiebreaker).");
      return;
    }

    // 1. UPDATE MATCH DATA IN DATABASE
    const updatedMatches = matches.map(match => {
      if (match.id === m.id) {
        return {
          ...match,
          team1Score: s1,
          team2Score: s2,
          winnerId,
          isCompleted: true,
          notes: editNotes || `Disahkan oleh ${activeOperator.name} (${activeOperator.title}).`
        };
      }

      // 2. AUTO PLAYOFF PROMOTION ALGORITHM
      // sf1 takes slot 1 = Winner qf1, slot 2 = Winner qf2
      // sf2 takes slot 1 = Winner qf3, slot 2 = Winner qf4
      // gf takes slot 1 = Winner sf1, slot 2 = Winner sf2
      if (m.id === 'qf1' && match.id === 'sf1') {
        return { ...match, team1Id: winnerId };
      }
      if (m.id === 'qf2' && match.id === 'sf1') {
        return { ...match, team2Id: winnerId };
      }
      if (m.id === 'qf3' && match.id === 'sf2') {
        return { ...match, team1Id: winnerId };
      }
      if (m.id === 'qf4' && match.id === 'sf2') {
        return { ...match, team2Id: winnerId };
      }
      if (m.id === 'sf1' && match.id === 'gf') {
        return { ...match, team1Id: winnerId };
      }
      if (m.id === 'sf2' && match.id === 'gf') {
        return { ...match, team2Id: winnerId };
      }

      return match;
    });

    onUpdateMatches(updatedMatches);

    // 3. AUTO STANDINGS RE-COMPUTATION
    let rolledBackTeams = [...teams];
    if (prevIsCompleted && prevWinnerId) {
      const prevLoserId = prevWinnerId === t1Id ? t2Id : t1Id;
      rolledBackTeams = rolledBackTeams.map(t => {
        if (t.id === prevWinnerId) {
          return {
            ...t,
            played: Math.max(t.played - 1, 0),
            wins: Math.max(t.wins - 1, 0),
            points: Math.max(t.points - 3, 0),
            roundsWon: Math.max(t.roundsWon - (prevWinnerId === t1Id ? (m.team1Score || 0) : (m.team2Score || 0)), 0),
            roundsLost: Math.max(t.roundsLost - (prevWinnerId === t1Id ? (m.team2Score || 0) : (m.team1Score || 0)), 0),
          };
        }
        if (t.id === prevLoserId) {
          return {
            ...t,
            played: Math.max(t.played - 1, 0),
            losses: Math.max(t.losses - 1, 0),
            roundsWon: Math.max(t.roundsWon - (prevLoserId === t1Id ? (m.team1Score || 0) : (m.team2Score || 0)), 0),
            roundsLost: Math.max(t.roundsLost - (prevLoserId === t1Id ? (m.team2Score || 0) : (m.team1Score || 0)), 0),
          };
        }
        return t;
      });
    }

    const loserId = winnerId === t1Id ? t2Id : t1Id;
    const finalTeams = rolledBackTeams.map(t => {
      if (t.id === winnerId) {
        return {
          ...t,
          played: t.played + 1,
          wins: t.wins + 1,
          points: t.points + 3,
          roundsWon: t.roundsWon + (winnerId === t1Id ? s1 : s2),
          roundsLost: t.roundsLost + (winnerId === t1Id ? s2 : s1),
        };
      }
      if (t.id === loserId) {
        return {
          ...t,
          played: t.played + 1,
          losses: t.losses + 1,
          roundsWon: t.roundsWon + (loserId === t1Id ? s1 : s2),
          roundsLost: t.roundsLost + (loserId === t1Id ? s2 : s1),
        };
      }
      return t;
    });

    onUpdateTeams(finalTeams);
    setSelectedMatchToScore(null);
    setEditNotes('');
    
    const team1Name = teams.find(t => t.id === t1Id)?.name || t1Id;
    const team2Name = teams.find(t => t.id === t2Id)?.name || t2Id;
    
    onAddLog(`[${activeOperator.name}] Disahkan skor match ${m.id}: ${team1Name} [ ${s1} ] vs [ ${s2} ] ${team2Name}. Standings otomatis dikalkulasi ulang.`);
    alert("✓ Skor tersimpan! Algoritma berhasil menghitung ulang klasemen dan menata braket playoff otomatis.");
  };

  // Save Player Changes (Database Player Editor)
  const handleSavePlayerProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlayerToEdit || !activeOperator) return;

    if (activeOperator.clearance === 'FIELD_COMMIT') {
      alert("⚠️ LEVEL CLEARANCE FIELD_COMMIT HANYA BOLEH MEMUTUSKAN SKOR LAPANGAN! PENGEDITAN DATABASE ATLET DIALOKASIKAN KHUSUS ANALIS DAN COMMANDER.");
      return;
    }

    const updatedPlayers = players.map(p => {
      if (p.id === selectedPlayerToEdit.id) {
        return {
          ...p,
          name: playerEditName,
          nickname: playerEditNickname,
          role: playerEditRole,
          kills: playerEditKills,
          deaths: Math.max(playerEditDeaths, 1),
          assists: playerEditAssists,
          mvps: playerEditMvps,
          rating: playerEditRating
        };
      }
      return p;
    });

    onUpdatePlayers(updatedPlayers);
    setSelectedPlayerToEdit(null);
    
    onAddLog(`[${activeOperator.name}] Diperbarui profil roster: Nick "${playerEditNickname}" (${playerEditRole}) dari Tim ID "${selectedPlayerToEdit.teamId}".`);
    alert(`✓ Roster ${playerEditNickname} berhasil diperbarui di database!`);
  };

  // Team profile modification committer
  const handleSaveTeamProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeamToEdit || !activeOperator) return;

    if (activeOperator.clearance !== 'ROOT_CRITICAL') {
      alert("⚠️ STATUS OPERASIONAL TIM DIKUNCI KHUSUS GENERAL COMMANDER (ROOT_CRITICAL)!");
      return;
    }

    const updated = teams.map(t => {
      if (t.id === selectedTeamToEdit.id) {
        return {
          ...t,
          name: teamEditName,
          tag: teamEditTag.toUpperCase(),
          group: teamEditGroup,
          bio: teamEditBio
        };
      }
      return t;
    });

    onUpdateTeams(updated);
    setSelectedTeamToEdit(null);
    onAddLog(`[${activeOperator.name}] Diperbarui profile organisasi tim: [${teamEditTag}] ${teamEditName}`);
    alert("✓ Profil organisasi tim berhasil diubah.");
  };

  // Approve Registered custom team
  const handleApproveRegistration = (reg: Registration) => {
    if (!activeOperator) return;
    if (activeOperator.clearance === 'LOGS_ANALYTICS') {
      alert("⚠️ ANALYTICS_ONLY tidak diperkenankan mengesahkan berkas kualifikasi.");
      return;
    }

    const updatedRegs = registrations.map(r => {
      if (r.id === reg.id) return { ...r, approved: true };
      return r;
    });
    onUpdateRegistrations(updatedRegs);

    const assignedGroup = 'A';
    const newTeamId = `custom-t-${Date.now()}`;
    const newTeam: Team = {
      id: newTeamId,
      name: reg.teamName,
      tag: reg.teamTag,
      logo: '✨',
      group: assignedGroup,
      played: 0,
      wins: 0,
      losses: 0,
      points: 0,
      roundsWon: 0,
      roundsLost: 0,
      bio: `Meka pendaftar baru yang kaptennya adalah ${reg.captainNickname}. Lolos kualifikasi verifikasi hulu.`,
      isCustom: true
    };

    onUpdateTeams([...teams, newTeam]);

    // AUTO-GENERATE 5 PERSISTENT ATHLETES IN THE DATABASE FOR THIS NEW TEAM!
    const draftRoles: Player['role'][] = ['Jungler', 'Clash Lane', 'Mid Lane', 'Farm Lane', 'Roamer'];
    const regPlayers: Player[] = draftRoles.map((role, idx) => {
      const isCaptain = idx === 0;
      const nickname = isCaptain ? reg.captainNickname : `${reg.players[idx] || `Roster_${idx + 1}`}`;
      return {
        id: `p-${newTeamId}-${idx}`,
        teamId: newTeamId,
        name: isCaptain ? reg.captainName : `Roster Alternatif ${idx + 1}`,
        nickname,
        role,
        kills: Math.round(5 + Math.random() * 20),
        deaths: Math.round(2 + Math.random() * 15),
        assists: Math.round(10 + Math.random() * 30),
        mvps: 0,
        rating: parseFloat((6.0 + Math.random() * 3.5).toFixed(1))
      };
    });

    onUpdatePlayers([...players, ...regPlayers]);

    onAddLog(`[${activeOperator.name}] Disetujui pendaftaran tim: [${reg.teamTag}] ${reg.teamName} ke Klasemen Grup ${assignedGroup}, plus inisiasi 5 database roster.`);
    alert(`✓ Tim ${reg.teamName} disetujui! 5 roster baru didaftarkan secara otomatis.`);
  };

  // Decline/Reject registration
  const handleDeleteRegistration = (regId: string) => {
    if (!activeOperator) return;
    if (activeOperator.clearance === 'LOGS_ANALYTICS') {
      alert("Sori, level operasional anda kurang tinggi.");
      return;
    }
    if (!confirm("Apakah Anda yakin ingin menolak berkas registrasi ini?")) return;
    const updated = registrations.filter(r => r.id !== regId);
    onUpdateRegistrations(updated);
    onAddLog(`[${activeOperator.name}] Rejected pendaftaran draft: ID ${regId}`);
  };

  // Trigger Local JSON download
  const handleExportDatabase = () => {
    const fullDbPayload = {
      teams,
      matches,
      registrations,
      players,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(fullDbPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ANVA_Esport_League_StaffBackup_${Date.now()}.json`;
    a.click();
    onAddLog(`[${activeOperator?.name || 'SYSTEM'}] Diunduh cadangan lengkap (termasuk master atlet & stats).`);
  };

  // Trigger Local Storage Full JSON download for safe-keeping
  const handleBackupDatabase = () => {
    const backupObj: Record<string, any> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        const val = localStorage.getItem(key);
        try {
          backupObj[key] = val ? JSON.parse(val) : val;
        } catch (e) {
          backupObj[key] = val;
        }
      }
    }
    
    // Add backup metadata
    backupObj['_metadata'] = {
      backupType: 'ANVA_COMPLETE_LOCALSTORAGE',
      timestamp: new Date().toISOString(),
      operator: activeOperator?.name || 'SYSTEM',
      description: 'Full LocalStorage backup containing all state schemas dynamically configured'
    };

    const blob = new Blob([JSON.stringify(backupObj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ANVA_Backup_Database_LocalStorage_${Date.now()}.json`;
    a.click();
    
    onAddLog(`[${activeOperator?.name || 'SYSTEM'}] Melakukan download penuh cadangan database (LocalStorage backup).`);
    alert("✓ Backup Database (Local Storage) berhasil diunduh!");
  };

  // Commit Manual JSON upload
  const handleImportDatabaseAction = () => {
    if (!jsonImportText.trim()) {
      alert("Harap rekatkan string JSON cadangan.");
      return;
    }
    try {
      onImportDatabase(jsonImportText);
      setJsonImportText('');
      alert("✓ Database dipulihkan sepenuhnya!");
    } catch (e: any) {
      alert(`Gagal membaca parse JSON: ${e.message}`);
    }
  };

  // OVERLAY SCREEN ISSUED IF NOT SIGNED IN
  if (!activeOperator) {
    return (
      <section className="bg-zinc-950 min-h-screen text-white py-14 px-4 border-t border-zinc-900 flex items-center justify-center">
        <div className="max-w-md w-full bg-neutral-950 border border-red-900/50 rounded-lg p-6 space-y-6 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-zinc-900 to-transparent" />
          
          <div className="text-center space-y-2">
            <div className="inline-flex p-3 bg-red-950/20 border border-red-900 rounded-full text-red-500 animate-pulse">
              <Lock className="h-6 w-6" />
            </div>
            <p className="text-red-400 font-mono tracking-widest text-[10px] uppercase">[ PORTAL DEK HQ STAFF KAI-ANVA ]</p>
            <h2 className="text-xl font-bold uppercase font-mono tracking-wide text-zinc-100">
              Handshake Autentikasi
            </h2>
            <p className="text-zinc-500 text-xs font-mono">
              Silakan pilih profil operator penanggung jawab dan masukkan kunci enkripsi unik di bawah ini.
            </p>
          </div>

          <form onSubmit={handleOperatorHandshake} className="space-y-4 font-mono text-xs">
            <div className="space-y-1">
              <span className="text-zinc-400 font-bold block mb-1">PIlih Operator Penyelenggara:</span>
              <div className="space-y-2">
                {OPERATORS.map(op => (
                  <label 
                    key={op.id}
                    onClick={() => setSelectedOpId(op.id)}
                    className={`flex items-center gap-3 p-2.5 rounded border cursor-pointer transition-all ${
                      selectedOpId === op.id 
                        ? 'border-cyan-500 bg-cyan-950/10 text-white' 
                        : 'border-zinc-900 bg-neutral-900/40 text-zinc-400'
                    }`}
                  >
                    <span className="text-xl select-none">{op.avatar}</span>
                    <div className="flex-1">
                      <p className="font-bold text-[11px]">{op.name}</p>
                      <p className="text-[9px] text-zinc-500 uppercase tracking-widest">{op.title}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-zinc-400 font-bold block">Sandi Enkripsi Unik Operator:</span>
              <div className="relative">
                <Key className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-650" />
                <input 
                  type="password"
                  required
                  placeholder="Contoh: ANVA-COM-99"
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded pl-9 pr-3 py-2.5 text-white focus:outline-none focus:border-cyan-500 text-center tracking-widest text-sm"
                />
              </div>
            </div>

            {authError && (
              <div className="p-2.5 bg-red-950/50 border border-red-900 rounded text-red-500 text-[10px] leading-relaxed">
                🚨 {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded bg-red-650 hover:bg-red-700 text-white font-sans font-bold border border-red-500 flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" />
              OTORISASI AKSES DEK
            </button>
          </form>

        </div>
      </section>
    );
  }

  // Active Players filtered for Roster editor
  const matchRosters = players.filter(p => p.teamId === selectedPlayerTeamId);

  return (
    <section className="bg-zinc-950 min-h-screen text-white py-8 px-4 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto space-y-8 animate-fadeIn">
        
        {/* HQ HUD BANNER HEAD */}
        <div className="relative border border-red-900/50 bg-neutral-950 p-6 rounded overflow-hidden shadow-xl shadow-red-950/5">
          <div className="absolute top-0 right-0 p-2 font-mono text-[9px] text-red-400 border-l border-b border-zinc-800 tracking-wider flex items-center gap-1.5 bg-neutral-900">
            <span className="inline-block h-1.5 w-1.5 bg-red-500 rounded-full animate-pulse" />
            <span>[ LEVEL CLEARANCE: {activeOperator.clearance} ]</span>
          </div>
          <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap">
            <div className="p-3 bg-red-950/20 border border-red-900 rounded select-none text-2xl">
              {activeOperator.avatar}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono tracking-widest text-red-400 uppercase">[ TACTICAL LEAGUE CONTROL SYSTEM ]</p>
              <h2 className="text-2xl font-bold tracking-tight uppercase font-mono text-white mt-0.5">
                Staff HQ Comm Desk
              </h2>
              <p className="text-[11px] text-zinc-500 font-mono">
                Log: <strong className="text-zinc-300">{activeOperator.name}</strong> • {activeOperator.title}
              </p>
            </div>
            <button 
              onClick={handleOperatorLogout}
              className="ml-auto px-3 py-1.5 bg-zinc-900 border border-zinc-800 hover:border-red-900 hover:text-red-400 text-[10px] font-mono tracking-wider uppercase rounded cursor-pointer"
            >
              OFF SERVICE
            </button>
          </div>
        </div>

        {/* Tab Switch Control */}
        <div className="flex flex-wrap gap-1 bg-zinc-900/40 p-1.5 border border-zinc-900 rounded font-mono text-xs">
          {[
            { id: 'matches', label: '🎛️ Database Match & Scoring' },
            { id: 'players', label: '👥 Database Roster & MVP' },
            { id: 'teams', label: '🛡️ Database Team Groups' },
            { id: 'registrations', label: `📥 Approval Pendaftaran (${registrations.filter(r => !r.approved).length})` },
            { id: 'users', label: '🔐 Security Clearance Users' },
            { id: 'ops', label: '💾 Database Backups & Seed' }
          ].map((tb) => (
            <button
              key={tb.id}
              onClick={() => setActiveAdminTab(tb.id as any)}
              className={`px-3 py-1.5 rounded cursor-pointer transition-colors ${
                activeAdminTab === tb.id 
                  ? 'bg-red-950/40 border border-red-900 text-red-400 font-bold' 
                  : 'text-zinc-450 hover:text-zinc-300'
              }`}
            >
              {tb.label}
            </button>
          ))}
        </div>

        {/* TAB 1: MANAGE WORKOUT MATCH FIXTURES */}
        {activeAdminTab === 'matches' && (
          <div className="bg-neutral-950 border border-zinc-805 p-6 rounded-lg space-y-4 shadow-xl font-mono text-xs">
            <div className="border-b border-zinc-900 pb-2 flex justify-between items-center">
              <h3 className="font-bold text-xs uppercase tracking-wider text-red-400 flex items-center gap-1">
                <Terminal className="h-4 w-4" />
                Database Match Control Panel & Auto Seeding
              </h3>
              <span className="text-[10px] text-zinc-500">Auto Bracket & Auto Standings Active</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-zinc-350">
                <thead className="bg-neutral-900/50 text-[9px] uppercase text-zinc-500 tracking-wider">
                  <tr>
                    <th className="py-2.5 px-3">STAGE ID</th>
                    <th className="py-2.5 px-3">STAGE NAME</th>
                    <th className="py-2.5 px-3 text-right">TIM 1</th>
                    <th className="py-2.5 px-4 text-center">SKOR</th>
                    <th className="py-2.5 px-3">TIM 2</th>
                    <th className="py-2.5 px-3 text-center">STATUS</th>
                    <th className="py-2.5 px-3 text-center">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900">
                  {matches.slice(0, 25).map((match) => {
                    const t1 = teams.find(t => t.id === match.team1Id);
                    const t2 = teams.find(t => t.id === match.team2Id);
                    
                    return (
                      <tr key={match.id} className="hover:bg-zinc-900/40 transition-colors">
                        <td className="py-3 px-3 font-bold text-zinc-100">{match.id}</td>
                        <td className="py-3 px-3 text-zinc-400">
                          <span className="text-[10px] text-zinc-500 block">{match.stage}</span>
                          <span>{match.date} - {match.time}</span>
                        </td>
                        <td className="py-3 px-3 text-right font-sans font-medium text-zinc-300">
                          <span className="mr-1 text-sm">{t1?.logo || '🛡️'}</span>
                          <span>{t1?.name || match.team1Id}</span>
                        </td>
                        <td className="py-3 px-4 text-center font-bold text-cyan-400 text-sm bg-zinc-900/10">
                          {match.isCompleted ? `${match.team1Score} - ${match.team2Score}` : 'vs'}
                        </td>
                        <td className="py-3 px-3 font-sans font-medium text-zinc-300">
                          <span className="mr-1 text-sm">{t2?.logo || '🛡️'}</span>
                          <span>{t2?.name || match.team2Id}</span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span className={`px-1.5 py-0.2 rounded text-[9px] ${
                            match.isCompleted ? 'bg-zinc-800 text-zinc-500' : 'bg-red-950 text-red-400 animate-pulse'
                          }`}>
                            {match.isCompleted ? 'FINISHED' : 'WAITING'}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <button
                            onClick={() => {
                              setSelectedMatchToScore(match);
                              setEditScore1(match.team1Score || 0);
                              setEditScore2(match.team2Score || 0);
                            }}
                            className="px-2.5 py-1 bg-red-950/40 text-red-400 hover:bg-neutral-900 rounded border border-red-900/30 text-[10px] cursor-pointer"
                          >
                            [ ENTER SCORE ]
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {selectedMatchToScore && (
              <div className="bg-neutral-950 border border-red-900/50 p-5 rounded mt-4 space-y-4 max-w-lg mx-auto animate-scaleUp">
                <span className="font-bold text-xs uppercase tracking-wider text-red-400 block border-b border-zinc-900 pb-2">
                  Memasukkan Skor Poin Resmi: {selectedMatchToScore.id}
                </span>

                <form onSubmit={handleSaveMatchScore} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 items-center">
                    <div className="space-y-1.5">
                      <label className="text-zinc-500 text-[10px] block font-bold">Skor Tim 1: {teams.find(t => t.id === selectedMatchToScore.team1Id)?.name || selectedMatchToScore.team1Id}</label>
                      <input
                        type="number"
                        min={0}
                        max={4}
                        value={editScore1}
                        onChange={(e) => setEditScore1(parseInt(e.target.value) || 0)}
                        className="w-full bg-zinc-900 p-2 rounded text-base border border-zinc-800 text-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-zinc-500 text-[10px] block font-bold">Skor Tim 2: {teams.find(t => t.id === selectedMatchToScore.team2Id)?.name || selectedMatchToScore.team2Id}</label>
                      <input
                        type="number"
                        min={0}
                        max={4}
                        value={editScore2}
                        onChange={(e) => setEditScore2(parseInt(e.target.value) || 0)}
                        className="w-full bg-zinc-900 p-2 rounded text-base border border-zinc-800 text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-500">Catatan/Alasan Hakimwasit (Opsional):</span>
                    <input
                      type="text"
                      placeholder="Contoh: Game berjalan defensif... disahkan oleh Ref Suryo."
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      className="w-full bg-zinc-900 p-2 rounded border border-zinc-850 focus:outline-none text-white text-[11px]"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-red-650 hover:bg-neutral-900 rounded bg-red-650 text-white font-bold border border-red-500 cursor-pointer text-xs"
                    >
                      COMMIT & COUPLING RECALCULATE
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedMatchToScore(null)}
                      className="px-4 py-2 bg-zinc-900 text-zinc-400 rounded hover:bg-zinc-850 cursor-pointer text-xs"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: DATABASE PLAYER & MVP MODIFIER (NEW) */}
        {activeAdminTab === 'players' && (
          <div className="bg-neutral-950 border border-zinc-800 p-6 rounded-lg space-y-6 shadow-xl font-mono text-xs">
            <div className="border-b border-zinc-900 pb-2">
              <h3 className="font-bold text-xs uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                <Award className="h-4 w-4" />
                Database Player & MVP Medals Modifier Panel
              </h3>
              <p className="text-zinc-500 mt-1">Ubah langsung data pembunuhan (kills), assist, dan lencana MVP untuk mentrigger standings dan leaderboard secara dinamis.</p>
            </div>

            {/* Selector Team */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-4 bg-neutral-900/30 p-4 border border-zinc-900 rounded">
                <span className="text-zinc-400 font-bold block mb-1">1. PILIHLAH TIM ESPORTS:</span>
                <select
                  value={selectedPlayerTeamId}
                  onChange={(e) => {
                    setSelectedPlayerTeamId(e.target.value);
                    setSelectedPlayerToEdit(null);
                  }}
                  className="w-full bg-zinc-90 w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-white font-mono focus:outline-none"
                >
                  {teams.map(t => (
                    <option key={t.id} value={t.id}>[{t.tag}] {t.name} (Group {t.group})</option>
                  ))}
                </select>

                <span className="text-zinc-400 font-bold block pt-2 mb-1">2. KLIK NAMA ATLET DI ROSTER UNTUK EDIT:</span>
                <div className="space-y-1.5 max-h-[250px] overflow-y-auto pr-1">
                  {matchRosters.map(p => (
                    <div 
                      key={p.id}
                      onClick={() => {
                        setSelectedPlayerToEdit(p);
                        setPlayerEditName(p.name);
                        setPlayerEditNickname(p.nickname);
                        setPlayerEditRole(p.role);
                        setPlayerEditKills(p.kills);
                        setPlayerEditDeaths(p.deaths);
                        setPlayerEditAssists(p.assists);
                        setPlayerEditMvps(p.mvps);
                        setPlayerEditRating(p.rating);
                      }}
                      className={`p-2.5 bg-neutral-950 hover:bg-zinc-900 border cursor-pointer rounded flex justify-between items-center ${
                        selectedPlayerToEdit?.id === p.id ? 'border-red-500 text-red-400' : 'border-zinc-900'
                      }`}
                    >
                      <div>
                        <span className="font-bold block">{p.nickname}</span>
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{p.role}</span>
                      </div>
                      <div className="text-right text-[10px] text-zinc-400">
                        <p>Rating: <span className="text-cyan-400 font-bold">{p.rating}</span></p>
                        <p>MVPs: <span className="text-yellow-400 font-bold">⭐ {p.mvps}</span></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Editor Column */}
              <div className="md:col-span-2">
                {selectedPlayerToEdit ? (
                  <form onSubmit={handleSavePlayerProfile} className="p-4 border border-zinc-900 bg-neutral-900/10 rounded space-y-4 animate-scaleUp">
                    <h4 className="font-bold text-xs uppercase text-red-400 border-b border-zinc-900 pb-2">
                      3. Edit Roster: {selectedPlayerToEdit.nickname}
                    </h4>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <span>Nama Lengkap Real Atlet *</span>
                        <input 
                          type="text" 
                          required
                          value={playerEditName}
                          onChange={(e) => setPlayerEditName(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white focus:outline-none focus:border-red-500"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <span>Nickname In-Game *</span>
                        <input 
                          type="text" 
                          required
                          value={playerEditNickname}
                          onChange={(e) => setPlayerEditNickname(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white focus:outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <span>Role Spesifikasi Posisi *</span>
                        <select 
                          value={playerEditRole}
                          onChange={(e) => setPlayerEditRole(e.target.value as any)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white font-mono focus:outline-none"
                        >
                          <option value="Jungler">Jungler</option>
                          <option value="Clash Lane">Clash Lane</option>
                          <option value="Mid Lane">Mid Lane</option>
                          <option value="Farm Lane">Farm Lane</option>
                          <option value="Roamer">Roamer</option>
                          <option value="Coach">Coach</option>
                          <option value="Substitute">Substitute</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <span>Combat Rating Index (out of 9.9)</span>
                        <input 
                          type="number" 
                          step="0.1"
                          min="0"
                          max="9.9"
                          value={playerEditRating}
                          onChange={(e) => setPlayerEditRating(parseFloat(e.target.value) || 0)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white focus:outline-none focus:border-red-500 font-bold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      <div className="space-y-1.5">
                        <span>Total Kills</span>
                        <input 
                          type="number" 
                          min="0"
                          value={playerEditKills}
                          onChange={(e) => setPlayerEditKills(parseInt(e.target.value) || 0)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white text-center focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <span>Total Deaths</span>
                        <input 
                          type="number" 
                          min="1"
                          value={playerEditDeaths}
                          onChange={(e) => setPlayerEditDeaths(parseInt(e.target.value) || 0)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white text-center focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <span>Total Assists</span>
                        <input 
                          type="number" 
                          min="0"
                          value={playerEditAssists}
                          onChange={(e) => setPlayerEditAssists(parseInt(e.target.value) || 0)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white text-center focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <span className="text-yellow-400 font-bold">⭐ MVP Medals</span>
                        <input 
                          type="number" 
                          min="0"
                          value={playerEditMvps}
                          onChange={(e) => setPlayerEditMvps(parseInt(e.target.value) || 0)}
                          className="w-full bg-zinc-900 border border-red-900 rounded p-2 text-yellow-400 text-center font-bold font-mono focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        type="submit"
                        className="flex-1 py-2 bg-red-650 hover:bg-neutral-900 border border-red-500 rounded font-bold text-white cursor-pointer"
                      >
                        SIMPAN PERUBAHAN PROFILE ROSTER
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedPlayerToEdit(null)}
                        className="px-4 py-2 bg-zinc-900 text-zinc-450 hover:bg-zinc-850 rounded cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>

                  </form>
                ) : (
                  <div className="h-full border border-zinc-900 bg-neutral-950/40 p-10 rounded flex items-center justify-center text-center text-zinc-650">
                    <p>[ KLIK PILIHAN NAMA ATLET DI PANEL KANAN UNTUK MEMBUKA EDITOR DATABASE PROSES ]</p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 3: MANAGE TEAMS PROFILE */}
        {activeAdminTab === 'teams' && (
          <div className="bg-neutral-950 border border-zinc-800 p-6 rounded-lg space-y-4 shadow-xl font-mono text-xs">
            <div className="border-b border-zinc-900 pb-2 mb-2 flex justify-between items-center">
              <h3 className="font-bold text-xs uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                👥 Database Team & Group Divisions Editor
              </h3>
              <span className="text-zinc-[11px] text-zinc-450 uppercase">Only ROOT_CRITICAL is allowed</span>
            </div>

            <p className="text-zinc-500">Sesuaikan manual penamaan tag, nama tim, bio, atau grup klasemen tim liga.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[300px] overflow-y-auto pr-1">
              {teams.map(t => (
                <div 
                  key={t.id}
                  onClick={() => {
                    setSelectedTeamToEdit(t);
                    setTeamEditName(t.name);
                    setTeamEditTag(t.tag);
                    setTeamEditGroup(t.group);
                    setTeamEditBio(t.bio || '');
                  }}
                  className="p-3 bg-neutral-900/50 hover:bg-zinc-900/60 transition-all rounded border border-zinc-850 cursor-pointer flex justify-between items-center group"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{t.logo || '🛡️'}</span>
                    <div>
                      <span className="font-bold text-zinc-200 group-hover:text-cyan-400 transition-colors">[{t.tag}] {t.name}</span>
                      <span className="block text-[9px] text-zinc-500 uppercase tracking-widest mt-0.5">GROUP {t.group} • Points: {t.points}</span>
                    </div>
                  </div>
                  <Edit className="h-3.5 w-3.5 text-zinc-650 hover:text-white" />
                </div>
              ))}
            </div>

            {selectedTeamToEdit && (
              <div className="bg-neutral-950 border border-red-900/50 p-5 rounded max-w-lg mx-auto space-y-4 animate-scaleUp">
                <span className="font-bold text-xs text-red-400 block uppercase">Manual Edit Profil Tim: [{selectedTeamToEdit.tag}]</span>
                
                <form onSubmit={handleSaveTeamProfile} className="space-y-4 font-mono text-xs text-zinc-300">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-zinc-550">Nama Tim:</span>
                      <input
                        type="text"
                        value={teamEditName}
                        onChange={(e) => setTeamEditName(e.target.value)}
                        required
                        className="w-full bg-zinc-905 bg-neutral-950 border border-zinc-800 p-2 rounded text-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-zinc-550 font-bold block">Tag Singkatan:</span>
                      <input
                        type="text"
                        maxLength={3}
                        value={teamEditTag}
                        onChange={(e) => setTeamEditTag(e.target.value)}
                        required
                        className="w-full bg-zinc-905 bg-neutral-950 border border-zinc-800 p-2 rounded text-white uppercase focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-zinc-550 block mb-1">Grup Klasifikasi:</span>
                      <div className="flex gap-1">
                        {(['A', 'B', 'C', 'D'] as const).map(g => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setTeamEditGroup(g)}
                            className={`px-3 py-1 bg-zinc-950 w-full text-center rounded border cursor-pointer ${
                              teamEditGroup === g ? 'border-cyan-500 text-cyan-400' : 'border-zinc-850 text-zinc-500'
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-zinc-550 block">Bio profil Tim:</span>
                    <textarea
                      value={teamEditBio}
                      onChange={(e) => setTeamEditBio(e.target.value)}
                      rows={3}
                      className="w-full bg-zinc-905 bg-neutral-950 border border-zinc-850 p-2.5 rounded text-white focus:outline-none"
                    />
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      type="submit"
                      className="flex-1 py-1.5 bg-red-650 text-white hover:bg-neutral-900 border border-red-500 rounded font-bold cursor-pointer"
                    >
                      SIMPAN PERUBAHAN
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedTeamToEdit(null)}
                      className="px-4 py-1.5 bg-zinc-900 text-zinc-400 rounded hover:bg-zinc-850 cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: APPROVALS REGISTERED CUSTOM TEAMS */}
        {activeAdminTab === 'registrations' && (
          <div className="bg-neutral-950 border border-zinc-850 p-6 rounded-lg space-y-4 shadow-xl font-mono text-xs">
            <div className="border-b border-zinc-900 pb-2 mb-2">
              <h3 className="font-bold text-xs uppercase tracking-wider text-red-400 flex items-center gap-1">
                <Terminal className="h-4 w-4" />
                Validasi Antrean pendaftaran Roster/Tim Audiens
              </h3>
              <p className="text-zinc-500 mt-1">Garing ini menampilkan tim pendaftar baru. Saat disetujui, kami secara otomatis mendaftarkan roster & membuat data atlet master.</p>
            </div>

            <div className="space-y-3">
              {registrations.length === 0 ? (
                <div className="text-center py-10 text-zinc-600 block">[ DAFTAR ANTREAN PENDAFTARAN KOSONG ]</div>
              ) : (
                registrations.map(reg => (
                  <div 
                    key={reg.id}
                    className={`p-4 border rounded relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                      reg.approved 
                        ? 'border-emerald-950 bg-emerald-950/5 text-zinc-500' 
                        : 'border-zinc-850 bg-neutral-900/20 text-white'
                    }`}
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-zinc-150">[{reg.teamTag}] {reg.teamName}</span>
                        <span className={`px-2 py-0.2 rounded text-[8px] uppercase font-bold tracking-wider ${
                          reg.approved ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/40' : 'bg-yellow-950 text-yellow-500 animate-pulse'
                        }`}>
                          {reg.approved ? 'ACTIVE_PROMOTED' : 'PENDING_DECISION'}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-0.5 text-[11px] text-zinc-400 leading-normal font-sans">
                        <p><strong>Kapten Lapangan:</strong> {reg.captainName} ({reg.captainNickname})</p>
                        <p><strong>Registrasi Date:</strong> {reg.registeredAt}</p>
                        <p><strong>WA Hotlines:</strong> {reg.phone} | Discord ID: {reg.discordId}</p>
                      </div>

                      <div className="pt-1.5 text-[10px] text-zinc-550 leading-relaxed uppercase">
                        <strong>Roster List:</strong> {reg.players.join(', ')}
                      </div>
                    </div>

                    {!reg.approved && (
                      <div className="flex gap-1.5 shrink-0 select-none">
                        <button
                          onClick={() => handleApproveRegistration(reg)}
                          className="px-3.5 py-1.5 rounded bg-emerald-600 font-bold hover:bg-emerald-700 text-black font-sans flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Check className="h-4 w-4 shrink-0" />
                          APPROVE & GEN ACTIVE ROSTERS
                        </button>
                        <button
                          onClick={() => handleDeleteRegistration(reg.id)}
                          className="px-3 py-1.5 bg-zinc-800 hover:bg-red-900 rounded text-zinc-400 hover:text-white cursor-pointer transition-colors"
                          title="Reject"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 5: DATABASE USERS & SECURITY LEVEL PRESENTS (NEW) */}
        {activeAdminTab === 'users' && (
          <div className="bg-neutral-950 border border-zinc-800 p-6 rounded-lg space-y-6 shadow-xl font-mono text-xs">
            <div className="border-b border-zinc-900 pb-2">
              <h3 className="font-bold text-xs uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                <Database className="h-4 w-4" />
                Database User & Cryptographic Security Levels
              </h3>
              <p className="text-zinc-500 mt-1">Gambaran status petugas pengurus operasional turnamen ANVA League Season 1 yang aktif menguasai Command Desk.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OPERATORS.map(op => {
                const isActiveOnDuty = activeOperator.id === op.id;
                return (
                  <div 
                    key={op.id}
                    className={`p-5 rounded border flex flex-col justify-between space-y-4 shadow-xl ${
                      isActiveOnDuty ? 'border-cyan-500' : 'border-zinc-900 bg-neutral-900/20'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-3xl select-none">{op.avatar}</span>
                        <span className={`px-2 py-0.5 rounded text-[8px] uppercase font-bold ${
                          op.clearance === 'ROOT_CRITICAL' ? 'bg-red-950 text-red-400 border border-red-900/30' :
                          op.clearance === 'FIELD_COMMIT' ? 'bg-cyan-950 text-cyan-400 border border-cyan-900/30' :
                          'bg-yellow-950 text-yellow-500'
                        }`}>
                          {op.clearance}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-zinc-200">{op.name}</h4>
                        <p className="text-[10px] text-zinc-500 mt-0.5">{op.title}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-900 space-y-1.5 text-[10px] text-zinc-400">
                      <p><strong>Crypto Sandi Code:</strong> <code className="text-zinc-300 font-bold">{op.code}</code></p>
                      <p><strong>Uplink Status:</strong> {isActiveOnDuty ? '🟢 ACTIVE ON STATION' : '⚪ CONNECTED_OFF'}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-neutral-900/30 p-4 border border-zinc-900 rounded space-y-2 text-[11px] leading-relaxed text-zinc-400">
              <span className="font-bold text-zinc-350 uppercase block text-[10px]">Staff Security Protocols [ISO-27001 ESDIC]:</span>
              <p>Masing-masing sandi unik crypto operator mewakili otorisasi tingkat keamanan. Pengisian skor match hanya diizinkan oleh level <code className="text-cyan-400">FIELD_COMMIT</code> dan <code className="text-red-400">ROOT_CRITICAL</code>. Pengelolaan nama ormas dan bio tim dikontrol murni oleh level <code className="text-red-400">ROOT_CRITICAL</code>.</p>
            </div>
          </div>
        )}

        {/* TAB 6: BACKUPS, LOGS & MAINTENANCE TOOLS */}
        {activeAdminTab === 'ops' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-neutral-950 border border-zinc-800 p-6 rounded-lg space-y-6 shadow-xl font-mono text-xs">
              <div className="border-b border-zinc-900 pb-2">
                <h3 className="font-bold text-xs uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                  <Database className="h-4.5 w-4.5" />
                  Operasional Backup & Seed Recovery Panel
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Export Card */}
                <div className="p-4 bg-zinc-900/40 border border-zinc-850/80 rounded space-y-3.5 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-450 block font-bold uppercase">1. EKSPOR DATA LIGA (.JSON)</span>
                    <p className="text-zinc-500 text-[11px] leading-relaxed mt-1">Unduh cadangan instan seluruh status tim liga, KDA rosters atlet, medali MVP, hasil fixture, dan registrasi penonton.</p>
                  </div>
                  <button
                    onClick={handleExportDatabase}
                    className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-850/80 font-bold block text-center rounded cursor-pointer transition-colors mt-3"
                  >
                    Download Backups (.json)
                  </button>
                </div>

                {/* Backup Database (LocalStorage Dump) Card */}
                <div className="p-4 bg-zinc-900/40 border border-zinc-850/80 rounded space-y-3.5 flex flex-col justify-between border-cyan-900/40">
                  <div>
                    <span className="text-[10px] text-cyan-400 block font-bold uppercase">2. BACKUP DATABASE (LOCALSTORAGE)</span>
                    <p className="text-zinc-500 text-[11px] leading-relaxed mt-1">Trigger unduhan cadangan instan seluruh data Local Storage (termasuk status tim, roster, sponsor, dan log audit) untuk arsip aman.</p>
                  </div>
                  <button
                    onClick={handleBackupDatabase}
                    className="w-full py-2 bg-cyan-950/45 text-cyan-400 hover:bg-cyan-500 hover:text-black border border-cyan-800 font-bold block text-center rounded cursor-pointer transition-all duration-200 mt-3 uppercase"
                  >
                    Backup Database
                  </button>
                </div>

                {/* Reset Factory Seed Card */}
                <div className="p-4 bg-zinc-900/40 border border-zinc-850/80 rounded space-y-3.5 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-450 block font-bold uppercase">3. SEED RESET FABRIK</span>
                    <p className="text-zinc-500 text-[11px] leading-relaxed mt-1">Menghapus seluruh manual editing skor, data edits atlet, dan pendaftaran kustom penonton untuk kembali ke setelan murni pabrik.</p>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm("⚠️ PERINGATAN KERAS: Semua skor pertandingan, asis atlet dan kustom tim akan dihapus bersih ke setelan awal 32 tim pabrik. Anda yakin?")) {
                        onResetDatabase();
                      }
                    }}
                    className="w-full py-2 bg-red-950/40 text-red-500 hover:bg-red-900 hover:text-white border border-red-900/40 font-bold block text-center rounded cursor-pointer transition-colors mt-3"
                  >
                    Format & Wipe Database
                  </button>
                </div>
              </div>

              {/* JSON Overwrite Import Area */}
              <div className="space-y-2 border-t border-zinc-900 pt-4">
                <span className="text-zinc-400 font-bold uppercase block text-[10px]">3. MEMULIHKAN DATABASE CARIK CADANGAN:</span>
                <textarea
                  placeholder="Rekatkan string JSON cadangan ANVA di kolom ini..."
                  value={jsonImportText}
                  onChange={(e) => setJsonImportText(e.target.value)}
                  rows={4}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded p-2.5 font-mono text-[10px] text-zinc-300 focus:outline-none"
                />
                <button
                  onClick={handleImportDatabaseAction}
                  className="px-5 py-2 rounded bg-red-650 hover:bg-red-700 text-white font-sans font-bold cursor-pointer transition-colors"
                >
                  RUN MEMULIHKAN CADANGAN
                </button>
              </div>
            </div>

            {/* Audit Change Logs Side panel */}
            <div className="bg-neutral-950 border border-zinc-800 p-5 rounded-lg space-y-4 shadow-xl font-mono text-xs">
              <div className="border-b border-zinc-850 pb-2">
                <span className="font-bold text-zinc-400 uppercase tracking-widest block font-mono text-[10px]">Log Audit Aktivitas Comm Desk</span>
              </div>
              
              <div className="max-h-[300px] overflow-y-auto space-y-2 pr-1 divide-y divide-zinc-950">
                {changeLogs.length === 0 ? (
                  <div className="text-center py-8 text-zinc-700">Tidak ada audit logs hulu tercatat.</div>
                ) : (
                  [...changeLogs].reverse().map((log, index) => (
                    <div key={index} className="pt-2 first:pt-0">
                      <span className="text-[9px] text-red-500 block font-bold">[AUDIT_LOG_STATION]</span>
                      <p className="text-zinc-400 text-[11px] leading-relaxed mt-0.5">{log}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
