import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Navigation from './components/Navigation';
import LeagueViewer from './components/LeagueViewer';
import TeamManager from './components/TeamManager';
import PlayoffsBracket from './components/PlayoffsBracket';
import BrandGuidelineView from './components/BrandGuidelineView';
import MediaKitView from './components/MediaKitView';
import AdminPortal from './components/AdminPortal';
import StatisticsView from './components/StatisticsView';
import SponsorsContactView from './components/SponsorsContactView';
import GoogleWorkspaceHub from './components/GoogleWorkspaceHub';

import { 
  INITIAL_TEAMS, 
  generateInitialMatches, 
  INITIAL_NEWS, 
  INITIAL_GALLERY, 
  PROPOSAL_CHAPTERS,
  generatePlayers
} from './data/mockData';
import { Team, Player, Match, Registration, ProposalChapter, Sponsor } from './types';
import { Calendar, Trophy, Flame, Newspaper, ShieldAlert, BadgeCheck, Users, Shield, Copy, Check, Clock, ChevronRight, Eye } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'viewer' | 'teams' | 'guideline' | 'media' | 'admin' | 'statistics' | 'sponsor' | 'workspace' | 'public-sponsor'>('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [newsLightboxItem, setNewsLightboxItem] = useState<any | null>(null);
  const [galleryLightboxItem, setGalleryLightboxItem] = useState<any | null>(null);

  // Administrative login overlay states
  const [isShowingLoginModal, setIsShowingLoginModal] = useState(false);
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Core Persistent States using Lazy Initialization
  const [teams, setTeams] = useState<Team[]>(() => {
    const saved = localStorage.getItem('anva_teams');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    
    // Fallback: Enrich raw INITIAL_TEAMS with baseline stats calculated from pre-done matches
    const rawBaseTeams: Team[] = INITIAL_TEAMS.map(t => ({
      ...t,
      played: 0,
      wins: 0,
      losses: 0,
      points: 0,
      roundsWon: 0,
      roundsLost: 0
    }));

    const initMatches = generateInitialMatches(rawBaseTeams);
    return rawBaseTeams.map(team => {
      let played = 0;
      let wins = 0;
      let losses = 0;
      let points = 0;
      let roundsWon = 0;
      let roundsLost = 0;

      initMatches.forEach(m => {
        if (m.isCompleted) {
          if (m.team1Id === team.id) {
            played++;
            roundsWon += m.team1Score || 0;
            roundsLost += m.team2Score || 0;
            if (m.winnerId === team.id) {
              wins++;
              points += 3;
            } else {
              losses++;
            }
          } else if (m.team2Id === team.id) {
            played++;
            roundsWon += m.team2Score || 0;
            roundsLost += m.team1Score || 0;
            if (m.winnerId === team.id) {
              wins++;
              points += 3;
            } else {
              losses++;
            }
          }
        }
      });

      return {
        ...team,
        played,
        wins,
        losses,
        points,
        roundsWon,
        roundsLost
      };
    });
  });

  const [matches, setMatches] = useState<Match[]>(() => {
    const saved = localStorage.getItem('anva_matches');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    // Setup group matches plus playoff placeholder nodes
    const baseTeams = INITIAL_TEAMS.map(t => ({
      ...t,
      played: 0, wins: 0, losses: 0, points: 0, roundsWon: 0, roundsLost: 0
    }));
    const groupMatches = generateInitialMatches(baseTeams);
    
    const playoffPlaceholders: Match[] = [
      { id: 'qf1', team1Id: 'Group A #1', team2Id: 'Group B #2', stage: 'Quarter Finals' as any, date: '12 Juli 2026', time: '14:00', isCompleted: false, notes: 'Perempat final bagan atas.' },
      { id: 'qf2', team1Id: 'Group C #1', team2Id: 'Group D #2', stage: 'Quarter Finals' as any, date: '12 Juli 2026', time: '16:30', isCompleted: false, notes: 'Perempat final bagan tengah.' },
      { id: 'qf3', team1Id: 'Group B #1', team2Id: 'Group A #2', stage: 'Quarter Finals' as any, date: '12 Juli 2026', time: '19:00', isCompleted: false, notes: 'Perempat final bagan bawah.' },
      { id: 'qf4', team1Id: 'Group D #1', team2Id: 'Group C #2', stage: 'Quarter Finals' as any, date: '12 Juli 2026', time: '21:30', isCompleted: false, notes: 'Perempat final penutup.' },
      { id: 'sf1', team1Id: 'Winner QF1', team2Id: 'Winner QF2', stage: 'Semi Finals' as any, date: '13 Juli 2026', time: '16:00', isCompleted: false, notes: 'Semifinal pertama.' },
      { id: 'sf2', team1Id: 'Winner QF3', team2Id: 'Winner QF4', stage: 'Semi Finals' as any, date: '13 Juli 2026', time: '19:30', isCompleted: false, notes: 'Semifinal kedua.' },
      { id: 'gf', team1Id: 'Winner SF1', team2Id: 'Winner SF2', stage: 'Grand Final' as any, date: '14 Juli 2026', time: '19:00', isCompleted: false, notes: 'Pertandingan mahkota juara.' }
    ];

    return [...groupMatches, ...playoffPlaceholders];
  });

  const [registrations, setRegistrations] = useState<Registration[]>(() => {
    const saved = localStorage.getItem('anva_registrations');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  const [players, setPlayers] = useState<Player[]>(() => {
    const saved = localStorage.getItem('anva_players');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    const allPlayers: Player[] = [];
    const baseTeams = INITIAL_TEAMS.map(t => ({
      ...t,
      played: 0, wins: 0, losses: 0, points: 0, roundsWon: 0, roundsLost: 0
    }));
    baseTeams.forEach(team => {
      const teamPlayers = generatePlayers(team.id);
      allPlayers.push(...teamPlayers);
    });
    return allPlayers;
  });

  const [proposalChapters, setProposalChapters] = useState<ProposalChapter[]>(() => {
    const saved = localStorage.getItem('anva_chapters');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return PROPOSAL_CHAPTERS;
  });

  const [sponsors, setSponsors] = useState<Sponsor[]>(() => {
    const saved = localStorage.getItem('anva_sponsors');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [
      {
        id: 'sp-1',
        name: 'Rudi Antono',
        email: 'rudi@telkom.co.id',
        brand: 'Telkom Esports Link',
        tier: 'Titanium',
        message: 'Kerjasama eksklusif infrastruktur fiber optic berkecepatan tinggi demi menyokong arena tanding.',
        approved: true,
        submittedAt: '12 Juni 2026, 10:14'
      },
      {
        id: 'sp-2',
        name: 'Kolonel Adit',
        email: 'adit@aerohw.id',
        brand: 'Aero Hardware Indo',
        tier: 'Platinum',
        message: 'Penyediaan 60 unit monitor turnamen profesional 240Hz dan periferal gaming kompetitif.',
        approved: true,
        submittedAt: '13 Juni 2026, 14:22'
      },
      {
        id: 'sp-3',
        name: 'Santi Dewi',
        email: 'dewi@beveneco.com',
        brand: 'Beverage Energy Co',
        tier: 'Gold',
        message: 'Produk minuman berenergi resmi penunjang stamina tanding di panggung utama ANVA.',
        approved: true,
        submittedAt: '14 Juni 2026, 18:30'
      },
      {
        id: 'sp-4',
        name: 'Budi Santoso',
        email: 'budi@gamingclub.id',
        brand: 'Gaming Club App',
        tier: 'Silver',
        message: 'Platform rekrutmen bakat dan pendampingan registrasi turnamen.',
        approved: false,
        submittedAt: '15 Juni 2026, 09:44'
      }
    ];
  });

  const [changeLogs, setChangeLogs] = useState<string[]>(() => {
    const saved = localStorage.getItem('anva_logs');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return ['Database league initialized successfully. Standard seeds loaded.'];
  });

  // Keep Local Storage synced
  useEffect(() => {
    localStorage.setItem('anva_teams', JSON.stringify(teams));
  }, [teams]);

  useEffect(() => {
    localStorage.setItem('anva_matches', JSON.stringify(matches));
  }, [matches]);

  useEffect(() => {
    localStorage.setItem('anva_registrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem('anva_players', JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    localStorage.setItem('anva_chapters', JSON.stringify(proposalChapters));
  }, [proposalChapters]);

  useEffect(() => {
    localStorage.setItem('anva_sponsors', JSON.stringify(sponsors));
  }, [sponsors]);

  useEffect(() => {
    localStorage.setItem('anva_logs', JSON.stringify(changeLogs));
  }, [changeLogs]);

  // Push audit log
  const handleAddLog = (action: string) => {
    const timestamp = new Date().toLocaleTimeString('id-ID');
    setChangeLogs(prev => [...prev, `[${timestamp}] ${action}`]);
  };

  // Database Reset Action
  const handleResetDatabaseToBaseline = () => {
    localStorage.removeItem('anva_teams');
    localStorage.removeItem('anva_matches');
    localStorage.removeItem('anva_registrations');
    localStorage.removeItem('anva_chapters');
    localStorage.removeItem('anva_sponsors');
    localStorage.removeItem('anva_logs');
    localStorage.removeItem('anva_players');
    window.location.reload();
  };

  const handleImportDatabase = (jsonData: string) => {
    const data = JSON.parse(jsonData);
    
    // Support both direct arrays and local storage backup formats
    let teamsVal = data.teams;
    let matchesVal = data.matches;
    let registrationsVal = data.registrations;
    let playersVal = data.players;
    
    if (!teamsVal && data.anva_teams) {
      try {
        teamsVal = typeof data.anva_teams === 'string' ? JSON.parse(data.anva_teams) : data.anva_teams;
      } catch (e) {
        teamsVal = data.anva_teams;
      }
    }
    if (!matchesVal && data.anva_matches) {
      try {
        matchesVal = typeof data.anva_matches === 'string' ? JSON.parse(data.anva_matches) : data.anva_matches;
      } catch (e) {
        matchesVal = data.anva_matches;
      }
    }
    if (!registrationsVal && data.anva_registrations) {
      try {
        registrationsVal = typeof data.anva_registrations === 'string' ? JSON.parse(data.anva_registrations) : data.anva_registrations;
      } catch (e) {
        registrationsVal = data.anva_registrations;
      }
    }
    if (!playersVal && data.anva_players) {
      try {
        playersVal = typeof data.anva_players === 'string' ? JSON.parse(data.anva_players) : data.anva_players;
      } catch (e) {
        playersVal = data.anva_players;
      }
    }

    if (teamsVal && matchesVal && registrationsVal) {
      setTeams(teamsVal);
      setMatches(matchesVal);
      setRegistrations(registrationsVal);
      if (playersVal) {
        setPlayers(playersVal);
      }
      
      // Also restore chapters, sponsors, logs if present in backup
      if (data.anva_chapters) {
        try {
          const chaptersVal = typeof data.anva_chapters === 'string' ? JSON.parse(data.anva_chapters) : data.anva_chapters;
          setProposalChapters(chaptersVal);
        } catch (e) {
          setProposalChapters(data.anva_chapters);
        }
      }
      if (data.anva_sponsors) {
        try {
          const sponsorsVal = typeof data.anva_sponsors === 'string' ? JSON.parse(data.anva_sponsors) : data.anva_sponsors;
          setSponsors(sponsorsVal);
        } catch (e) {
          setSponsors(data.anva_sponsors);
        }
      }
      if (data.anva_logs) {
        try {
          const logsVal = typeof data.anva_logs === 'string' ? JSON.parse(data.anva_logs) : data.anva_logs;
          setChangeLogs(logsVal);
        } catch (e) {
          setChangeLogs(data.anva_logs);
        }
      }
      
      handleAddLog("Imported backup and overwrote database states.");
    } else {
      throw new Error("Payload salah! Berkas harus memiliki array teams, matches, dan registrations, atau objek cadangan LocalStorage penuh.");
    }
  };

  const handleUpdatePlayoffMatchScore = (matchId: string, team1Score: number, team2Score: number, winnerId: string) => {
    setMatches(prevMatches => {
      const updated = prevMatches.map(m => {
        if (m.id === matchId) {
          return {
            ...m,
            team1Score,
            team2Score,
            winnerId,
            isCompleted: true
          };
        }
        return m;
      });

      // Propagate winner to next stage placeholders
      if (matchId === 'qf1' || matchId === 'qf2' || matchId === 'qf3' || matchId === 'qf4') {
        const nextMatchId = (matchId === 'qf1' || matchId === 'qf2') ? 'sf1' : 'sf2';
        const position = (matchId === 'qf1' || matchId === 'qf3') ? 'team1Id' : 'team2Id';
        return updated.map(m => {
          if (m.id === nextMatchId) {
            return {
              ...m,
              [position]: winnerId
            };
          }
          return m;
        });
      }

      if (matchId === 'sf1' || matchId === 'sf2') {
        const position = matchId === 'sf1' ? 'team1Id' : 'team2Id';
        return updated.map(m => {
          if (m.id === 'gf') {
            return {
              ...m,
              [position]: winnerId
            };
          }
          return m;
        });
      }

      return updated;
    });

    handleAddLog(`Updated playoff match ${matchId.toUpperCase()} score to ${team1Score}-${team2Score}. Winner advanced.`);
  };

  // Countdown clock calculation
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('July 01, 2026 16:00:00 GMT+0700').getTime();
    
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  // Generate random static configurations for luxurious gold dust particle background in App
  const [appParticles] = useState(() => 
    Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 2.5 + 1.2,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * -10,
    }))
  );

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-100 selection:bg-[#d4af37] selection:text-black relative overflow-hidden">
      
      {/* Background Animated Luxurious Atmosphere - Honor of Kings Imperial Style */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Deep Imperial Gold Gradient radial circles */}
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-amber-500/5 to-yellow-650/0 blur-[130px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-[#d4af37]/5 to-orange-500/0 blur-[150px] animate-pulse duration-7000" />
        <div className="absolute top-[60%] left-[15%] w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-cyan-500/5 to-blue-600/0 blur-[120px] animate-pulse duration-5000" />
        
        {/* Floating golden sparkling dust */}
        {appParticles.map((pt) => (
          <motion.div
            key={pt.id}
            initial={{ y: '105vh', x: `${pt.left}vw`, opacity: 0 }}
            animate={{
              y: '-10vh',
              opacity: [0, 0.45, 0.45, 0],
            }}
            transition={{
              duration: pt.duration,
              repeat: Infinity,
              delay: pt.delay,
              ease: 'linear',
            }}
            className="absolute bg-gradient-to-t from-[#ffe57f] to-[#ffb300] rounded-full blur-[0.3px]"
            style={{
              width: pt.size,
              height: pt.size,
            }}
          />
        ))}

        {/* Traditional Imperial grid subtle line markings */}
        <div className="absolute inset-y-0 left-10 w-[1px] bg-gradient-to-b from-transparent via-[#d4af37]/5 to-transparent"></div>
        <div className="absolute inset-y-0 right-10 w-[1px] bg-gradient-to-b from-transparent via-[#d4af37]/5 to-transparent"></div>
      </div>

      <div className="relative z-10">
        {/* High-End Header Navigation Bar */}
        <Navigation 
          currentTab={currentTab} 
          setCurrentTab={setCurrentTab} 
          isAdmin={isAdmin}
          onLogout={() => {
            setIsAdmin(false);
            setCurrentTab('home');
            handleAddLog("Root staff logged out safely.");
          }}
          onTriggerMockLogin={() => {
            setIsShowingLoginModal(true);
            setLoginPassword('');
            setLoginError('');
          }}
        />
      </div>

      {/* RENDER VIEW ACCORDING TO TABS */}
      <main className="transition-all duration-300 relative z-10">
        
        {/* TAB 1: HOME OFFICIAL PORTAL */}
        {currentTab === 'home' && (
          <div className="max-w-7xl mx-auto py-12 px-4 space-y-16 animate-fadeIn">
            
            {/* HERO LANDING SLATE */}
            <div className="relative border border-zinc-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/60 via-neutral-950 to-zinc-950 p-10 md:p-16 rounded-lg overflow-hidden flex flex-col items-center text-center space-y-6 shadow-2xl">
              
              {/* Decorative cyan grid HUD line top */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-500/80 to-transparent" />

              <span className="text-[10px] bg-zinc-900 text-cyan-400 px-3.5 py-1.1 rounded border border-cyan-550/30 uppercase tracking-widest font-mono font-extrabold shadow-lg shadow-cyan-950/20">
                Honor of Kings Championship 2026
              </span>

              <h1 className="text-3.5xl md:text-5xl font-black uppercase font-mono tracking-wider max-w-4xl text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-250 to-zinc-400 drop-shadow-lg leading-tight select-all">
                Rise Through Strategy,<br className="hidden sm:inline" /> Fight for Glory
              </h1>

              <p className="text-sm text-zinc-400 font-mono tracking-wide max-w-2xl leading-relaxed italic">
                Situs resmi ANVA E-Sport League Season 1. Melibatkan 32 organisasi esports terkuat memperebutkan mahkota supremasi taktis tertinggi tingkat nasional.
              </p>

              {/* LIVE TIMER COUNTDOWN WIDGET */}
              <div className="grid grid-cols-4 gap-2 md:gap-4 max-w-md w-full bg-neutral-950 border border-zinc-850 p-4 rounded-md font-mono text-center shadow-2xl select-none mt-4">
                <div className="p-2 border-r border-zinc-900">
                  <span className="text-2xl md:text-3.5xl font-extrabold text-cyan-400 block tracking-tight font-sans">
                    {timeLeft.days}
                  </span>
                  <span className="text-[9px] text-zinc-550 uppercase tracking-widest block font-bold">DAYS</span>
                </div>
                <div className="p-2 border-r border-zinc-900">
                  <span className="text-2xl md:text-3.5xl font-extrabold text-cyan-400 block tracking-tight font-sans">
                    {timeLeft.hours}
                  </span>
                  <span className="text-[9px] text-zinc-555 uppercase tracking-widest block font-bold">HOURS</span>
                </div>
                <div className="p-2 border-r border-zinc-900">
                  <span className="text-2xl md:text-3.5xl font-extrabold text-cyan-400 block tracking-tight font-sans">
                    {timeLeft.minutes}
                  </span>
                  <span className="text-[9px] text-zinc-555 uppercase tracking-widest block font-bold">MINS</span>
                </div>
                <div className="p-2">
                  <span className="text-2xl md:text-3.5xl font-extrabold text-cyan-400 block tracking-tight font-sans animate-pulse">
                    {timeLeft.seconds}
                  </span>
                  <span className="text-[9px] text-zinc-555 uppercase tracking-widest block font-bold">SECS</span>
                </div>
              </div>

              {/* Action buttons links */}
              <div className="flex flex-wrap justify-center gap-3 pt-4 select-none">
                <button
                  onClick={() => setCurrentTab('viewer')}
                  className="px-6 py-3 rounded bg-cyan-500 hover:bg-cyan-600 font-sans text-xs font-bold text-black flex items-center gap-2 cursor-pointer transition-colors shadow-lg shadow-cyan-950/20"
                >
                  <Trophy className="h-4 w-4" />
                  LIHAT KLASEMEN & JADWAL
                </button>
              </div>

            </div>

            {/* NEWS DIGEST HUB */}
            <div className="space-y-6">
              <div className="border-b border-zinc-900 pb-2 flex justify-between items-end">
                <div>
                  <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase block">[ PUSAT RIHIL & SELEKSI PERS ]</span>
                  <h3 className="font-bold text-xl uppercase font-mono tracking-wide flex items-center gap-2 mt-0.5 text-white">
                    <Newspaper className="h-5 w-5 text-cyan-400" />
                    Warta Berita ANVA League
                  </h3>
                </div>
                <span className="text-xs text-zinc-500 font-mono hidden sm:inline">[ UPDATED: DAILY COURIER ]</span>
              </div>

              {/* News Grid mapping */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {INITIAL_NEWS.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setNewsLightboxItem(item)}
                    className="bg-neutral-950 border border-zinc-850 hover:border-cyan-500/50 p-6 rounded-md hover:bg-neutral-900/40 cursor-pointer transition-all flex flex-col justify-between h-72 group shadow-lg"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        <span>{item.category}</span>
                        <span>{item.date}</span>
                      </div>
                      <h4 className="font-mono font-bold leading-normal text-white group-hover:text-cyan-400 transition-colors text-sm uppercase tracking-wide">
                        {item.title}
                      </h4>
                      <p className="text-zinc-400 text-xs line-clamp-4 font-sans leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-zinc-900 text-[10px] font-mono text-cyan-400 flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-all">
                      <Eye className="h-3 w-3" />
                      <span>BACA SELENGKAPNYA</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MULTI_CAPTION PHOTO EVENT GALLERY LIGHTBOX */}
            <div className="space-y-6">
              <div className="border-b border-zinc-900 pb-2">
                <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase block">[ SUDUT DIAGRAM & PRODUKSI ]</span>
                <h3 className="font-bold text-xl uppercase font-mono mt-0.5 text-white">Aset Visual Galeri Arena</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {INITIAL_GALLERY.map((gal) => (
                  <div
                    key={gal.id}
                    onClick={() => setGalleryLightboxItem(gal)}
                    className="bg-neutral-950 border border-zinc-850 rounded overflow-hidden cursor-pointer group shadow-lg transition-all hover:-translate-y-0.5 duration-200"
                  >
                    <div className="aspect-video relative overflow-hidden bg-zinc-900 border-b border-zinc-900">
                      <img
                        src={gal.imageUrl}
                        alt={gal.title}
                        referrerPolicy="no-referrer"
                        className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300 pointer-events-none"
                      />
                      <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/80 font-mono text-[8px] text-cyan-400 rounded">
                        {gal.category}
                      </div>
                    </div>
                    <div className="p-3.5 space-y-1">
                      <h4 className="font-mono text-xs font-bold text-zinc-100 uppercase group-hover:text-cyan-400 transition-colors truncate">
                        {gal.title}
                      </h4>
                      <p className="text-[11px] text-zinc-500 leading-normal line-clamp-2">{gal.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SPONSOR LOGO BAR MARQUEE (HUMBLE PLACEHOLDER SLATE) */}
            <div className="p-8 border border-zinc-900 bg-neutral-950/40 rounded text-center space-y-6">
              <span className="text-[9px] text-zinc-650 block uppercase tracking-widest font-mono">MITRA RESMI & SINERGI LIGA (DISPO APPROVED)</span>
              
              <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-80 select-none">
                {sponsors.filter(s => s.approved).length === 0 ? (
                  <span className="font-mono text-xs text-zinc-650">BELUM ADA MITRA SPONSOR YANG DISETUJUI ADMIN</span>
                ) : (
                  sponsors.filter(s => s.approved).map((s) => (
                    <div key={s.id} className="flex flex-col items-center bg-neutral-900/40 border border-zinc-855/60 px-4 py-2.5 rounded hover:border-cyan-550/30 transition-all">
                      <span className="font-mono text-xs font-extrabold text-cyan-400 tracking-wider">
                        🛡️ {s.brand}
                      </span>
                      <span className="text-[8px] font-mono tracking-wider text-[#d4af37] uppercase font-bold mt-0.5">
                        {s.tier} PARTNER
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: LEAGUE STANDING VIEWER AND PLAYOFF BRACKET COMBINED */}
        {currentTab === 'viewer' && (
          <LeagueViewer 
            teams={teams} 
            matches={matches} 
            isAdmin={isAdmin}
            onUpdatePlayoffMatchScore={handleUpdatePlayoffMatchScore}
            onSelectTeam={(tId) => {
              const matchedTeam = teams.find(t => t.id === tId);
              if (matchedTeam) {
                // Instantly open the rosters popup under Team tab
                setCurrentTab('teams');
              }
            }}
          />
        )}

        {/* TAB 4: TEAMS & PLAYERS DATA LIST */}
        {currentTab === 'teams' && (
          <TeamManager 
            teams={teams}
            onAddCustomTeam={(newT) => {
              setTeams(prev => [...prev, newT]);
              handleAddLog(`Manually created new esports team profile: ${newT.name}`);
            }}
            onUpdateTeams={setTeams}
            registrations={registrations}
            onAddRegistration={(newReg) => {
              setRegistrations(prev => [...prev, newReg]);
              handleAddLog(`Submitted new offline tournament registry draft: [${newReg.teamTag}] ${newReg.teamName}`);
            }}
            onUpdateRegistrations={setRegistrations}
            players={players}
            onUpdatePlayers={setPlayers}
            isAdmin={isAdmin}
            matches={matches}
          />
        )}

        {/* TAB 5: STATISTICS & AUTO MVP LEADERBOARDS */}
        {currentTab === 'statistics' && (
          <StatisticsView 
            teams={teams} 
            players={players} 
            onSelectTeam={(tId) => {
              setCurrentTab('teams');
            }} 
          />
        )}

        {/* TAB 6: BRAND GUIDELINE DESCRIPTOR */}
        {currentTab === 'guideline' && (
          <BrandGuidelineView />
        )}

        {/* TAB 7: MEDIA KIT RENDERING HUB */}
        {currentTab === 'media' && (
          <MediaKitView 
            teams={teams} 
            players={players} 
          />
        )}

        {/* TAB 8: SPONSOR TIERS & CONTACT UPLINK */}
        {currentTab === 'sponsor' && (
          <SponsorsContactView 
            sponsors={sponsors}
            onUpdateSponsors={setSponsors}
            isAdmin={isAdmin}
            onAddLog={handleAddLog}
          />
        )}

        {/* TAB 8.5: PUBLIC SPONSORS EXHIBIT */}
        {currentTab === 'public-sponsor' && (
          <div className="max-w-7xl mx-auto py-12 px-4 space-y-12 animate-fadeIn text-white font-mono">
            {/* HUD HEADER */}
            <div className="relative border border-zinc-800 bg-neutral-950 p-6 rounded overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-2 text-[9px] text-cyan-400 border-l border-b border-zinc-800 tracking-wider">
                [ EST: SECURE_CORP_VIEW ]
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-cyan-950/40 border border-cyan-800 bg-gradient-to-t from-zinc-950 to-neutral-900 rounded">
                  <Trophy className="h-8 w-8 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-[10px] tracking-widest text-[#d4af37] uppercase font-bold">[ DISETUJUI OLEH KOMITE COVENANT ]</p>
                  <h2 className="text-2xl font-bold tracking-tight uppercase mt-0.5">
                    Mitra & Pembawa Dana Resmi Liga
                  </h2>
                  <p className="text-zinc-400 text-xs mt-1">
                    Berikut adalah jajaran brand luar biasa yang telah terhubung dan divalidasi oleh dewan juri arbitrase operator ANVA Season 1.
                  </p>
                </div>
              </div>
            </div>

            {/* SPONSOR DECK LIST */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sponsors.filter(s => s.approved).length === 0 ? (
                <div className="col-span-full bg-neutral-950 text-zinc-500 border border-zinc-900 rounded p-16 text-center text-sm">
                  📢 Belum ada mitra sponsor resmi yang diaktifkan oleh pengurus liga hari ini.
                </div>
              ) : (
                sponsors.filter(s => s.approved).map((sp) => (
                  <div key={sp.id} className="relative bg-neutral-950/80 border border-zinc-850 hover:border-cyan-500/30 p-6 rounded group shadow-2xl transition-all duration-200">
                    <div className="absolute top-0 right-0 px-2 py-0.5 bg-neutral-900 text-[#d4af37] text-[8px] uppercase tracking-widest border-l border-b border-zinc-800 font-bold rounded-bl">
                      {sp.tier} Partner
                    </div>

                    <div className="space-y-4">
                      <div>
                        <span className="text-[9px] text-zinc-550 uppercase block">Mitra Terverifikasi:</span>
                        <h4 className="text-sm font-bold text-white tracking-wide uppercase">{sp.brand}</h4>
                        <span className="text-[10px] text-zinc-500 block font-normal mt-0.5">({sp.name})</span>
                      </div>

                      <div className="bg-neutral-900/60 border border-zinc-900 p-3.5 rounded text-xs text-zinc-400 leading-relaxed font-sans italic">
                        "{sp.message}"
                      </div>

                      <div className="flex justify-between items-center text-[9px] text-zinc-600 pt-2 border-t border-zinc-900 leading-none">
                        <span>SYS_CONN: PASS</span>
                        <span>{sp.submittedAt}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* INVITATION FOOTER */}
            <div className="p-6 bg-neutral-950/40 border border-zinc-900 rounded text-center space-y-3">
              <h5 className="font-bold text-white text-xs uppercase tracking-wider">Apakah Anda perwakilan Brand resmi?</h5>
              <p className="text-zinc-500 text-[11px] font-sans max-w-xl mx-auto leading-relaxed">
                Hubungi panitia atau login sebagai administrator pusat untuk mengakses kalkulator rincian bagi penayangan media serta lobi branding liga.
              </p>
            </div>
          </div>
        )}

        {/* TAB 10: GOOGLE WORKSPACE GATEWAY */}
        {currentTab === 'workspace' && (
          <GoogleWorkspaceHub 
            teams={teams}
            matches={matches}
            registrations={registrations}
            players={players}
            onAddLog={handleAddLog}
            onUpdateRegistrations={setRegistrations}
            onUpdateTeams={setTeams}
          />
        )}

        {/* TAB 9: OPERATOR DELEGATE PORTAL */}
        {currentTab === 'admin' && (
          <AdminPortal 
            teams={teams}
            matches={matches}
            registrations={registrations}
            players={players}
            onUpdateTeams={setTeams}
            onUpdateMatches={setMatches}
            onUpdateRegistrations={setRegistrations}
            onUpdatePlayers={setPlayers}
            onResetDatabase={handleResetDatabaseToBaseline}
            onImportDatabase={handleImportDatabase}
            changeLogs={changeLogs}
            onAddLog={handleAddLog}
          />
        )}

      </main>

      {/* FOOTER GENERAL */}
      <footer className="border-t border-zinc-900 bg-neutral-950 py-8 px-4 select-none font-mono text-[11px] text-zinc-550">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p className="font-bold text-zinc-400">ANVA E-Sport League Season 1</p>
            <p>Honor of Kings Championship 2026 • Kebayoran Baru, Jakarta Selatan, ID</p>
          </div>
          <div className="text-center sm:text-right">
            <p>© 2026 PT ANVA Esport Global. All rights reserved.</p>
            <p className="text-cyan-500/60 uppercase">Rise Through Strategy, Fight for Glory</p>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX MODAL 1: News Reader */}
      {newsLightboxItem && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-neutral-950 border border-zinc-800 rounded-lg max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl animate-scaleUp">
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono border-b border-zinc-900 pb-2">
                <span className="uppercase tracking-widest text-[9px] bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded">
                  {newsLightboxItem.category}
                </span>
                <span>{newsLightboxItem.date} by {newsLightboxItem.author}</span>
              </div>

              <h2 className="text-xl md:text-2xl font-bold font-mono text-white tracking-wider uppercase leading-tight select-all">
                {newsLightboxItem.title}
              </h2>

              <p className="text-zinc-300 font-sans leading-relaxed text-xs whitespace-pre-line font-medium select-text">
                {newsLightboxItem.content}
              </p>

              <div className="pt-4 border-t border-zinc-900 flex justify-end font-mono">
                <button
                  onClick={() => setNewsLightboxItem(null)}
                  className="px-4 py-1.5 bg-zinc-900 text-xs hover:bg-zinc-800 text-zinc-400 hover:text-white rounded cursor-pointer"
                >
                  TUTUP PEMBACAAN Berita
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LIGHTBOX MODAL 2: Gallery Image View */}
      {galleryLightboxItem && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="max-w-3xl w-full bg-neutral-950 border border-zinc-850 rounded-lg overflow-hidden shadow-2xl animate-scaleUp font-mono">
            <div className="aspect-video relative bg-black">
              <img 
                src={galleryLightboxItem.imageUrl} 
                alt={galleryLightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain pointer-events-none"
              />
            </div>
            <div className="p-5 space-y-2 border-t border-zinc-900">
              <span className="text-[9px] text-cyan-400 uppercase tracking-widest">{galleryLightboxItem.category}</span>
              <h3 className="font-bold text-white text-sm uppercase">{galleryLightboxItem.title}</h3>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">{galleryLightboxItem.description}</p>
              
              <div className="flex justify-end pt-3">
                <button
                  onClick={() => setGalleryLightboxItem(null)}
                  className="px-4 py-1.5 bg-zinc-900 select-none text-xs text-zinc-400 hover:text-white rounded cursor-pointer"
                >
                  Close Viewer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STAFF KEY SECURE TERMINAL SHIELD MODAL */}
      {isShowingLoginModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-neutral-950 border-2 border-red-950/60 rounded-md max-w-sm w-full p-6 shadow-2xl space-y-5 font-mono text-xs">
            
            <div className="border-b border-zinc-900 pb-3 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
              <span className="font-bold text-red-500 uppercase tracking-widest">STAFF SHIELD: ACCESS_VERIFY</span>
            </div>

            <p className="text-zinc-400 leading-normal">
              Masukkan kunci dek operator hulu untuk mengesahkan nilai skor pertandingan dan mereview berkas registrasi audiens.
            </p>

            <div className="p-3 bg-red-950/5 border border-red-900/30 rounded text-red-400 text-[10px] uppercase leading-relaxed font-semibold">
              🔑 KUNCI DEMO LOGIN: <code className="text-white select-all">anva2026</code>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (loginPassword === 'anva2026') {
                  setIsAdmin(true);
                  setIsShowingLoginModal(false);
                  setCurrentTab('admin');
                  handleAddLog("Root staff successfully signed in into Operator Desk.");
                } else {
                  setLoginError("KREDENSIAL SALAH: Kunci akses yang dimasukkan tidak cocok!");
                }
              }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <span className="text-zinc-500">OPERATOR SECRET ACCESS KEY:</span>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-850 rounded px-3 py-2 text-white focus:outline-none focus:border-red-500 text-center tracking-widest"
                />
              </div>

              {loginError && (
                <p className="text-[10px] text-red-400 text-center leading-normal">
                  ⚠️ {loginError}
                </p>
              )}

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2 bg-red-950/40 border border-red-900 text-red-400 font-bold hover:bg-red-900 hover:text-white rounded cursor-pointer transition-colors"
                >
                  DE-SHIELD KEY
                </button>
                <button
                  type="button"
                  onClick={() => setIsShowingLoginModal(false)}
                  className="px-4 py-2 bg-zinc-900 text-zinc-400 border border-zinc-805 hover:text-white rounded cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
