import { Team, Player, Match, NewsItem, GalleryItem, ProposalChapter, SlideContent, SponsorPackage } from '../types';

// Let's list the 32 regional and national teams competing in ANVA E-Sport League Season 1
export const INITIAL_TEAMS: Omit<Team, 'played' | 'wins' | 'losses' | 'points' | 'roundsWon' | 'roundsLost'>[] = [
  // Group A
  { id: 't1', name: 'ANVA Elite', tag: 'ANV', logo: '🛡️', group: 'A', bio: 'The host team, tactical masterclass specialists trained under rigorous military coaching.' },
  { id: 't2', name: 'Evos Roar Youth', tag: 'EVR', logo: '🐯', group: 'A', bio: 'The next generation of the white tigers, blazing fast with hyper-aggressive rotation play.' },
  { id: 't3', name: 'Alter Ego Ares', tag: 'AEA', logo: '😈', group: 'A', bio: 'Renowned for their unexpected reverse sweeps and unconventional draft structures.' },
  { id: 't4', name: 'Bigetron Alpha', tag: 'BTR', logo: '🤖', group: 'A', bio: 'Highly synchronized mechanistic play with unparalleled objective prioritization.' },
  { id: 't5', name: 'Onic Flash', tag: 'ONF', logo: '⚡', group: 'A', bio: 'Surgical teamfights and fast-paced siege tactics that leave opponents zero breathing room.' },
  { id: 't6', name: 'Rex Regum Qeon', tag: 'RRQ', logo: '👑', group: 'A', bio: 'The King of Kings, holding historically the most balanced roster in team coordination.' },
  { id: 't25', name: 'Red Esports', tag: 'RES', logo: '🟥', group: 'A', bio: 'A highly explosive lineup specializing in rapid first-blood strategies and early map control.' },
  { id: 't26', name: 'Gresik Hydra', tag: 'HDR', logo: '🐉', group: 'A', bio: 'Reputed for tactical patience, breathing fire only when objective parameters are secure.' },

  // Group B
  { id: 't7', name: 'Rebellion Zion', tag: 'RBL', logo: '🐂', group: 'B', bio: 'Unpredictable dark horse team with unbreakable defensive base defense formulas.' },
  { id: 't8', name: 'Dewa United', tag: 'DEW', logo: '🔱', group: 'B', bio: 'Sublime mechanical individual players representing the gods of Indonesian esport arena.' },
  { id: 't9', name: 'Geek Fam ID', tag: 'GEK', logo: '👓', group: 'B', bio: 'Masters of late-game decision making, relying on high-scaling dynamic team comps.' },
  { id: 't10', name: 'Aura Fire', tag: 'AUR', logo: '🔥', group: 'B', bio: 'Passionate draft picks with heavy focus on psychological dominance in early game phases.' },
  { id: 't11', name: 'Fnatic ONIC Youth', tag: 'FOY', logo: '🦄', group: 'B', bio: 'The combined brilliance of global and regional youth development pipelines.' },
  { id: 't12', name: 'Team Liquid Indonesia', tag: 'TLI', logo: '💧', group: 'B', bio: 'Patient, standard-setting, clean tactical gameplay that mirrors textbook esports setups.' },
  { id: 't27', name: 'Medan Valkyries', tag: 'MVK', logo: '🛡️', group: 'B', bio: 'A Northern titan unit commanding highly disciplined and impenetrable high-ground siege defense.' },
  { id: 't28', name: 'Kencana Esports', tag: 'KNC', logo: '⚜️', group: 'B', bio: 'A royal lineage club executing pristine draft formulations with high focus on synergy.' },

  // Group C
  { id: 't13', name: 'Kagendra Esports', tag: 'KGD', logo: '🦅', group: 'C', bio: 'One of Indonesia\'s legendary multi-divisional forces, known for strict training regimens.' },
  { id: 't14', name: 'Duke Esports', tag: 'DKE', logo: '⚔️', group: 'C', bio: 'A newly minted challenger organization commanding veteran leaders from previous titles.' },
  { id: 't15', name: 'Blacklist IndPrid', tag: 'BLP', logo: '💀', group: 'C', bio: 'A tactical sub-division prioritizing high-survival team protection styles.' },
  { id: 't16', name: 'Garuda Nusantara', tag: 'GNS', logo: '🇮🇩', group: 'C', bio: 'Patriotic lineup bringing raw regional champions directly to the national spotlight.' },
  { id: 't17', name: 'Vez Gaming', tag: 'VEZ', logo: '🦊', group: 'C', bio: 'Slick skirmishing rosters that excel in small map pick-offs and split pushing.' },
  { id: 't18', name: 'Krakatau Warriors', tag: 'KRK', logo: '🌋', group: 'C', bio: 'From the volcanic shores, playing with explosive energy and heavy crowd-control configurations.' },
  { id: 't29', name: 'Nusa Knight', tag: 'NSK', logo: '⚔️', group: 'C', bio: 'Proud island warriors combining unpredictable roaming lanes with heavy crowd control focus.' },
  { id: 't30', name: 'Mahakam Sharks', tag: 'MHS', logo: '🦈', group: 'C', bio: 'Fast and ruthless, they hunt isolated targets in the river with flawless speed.' },

  // Group D
  { id: 't19', name: 'Majapahit Empire', tag: 'MJP', logo: '🚩', group: 'D', bio: 'Bringing historic pride into the server, famous for unbreakable turtling tactics.' },
  { id: 't20', name: 'Sriwijaya Force', tag: 'SWF', logo: '⛵', group: 'D', bio: 'A naval force theme, utilizing fluid, fast map rotations like water under high pressure.' },
  { id: 't21', name: 'West Java Ronin', tag: 'WJR', logo: '🌸', group: 'D', bio: 'Flawless individual execution with focus on stealth, side-lane duels, and bushes control.' },
  { id: 't22', name: 'Sunda Rebels', tag: 'SDR', logo: '🍂', group: 'D', bio: 'Resilient and adaptive, they excel in drafting counter-picks to throw off meta play.' },
  { id: 't23', name: 'Madura Mighty Bull', tag: 'MMB', logo: '🐃', group: 'D', bio: 'High durability frontline players who steamroll obstacles in teamfight scenarios.' },
  { id: 't24', name: 'Borneo Phantoms', tag: 'BOP', logo: '👻', group: 'D', bio: 'A mysterious squad playing in absolute synchronization with high-tempo assassin styles.' },
  { id: 't31', name: 'Toba Leviathan', tag: 'TBL', logo: '🌌', group: 'D', bio: 'Hailing from deep cosmic lake lore, known for extremely heavy area-of-effect teamfights.' },
  { id: 't32', name: 'Papua Glory', tag: 'PGL', logo: '🏝️', group: 'D', bio: 'The Eastern golden sunrise, relying on raw individual prowess and high-density jungle skirmishes.' }
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'ANVA E-Sport League Season 1 Resmi Diumumkan: Hadirkan Honor of Kings Championship 2026',
    category: 'Announcement',
    summary: 'ANVA secara resmi meluncurkan turnamen kasta tertinggi Honor of Kings scale nasional pada Juli 2026 dengan total prize pool prestisius.',
    content: `ANVA E-Sport dengan bangga mengumumkan peluncuran **ANVA E-Sport League Season 1 - Honor of Kings Championship 2026** yang akan bergulir sepanjang Juli 2026. Mengusung tema **"Rise Through Strategy, Fight for Glory"**, liga ini didirikan sebagai wadah profesionalitas tertinggi bagi tim-tim e-sport berbakat di Indonesia untuk mereformasi peta kekuatan nasional.\n\nTurnamen ini akan diikuti oleh 32 tim terbaik yang terbagi ke dalam 4 grup (A, B, C, D) dengan format liga Round Robin diikuti babak Bracket Playoff. Kompetisi ini diharapkan tidak hanya menjadi panggung pertandingan strategis yang spektakuler, namun juga mencetak talenta-talenta baru yang siap bertarung di turnamen internasional.\n\n"Kami percaya bahwa strategi matang dan kerja sama tim adalah fondasi utama dari esport sejati. ANVA E-sport League Season 1 didesain dengan format yang sangat kompetitif untuk memastikan sang juara sejati muncul dari pertarungan taktis yang adil," ujar Ketua penyelenggara ANVA.`,
    date: '2026-06-12',
    author: 'Media Relation ANVA'
  },
  {
    id: 'n2',
    title: 'Analisis Pembagian Grup: Grup A Disebut Sebagai "Group of Death"',
    category: 'Match Recap',
    summary: 'Hasil drawing menempatkan tim-tim raksasa seperti ANVA Elite, Evos Roar, dan Alter Ego Ares berada di dalam Grup A yang sangat ketat.',
    content: `Proses pengundian grup ANVA E-Sport League Season 1 baru saja selesai, memicu gelombang diskusi hangat di kalangan komunitas e-sport Honor of Kings Indonesia. Semua pandangan tertuju ke **Grup A**, yang secara resmi dijuluki sebagai "Grup Neraka" (Group of Death).\n\nGrup A dihuni oleh tuan rumah **ANVA Elite**, tim elit muda **Evos Roar Youth**, spesialis kejutan **Alter Ego Ares**, dan raksasa logis **Bigetron Alpha**. Ditambah kehadiran **Onic Flash** dan **Rex Regum Qeon (RRQ)**, persaingan memperebutkan 2 tiket menuju babak Playoffs dijamin akan berjalan sangat sengit.\n\nSetiap pertandingan di grup ini akan sangat krusial mengingat format Round Robin BO3 berarti setiap kekalahan satu ronde tunggal dapat mempengaruhi kalkulasi poin tiebreak akhir. Para analis memperkirakan ANVA Elite dan RRQ akan menjadi dua kandidat kuat, namun Evos Roar Youth tidak bisa dipandang sebelah mata.`,
    date: '2026-06-15',
    author: 'Esport Analyst'
  },
  {
    id: 'n3',
    title: 'Paket Kemitraan Eksklusif: ANVA Undang Sponsor Global untuk Sinergi Esports Masa Depan',
    category: 'Sponsorship',
    summary: 'Membuka kesempatan branding premium mulai dari Level Titanium, Platinum, Gold, hingga Silver bagi mitra bisnis strategis.',
    content: `Sebagai liga esport dengan standar produksi tingkat tinggi yang setara dengan MPL Indonesia dan Valorant Champions, ANVA E-Sport League Season 1 menawarkan eksposur brand yang masif dan terintegrasi secara digital.\n\nMelalui proposal kemitraan yang dirilis hari ini, ditekankan bahwa sponsor akan mendapatkan keuntungan eksklusif berupa **In-Game Overlay Placement, Livestream Logo Watermarks, Jersey Branding, Backdrop Prominent Placements**, hingga hak komersial booth di arena fisik saat Grand Final.\n\n"Kami tidak hanya memberikan ruang logo, melainkan Return of Investment (ROI) terukur yang dihitung berdasarkan impressions, reach media sosial, dan penonton siaran langsung (Concurrent Viewers) yang diproyeksikan menyentuh angka ratusan ribu penonton," jelas Hubungan Sponsor ANVA.`,
    date: '2026-06-16',
    author: 'Partnership Desk'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Concept Arena HUD Stage',
    category: 'Overlay',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
    description: 'Rancangan panggung utama Grand Final bergaya futuristik taktis HUD dengan pencahayaan Cyan Glow yang memukau.'
  },
  {
    id: 'g2',
    title: 'Trophy Reveal Event',
    category: 'Event',
    imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=800',
    description: 'Piala logam perak metalik eksklusif ANVA League Season 1 dengan ukiran nama para pemenang.'
  },
  {
    id: 'g3',
    title: 'Broadcast Production Room',
    category: 'Overlay',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    description: 'Fasilitas live broadcast studio berteknologi tinggi untuk menjamin penyiaran 4K lancar tanpa hambatan.'
  },
  {
    id: 'g4',
    title: 'Team Captain Meeting',
    category: 'Teams',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800',
    description: 'Pertemuan teknis perwakilan 24 kapten tim untuk menyosialisasikan aturan ban & pick dan format server turnamen.'
  }
];

