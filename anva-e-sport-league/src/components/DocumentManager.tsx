import React, { useState } from 'react';
import { ProposalChapter, SlideContent, SponsorPackage } from '../types';
import { FileText, Sliders, Presentation, Sparkles, Download, Search, Check, Send, Calculator, Maximize2, Minimize2, ChevronLeft, ChevronRight, Eye, RefreshCw } from 'lucide-react';
import { SPONSOR_PACKAGES, PROPOSAL_CHAPTERS, POWER_POINT_SLIDES } from '../data/mockData';

interface DocumentManagerProps {
  proposalChapters: ProposalChapter[];
  onUpdateChapters: (newChapters: ProposalChapter[]) => void;
  onAddLog: (action: string) => void;
}

export default function DocumentManager({ proposalChapters, onUpdateChapters, onAddLog }: DocumentManagerProps) {
  const [activeDocType, setActiveDocType] = useState<'proposal' | 'ppt' | 'sponsor_tool'>('proposal');
  
  // Proposal States
  const [selectedChapterId, setSelectedChapterId] = useState(proposalChapters[0]?.id || 'ch1');
  const [proposalSearchQuery, setProposalSearchQuery] = useState('');

  // Slide Presenter States
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreenSlides, setIsFullscreenSlides] = useState(false);
  const [deckType, setDeckType] = useState<'corporate' | 'sponsorship'>('corporate');

  // AI Gemini Generator Assistant States
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResult, setAiResult] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiError, setAiError] = useState('');

  // Interactive Sponsor Calculator States
  const [selectedPackLevel, setSelectedPackLevel] = useState<'Titanium' | 'Platinum' | 'Gold' | 'Silver'>('Titanium');
  const [customBudget, setCustomBudget] = useState(250000000);
  const [customTermCount, setCustomTermCount] = useState(1);

  // Get active items
  const activeChapter = proposalChapters.find(c => c.id === selectedChapterId) || proposalChapters[0];

  // Filter Chapters based on Search
  const filteredChapters = proposalChapters.filter(c => 
    c.title.toLowerCase().includes(proposalSearchQuery.toLowerCase()) ||
    c.content.toLowerCase().includes(proposalSearchQuery.toLowerCase())
  );

  // Handle slide navigations
  const nextSlide = () => {
    if (currentSlideIndex < POWER_POINT_SLIDES.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  const currentSlide = POWER_POINT_SLIDES[currentSlideIndex];

  // Call Gemini API Server-Side Route
  const handleGenerateAiText = async () => {
    if (!aiPrompt.trim()) {
      alert("Masukkan ide tulisan Anda terlebih dahulu.");
      return;
    }
    setIsAiGenerating(true);
    setAiError('');
    setAiResult('');

    try {
      const response = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: aiPrompt,
          systemInstruction: "You are an elite Indonesian esport legal writer and sponsorship strategist. Produce authoritative, premium corporate text that fits professional esports league documents. Write exclusively in formal Indonesian and respect esports terminologies."
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gagal berkompetisi dengan server Gemini.");
      }

      setAiResult(data.text || "Tidak ada respon teks dihasilkan dari model.");
      onAddLog(`Generated proposal content via Gemini AI: "${aiPrompt.slice(0, 30)}..."`);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "An error occurred during Gemini AI call.");
    } finally {
      setIsAiGenerating(false);
    }
  };

  // Append AI generated content to the selected proposal chapter
  const handleAppendAiToChapter = () => {
    if (!aiResult) return;
    
    const updated = proposalChapters.map(c => {
      if (c.id === selectedChapterId) {
        return {
          ...c,
          content: c.content + "\n\n### [DRAFT TAMBAHAN AI GEMINI]\n" + aiResult
        };
      }
      return c;
    });

    onUpdateChapters(updated);
    setAiResult('');
    setAiPrompt('');
    alert("Draft tambahan AI berhasil ditempelkan di bagian bawah Bab ini!");
    onAddLog(`Appended AI results to chapter: ${selectedChapterId}`);
  };

  // Compute calculated metrics for Sponsor Packages
  const activePackageData = SPONSOR_PACKAGES.find(p => p.level === selectedPackLevel) || SPONSOR_PACKAGES[0];
  const calculatedImpressions = Math.round((customBudget / 100) * 1.5);
  const projectedROIPercent = selectedPackLevel === 'Titanium' ? 350 : 
                             selectedPackLevel === 'Platinum' ? 220 :
                             selectedPackLevel === 'Gold' ? 150 : 110;
  const computedROIValue = Math.round(customBudget * (projectedROIPercent / 100));

  return (
    <section className="bg-zinc-950 min-h-screen text-white py-8 px-4 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* UPPER TOGGLE DECK */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-zinc-950 p-4 border border-zinc-850 rounded">
          <div>
            <h2 className="text-xl font-bold font-mono uppercase tracking-wider text-cyan-400">
              [ PUSAT ARSIP & KENDALI DOKUMEN INTEGRASI ]
            </h2>
            <p className="text-zinc-500 text-xs mt-0.5">Edit proposal formal, pelajari PPT presentasi sponsor, dan hitung ROI sponsor penawaran Anda.</p>
          </div>

          {/* Nav pills */}
          <div className="flex gap-1 bg-zinc-900/50 p-1 rounded border border-zinc-800">
            <button
              onClick={() => setActiveDocType('proposal')}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-mono rounded cursor-pointer transition-all ${
                activeDocType === 'proposal'
                  ? 'bg-cyan-500 text-black font-bold font-sans'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              PROPOSAL FORMAL (50 HLM)
            </button>
            <button
              onClick={() => setActiveDocType('ppt')}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-mono rounded cursor-pointer transition-all ${
                activeDocType === 'ppt'
                  ? 'bg-cyan-500 text-black font-bold font-sans'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              SLIDE PRESENTASI PPT
            </button>
            <button
              onClick={() => setActiveDocType('sponsor_tool')}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-mono rounded cursor-pointer transition-all ${
                activeDocType === 'sponsor_tool'
                  ? 'bg-cyan-500 text-black font-bold font-sans'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              PAKET SPONSOR & KALKULATOR ROI
            </button>
          </div>
        </div>

        {/* VIEW 1: PROPOSAL FORMAL VIEW & AI INTEGRATION */}
        {activeDocType === 'proposal' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Left Column: Chapters Directory Tree */}
            <div className="space-y-4">
              <div className="bg-neutral-950 p-4 border border-zinc-800 rounded space-y-3 shadow-xl">
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-450 block font-bold">Direktori Bab Dokumen</span>
                
                {/* Search in proposal */}
                <div className="relative">
                  <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Cari konten proposal..."
                    value={proposalSearchQuery}
                    onChange={(e) => setProposalSearchQuery(e.target.value)}
                    className="w-full bg-neutral-900 text-xs border border-zinc-800 rounded pl-8 pr-3 py-1.5 text-white focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>

                {/* Chapters List */}
                <div className="max-h-[380px] overflow-y-auto space-y-1 pr-1">
                  {filteredChapters.map((ch) => (
                    <button
                      key={ch.id}
                      onClick={() => setSelectedChapterId(ch.id)}
                      className={`w-full text-left p-2.5 rounded text-[11px] font-mono leading-tight hover:bg-zinc-900 cursor-pointer block border border-transparent transition-all ${
                        selectedChapterId === ch.id
                          ? 'bg-zinc-900 border-zinc-800 text-cyan-400 font-bold'
                          : 'text-zinc-405'
                      }`}
                    >
                      <p className="text-zinc-400 font-bold uppercase tracking-wider text-[9px] mb-0.5">BAB {ch.order}</p>
                      <span className="truncate block">{ch.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* PDF Exporter Panel Mockup */}
              <div className="bg-gradient-to-t from-neutral-950 to-zinc-900 p-4 border border-zinc-800 rounded text-center space-y-3 shadow-lg">
                <p className="text-[10px] text-zinc-400 font-mono">Draf dokumen ini telah diformat secara legal dan siap diekspor.</p>
                <button
                  onClick={() => {
                    const printWindow = window.open('', '_blank');
                    if (printWindow) {
                      printWindow.document.write(`
                        <html>
                          <head>
                            <title>ANVA E-Sport League Season 1 - Proposal Resmi</title>
                            <style>
                              body { font-family: monospace; padding: 40px; color: #111; line-height: 1.6; }
                              h1, h2, h3 { border-bottom: 1px solid #ddd; padding-bottom: 5px; color: #111; }
                              pre { background: #f4f4f4; padding: 10px; border-left: 3px solid #ccc; font-size: 12px; }
                              table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                              th, td { border: 1px solid #ddd; padding: 10px; font-size: 12px; text-align: left; }
                              th { background: #fafafa; }
                            </style>
                          </head>
                          <body>
                            <h2>ANVA E-SPORT LEAGUE - PROPOSAL RESMI SEASON 1 (HONOR OF KINGS CHAMPIONSHIP 2026)</h2>
                            <hr/>
                            <h3>${activeChapter.title}</h3>
                            <div>${activeChapter.content.replace(/\n/g, '<br/>')}</div>
                          </body>
                        </html>
                      `);
                      printWindow.document.close();
                      printWindow.print();
                    }
                  }}
                  className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 font-sans text-xs font-semibold text-white rounded border border-zinc-750 flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  Print / Ekspor Cetak PDF
                </button>
              </div>
            </div>

            {/* Core Doc Content Viewer (Markdown Style) */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-neutral-950 border border-zinc-800 rounded p-6 shadow-xl max-h-[600px] overflow-y-auto relative bg-gradient-to-br from-zinc-950 to-neutral-950" id="proposal-printable">
                
                {/* Print watermark watermark decor */}
                <div className="absolute top-4 right-4 p-1 rounded font-mono text-[8px] text-zinc-700 select-none">
                  [ ORIGINAL TRANSMISSION CORE FILE ]
                </div>

                <div className="prose prose-invert max-w-none text-zinc-300 font-mono text-[12px] leading-relaxed whitespace-pre-line space-y-4">
                  {/* Displays chapter text */}
                  {activeChapter.content}
                </div>
              </div>
            </div>

            {/* AI Document Generation Panel (Gemini SDK powered) */}
            <div className="space-y-4">
              <div className="bg-neutral-950 border border-zinc-800 p-5 rounded space-y-4 shadow-xl">
                <div className="flex items-center gap-1.5 border-b border-zinc-900 pb-3 mb-2">
                  <Sparkles className="h-5 w-5 text-cyan-400 animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-widest text-white font-bold">Asisten AI Gemini</span>
                </div>

                <p className="text-[11px] text-zinc-500 leading-normal font-mono">
                  Gunakan kecerdasan Gemini 3.5 secara hulu untuk menghasilkan rilis penawaran sponsor baru, kuis digital, atau legal klausul kustom.
                </p>

                {/* Prompt box */}
                <div className="space-y-2">
                  <span className="text-[10px] text-zinc-400 font-mono uppercase block">Saran Deskripsi Ide:</span>
                  <textarea
                    placeholder="Contoh: Buatkan naskah penayangan iklan komersial berdurasi 30 detik untuk brand kopi sponsor level Titanium..."
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    rows={4}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded p-2.5 text-[11px] font-mono focus:outline-none focus:border-cyan-500 text-white placeholder:text-zinc-650"
                  />
                </div>

                <button
                  onClick={handleGenerateAiText}
                  disabled={isAiGenerating}
                  className="w-full py-2 rounded bg-cyan-500 hover:bg-cyan-600 font-sans text-xs font-bold text-black flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isAiGenerating ? 'animate-spin' : ''}`} />
                  {isAiGenerating ? 'MENGOLAH IDE AI...' : 'JALANKAN GENERASI AI'}
                </button>

                {aiError && (
                  <p className="text-[10px] bg-red-950/40 text-red-400 border border-red-900 p-2 rounded leading-relaxed font-mono">
                    ⚠️ {aiError}
                  </p>
                )}

                {/* Results Screen */}
                {aiResult && (
                  <div className="space-y-3 border-t border-zinc-900 pt-3">
                    <span className="text-[10px] text-cyan-400 font-mono uppercase font-semibold block">HASIL GENERASI RESMI:</span>
                    <div className="bg-zinc-900/60 p-3 rounded border border-zinc-800 font-mono text-[11px] text-zinc-300 max-h-40 overflow-y-auto leading-relaxed select-text">
                      {aiResult}
                    </div>
                    <button
                      onClick={handleAppendAiToChapter}
                      className="w-full py-1.5 bg-cyan-950 text-cyan-400 border border-cyan-800/60 font-mono text-[10px] font-bold rounded hover:bg-cyan-900 cursor-pointer text-center block transition-colors"
                    >
                      ✓ TEMPELKAN HASIL DI BAB AKTIF
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* VIEW 2: PowerPoint PRESENTATION SLIDE PREVIEWER */}
        {activeDocType === 'ppt' && (
          <div className="space-y-6">
            
            {/* Mode Controls */}
            <div className="flex flex-wrap justify-between items-center gap-2 bg-neutral-950 p-3 border border-zinc-800 rounded">
              <div className="flex gap-2">
                <button
                  onClick={() => { setDeckType('corporate'); setCurrentSlideIndex(0); }}
                  className={`px-3 py-1 text-xs font-mono rounded cursor-pointer transition-colors ${
                    deckType === 'corporate' ? 'bg-cyan-550 border border-cyan-500 text-cyan-400 font-bold' : 'text-zinc-500'
                  }`}
                >
                  [ DECK PITCH 40 SLIDES ]
                </button>
              </div>

              <div className="flex items-center gap-3 font-mono text-xs">
                <span>Slide: {currentSlideIndex + 1} of {POWER_POINT_SLIDES.length}</span>
                <button
                  onClick={() => setIsFullscreenSlides(!isFullscreenSlides)}
                  className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 rounded border border-zinc-800 flex items-center gap-1 cursor-pointer transition-all"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span>Interactive Fullscreen Preview</span>
                </button>
              </div>
            </div>

            {/* Core Slide Container (Highly Immersive and stylized based on layout type) */}
            <div className={`relative border border-zinc-800 rounded-lg p-8 shadow-2xl transition-all duration-300 ${
              isFullscreenSlides 
                ? 'fixed inset-0 bg-neutral-950 p-16 z-50 flex flex-col justify-between'
                : 'min-h-[380px] bg-neutral-950 bg-gradient-to-tr from-black via-zinc-950 to-neutral-900 border-2'
            }`}>
              
              {/* Overlay HUD graphics decorations */}
              <div className="absolute top-4 left-4 p-1.5 border-l border-zinc-800 font-mono text-[8px] tracking-widest text-zinc-500">
                [ SLIDE PRESENTATION PITCH // HOK CHAMPIONSHIP 2026 ]
              </div>
              <div className="absolute top-4 right-4 p-1.5 border-r border-zinc-800 font-mono text-[8px] tracking-widest text-zinc-500">
                [ DECK SLIDE {currentSlideIndex + 1} ]
              </div>

              {isFullscreenSlides && (
                <button 
                  onClick={() => setIsFullscreenSlides(false)}
                  className="absolute top-10 right-10 px-3 py-1.5 bg-red-950/40 text-red-400 border border-red-900/40 font-mono text-xs hover:bg-red-900 hover:text-white cursor-pointer rounded"
                >
                  ✕ EXIT FULLSCREEN (ESC)
                </button>
              )}

              {/* Main slide interior layout */}
              <div className="py-8 max-w-3xl mx-auto space-y-6 flex-1 flex flex-col justify-center">
                
                {/* Visual rendering logic based on slide meta style */}
                {currentSlide.type === 'title' ? (
                  <div className="text-center space-y-4 animate-fadeIn">
                    <span className="text-[10px] bg-cyan-950 text-cyan-400 px-3 py-1 rounded-full border border-cyan-800/40 uppercase tracking-widest font-mono select-none font-bold">
                      ANVA E-Sport League Season 1
                    </span>
                    <h1 className="text-3.5xl font-black uppercase font-mono tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-cyan-400 drop-shadow-xl select-all">
                      {currentSlide.title}
                    </h1>
                    <p className="text-zinc-400 text-sm font-mono tracking-widest select-none italic text-center">
                      - {currentSlide.subtitle} -
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-fadeIn">
                    <div className="space-y-4">
                      <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase block">[ OBJECTIVE INDEX ]</span>
                      <h2 className="text-xl font-bold uppercase font-sans border-b border-zinc-900 pb-2 text-white">
                        {currentSlide.title}
                      </h2>
                      <p className="text-xs text-zinc-400 font-mono tracking-wide">{currentSlide.subtitle}</p>
                      
                      {/* Bullet points mapping */}
                      <ul className="space-y-2.5 text-xs text-zinc-300 font-mono">
                        {currentSlide.content.map((bullet, i) => (
                          <li key={i} className="flex gap-2 items-start">
                            <span className="text-cyan-400 shrink-0">▸</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right column displays graphic indicators based on slide visualData */}
                    <div className="bg-neutral-900/60 border border-zinc-800/80 p-6 rounded flex flex-col items-center justify-center text-center space-y-3 font-mono">
                      {currentSlide.visualData ? (
                        <>
                          <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                            {currentSlide.visualData.label}
                          </span>
                          <span className="text-4xl font-extrabold text-cyan-400 animate-pulse tracking-tight font-sans block">
                            {currentSlide.visualData.value || currentSlide.visualData.price}
                          </span>
                          <span className="text-[11px] text-zinc-450 block truncate">
                            {currentSlide.visualData.subtitle || 'Proyeksi Sesi Kemitraan'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Sliders className="h-10 w-10 text-cyan-400 animate-spin text-center w-full block mb-2" />
                          <span className="text-xs text-zinc-550 block italic">Interactive HUD Visualizer</span>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Slide controls at footer */}
              <div className="flex justify-between items-center border-t border-zinc-900 pt-4 mt-6 select-none max-w-3xl mx-auto">
                <button
                  onClick={prevSlide}
                  disabled={currentSlideIndex === 0}
                  className="px-4 py-1.5 rounded bg-zinc-900 border border-zinc-800 hover:border-cyan-500 hover:text-cyan-400 text-xs font-mono flex items-center gap-1 cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
                >
                  <ChevronLeft className="h-4 w-4" />
                  PREVIOUS
                </button>
                <span className="text-xs text-zinc-500 font-mono">Slide {currentSlideIndex + 1} of {POWER_POINT_SLIDES.length}</span>
                <button
                  onClick={nextSlide}
                  disabled={currentSlideIndex === POWER_POINT_SLIDES.length - 1}
                  className="px-4 py-1.5 rounded bg-zinc-900 border border-zinc-800 hover:border-cyan-500 hover:text-cyan-400 text-xs font-mono flex items-center gap-1 cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
                >
                  NEXT
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 3: DYNAMIC ROI SPONSOR CALCULATOR TOOL */}
        {activeDocType === 'sponsor_tool' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Column 1 & 2: Budget Config */}
            <div className="lg:col-span-2 bg-neutral-950 border border-zinc-800 p-6 rounded space-y-6 shadow-2xl">
              <div className="border-b border-zinc-800 pb-4 mb-2">
                <h3 className="font-mono text-sm uppercase tracking-widest text-cyan-400 font-bold flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Kalkulator ROI & Distribusi Branding Sponsor
                </h3>
                <p className="text-xs text-zinc-500 mt-1">Ubah level sponsorship atau tentukan anggaran kustom Anda untuk melihat estimasi jangkauan media langsung.</p>
              </div>

              {/* Level Tiers Selector */}
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-zinc-400 font-mono uppercase block">Sponsor Level Terkait:</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
                  {(['Titanium', 'Platinum', 'Gold', 'Silver'] as const).map((lvl) => {
                    const foundLevelData = SPONSOR_PACKAGES.find(p => p.level === lvl);
                    return (
                      <button
                        key={lvl}
                        onClick={() => {
                          setSelectedPackLevel(lvl);
                          const cleanPrice = parseInt(foundLevelData?.price.replace(/[^0-9]/g, '') || '0');
                          setCustomBudget(cleanPrice);
                        }}
                        className={`p-3.5 border rounded cursor-pointer text-left transition-all ${
                          selectedPackLevel === lvl
                            ? 'border-cyan-400 bg-cyan-950/20 text-cyan-400'
                            : 'border-zinc-900 bg-neutral-900 hover:bg-neutral-850'
                        }`}
                      >
                        <span className="text-[10px] uppercase text-zinc-500 block font-bold">LEVEL</span>
                        <span className="text-sm font-black block mt-0.5">{lvl}</span>
                        <span className="text-[10px] text-zinc-400 block mt-1">{foundLevelData?.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Slider customization budget */}
              <div className="space-y-4 border-t border-zinc-900 pt-4 font-mono">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400 font-semibold uppercase">Anggaran Kontribusi Kustom:</span>
                  <span className="text-cyan-400 font-bold text-sm">
                    Rp {customBudget.toLocaleString('id-ID')}
                  </span>
                </div>

                <input
                  type="range"
                  min={10000000}
                  max={500000000}
                  step={5000000}
                  value={customBudget}
                  onChange={(e) => setCustomBudget(parseInt(e.target.value))}
                  className="w-full bg-zinc-900 accent-cyan-400 h-1.5 rounded-lg cursor-pointer"
                />

                <div className="flex justify-between text-[10px] text-zinc-500">
                  <span>Min: Rp 10 Juta</span>
                  <span>Max: Rp 500 Juta</span>
                </div>
              </div>

              {/* Benefits breakdown */}
              <div className="space-y-3.5 border-t border-zinc-900 pt-4 font-mono">
                <span className="text-xs font-semibold text-zinc-400 uppercase block">Rincian Hak Komersial & Benefit Sponsor:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] text-zinc-350 bg-zinc-900/40 p-4 rounded border border-zinc-900 leading-relaxed">
                  {activePackageData.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex gap-2 items-start">
                      <Check className="h-4 w-4 text-cyan-400 shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Column 3: Exposure outputs calculations */}
            <div className="space-y-6">
              
              <div className="bg-neutral-950 border border-zinc-800 p-5 rounded-lg space-y-4 shadow-xl font-mono">
                <div className="border-b border-zinc-850 pb-2">
                  <h4 className="text-xs uppercase tracking-wider text-zinc-350 font-bold flex items-center gap-1.5">
                    <Sliders className="h-4 w-4 text-cyan-400" />
                    Proyeksi Kelayakan ROI
                  </h4>
                </div>

                <div className="space-y-4 py-2 divide-y divide-zinc-900">
                  
                  {/* Metric 1 */}
                  <div className="space-y-1.5 pt-3 first:pt-0">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">Proyeksi Impressions Terukur:</span>
                    <span className="text-3xl font-extrabold text-white text-cyan-400 tracking-tight font-sans block">
                      {calculatedImpressions.toLocaleString('id-ID')}+
                    </span>
                    <span className="text-[10px] text-zinc-500 block leading-dense">Perkiraan impresi merek pada livestream overlay & media kit harian.</span>
                  </div>

                  {/* Metric 2 */}
                  <div className="space-y-1.5 pt-4">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">PROPOSAL CASHBACK VALUE (ROI):</span>
                    <div className="flex justify-between items-baseline">
                      <span className="text-2xl font-black text-white font-mono">
                        Rp {computedROIValue.toLocaleString('id-ID')}
                      </span>
                      <span className="text-xs text-cyan-400 font-bold bg-cyan-950 px-1.5 py-0.5 rounded">
                        +{projectedROIPercent}% ROI
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-500 block leading-dense">Nilai valuasi iklan dihitung setara biaya kampanye platform eksternal.</span>
                  </div>

                  {/* Metric 3 */}
                  <div className="space-y-2 pt-4">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block">Media Exposure Slot:</span>
                    <p className="text-[11px] text-zinc-350 italic font-sans leading-relaxed">
                      "{activePackageData.exposure}"
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => {
                    alert(`Minat Kerja Sama Sponsor Level ${selectedPackLevel} Berhasil Tercatat! Panitia ANVA League akan segera mengirimkan Invoice legalitas draf ke email manager Anda.`);
                  }}
                  className="w-full py-2.5 mt-2 bg-cyan-500 hover:bg-cyan-600 font-sans text-xs font-bold text-black border border-transparent rounded hover:border-cyan-300 flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Check className="h-4 w-4" />
                  KIRIM PENAWARAN MINAT SPONSOR
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
