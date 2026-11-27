import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Swords, Sparkles, Award, FileCheck, CheckCircle2, RefreshCw } from 'lucide-react';
import { Registration } from '../types';

interface ContractSigningOverlayProps {
  registration: Registration;
  onClose: () => void;
}

export default function ContractSigningOverlay({ registration, onClose }: ContractSigningOverlayProps) {
  const [phase, setPhase] = useState<'intro' | 'scroll' | 'signing' | 'sealing' | 'sealed' | 'complete'>('intro');
  const [stampAnimation, setStampAnimation] = useState(false);
  const [screenShake, setScreenShake] = useState(false);

  useEffect(() => {
    // 1. Intro curtain displays for 1.2s, then reveal scroll
    const timer1 = setTimeout(() => {
      setPhase('scroll');
    }, 1200);

    // 2. Scroll reveals and settles, then start signing draft automatically
    const timer2 = setTimeout(() => {
      setPhase('signing');
    }, 3200);

    // 3. Signing process takes 2.5s, then trigger seal stamp phase
    const timer3 = setTimeout(() => {
      setPhase('sealing');
    }, 5800);

    // 4. Stamps down 1s into sealing, causing screen shake and flash
    const timer4 = setTimeout(() => {
      setStampAnimation(true);
      setScreenShake(true);
      setPhase('sealed');
      // End screen shake after brief moment
      setTimeout(() => setScreenShake(false), 500);
    }, 6600);

    // 5. Sealed is displayed, then finally transition to fully complete victory screen with button
    const timer5 = setTimeout(() => {
      setPhase('complete');
    }, 8500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, []);

  // Generate floating gold dust particles for cinematic background
  const [particles] = useState(() => 
    Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100 + 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 5 + 4,
      delay: Math.random() * -5,
    }))
  );

  return (
    <AnimatePresence>
      <div className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/95 font-sans transition-all duration-300 ${screenShake ? 'animate-shake' : ''}`}>
        
        {/* Particle Canvas Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: `${p.x}vw`, y: '110vh', opacity: 0 }}
              animate={{
                y: '-10vh',
                opacity: [0, 0.7, 0.7, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: 'linear',
              }}
              className="absolute bg-gradient-to-t from-[#ffe57f] to-[#ffb300] rounded-full blur-[0.5px]"
              style={{
                width: p.size,
                height: p.size,
              }}
            />
          ))}
          {/* Ambient red & gold smoke blobs in background */}
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[150px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-orange-600/5 blur-[130px] animate-pulse duration-10000"></div>
        </div>

        {/* Cinematic Cinematic Borders (Top & Bottom Letterbox) */}
        <div className="absolute top-0 left-0 w-full h-[6%] bg-[#08080a] border-b border-[#2b2518]/45 z-40 flex items-center px-6 justify-between">
          <span className="text-[10px] text-[#d4af37]/60 font-mono tracking-[0.3em] uppercase">SECURE LIGA REGISTER FLOW // HQ CENTRAL</span>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-[9px] text-zinc-500 font-mono">STANDARDS ACTIVE</span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-[6%] bg-[#08080a] border-t border-[#2b2518]/45 z-40 flex items-center px-6 justify-between">
          <span className="text-[9px] text-zinc-500 font-mono">ANVA COVENANT v2.4</span>
          <span className="text-[9px] text-[#d4af37]/60 font-mono tracking-[0.2em] uppercase">HONOR OF KINGS EMPIRE COVENANT</span>
        </div>

        {/* Phase 1: Background dramatic screen overlay sweep */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-gradient-to-tr from-[#020202] via-[#0b0a08] to-[#12100d] z-10 flex items-center justify-center"
        >
          {phase === 'intro' && (
            <motion.div 
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center justify-center text-center space-y-4 z-40"
            >
              <div className="relative flex items-center justify-center w-24 h-24">
                <svg className="absolute inset-0 w-full h-full drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]" viewBox="0 0 100 100">
                  <path d="M50 5 L90 25 L90 65 L50 95 L10 65 L10 25 Z" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M50 12 L82 28 L82 62 L50 86 L18 62 L18 28 Z" fill="none" stroke="#D4AF37" strokeWidth="0.5" opacity="0.4" />
                </svg>
                <Swords className="h-10 w-10 text-[#d4af37] animate-pulse relative z-10" />
              </div>
              <div>
                <h1 className="text-xl font-mono tracking-[0.3em] font-extrabold text-white uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-[#ffe49e] to-[#cfa426]">
                  SUMPAH KESATRIA ARENA
                </h1>
                <p className="text-[10px] text-zinc-500 font-mono tracking-[0.2em] uppercase mt-1">Mengautentikasi Berkas Pendaftaran Roster...</p>
              </div>
            </motion.div>
          )}

          {/* Phase 2+: The Scroll Container */}
          {phase !== 'intro' && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 100 }}
              className="relative z-25 max-w-2xl w-full mx-4 shadow-[0_20px_50px_rgba(0,0,0,0.9)] rounded-lg overflow-hidden flex flex-col"
            >
              
              {/* Outer Golden Framed Box resembling a MOBA scroll artifact */}
              <div className="relative bg-[#0b0c10] border-2 border-double border-[#d4af37]/50 rounded-lg p-4 sm:p-6 md:p-8 overflow-y-auto max-h-[80vh] scrollbar-thin">
                
                {/* Vintage Scroll Borders & Corners */}
                <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#d4af37] pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#d4af37] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#d4af37] pointer-events-none"></div>
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#d4af37] pointer-events-none"></div>

                {/* Subtitle Accent Line */}
                <div className="w-full flex items-center justify-center gap-3 opacity-60 mb-3">
                  <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-[#d4af37]"></div>
                  <div className="w-2 h-2 rotate-45 border border-[#d4af37] bg-[#0c0d12]"></div>
                  <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-[#d4af37]"></div>
                </div>

                {/* Main Header inside Scroll */}
                <div className="text-center space-y-1">
                  <span className="text-[9px] font-mono tracking-[0.4em] text-[#d4af37] uppercase font-bold block">HONOR OF KINGS INDONESIAN LEAGUE</span>
                  <h2 className="text-xl sm:text-2xl font-serif tracking-[#0.15em] text-white uppercase text-center flex items-center justify-center gap-2">
                    🛡️ PIPAH KESAPAKATAN ROSTER 🛡️
                  </h2>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.15em]">COVENANT OF COMBAT - SEASON 1</p>
                </div>

                {/* The Team Metadata Scroll Card Sheet */}
                <div className="mt-6 bg-[#07080a] border border-[#2b2518]/65 rounded p-4 sm:p-5 relative overflow-hidden space-y-4">
                  {/* Subtle Background Dragon watermark or glow */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.04)_0%,transparent_70%)] pointer-events-none"></div>

                  {/* Top Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-[#2b2518]/30 pb-3">
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono block">NAMA TIM / TEAM NAME:</span>
                      <span className="text-sm md:text-base font-bold text-white uppercase tracking-wider font-mono block">
                        [{registration.teamTag}] {registration.teamName}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono block">KAPIDAN TIM / REGISTERED CAPTAIN:</span>
                      <span className="text-sm md:text-base font-bold text-[#d4af37] uppercase tracking-wider font-mono block">
                        {registration.captainNickname}
                      </span>
                      <span className="text-[10px] text-zinc-400 block mt-0.5">({registration.captainName})</span>
                    </div>
                  </div>

                  {/* Roster detail list (Players 2-5) */}
                  <div>
                    <span className="text-[10px] text-[#b5a374]/80 font-mono block mb-2 tracking-wider">ROSTER LENGKAP DIVISI UTAMA (5 INTIS):</span>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                      {registration.players.map((plr, i) => (
                        <div key={i} className="bg-[#121319] border border-[#d4af37]/15 p-2 rounded text-center relative overflow-hidden group">
                          <div className="absolute top-0 left-0 bg-[#d4af37]/10 text-[#d4af37] text-[8px] px-1 font-mono">{i+1}</div>
                          <span className="block text-[10px] font-mono text-zinc-100 truncate mt-1">{plr}</span>
                          <span className="block text-[8px] text-zinc-500 font-mono tracking-tighter mt-0.5 uppercase">
                            {i === 0 ? 'CAPTAIN' : i === 1 ? 'JUNGLER' : i === 2 ? 'MIDLANER' : i === 3 ? 'CLASH' : 'ROAMER'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Contacts Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[#2b2518]/30 pt-3 text-[10px] text-zinc-400 font-mono">
                    <div>
                      <span className="text-zinc-600 block">KONTAK WHATSAPP:</span>
                      <span className="text-zinc-300 font-semibold block">{registration.phone}</span>
                    </div>
                    <div>
                      <span className="text-zinc-600 block">SUREL CORRESPODENCE:</span>
                      <span className="text-zinc-300 font-semibold truncate block">{registration.email}</span>
                    </div>
                    <div>
                      <span className="text-zinc-650 block">DISCORD ID:</span>
                      <span className="text-zinc-300 font-semibold block">{registration.discordId || '-'}</span>
                    </div>
                  </div>
                </div>

                {/* Covenant Oath Text Paragraph */}
                <div className="mt-5 p-3.5 bg-[#17140e] border border-[#d4af37]/25 rounded text-left space-y-2 text-[10px] text-[#b1a280]/90 leading-relaxed font-sans relative">
                  <div className="absolute -top-2 left-3 bg-[#0b0c10] px-2 text-[8px] font-mono text-[#d4af37] border border-[#d4af37]/20 rounded tracking-wider uppercase">SUMPAH PERANG RESMI</div>
                  <p>
                    "Kami, perwakilan tim tertera resmi bersumpah untuk mematuhi regulasi ketat Honor of Kings Indonesian League S1. Kami bersungguh-sungguh menjunjung tinggi nilai sportivitas, anti-matchfixing, anti-bullying, patuh pada keputusan final wasit liga, dan berkomitmen hadir dalam pertandingan offline di Jakarta sesuai jadwal resmi."
                  </p>
                </div>

                {/* Sign and Stamp animations field */}
                <div className="relative h-auto sm:h-20 border border-[#2b2518]/45 bg-[#07080a]/80 rounded mt-5 flex flex-col sm:flex-row items-center justify-between p-4 sm:px-6 overflow-hidden gap-4">
                  
                  {/* Cursive Signature Graphic */}
                  <div className="flex flex-col">
                    <span className="text-[9px] text-zinc-600 font-mono uppercase tracking-wider">Tanda Tangan Elektronik Kapten (Signed)</span>
                    <div className="relative h-10 w-44 mt-1">
                      {/* Animating Golden Ink Trail path representing signing action */}
                      {(phase === 'signing' || phase === 'sealing' || phase === 'sealed' || phase === 'complete') && (
                        <svg className="w-full h-full" viewBox="0 0 150 40">
                          <motion.path
                            d="M 10 25 Q 35 -10, 50 25 T 90 10 T 110 30 Q 125 5, 140 20"
                            fill="none"
                            stroke="#d4af37"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ strokeDasharray: 300, strokeDashoffset: 300 }}
                            animate={{ strokeDashoffset: 0 }}
                            transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.2 }}
                          />
                          <motion.circle
                            cx="140"
                            cy="20"
                            r="2"
                            fill="#fff"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [1, 0] }}
                            transition={{ duration: 0.5, delay: 2.4 }}
                          />
                        </svg>
                      )}
                      {/* Signing dust effect */}
                      {phase === 'signing' && (
                        <div className="absolute top-1/2 left-0 h-2 w-2 rounded-full bg-[#d4af37] blur-[1px] animate-inkTrail pointer-events-none"></div>
                      )}
                    </div>
                  </div>

                  {/* Stamp Seal Graphic Overlay */}
                  <div className="relative flex items-center justify-center w-24 h-24 shrink-0">
                    <AnimatePresence>
                      {stampAnimation && (
                        <motion.div
                          initial={{ scale: 3.5, rotate: -25, opacity: 0 }}
                          animate={{ scale: 1, rotate: -12, opacity: 1 }}
                          transition={{ type: 'spring', damping: 12, stiffness: 180 }}
                          className="absolute z-30 flex items-center justify-center w-20 h-20"
                        >
                          {/* Rich traditional ink seal circle */}
                          <div className="relative flex items-center justify-center w-full h-full rounded-full border-[3px] border-double border-red-600 bg-red-600/5 text-red-600 font-serif font-black select-none text-center shadow-[0_0_15px_rgba(220,38,38,0.25)]">
                            <span className="absolute top-2 text-[6px] font-sans font-bold uppercase tracking-widest text-red-500">HQ VERIFIED</span>
                            <span className="text-[10px] rotate-[1deg] font-serif font-extrabold uppercase border-y border-red-600 py-0.5 tracking-wider">S1 SEALED</span>
                            <span className="absolute bottom-1.5 text-[5px] font-sans tracking-wide text-red-500">INDONESIAN LEAGUE</span>
                            {/* Inner graphical star */}
                            <div className="absolute top-1/2 right-1 transform -translate-y-1/2 text-red-600 text-[6px]">★</div>
                            <div className="absolute top-1/2 left-1 transform -translate-y-1/2 text-red-600 text-[6px]">★</div>
                          </div>
                          
                          {/* Splatter particles on seal landing */}
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: [1, 1.6], opacity: [0.8, 0] }}
                            transition={{ duration: 0.6 }}
                            className="absolute inset-0 rounded-full bg-red-500/35 blur-[2px]"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {!stampAnimation && (
                      <span className="text-[9px] text-zinc-700 font-mono uppercase tracking-wider text-center border border-dashed border-zinc-800 rounded p-1.5 font-bold">
                        AWAITING IMPACT SEAL
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Real-time progress ticker */}
                <div className="mt-4 border-t border-[#2b2518]/20 pt-3 flex justify-between items-center text-[9px] font-mono">
                  <div className="flex items-center gap-1.5 text-zinc-500">
                    <RefreshCw className={`h-2.5 w-2.5 ${phase !== 'complete' && phase !== 'sealed' ? 'animate-spin' : ''}`} />
                    <span>STATUS: </span>
                    <span className={`font-bold ${
                      phase === 'signing' ? 'text-[#d4af37]' :
                      phase === 'sealing' ? 'text-amber-500 animate-pulse' :
                      phase === 'sealed' || phase === 'complete' ? 'text-emerald-400' :
                      'text-zinc-400'
                    }`}>
                      {phase === 'scroll' && "PARCHMENT COVENANT LOADED"}
                      {phase === 'signing' && "SIGNING CAPTAIN'S COVENANT..."}
                      {phase === 'sealing' && "AUTHORIZED SEALS STAMPING..."}
                      {(phase === 'sealed' || phase === 'complete') && "VALIDATED & BOUND TO ARENA!"}
                    </span>
                  </div>
                  <span className="text-zinc-600">ID: {registration.id}</span>
                </div>

              </div>

              {/* Phase 5 Complete Layout - Majestic Victory Splash Reveal */}
              <AnimatePresence>
                {phase === 'complete' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-40 bg-black/95 flex flex-col items-center justify-center p-6 text-center space-y-6"
                  >
                    {/* Golden Crest & Victory FX */}
                    <div className="relative flex items-center justify-center w-28 h-28">
                      {/* Pulse shockwaves */}
                      <div className="absolute w-full h-full rounded-full border border-[#d4af37]/30 animate-ping opacity-60"></div>
                      <div className="absolute w-3/4 h-3/4 rounded-full bg-[#d4af37]/5 blur-xs animate-pulse"></div>

                      <svg className="absolute inset-0 w-full h-full drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]" viewBox="0 0 100 100">
                        <defs>
                          <linearGradient id="crest-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FFF2A3" />
                            <stop offset="60%" stopColor="#D4AF37" />
                            <stop offset="100%" stopColor="#8A640F" />
                          </linearGradient>
                        </defs>
                        <path d="M50 4 L92 23 L92 63 L50 94 L8 63 L8 23 Z" fill="none" stroke="url(#crest-gold)" strokeWidth="3" strokeLinejoin="round" />
                        <circle cx="50" cy="50" r="30" fill="none" stroke="url(#crest-gold)" strokeWidth="1" opacity="0.3" strokeDasharray="3,3" />
                      </svg>
                      
                      <Award className="h-12 w-12 text-[#d4af37] relative z-10 animate-bounce" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-mono tracking-[0.4em] text-[#d4af37] uppercase font-bold block">SUMPAH SELESAI / COVENANT ACCEPTED</span>
                      <h2 className="text-3xl font-extrabold tracking-wide uppercase font-sans text-white">
                        LIGA MEMANGGIL TIM ANDA!
                      </h2>
                      <p className="text-zinc-400 text-xs font-sans max-w-md mx-auto leading-relaxed">
                        Data roster <span className="text-[#d4af37] font-semibold">[{registration.teamTag}] {registration.teamName}</span> berhasil dimutasikan ke HQ Esports Database. Panitia liga akan melakukan audit jaminan dalam waktu 1x24 jam kerja.
                      </p>
                    </div>

                    {/* Gold Action Button */}
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(212,175,55,0.4)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={onClose}
                      className="px-8 py-3.5 rounded bg-gradient-to-r from-[#d4af37] via-[#ffe49e] to-[#cfa426] font-bold font-sans text-black text-xs uppercase tracking-widest cursor-pointer shadow-xl relative overflow-hidden group"
                    >
                      <span className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-shine"></span>
                      MASUK SEBAGAI KESATRIA
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          )}

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