export const SPONSOR_PACKAGES: SponsorPackage[] = [
  {
    level: 'Titanium',
    price: 'Rp 250.000.000',
    slots: 1,
    exposure: 'Eksklusif (Main Title Sponsor), Present pada seluruh video, jersey utama, 45% logo share di siaran langsung, nama turnamen (misal: ANVA Tournament presented by BrandX).',
    roi: 'Hingga 350% perkiraan ROI berdasarkan impresi live broadcast, media cetak, dan digital branding.',
    benefits: [
      'Nama brand diintegrasikan ke nama resmi turnamen',
      'Ukuran logo terbesar di jersey panitia & peserta (Sisi Depan)',
      'Logo eksklusif pada Floating HUD & in-game Map overlay',
      'Video komersial 30 detik diputar setiap jeda pertandingan (minimal 120 tayangan)',
      'Booth area utama ukuran terbesar (8x4 meter) di venue Grand Final',
      'Kemitraan khusus pembuatan MVP Tournament Trophy',
      'Hak eksklusif distribusi merchandise / branding bagi penonton fisik'
    ]
  },
  {
    level: 'Platinum',
    price: 'Rp 125.000.000',
    slots: 3,
    exposure: 'Sponsor Utama Tambahan, 20% logo share di siaran langsung, penempatan logo sekunder di media sosial, 20 tayangan video komersial per minggu.',
    roi: 'Hingga 220% ROI berdasarkan penayangan feed media sosial, logo bergulir pada screen pembuka, dan logo jersey lengan kanan.',
    benefits: [
      'Logo pada screen transisi (Stinger Transition) siaran langsung',
      'Logo ukuran sedang di sisi belakang jersey',
      'Video komersial 15 detik diputar setiap jeda match',
      'Booth area strategis (4x4 meter) di venue Grand Final',
      'Pemberian hadiah kuis harian atas nama Brand Sponsor',
      'Apresiasi verbal oleh Shoutcaster setiap matchday (Min 10 kali sebutan)'
    ]
  },
  {
    level: 'Gold',
    price: 'Rp 60.000.000',
    slots: 5,
    exposure: 'Co-sponsor, logo penulisan bersama di spanduk promosi, pameran logo di panel media pers konferensi.',
    roi: 'Projected 150% ROI dengan biaya efisien melalui integrasi konten digital interaktif Instagram Story.',
    benefits: [
      'Logo tercantum di footer promosi media cetak & backdrop panggung',
      'Ekslusif kuis interaktif di Instagram Story seminggu sekali',
      'Booth ukuran standar (3x3 meter) di foodcourt arena',
      'Desain post khusus kolaborasi brand & tim top 8'
    ]
  },
  {
    level: 'Silver',
    price: 'Rp 25.000.000',
    slots: 10,
    exposure: 'Pemasang Logo Pendukung, terdaftar pada credit penutup streaming, penyebutan nama brand secara kolektif.',
    roi: 'Eksposur stabil melalui audiens fanatik yang terpapar spanduk digital sepanjang turnamen bergulir.',
    benefits: [
      'Logo ukuran kecil pada backdrop konferensi pers',
      'Penayangan logo bersama di running-text bagian bawah streaming',
      'Pembagian flyer / e-brochure sponsor kepada pendaftar liga dan penonton'
    ]
  }
];

