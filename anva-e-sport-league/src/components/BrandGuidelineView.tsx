import React, { useState } from 'react';
import { Palette, Copy, Check, ShieldAlert, BadgeCheck, Type, Grid3X3, Smartphone, Laptop } from 'lucide-react';

export default function BrandGuidelineView() {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const colors = [
    { name: 'Matte Black', hex: '#0a0a0a', role: 'Dominan Latar Belakang Utama (Deep Canvas)', text: 'text-zinc-600' },
    { name: 'Gunmetal Gray', hex: '#0d0d0d', role: 'Card Container, Header, & Side Rails', text: 'text-zinc-500' },
    { name: 'Titanium Silver', hex: '#e0e0e0', role: 'Warna Font Utama & Display Text', text: 'text-zinc-400' },
    { name: 'White Clear', hex: '#FFFFFF', role: 'Kontras Sorotan & Headline Judul', text: 'text-zinc-300' },
    { name: 'Cyan Glow (Accent)', hex: '#00f2ff', role: 'Aksen Cyber Taktis & Border Aktif', text: 'text-cyan-400' },
  ];

  const handleCopyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 1500);
  };

  return (
    <section className="bg-zinc-950 min-h-screen text-white py-8 px-4 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Brand Banner HUD */}
        <div className="relative border border-zinc-800 bg-neutral-950 p-6 rounded overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 p-2 font-mono text-[9px] text-cyan-400 border-l border-b border-zinc-800 tracking-wider">
            [ GUIDE_MANUAL: BRAND_V1 ]
          </div>
          <div className="flex items-center gap-4 animate-fadeIn">
            <div className="p-3 bg-zinc-900 border border-cyan-805 rounded">
              <Palette className="h-8 w-8 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <p className="text-xs font-mono tracking-widest text-cyan-400 uppercase">[ PEDOMAN IDENTITAS VISUAL RESMI ]</p>
              <h2 className="text-2xl font-bold tracking-tight uppercase font-mono mt-0.5">
                Brand Identity & Guideline S1
              </h2>
              <p className="text-zinc-500 text-xs mt-1">
                Menjaga integritas visual ANVA Esports League agar senantiasa terlihat premium, kokoh, berkarakter taktis militer dan bercita rasa korporatis tingkat tinggi.
              </p>
            </div>
          </div>
        </div>

        {/* Core Swatch Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {colors.map((color) => (
            <div 
              key={color.hex}
              className="bg-neutral-950 border border-zinc-850 rounded p-4 flex flex-col justify-between font-mono space-y-4 shadow-lg group relative hover:border-cyan-500/50 transition-all duration-300"
            >
              <div>
                <div 
                  className="h-20 w-full rounded border border-zinc-900 shadow-inner mb-3 relative overflow-hidden"
                  style={{ backgroundColor: color.hex }}
                >
                  <button
                    onClick={() => handleCopyColor(color.hex)}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs text-white font-sans cursor-pointer font-bold"
                  >
                    {copiedColor === color.hex ? (
                      <>
                        <Check className="h-4.5 w-4.5 text-emerald-400" />
                        <span>COPIED!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-cyan-400" />
                        <span>COPY HEX</span>
                      </>
                    )}
                  </button>
                </div>

                <h4 className="font-bold text-sm text-white">{color.name}</h4>
                <p className="text-xs text-cyan-400 font-semibold mt-0.5">{color.hex}</p>
              </div>

              <div className="border-t border-zinc-900 pt-2 text-[10px] leading-tight">
                <span className="text-zinc-500 block uppercase text-[8px] tracking-wider mb-1 font-bold">PERAN BRANDING:</span>
                <span className="text-zinc-350">{color.role}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Section 2: Typography & Grids Specs split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Typography Card */}
          <div className="bg-neutral-950 border border-zinc-800 p-6 rounded-lg space-y-4 shadow-xl">
            <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-bold flex items-center gap-2 border-b border-zinc-900 pb-3">
              <Type className="h-4.5 w-4.5" />
              Pedoman Tipografi Resmi
            </h3>
            
            <p className="text-xs text-zinc-400 leading-relaxed font-mono">
              ANVA League menggunakan format visual yang tegas dengan keterbacaan tinggi. Font utama yang diintegrasikan adalah **Inter** dan **JetBrains Mono**.
            </p>

            <div className="space-y-4 pt-2">
              <div className="p-4 bg-zinc-900/60 rounded border border-zinc-850/80 font-mono space-y-1.5">
                <span className="text-[9px] text-zinc-500 uppercase font-bold tracking-wider block">HEADING & HEADLINES DISPLAY TYPOGRAPHY:</span>
                <p className="text-2xl font-sans tracking-tight text-white font-extrabold">SPACE GROTESK BOLD</p>
                <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">Digunakan untuk ukuran font besar di banner promosi, cover lembar pengesahan proposal, ataupun slide presentasi halaman pembuka.</p>
              </div>

              <div className="p-4 bg-zinc-900/60 rounded border border-zinc-850/80 font-mono space-y-1.5">
                <span className="text-[9px] text-zinc-500 uppercase font-bold tracking-wider block">BODY TEXT & STATISTICS LABELS:</span>
                <p className="text-xs text-cyan-400 font-semibold uppercase tracking-wider block animate-pulse">JETBRAINS MONO MEDIUM</p>
                <div className="text-[11px] text-zinc-350 leading-relaxed">
                  ABCDEFGHIJKLMOPQRSTUVWXYZ  
                  abcdefghijklmnopqrstuvwxyz  
                  0123456789 (Used for HUD metrics)
                </div>
              </div>
            </div>
          </div>

          {/* Grid Layouts Specifications */}
          <div className="bg-neutral-950 border border-zinc-800 p-6 rounded-lg space-y-4 shadow-xl font-mono">
            <h3 className="font-bold text-xs uppercase tracking-widest text-cyan-400 flex items-center gap-1.5 border-b border-zinc-900 pb-3">
              <Grid3X3 className="h-4.5 w-4.5" />
              Grids, Borders & Safety Zones Area
            </h3>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Aturan peletakan logo pada aset media sosial (Instagram Feed/Story) dan jersey atlet didasarkan pada proporsi matematis grid simetris:
            </p>

            <div className="space-y-3 pt-1 text-[11px] text-zinc-300">
              <div className="flex gap-3 items-start border-l-2 border-cyan-500 pl-3">
                <div>
                  <h4 className="font-semibold text-white uppercase text-xs">Aturan Ruang Kosong Logo (Clear Space Rule)</h4>
                  <p className="text-zinc-500 mt-0.5 leading-relaxed text-[10px]">
                    Sisi terluar perisai logo ANVA tidak boleh didekati oleh elemen grafis lain dengan jarak minimal 1.5x lebar panah internal logo (safety zone 15px).
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start border-l-2 border-cyan-500 pl-3">
                <div>
                  <h4 className="font-semibold text-white uppercase text-xs">Bordering Grid HUD (Glow Specs)</h4>
                  <p className="text-zinc-500 mt-0.5 leading-relaxed text-[10px]">
                    Seluruh card visual wajib menggunakan border tipis gunmetal gray (#1C1D21) dengan ketebalan 1px dan sesekali aksen cyan glow opacity 40% jika dalam keadaan selected/active.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start border-l-2 border-cyan-500 pl-3">
                <div>
                  <h4 className="font-semibold text-white uppercase text-xs">Penyandingan Logo Sponsor</h4>
                  <p className="text-zinc-500 mt-0.5 leading-relaxed text-[10px]">
                    Logo sponsor tidak boleh berwarna gradien jika ditempelkan di backdrop utama. Wajib dikonversi menjadi format monokromatik abu-abu perak atau putih bersih.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Section 3: Visual HUD Layout Creator Simulator */}
        <div className="bg-neutral-950 border border-zinc-800 p-6 rounded-lg space-y-4 shadow-xl font-mono">
          <div className="border-b border-zinc-900 pb-3 mb-2">
            <h3 className="font-bold text-xs uppercase tracking-widest text-cyan-400 flex items-center gap-2">
              <BadgeCheck className="h-5 w-5" />
              Simulasi HUD Layout Screen Pembagi
            </h3>
            <p className="text-xs text-zinc-500 mt-1">Melihat representasi visual penempatan logo ANVA pada layar siaran langsung kustomizer.</p>
          </div>

          {/* Simulated HUD TV Screen */}
          <div className="relative aspect-video max-w-2xl mx-auto rounded border border-zinc-800 bg-zinc-900/40 p-4 overflow-hidden shadow-2xl flex flex-col justify-between">
            {/* Live indicator overlay */}
            <div className="flex justify-between items-center select-none">
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-cyan-950 border border-cyan-800 rounded font-mono text-[8px] text-cyan-400">
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-400 animate-ping"></span>
                <span>HUD DECECT: STANDARD 16:9</span>
              </div>
              <span className="text-[8px] text-zinc-650">PORT-A01 // CAMERA STREAM DELAYED</span>
            </div>

            {/* Simulated Middle Game Area */}
            <div className="text-center space-y-1 py-10">
              <span className="text-3xl filter drop-shadow-[0_0_10px_rgba(6,182,212,0.4)] animate-bounce inline-block">🛡️</span>
              <p className="text-xs font-bold text-white uppercase tracking-widest">[ LAYAR UTAMA GAME HOK INTERNASIONAL ]</p>
              <p className="text-[10px] text-zinc-500">Logo HUD ditempatkan aman di sudut kanan atas untuk mencegah interferensi visual tombol navigasi gamer.</p>
            </div>

            {/* Simulated stream lower-thirds */}
            <div className="flex justify-between items-end border-t border-zinc-800 pt-3">
              <div className="text-[9px] text-zinc-400">
                <span className="text-cyan-400 font-bold block">ANVA LEAGUE S1</span>
                <span>Grand Final BO7 Champion matches</span>
              </div>

              {/* Sponsor placemat */}
              <div className="px-3 py-1 bg-zinc-950 border border-zinc-800 text-[8px] text-zinc-600 rounded">
                SPONSOR LOGO SPACE (TITANIUM ONLY)
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
