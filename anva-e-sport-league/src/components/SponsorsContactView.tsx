import React, { useState } from 'react';
import { ShieldCheck, Mail, MessageSquare, Send, Globe, Radio, PhoneCall, Sparkles, Check, X, Trash2 } from 'lucide-react';
import { SponsorPackage, Sponsor } from '../types';
import { SPONSOR_PACKAGES } from '../data/mockData';

interface SponsorsContactViewProps {
  sponsors: Sponsor[];
  onUpdateSponsors: (updatedSponsors: Sponsor[]) => void;
  isAdmin: boolean;
  onAddLog: (action: string) => void;
}

export default function SponsorsContactView({ sponsors, onUpdateSponsors, isAdmin, onAddLog }: SponsorsContactViewProps) {
  // Uplink Form State
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderBrand, setSenderBrand] = useState('');
  const [senderTier, setSenderTier] = useState('General Query');
  const [senderMessage, setSenderMessage] = useState('');
  const [uplinkLogs, setUplinkLogs] = useState<string[]>([]);
  const [showUplinkSuccess, setShowUplinkSuccess] = useState(false);

  const handleUplinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderEmail || !senderMessage) {
      alert("⚠️ Seluruh form bertanda bintang (*) wajib diisi!");
      return;
    }

    const timestamp = new Date().toLocaleTimeString('id-ID');
    const displayDate = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
    const submittedStr = `${displayDate}, ${timestamp}`;

    // Create real Sponsor record
    const newSponsor: Sponsor = {
      id: `sp-${Date.now()}`,
      name: senderName,
      email: senderEmail,
      brand: senderBrand || senderName,
      tier: (senderTier.split(' ')[0] as any) || 'General Query',
      message: senderMessage,
      approved: false, // Pending admin approval
      submittedAt: submittedStr
    };

    onUpdateSponsors([...sponsors, newSponsor]);
    onAddLog(`Submitted new sponsorship inquiry from ${senderName} (${senderBrand || 'No Brand'})`);

    // Capture simulated transmission
    const log1 = `[${timestamp}] INITIALIZING SECURE UPLINK CHANNELS...`;
    const log2 = `[${timestamp}] PACKING DATAFRAME: Brand: "${senderBrand || 'N/A'}" / Sender: <${senderEmail}>`;
    const log3 = `[${timestamp}] ROUTING TRANSMISSION THROUGH ANVA GATEWAY SECURE PORT... SUCCESS!`;
    
    setUplinkLogs([log3, log2, log1]);
    setShowUplinkSuccess(true);

    // reset fields
    setSenderName('');
    setSenderEmail('');
    setSenderBrand('');
    setSenderMessage('');
    
    setTimeout(() => {
      alert("⚡ SECURE UPLINK INITIATED: Transmisi proposal sponsor berhasil diajukan ke operator! Hubungi admin untuk menyetujui agar tampil di Lobby depan.");
    }, 400);
  };

  return (
    <section className="bg-zinc-950 min-h-screen text-white py-8 px-4 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto space-y-12 animate-fadeIn">
        
        {/* BANNER HEADER HUD */}
        <div className="relative border border-zinc-800 bg-neutral-950 p-6 rounded overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-2 font-mono text-[9px] text-cyan-400 border-l border-b border-zinc-800 tracking-wider">
            [ SEC_FIELD: ANVA_COMM_CO ]
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-950/40 border border-cyan-500 bg-gradient-to-t from-zinc-950 to-neutral-900 rounded">
              <Radio className="h-8 w-8 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <p className="text-xs font-mono tracking-widest text-cyan-400 uppercase">[ PARTNERSHIP & TACTICAL UPLINK DIVISION ]</p>
              <h2 className="text-2xl font-bold tracking-tight uppercase font-mono mt-0.5">
                Kemitraan Sponsor & Kontak Uplink
              </h2>
              <p className="text-zinc-500 text-xs mt-1">
                Akses promosi brand premium kasta nasional, sinergi digital streaming, dan platform interaktif operasional ANVA Esport League Season 1.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 1: SPONSOR TIERS SHOCK & AWE */}
        <div className="space-y-6">
          <div className="border-b border-zinc-900 pb-2 flex justify-between items-center">
            <div>
              <span className="text-[9px] text-cyan-400 font-mono tracking-widest uppercase block">[ TIERS & PACKAGES ]</span>
              <h3 className="font-bold text-xl uppercase font-mono text-white mt-1">Paket Kemitraan Eksklusif</h3>
            </div>
            <span className="text-[10px] font-mono text-zinc-550">[ CHANNELS FOR BRAND EMPOWERMENT ]</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {SPONSOR_PACKAGES.map((pkg, idx) => (
              <div 
                key={pkg.level} 
                className={`relative bg-neutral-950 border p-5 rounded flex flex-col justify-between shadow-xl transition-all duration-200 hover:-translate-y-0.5 ${
                  pkg.level === 'Titanium' ? 'border-cyan-500 shadow-cyan-950/10' :
                  pkg.level === 'Platinum' ? 'border-amber-500/50' :
                  pkg.level === 'Gold' ? 'border-zinc-800' :
                  'border-zinc-900'
                }`}
              >
                {/* Visual Accent */}
                {pkg.level === 'Titanium' && (
                  <div className="absolute top-0 right-0 px-2 py-0.5 bg-cyan-500 text-black font-mono font-bold text-[8px] uppercase tracking-widest rounded-bl">
                    SOLO MAIN PARTNER
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] text-zinc-500 font-mono block uppercase">LEVEL PACK:</span>
                    <h4 className="text-lg font-bold font-mono tracking-tight text-white">{pkg.level}</h4>
                    <span className="text-xs text-zinc-400 block font-mono mt-0.5">{pkg.price} / slot</span>
                  </div>

                  <div className="p-2.5 bg-neutral-900 rounded border border-zinc-850 text-[11px] font-mono text-zinc-500 leading-normal">
                    <strong className="text-zinc-300">Impression Share:</strong> {pkg.exposure}
                  </div>

                  <div className="space-y-1.5 font-sans">
                    <span className="text-[10px] text-zinc-500 font-mono block uppercase tracking-wider">PAKET KEUNTUNGAN UTAMA:</span>
                    <ul className="text-[11px] text-zinc-400 space-y-1">
                      {pkg.benefits.slice(0, 5).map((ben, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-1.5">
                          <span className="text-cyan-400 font-mono shrink-0 select-none">✓</span>
                          <span className="leading-snug">{ben}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-900 text-[10px] font-mono text-zinc-500 flex items-center justify-between">
                  <span>PLANNED SLOTS: {pkg.slots}</span>
                  <span className="text-cyan-400/80">RELIABLE ROI: HIGH</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: TACTICAL UPLINK UPLOAD AND CONTACT FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start font-mono text-xs">
          
          {/* Form Uplink Panel */}
          <div className="bg-neutral-950 border border-zinc-800 p-6 rounded relative shadow-2xl space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-cyan-400 border-b border-zinc-900 pb-2 flex items-center gap-2">
              <Mail className="h-4 w-4 animate-pulse" />
              Sponsor Inquiry & Contact Tactical Transceiver
            </h4>

            <form onSubmit={handleUplinkSubmit} className="space-y-4 text-zinc-300">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span>Nama Lengkap Anda *</span>
                  <input 
                    type="text" 
                    required
                    placeholder="Contoh: Kolonel Adit" 
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div className="space-y-1">
                  <span>Email Korespondensi *</span>
                  <input 
                    type="email" 
                    required
                    placeholder="nama@brandAnda.com" 
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span>Merek Dagang / Organisasi (Opsional)</span>
                  <input 
                    type="text" 
                    placeholder="PT Aero Hardware Indo" 
                    value={senderBrand}
                    onChange={(e) => setSenderBrand(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div className="space-y-1">
                  <span>Kategori Subjek Uplink</span>
                  <select 
                    value={senderTier}
                    onChange={(e) => setSenderTier(e.target.value)}
                    className="w-full bg-neutral-905 bg-neutral-900 border border-zinc-800 rounded p-2 text-white font-mono focus:outline-none focus:border-cyan-500"
                  >
                    <option value="General Query">General Query (Tanya Informasi)</option>
                    <option value="Titanium Partner">Sponsor level Titanium</option>
                    <option value="Platinum Partner">Sponsor level Platinum</option>
                    <option value="Gold Partner">Sponsor level Gold</option>
                    <option value="Silver Partner">Sponsor level Silver</option>
                    <option value="Media Partner">Media & Press Relations</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <span>Pesan Kemitraan / Transmisi Rincian Desk *</span>
                <textarea 
                  required
                  rows={4}
                  placeholder="Deskripsikan proposal sinergi, nominal pendukung, atau detail penayangan logistik media Anda di sini..."
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex gap-2.5 items-stretch pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-cyan-500 hover:bg-cyan-600 font-bold text-black font-sans uppercase rounded cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                >
                  <Send className="h-3.5 w-3.5" />
                  Kirim Transmisi Secure
                </button>
              </div>
            </form>
          </div>

          {/* Secure Uplink simulated telemetry readout */}
          <div className="space-y-6">
            <div className="bg-neutral-950 border border-zinc-800 p-5 rounded relative shadow-xl space-y-4">
              <span className="font-bold text-zinc-400 uppercase tracking-widest block font-mono text-[10px] border-b border-zinc-900 pb-2">
                [ HUD TELEMETRY COMM TRANSCEIVER ]
              </span>
              
              <div className="p-3.5 bg-black border border-zinc-900 rounded font-mono text-[11px] text-zinc-500 space-y-2 leading-relaxed h-[180px] overflow-y-auto select-all">
                {uplinkLogs.length === 0 ? (
                  <p className="text-zinc-650 block">[ STATUS: IDLE WIRELESS BAND // STANDBY ]<br />Menunggu pengiriman form di samping untuk menginisiasi handshaking transmisi...</p>
                ) : (
                  uplinkLogs.map((log, lIdx) => (
                    <p key={lIdx} className={lIdx === 0 ? "text-cyan-400" : "text-zinc-500"}>
                      {log}
                    </p>
                  ))
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 text-zinc-500 text-[11px] font-mono leading-relaxed">
                <div>
                  <p className="font-bold text-zinc-400">Headquarters Arena Location:</p>
                  <p>Cyber Tactical Venue 3,</p>
                  <p>Kebayoran Baru, Jakarta Selatan, ID</p>
                </div>
                <div>
                  <p className="font-bold text-zinc-400">Official Hotlines:</p>
                  <p>⚓ Tel: +62 21-8888-ANVA</p>
                  <p>✉️ Mail: partnerships@anva.esport.id</p>
                </div>
              </div>

            </div>

            <div className="p-4 bg-cyan-950/10 border border-cyan-900/40 rounded flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-cyan-400 shrink-0" />
              <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                <strong className="font-mono text-cyan-300">ANVA Corporate Shield:</strong> Data secure transceive dienkripsi menggunakan protokol militer SSL AES-256. Tidak ada informasi sensitif yang bocor ke browser pihak ketiga.
              </p>
            </div>
          </div>

        </div>

        {/* SECTION 3: ADMIN-ONLY SPONSORS MANAGEMENT BOARD */}
        {isAdmin && (
          <div className="bg-neutral-950 border border-red-900/40 p-6 rounded space-y-6 shadow-2xl">
            <div className="border-b border-zinc-900 pb-2 flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-400 animate-pulse"></span>
                <h4 className="font-bold text-[#ffd54f] uppercase tracking-wider font-mono">
                  🛡️ ADVANCED CORE CONTROL: MODERASI SPONSOR TERKONEKSI
                </h4>
              </div>
              <span className="font-mono text-[10px] text-zinc-500">[ STATS: LIVE_ELEVATION ]</span>
            </div>

            <p className="text-zinc-400 text-xs font-sans">
              Selamat datang, Administrator. Anda memiliki hak otorisasi penuh untuk mengonfirmasi, meloloskan, atau menghapus data mitra brand agar terbit langsung ke halaman Lobby depan ("DISPO APPROVED") dan visual overlay.
            </p>

            <div className="overflow-x-auto border border-zinc-900 rounded bg-black">
              <table className="w-full text-left text-xs font-mono text-zinc-300">
                <thead className="bg-neutral-950 text-zinc-500 text-[10px] uppercase tracking-wider border-b border-zinc-900">
                  <tr>
                    <th className="p-3">Sponsor / Brand</th>
                    <th className="p-3">Nama Pengaju & Kontak</th>
                    <th className="p-3">Level / Tier</th>
                    <th className="p-3">Pesan Kemitraan</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-center">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900">
                  {sponsors.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-6 text-center text-zinc-600 italic">
                        Belum ada data pengajuan dalam database utama.
                      </td>
                    </tr>
                  ) : (
                    sponsors.map((sp) => (
                      <tr key={sp.id} className="hover:bg-neutral-950/60 transition-colors">
                        <td className="p-3 font-bold text-white uppercase tracking-wide">
                          🛡️ {sp.brand}
                        </td>
                        <td className="p-3 space-y-0.5 whitespace-nowrap">
                          <p className="font-semibold text-[#d4af37]">{sp.name}</p>
                          <p className="text-zinc-500 text-[10px]">{sp.email}</p>
                        </td>
                        <td className="p-3">
                          <span className="bg-zinc-900 text-cyan-400 px-2 py-0.5 rounded border border-cyan-900/60 text-[10px]">
                            {sp.tier} Partner
                          </span>
                        </td>
                        <td className="p-3 text-[11px] font-sans text-zinc-400 leading-normal max-w-sm">
                          {sp.message}
                          <p className="text-[10px] text-zinc-550 font-mono mt-1">Diajukan: {sp.submittedAt}</p>
                        </td>
                        <td className="p-3">
                          {sp.approved ? (
                            <span className="text-emerald-400 font-bold flex items-center gap-1 text-[10px] uppercase">
                              ✓ DISETUJUI
                            </span>
                          ) : (
                            <span className="text-yellow-500 font-bold flex items-center gap-1 text-[10px] uppercase animate-pulse">
                              ● PENDING
                            </span>
                          )}
                        </td>
                        <td className="p-3">
                          <div className="flex justify-center items-center gap-2">
                            {sp.approved ? (
                              <button
                                onClick={() => {
                                  const updated = sponsors.map(s => s.id === sp.id ? { ...s, approved: false } : s);
                                  onUpdateSponsors(updated);
                                  onAddLog(`Disproved and hidden sponsor brand: ${sp.brand}`);
                                }}
                                className="px-2 py-1 bg-yellow-950/40 text-yellow-500 border border-yellow-900 hover:bg-yellow-900 hover:text-white rounded cursor-pointer transition-colors text-[10px] font-sans"
                              >
                                Sembunyikan
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  const updated = sponsors.map(s => s.id === sp.id ? { ...s, approved: true } : s);
                                  onUpdateSponsors(updated);
                                  onAddLog(`Approved sponsor brand: ${sp.brand} to Lobby display`);
                                }}
                                className="px-2 py-1 bg-emerald-950/40 text-emerald-450 border border-emerald-900 hover:bg-emerald-900 hover:text-white rounded cursor-pointer transition-colors text-[10px] font-sans font-bold"
                              >
                                Setujui
                              </button>
                            )}

                            <button
                              onClick={() => {
                                if (window.confirm(`Hapus pengajuan sponsor ${sp.brand}?`)) {
                                  onUpdateSponsors(sponsors.filter(s => s.id !== sp.id));
                                  onAddLog(`Deleted sponsor profile entry: ${sp.brand}`);
                                }
                              }}
                              className="p-1 text-red-500 hover:bg-red-950/20 border border-transparent hover:border-red-900 rounded cursor-pointer transition-colors"
                              title="Hapus"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