export const PROPOSAL_CHAPTERS: ProposalChapter[] = [
  {
    id: 'ch1',
    order: 1,
    title: 'Halaman Pengesahan & Executive Summary',
    content: `# HALAMAN PENGESAHAN & EXECUTIVE SUMMARY

## 1. Lembar Pengesahan Resmi
**NAMA PROYEK:** ANVA E-SPORT LEAGUE SEASON 1 (HONOR OF KINGS CHAMPIONSHIP 2026)  
**TEMA UTAMA:** *Rise Through Strategy, Fight for Glory*  
**PENYELENGGARA:** ANVA Esports Indonesia  
**TANGGAL PELAKSANAAN:** 1 Juli 2026 – 14 Juli 2026  
**LOKASI GRAND FINAL:** Jakarta Esports Center / Metaverse Virtual Arena  
**ESTIMASI BIAYA (RAB):** Rp 625.000.000,- (Enam Ratus Dua Puluh Lima Juta Rupiah)  

*Disahkan pada tanggal 17 Juni 2026 oleh:*
* **Ketua Panitia Pelaksana:** Raden Antasena, M.B.A.  
* **Chief Executive Officer ANVA:** Christian Adrian, B.Com.  
* **Dewan Pembina PBESI Regional:** Marsma TNI (Purn) Sudjatmiko, S.H.  

---

## 2. Ringkasan Eksekutif (Executive Summary)
**ANVA E-Sport League Season 1 (Honor of Kings Championship 2026)** adalah turnamen kasta tertinggi berskala nasional yang dirancang khusus untuk mewadahi eselon profesional muda dalam skena game Honor of Kings (HOK) yang sedang berkembang pesat secara global. Turnamen ini memadukan **perencanaan militer taktis yang presisi** dengan **produktivitas korporat kelas atas**.

Dengan mempertemukan **32 tim elite nasional** yang terbagi dalam **4 grup kompetitif**, turnamen ini menggunakan format liga hibrida yang ketat: babak Group Stage Round-Robin (BO3) dilanjutkan dengan babak Playoff gugur ganda (BO5/BO7). Pendekatan premium kami memastikan eksposur sponsor yang optimal, mencapai perkiraan jangkauan audiens lebih dari **2.500.000+ views unik** di platform penyiaran digital utama. Kami menyambut para mitra strategis untuk bersinergi dan bangkit menuju kejayaan.`
  },
  {
    id: 'ch2',
    order: 2,
    title: 'Profil Organisasi & Filosofi Brand ANVA',
    content: `# PROFIL ORGANISASI & FILOSOFI BRAND ANVA

## 1. Tentang ANVA Esports
**ANVA Esports** didirikan pada awal tahun 2024 sebagai organisasi olahraga elektronik terintegrasi yang berdedikasi membangun iklim kompetisi yang bersih, disiplin, dan profesional di Indonesia. Terinspirasi dari ketegasan garis militer dan kebebasan berpikir taktis, ANVA membina akademi talenta modern yang tidak hanya mengasah keterampilan menggerakkan jempol, tetapi memperkuat kecerdasan emosional, formasi mental, dan keharmonisan tim.

ANVA mengoperasikan tiga unit bisnis strategis:
1. **ANVA Pro-Team:** Divisi divisi atlet profesional untuk game Honor of Kings, Mobile Legends, dan Valorant.
2. **ANVA Academy:** Pencarian dan pembinaan bakat akar rumput berstandar militer disiplin.
3. **ANVA Event Agency:** Produser turnamen berskala nasional dengan sistem HUD futuristik yang spektakuler.

---

## 2. Filosofi Logo ANVA
Logo ANVA terdiri dari logo perisai baja metalik dengan panah ke atas yang distabilkan oleh sayap cybernetic. Berikut adalah analisis filosofis elemen visual kami:

* **Bentuk Perisai (Shield):** Melambangkan pertahanan berkarakter baja, sportivitas tanpa cela, dan perlindungan reputasi atas keadilan berkompetisi.
* **Warna Matte Black & Gunmetal (Utama):** Merepresentasikan kedisiplinan, misteri, kekuatan militer taktis, dan atmosfer premium korporasi.
* **Aksen Cyan Glow:** Representasi dari teknologi masa depan, energi dinamis anak muda, dan kecerdasan artifisial yang menembus batas-batas tradisional.
* **Arah Panah Ke Atas (Rise):** Sesuai dengan slogan *"Rise through Strategy"*, logo mengajarkan atlet kita untuk selalu menaikkan standar moral dan kapasitas taktis mereka.`
  },
  {
    id: 'ch3',
    order: 3,
    title: 'Visi, Misi & Latar Belakang Turnamen',
    content: `# VISI, MISI & LATAR BELAKANG TURNAMEN

## 1. Latar Belakang
Honor of Kings (HOK) telah menjadi fenomena game MOBA seluler terbesar di dunia dengan basis pemain harian aktif melebihi puluhan juta orang. Dengan peluncuran global resminya di Indonesia, gelombang animo kompetisi meningkat 400% secara musiman. Namun, mayoritas turnamen akar rumput lokal masih diselenggarakan dengan infrastruktur seadanya—tanpa standarisasi aturan yang ketat, jaminan kesejahteraan pemain, ataupun skema pelaporan statistik yang profesional.

**ANVA E-Sport League Season 1** hadir untuk menetapkan standar emas kompetisi. Dokumen proposal ini bukan sekadar rencana turnamen, melainkan cetak biru transformasi ekosistem kompetisi digital tanah air yang mengarah pada penayangan siaran bergaya studio penyiaran internasional (ESL dan PMSL).

---

## 2. Visi Liga
Menjadi liga promosi dan kompetisi esport Honor of Kings independen yang paling prestisius, terpercaya, dan berkarakter disiplin di Asia Tenggara pada tahun 2028.

## 3. Misi Liga
1. **Standarisasi Kompetisi:** Menyelenggarakan liga dengan sistem peraturan turnamen bersertifikasi PBESI dan pengawasan wasit berlisensi.
2. **Eksposur Maksimal Korporasi:** Menyediakan ruang promosi digital-fisik yang memiliki ROI tinggi dan teruji bagi seluruh mitra strategis.
3. **Pengembangan Karakter Atlet:** Memastikan aspek sportivitas, etika komunikasi, dan disiplin waktu dijunjung tinggi oleh seluruh 32 tim partisipan.`
  },
  {
    id: 'ch4',
    order: 4,
    title: 'Struktur Organisasi & Pembagian Jobdesk',
    content: `# STRUKTUR ORGANISASI & PEMBAGIAN JOBDESK

Penyelenggaraan ANVA E-Sport League Season 1 digerakkan oleh jajaran profesional gabungan dari bidang manajemen event korporat, ahli server game, dan personel penyiaran olahraga berpengalaman.

## 1. Bagan Organisasi Utama
\`\`\`
                          [ STEERING COMMITTEE ]
                          Christian Adrian, B.Com.
                                    |
                          [ PROJECT DIRECTOR ]
                        Raden Antasena, M.B.A.
                                    |
       +----------------------------+----------------------------+
       |                            |                            |
[ TOURNAMENT DIRECTOR ]     [ BROADCAST DIRECTOR ]     [ PARTNERSHIP & PR ]
 Gery "X-Vez" Lesmana       Slamet Riyadi, S.Kom      Arina Fitriani, S.I.Kom
       |                            |                            |
- Head Referee (Wasit)      - Technical Director       - Sponsor Liaison
- Admin Draft & Bracket     - Graphics/HUD Dev         - Social Media Manager
- Player Liaison (LO)       - Observer Lead            - Press Relations
\`\`\`

---

## 2. Pembagian Jobdesk Detail (SPO)
* **Project Director:** Penanggung jawab penuh roda administrasi dan finansial event, memimpin koordinasi lintas divisi, serta memantau integrasi deliverables sponsor utama harian.
* **Tournament Director:** Mengawasi kepatuhan tim terhadap peraturan teknis (Rulebook), menyusun jadwal rotasi server, memimpin rapat teknis (*Technical Meeting*), dan menyelesaikan konflik skor.
* **Broadcast Director:** Menjamin kualitas feed video live-streaming 1080p60fps, mendesain HUD grafis bercorak *Cyan Glow*, merencanakan jeda iklan transisi komersial, serta memimpin kru kamera dan caster.
* **Partnership & PR:** Menjangkau dan mengelola hubungan dengan investor, memastikan pemenuhan seluruh klausul benefit sponsor di media sosial, feed broadcast, maupun backdrop lobi utama.`
  },
  {
    id: 'ch5',
    order: 5,
    title: 'Format Kompetisi Lengkap & Perhitungan Poin',
    content: `# FORMAT KOMPETISI LENGKAP & PERHITUNGAN POIN

## 1. Fase Grup (Group Stage)
* **Total Peserta:** 32 Tim.
* **Pembagian:** 4 Grup (A, B, C, D), masing-masing terdiri dari 8 tim.
* **Sistem Tanding:** Single Round Robin harian.
* **Format Match:** Best of 3 (BO3) dengan Global Ban-Pick System (tidak boleh menggunakan hero yang sama dalam satu match jika sudah menang sebelumnya).

### Regulasi Perhitungan Poin Standar:
* **Match Win (2-0 atau 2-1):** +3 Poin Liga.
* **Match Lose (0-2 atau 1-2):** 0 Poin Liga.
* **Kriteria Penentu Urutan Klasemen (Tie-breaker):**
  1. Points Liga akumulatif.
  2. Selisih Ronde (*Rounds Difference* - Ronde Menang dikurangi Ronde Kalah).
  3. Head-to-Head langsung antar tim berselisih.
  4. Aturan Tie-breaker Match BO1 khusus (diselenggarakan tanggal 11 Juli 2026).

---

## 2. Fase Playoff (Top 8)
Sistem Gugur Tunggal yang dimodifikasi untuk intensitas ketat:
* **Tim Kualifikasi:** Hanya Top 2 dari masing-masing Grup A, B, C, dan D yang berhak melaju (Total 8 Tim).
* **Format Perempat Final & Semifinal:** Best of 5 (BO5).
* **Format Grand Final:** Best of 7 (BO7) untuk menentukan juara mutlak mahkota takhta Honor of Kings 2026.

### Peta Pertandingan Babak Perempat Final (Bracket Setup):
* **Match PF1:** Juara Grup A vs Runner-up Grup B
* **Match PF2:** Juara Grup C vs Runner-up Grup D
* **Match PF3:** Juara Grup B vs Runner-up Grup A
* **Match PF4:** Juara Grup D vs Runner-up Grup C`
  },
  {
    id: 'ch6',
    order: 6,
    title: 'Jadwal Pertandingan, Rundown & Agenda',
    content: `# JADWAL PERTANDINGAN, RUNDOWN & AGENDA

Proses pelaksanaan liga dirancang agar presisi waktu dan tidak mengganggu jadwal turnamen internasional resmi HOK Global.

## 1. Timeline Utama Event (Juli 2026)
* **1 Juli:** Opening Ceremony virtual, Press Conference & Technical Meeting (Wajib bagi 32 tim).
* **2 – 10 Juli:** Babak Penyisihan Fase Grup harian (Grup A & B bertanding di hari genap, Grup C & D di hari ganjil).
* **11 Juli:** Tiebreaker Day (Apabila ada poin seri pada batas kelayakan Top 2).
* **12 Juli:** Babak Quarter Finals BO5 (4 Pertandingan berturut-turut).
* **13 Juli:** Babak Semi Finals BO5 (2 Pertandingan).
* **14 Juli:** Grand Final BO7, Closing Ceremony, & Penyerahan Trophy MVP.

---

## 2. Protokol Standard Operation Rundown Matchday (Group Stage)
* **15:00 - 15:30:** Registrasi Ulang Tim & Pengecekan Integritas Device (Anti-Cheat Server Check)
* **15:30 - 15:45:** Briefing Caster, Media Penyiaran, & Pengaturan Stream Delay (5 Menit untuk anti stream-sniping)
* **16:00 - 17:30:** **PERTANDINGAN 1:** Match Grup harian (BO3)
* **17:30 - 17:45:** Studio Analisis & Penayangan Commercial Iklan Sponsor (Slot Banner Utama)
* **18:00 - 19:30:** **PERTANDINGAN 2:** Match Grup harian (BO3)
* **19:30 - 20:00:** Post-match Interview & Pengumuman Update Klasemen Real-time.`
  },
  {
    id: 'ch7',
    order: 7,
    title: 'Rencana Anggaran Biaya (RAB) Penyelenggaraan',
    content: `# RENCANA ANGGARAN BIAYA (RAB) PENYELENGGARAAN

Penyusunan anggaran ini didasarkan atas kalkulasi profesional pihak penyelenggara demi menghasilkan performa output selevel turnamen major industri esport.

## 1. Estimasi Pemasukan (Revenue Streams)
* **Dana Kas ANVA Internal:** Rp 150.000.000,-
* **Target Sponsor Titanium:** Rp 250.000.000,-
* **Target Sponsor Platinum (x2):** Rp 150.000.000,- (Total Rp 300.000.000,-)
* **Pendaftaran Tim (32 x Rp 500.000):** Rp 16.000.000,-
* **TOTAL TARGET PEMASUKAN:** **Rp 716.000.000,-**

---

## 2. Distribusi Pengeluaran Detail (Expenses)

| No | Pos Anggaran | Rincian Alokasi | Jumlah (IDR) |
|---|---|---|---|
| **1** | **Prize Pool (Total Rp 250 Juta)** | Juara 1 (120jt), Juara 2 (60jt), Juara 3 (40jt), Juara 4 (20jt), MVP (10jt) | Rp 250.000.000,- |
| **2** | **Sewa Venue & Konstruksi** | Arena Grand Final (Sewa Hall 3 Hari, Setup Panggung HUD Taktis, Lighting, AC) | Rp 150.000.000,- |
| **3** | **Streaming & Broadcast** | Kamera 4K (x4), Penyewaan Mixer, Setup Server Delay, Lisensi Stream, Gaji Talent | Rp 95.000.000,- |
| **4** | **Pemasaran & Media Kit** | Pencetakan X-Banner, Merchandising, Backdrop Press, Iklan Berbayar Sosmed | Rp 45.000.000,- |
| **5** | **Operasional & Wasit** | Wasit Berlisensi PBESI (x4), Konsumsi Wasit/Panitia 14 hari, Transport LO | Rp 50.000.000,- |
| **6** | **Dana Darurat (Contingency)** | Kebutuhan darurat kelistrikan, genset tambahan, server down emergency. | Rp 35.000.000,- |
| | **TOTAL ESTIMASI PENGELUARAN:** | | **Rp 625.000.000,-** |`
  },
  {
    id: 'ch8',
    order: 8,
    title: 'Analisis Risiko & Manajemen Mitigasi',
    content: `# ANALISIS RISIKO & MANAJEMEN MITIGASI

Sebagai penyelenggara profesional, ANVA telah merancang skenario taktis untuk menghadapi segala bentuk kendala teknis maupun non-teknis selama 14 hari pelaksanaan acara.

## 1. Kendala Jaringan Internet / Lag di Sever Turnamen
* **Penyebab:** fluktuasi bandwith ISP lokal atau serangan DDoS pada alamat port server streaming.
* **Tingkat Bahaya:** Tinggi (Dapat menghentikan kelangsungan siaran langsung).
* **Solusi Mitigasi:** 
  1. Seluruh atlet wajib menggunakan koneksi kabel LAN khusus (Converter) atau Wi-Fi dual-band tertutup selama match online.
  2. Pengaturan regulasi toleransi ping melampaui 120ms: Tim diperbolehkan mengajukan *Pause Game* dengan kuota maksimal 10 menit per rondematch.
  3. Penyiapan kuota cadangan dari provider satelit alternatif.

---

## 2. Listrik Padam di Lokasi Venue Grand Final
* **Tingkat Bahaya:** Sangat Tinggi.
* **Solusi Mitigasi:** Penandatanganan nota kesepakatan jaminan stabilitas daya bersama PLN setempat, dilengkapi penyediaan Genset Dual-Active Automatic Transfer Switch (ATS) berkekuatan minimal 150 kVA yang dapat beralih dalam tempo kurang dari 3 detik secara senyap.`
  },
  {
    id: 'ch9',
    order: 9,
    title: 'Desain Promosi & Media Exposure Plan',
    content: `# DESAIN PROMOSI & MEDIA EXPOSURE PLAN

Untuk memastikan kesuksesan investasi sponsor, ANVA melancarkan strategi promosi terpadu 360 derajat sebelum, selama, dan sesudah turnamen selesai.

## 1. Saluran Publikasi Media Sosial
* **Instagram (@anva_esport):** Fokus pada poster jadwal harian, kartu statistik MVP, cuplikan klip kliping momen spektakuler (*Highlights*), serta publikasi infografis sponsor.
* **TikTok (@anva.league):** Video rekaman reaksi ekspresi caster, mic-check tim pemenang yang menghibur, serta tutorial strategi draft hero.
* **YouTube & Twitch (ANVA Esports Main Arena):** Sebagai pusat siaran langsung utama pertandingan, dilengkapi ruang obrolan langsung (live chat) yang dimoderasi ketat dengan bot khusus sponsor harian.

---

## 2. Target Pencapaian Jangkauan (Audenis Exposure Forecast)
* **Total Kumulatif Tayangan (Views):** 2.500.000+ views unik di seluruh siaran langsung.
* **Interaksi Instagram Reach:** 500.000+ akun unik mingguan.
* **Pemberitaan Pers Eksternal:** Menjamin publikasi rilis pers minimal di 12 media esport nasional terkemuka seperti IndoEsport, GGWP, Hybrid, dan Kincir.`
  },
  {
    id: 'ch10',
    order: 10,
    title: 'Pedoman Penempatan Branding Sponsor',
    content: `# PEDOMAN PENEMPATAN BRANDING SPONSOR

Visualisasi adalah kunci ROI sponsor. Kami mendesain area penempatan logo yang bersih, elegan, dan menonjol agar pemirsa senantiasa mengingat produk mitra kami tanpa merasa terganggu.

## 1. Titik Penempatan Logo pada Stream HUD (Fisik / Digital)
1. **Top-Right HUD Banner:** Logo sponsor penasihat diletakkan bersebelahan dengan penunjuk skor pertandingan permanen.
2. **Stinger Transition Splash:** Grafis transisi animasi logo sponsor yang menutupi layar saat perpindahan dari lobi draft ke dalam arena permainan.
3. **Player Frame Lower-Thirds:** Banner tipis di bawah feed kamera wajah masing-masing atlet yang sedang bertanding di arena.
4. **Post Match Statistics Card:** Kartu grafik yang merangkum Gold Advantage, MVP, damage share, bersisihan dengan logo sponsor pendukung.

---

## 2. Area Branding Venue Fisik
* **Backdrop Konferensi Pers Utama:** Pola logo selang-seling simetris berkualitas tinggi.
* **Wall of Fame (Lantai Lobi):** Area pemotretan bertema militer taktis lengkap dengan logo cybernetic perisai ANVA.
* **Gate Entry Banner:** Spanduk setinggi 4 meter menyambut kedatangan penonton fisik seandainya situasi offline berjalan.`
  },
  {
    id: 'ch11',
    order: 11,
    title: 'Ketentuan Penutup & Lembar Kontak Utama',
    content: `# KETENTUAN PENUTUP & LEMBAR KONTAK UTAMA

Keberhasilan peningkatan standar esport nasional sangat bergantung pada kemitraan strategis yang harmonis. Kami di ANVA percaya bahwa sinergi ini bukan sekadar pemenuhan eksposur komersial biasa, melainkan kerja sama jangka panjang untuk memajukan olahraga digital ke tingkat profesional yang dihormati.

Semua penawaran kemitraan yang tertera dalam proposal ini bersifat fleksibel dan dapat kita diskusikan lebih lanjut sesuai dengan target pasar fungsional perusahaan Bapak/Ibu.

---

## LEMBAR DETAIL KOMUNIKASI RESMI PANITIA ANVA LEAGUE:

* **Alamat Markas Utama:** ANVA Tactical Esports Tower, Suite 404, Blok M, Jakarta Selatan, Indonesia.  
* **Surel Resmi Kemitraan:** partnership@anvaesport.id / dfbtharjo@gmail.com  
* **Nomor Kontak WhatsApp Business:** +62 821-2244-9988 (Ikhsan "LO LEAD" Mahendra)  
* **Situs Web Penyelenggara Resmi:** https://anvaesport.id (Website ini dapat diakses pada panel interface utama aplikasi)  

*“Rise through strategy, fight for glory! Let’s construct the future of Honor of Kings Indonesia together!”*`
  }
];

export const POWER_POINT_SLIDES: SlideContent[] = [
  {
    id: 's1',
    slideNumber: 1,
    title: 'ANVA E-Sport League Season 1',
    subtitle: 'Honor of Kings Championship 2026',
    content: [
      'Tema Turnamen: "Rise Through Strategy, Fight for Glory"',
      'Penyelenggara: ANVA Esports Indonesia',
      'Atmosfer Desain: Futuristic Military HUD & Matte Silver Grid'
    ],
    type: 'title'
  },
  {
    id: 's2',
    slideNumber: 2,
    title: 'Executive Agenda',
    subtitle: 'Ikhtisar Slide Presentasi Utama',
    content: [
      '01. Latar Belakang & Potensi Pasar Honor of Kings',
      '02. Profil & Filosofi Organisasi ANVA',
      '03. Konsep Liga & Struktur 24 Tim Kompetitif',
      '04. Proyeksi Media Exposure & ROI Detail Sponsor',
      '05. Rencana Anggaran Biaya (RAB) Penyelenggaraan',
      '06. Paket Kemitraan Strategis & Hak Eksklusif'
    ],
    type: 'hud'
  },
  {
    id: 's3',
    slideNumber: 3,
    title: 'The Honor of Kings Paradigm Shift',
    subtitle: 'Potensi MOBA Terbesar Dunia di Indonesia',
    content: [
      'Pertumbuhan Pemain Aktif: Mengalami eskalasi luar biasa pasca rilis resmi server lokal.',
      'Demografi Produktif: Dinikmati mayoritas kalangan muda usia 15-30 tahun, sangat aktif bersosialisasi secara digital.',
      'Kurangnya Liga Mandiri Profesional: Mayoritas turnamen lokal masih berjalan tanpa standarisasi dan pelaporan statistik modern.'
    ],
    type: 'stats',
    visualData: { label: 'Pemain HOK Aktif', value: '45 Juta+', subtitle: 'Pertumbuhan 310% YoY' }
  },
  {
    id: 's4',
    slideNumber: 4,
    title: 'Profil Organisasi ANVA Esports',
    subtitle: 'Membentuk Karakter Melalui Kedisiplinan',
    content: [
      'Visi Utama: Menjadi ikon liga pengayom bakat e-sport independen terbesar se-Asia Tenggara.',
      'Sistem Akademi Berstandar Tinggi: Mengombinasikan latihan taktis game dengan disiplin mental layaknya militer.',
      'Dukungan Komunitas: Memiliki basis penggemar setia yang terorganisir di seluruh pulau Jawa.'
    ],
    type: 'hud'
  },
  {
    id: 's5',
    slideNumber: 5,
    title: 'Filosofi Visual Identitas ANVA',
    subtitle: 'Kenapa Matte Black & Cyan Glow?',
    content: [
      'Matte Black & Gunmetal: Mewakili fondasi disiplin waktu, fokus mendalam, dan atmosfer premium.',
      'Cyan Glow: Sinar teknologi digital futuristik, ketepatan analisis stat dan koneksi cepat inovatif.',
      'Perisai & Sayap: Menyampaikan tekad kuat melindungi sportivitas olahraga elektronik secara ksatria.'
    ],
    type: 'grid'
  },
  {
    id: 's6',
    slideNumber: 6,
    title: 'Struktur Turnamen: 24 Tim Terbaik',
    subtitle: 'Format Liga yang Adil dan Tak Berkompromi',
    content: [
      '24 Tim terpilih bertarung merebut takhta kehormatan.',
      'Terbagi rata ke dalam 4 Grup (A, B, C, D), masing-masing dihuni 6 tim.',
      'Fase Grup menggunakan sistem Round Robin BO3.',
      'Fase Knockout (Playoff) melibatkan Top 2 terbaik tiap grup dalam Bracket BO5/BO7.'
    ],
    type: 'hud'
  },
  {
    id: 's7',
    slideNumber: 7,
    title: 'Timeline Pelaksanaan (Juli 2026)',
    subtitle: 'Apresiasi Waktu yang Tepat dan Terencana',
    content: [
      '1 Juli: Opening Ceremony & Technical Meeting Utama.',
      '2 - 10 Juli: Babak Group Stage bergulir intensif.',
      '11 Juli: Tiebreaker Match (Penentuan kualifikasi kritis).',
      '12 - 13 Juli: Quarter Finals & Semi Finals BO5.',
      '14 Juli: Grand Final BO7 & Closing Ceremony.'
    ],
    type: 'timeline'
  },
  {
    id: 's8',
    slideNumber: 8,
    title: 'Target Audenis & Media Exposure',
    subtitle: 'Menjangkau Pasar Esport yang Mengguncang',
    content: [
      'Target Penayangan (Impressions): Menyasar kumulatif 2.500.000+ views.',
      'Siaran Multipoint: Disiarkan di TikTok, YouTube, & Instagram Live.',
      'Liputan Pers: Publikasi harian di minimal 12 portal pers esport nasional teratas.'
    ],
    type: 'stats',
    visualData: { label: 'Target Penonton Siaran', value: '2,5 Juta Views', subtitle: 'Target Retensi 82%' }
  },
  {
    id: 's9',
    slideNumber: 9,
    title: 'Sponsorship Packages (Titanium Package)',
    subtitle: 'Hak Branding Tunggal Paling Eksklusif',
    content: [
      'Nilai Investasi: Rp 250.000.000 (Hanya untuk 1 Mitra Utama).',
      'Branding Eksklusif: Nama Brand diintegrasikan ke nama resmi liga (Title Sponsor Brand).',
      'Penempatan Siaran: Logo tersemant permanen di HUD in-game dan Overlay transisi digital.',
      'Booth Fisik: Ukuran terbesar di arena Grand Final dilengkapi hak merchandise eksklusif.'
    ],
    type: 'sponsor',
    visualData: { price: 'Rp 250.000.000', label: 'Titanium' }
  },
  {
    id: 's10',
    slideNumber: 10,
    title: 'Sponsorship Packages (Platinum & Gold Packages)',
    subtitle: 'Sinergi Maksimal dengan Biaya Strategis',
    content: [
      'Platinum Tier (Rp 125.000.000): Sangat ideal untuk eksposur medium siaran dan penempatan logo jersey sekunder.',
      'Gold Tier (Rp 60.000.000): Penempatan logo pada backdrop pers konf, kolobrasi posting digital berkala.',
      'Garansi ROI Terukur: Dihitung secara matematis dari cost-per-impression (CPI) yang efisien.'
    ],
    type: 'grid'
  }
];

// Seed standard players data for a team
export function generatePlayers(teamId: string): Player[] {
  const roles: Player['role'][] = ['Jungler', 'Clash Lane', 'Mid Lane', 'Farm Lane', 'Roamer', 'Coach'];
  const nickSuffixes = ['Gamer', 'Pro', 'God', 'Ace', 'Tactic', 'Slayer', 'Ghost', 'Knight', 'Rex', 'Storm'];
  const firstNames = ['Ikhsan', 'Rian', 'Budi', 'Adit', 'Toni', 'Gery', 'Aris', 'Kevin', 'Daffa', 'Bagas', 'Surya', 'Fajar'];
  
  return roles.map((role, idx) => {
    const isCoach = role === 'Coach';
    const nickname = isCoach ? `Coach ${firstNames[idx]}` : `${firstNames[idx]} "${nickSuffixes[idx % nickSuffixes.length]}"`;
    const rating = parseFloat((7.2 + (idx * 0.4) + (Math.sin(teamId.charCodeAt(0) + idx) * 0.8)).toFixed(1));
    const kills = isCoach ? 0 : Math.round(15 + (idx * 16) + (Math.cos(idx) * 8));
    const deaths = isCoach ? 0 : Math.round(12 + (idx * 8) - (Math.sin(idx) * 4));
    const assists = isCoach ? 0 : Math.round(25 + (idx * 22) + (Math.sin(idx) * 12));
    const mvps = isCoach ? 0 : idx === 0 ? 4 : idx === 2 ? 2 : 1;

    return {
      id: `p-${teamId}-${idx}`,
      teamId,
      name: `${firstNames[idx]} Pratama Putra`,
      nickname,
      role,
      kills,
      deaths: Math.max(deaths, 1),
      assists,
      mvps,
      rating: isCoach ? 0 : Math.min(Math.max(rating, 5.0), 9.9)
    };
  });
}

// Generate the initial tournament fixtures (matches) for matches among 2 A, B, C, D groups.
export function generateInitialMatches(teams: Team[]): Match[] {
  const matches: Match[] = [];
  const groups: Team['group'][] = ['A', 'B', 'C', 'D'];
  let matchId = 1;

  groups.forEach(g => {
    const groupTeams = teams.filter(t => t.group === g);
    // Let's create about 3-4 pre-completed matches and 2 upcoming matches for each group.
    for (let i = 0; i < groupTeams.length; i++) {
      for (let j = i + 1; j < groupTeams.length; j++) {
        const team1 = groupTeams[i];
        const team2 = groupTeams[j];
        const isCompleted = matchId % 3 !== 0; // 2 out of 3 matches are completed for initial high- fidelity feel
        
        let team1Score: number | undefined;
        let team2Score: number | undefined;
        let winnerId: string | undefined;

        if (isCompleted) {
          // completed score
          const t1S = (matchId + i) % 2 === 0 ? 2 : 1;
          const t2S = t1S === 2 ? ((matchId % 4 === 0) ? 0 : 1) : 2;
          team1Score = t1S;
          team2Score = t2S;
          winnerId = t1S > t2S ? team1.id : team2.id;
        }

        const JulyDay = 2 + (matchId % 8); // match dates spread between July 2 - July 10
        const dateStr = `2026-07-0${JulyDay}`;
        const timeStr = `${16 + (matchId % 3) * 2}:00`;

        matches.push({
          id: `m-${matchId}`,
          team1Id: team1.id,
          team2Id: team2.id,
          team1Score,
          team2Score,
          winnerId,
          stage: 'Group Stage',
          group: g,
          date: dateStr,
          time: timeStr,
          isCompleted,
          notes: isCompleted ? 'Diresmikan oleh Panitia Penyelidik Pertandingan' : 'Pertandingan penyisihan grup.',
          streamUrl: 'https://youtube.com/live/some-live-link'
        });
        matchId++;
      }
    }
  });

  return matches;
}
