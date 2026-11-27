import React, { useState, useEffect } from 'react';
import { 
  getAccessToken, 
  googleSignIn, 
  logout, 
  initAuth 
} from '../lib/googleAuth';
import { Team, Match, Registration, Player } from '../types';
import { 
  Share2, 
  Database,
  Calendar, 
  Users, 
  Mail, 
  FileSpreadsheet, 
  Send, 
  FileInput,
  HardDrive, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  ExternalLink, 
  RefreshCw,
  Sparkles,
  Award
} from 'lucide-react';

interface GoogleWorkspaceHubProps {
  teams: Team[];
  matches: Match[];
  registrations: Registration[];
  players: Player[];
  onAddLog: (log: string) => void;
  onUpdateRegistrations?: (regs: Registration[]) => void;
  onUpdateTeams?: (teams: Team[]) => void;
}

export default function GoogleWorkspaceHub({
  teams,
  matches,
  registrations,
  players,
  onAddLog,
  onUpdateRegistrations,
  onUpdateTeams
}: GoogleWorkspaceHubProps) {
  const [user, setUser] = useState<any | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [loading, setLoading] = useState(false);
  
  // Status states for notifications
  const [sheetLink, setSheetLink] = useState<string | null>(null);
  const [driveLink, setDriveLink] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Form registration input target
  const [spreadsheetIdIn, setSpreadsheetIdIn] = useState('1BxiMVs0XRA5nFMdKv1aFqpNDQH7MM6Ax');
  const [formUrl, setFormUrl] = useState('https://docs.google.com/forms/d/e/1FAIpQLSfD_KAnvaEsportsRegistration/viewform');

  // Gmail recipient customization state
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [emailSubject, setEmailSubject] = useState('[ANVA League HOK] Sambutan Resmi Turnamen!');
  const [emailBody, setEmailBody] = useState(
    'Salam Challenger,\n\nTim Anda telah disetujui untuk mengikuti ANVA Honor of Kings Season 1 League. Mohon persiapkan roster terbaik Anda.\n\nSalam,\nPT ANVA Esports Global'
  );

  useEffect(() => {
    // Check local authorization state on component mount
    const cachedToken = getAccessToken();
    const currUser = (window as any).firebaseUser || null;
    
    if (cachedToken) {
      setToken(cachedToken);
      setNeedsAuth(false);
      if (currUser) setUser(currUser);
    }

    initAuth(
      (usr, tok) => {
        setUser(usr);
        setToken(tok);
        setNeedsAuth(false);
        (window as any).firebaseUser = usr;
      },
      () => {
        setNeedsAuth(true);
      }
    );
  }, []);

  const triggerFeedback = (type: 'success' | 'error', message: string) => {
    setFeedback({ type, message });
    setTimeout(() => {
      setFeedback(null);
    }, 8000);
  };

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await googleSignIn();
      if (res) {
        setToken(res.accessToken);
        setUser(res.user);
        setNeedsAuth(false);
        (window as any).firebaseUser = res.user;
        triggerFeedback('success', 'Berhasil terhubung ke Google Workspace Portal.');
        onAddLog(`Terhubung ke Google Workspace: ${res.user.email}`);
      }
    } catch (e: any) {
      triggerFeedback('error', e.message || 'Login Google Auth gagal.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
      setToken(null);
      setUser(null);
      setNeedsAuth(true);
      triggerFeedback('success', 'Session Google Link berhasil di-disconnect.');
      onAddLog('Local Google Workspace session disconnected.');
    } catch (e) {
      triggerFeedback('error', 'Gagal memutus koneksi Google.');
    } finally {
      setLoading(false);
    }
  };

  // Convert "12 Juli 2026" & "14:00" to RFC3339 DateTime format
  const parseMatchDateTime = (dateStr: string, timeStr: string) => {
    const months: { [key: string]: string } = {
      'Januari': '01', 'Februari': '02', 'Maret': '03', 'April': '04',
      'Mei': '05', 'Juni': '06', 'Juli': '07', 'Agustus': '08',
      'September': '09', 'Oktober': '10', 'November': '11', 'Desember': '12'
    };
    
    // Default fallback date
    let year = '2026';
    let month = '07';
    let day = '12';

    try {
      const parts = dateStr.split(' ');
      if (parts.length >= 3) {
        day = parts[0].padStart(2, '0');
        const monthName = parts[1];
        month = months[monthName] || '07';
        year = parts[parts.length - 1];
      }
    } catch (e) {
      console.warn('Date parsing fallback active', e);
    }

    const cleanTime = timeStr ? timeStr.trim() : '12:00';
    return `${year}-${month}-${day}T${cleanTime}:00`;
  };

  // 1. Google Calendar Integration - Sync Event
  const syncMatchToCalendar = async (match: Match) => {
    const confirmation = window.confirm(
      `Tambahkan pertandingan [${get_team_name(match.team1Id)} vs ${get_team_name(match.team2Id)}] ke Google Calendar Anda?`
    );
    if (!confirmation) return;

    setLoading(true);
    try {
      const targetToken = getAccessToken();
      if (!targetToken) throw new Error('Harap hubungkan Google Portal Anda terlebih dahulu.');

      const startISO = parseMatchDateTime(match.date, match.time);
      // Calculate end time (match duration is estimated as 1.5 hours)
      const startDate = new Date(startISO);
      const endDate = new Date(startDate.getTime() + 90 * 60 * 1000);
      const endISO = endDate.toISOString().split('.')[0];

      const payload = {
        summary: `🏆 HOK ANVA: ${get_team_name(match.team1Id)} vs ${get_team_name(match.team2Id)}`,
        description: `Honor of Kings Indonesian League Season 1\nSesi: ${match.stage}\nStatus: ${match.isCompleted ? 'Completed' : 'Upcoming'}\nCatatan: ${match.notes || 'Tidak ada catatan tambahan'}`,
        start: {
          dateTime: `${startISO}`,
          timeZone: 'Asia/Jakarta'
        },
        end: {
          dateTime: `${endISO}`,
          timeZone: 'Asia/Jakarta'
        },
        colorId: '5' // Yellow gold colour
      };

      const res = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${targetToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error?.message || 'Gagal mengirim event ke Calendar.');
      }

      onAddLog(`Google Calendar Sync: [HOK ANVA] ${get_team_name(match.team1Id)} vs ${get_team_name(match.team2Id)}`);
      triggerFeedback('success', `Berhasil! Jadwal tanding ${get_team_name(match.team1Id)} vs ${get_team_name(match.team2Id)} disinkronkan ke Kalender Utama Google Anda.`);
    } catch (e: any) {
      triggerFeedback('error', e.message || 'Sinkronisasi Kalender gagal.');
    } finally {
      setLoading(false);
    }
  };

  // 2. Google Sheets Integration - Standings Export
  const exportStandingsToSheets = async () => {
    const confirmation = window.confirm(
      'Buat dokumen Google Sheets baru & ekspor daftar Klasemen Live Tim ANVA?'
    );
    if (!confirmation) return;

    setLoading(true);
    try {
      const targetToken = getAccessToken();
      if (!targetToken) throw new Error('Harap hubungkan Google Portal Anda terlebih dahulu.');

      // Phase 1: Create a brand new spreadsheet
      const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${targetToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          properties: {
            title: `ANVA HOK Season 1 Live Standings - ${new Date().toLocaleDateString('id-ID')}`
          }
        })
      });

      if (!createRes.ok) {
        throw new Error('Gagal menginisiasi Google Sheets Baru.');
      }

      const sheetData = await createRes.json();
      const spreadId = sheetData.spreadsheetId;
      const spreadUrl = sheetData.spreadsheetUrl;

      // Phase 2: Format & sort statistics
      const sortedStandings = [...teams].sort((a, b) => b.points - a.points || (b.wins / (b.played || 1)) - (a.wins / (a.played || 1)));
      const rows = [
        ['Peringkat', 'Nama Tim', 'Tag', 'Main (Played)', 'Menang (Wins)', 'Kalah (Losses)', 'Poin Klasemen (PTS)', 'Rounds Won', 'Rounds Lost'],
        ...sortedStandings.map((t, idx) => [
          idx + 1,
          t.name,
          `[${t.tag}]`,
          t.played,
          t.wins,
          t.losses,
          t.points,
          t.roundsWon,
          t.roundsLost
        ])
      ];

      // Phase 3: Update sheet data with our values
      const updateRes = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadId}/values/Sheet1!A1:I${rows.length}?valueInputOption=USER_ENTERED`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${targetToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          values: rows
        })
      });

      if (!updateRes.ok) {
        throw new Error('Gagal menulis baris data ke Google Sheets.');
      }

      setSheetLink(spreadUrl);
      onAddLog(`Google Sheets Export: Live Standings synced to Spreadsheet [ID: ${spreadId}]`);
      triggerFeedback('success', `Sukses! Dokumen Klasemen Live ANVA berhasil dibuat di Google Sheets.`);
    } catch (e: any) {
      triggerFeedback('error', e.message || 'Ekspor Google Sheets gagal.');
    } finally {
      setLoading(false);
    }
  };

  // 3. Google Drive Integration - JSON File Backup
  const backupDatabaseToDrive = async () => {
    const confirmation = window.confirm(
      'Unggah salinan data cadangan e-sports (.json) ke Google Drive Anda?'
    );
    if (!confirmation) return;

    setLoading(true);
    try {
      const targetToken = getAccessToken();
      if (!targetToken) throw new Error('Harap hubungkan Google Portal Anda terlebih dahulu.');

      const backupObject = {
        exportedAt: new Date().toISOString(),
        system: "ANVA Honor of Kings Esports",
        teams,
        matches,
        registrations,
        players
      };

      const fileContent = JSON.stringify(backupObject, null, 2);
      const metadata = {
        name: `anva_hok_database_backup_${Date.now()}.json`,
        mimeType: 'application/json',
        description: 'ANVA Honor of Kings Championship 2026 - Season 1 Database State'
      };

      // Construct a valid multipart/related request payload
      const boundary = '314159265358979323846';
      const delimiter = `\r\n--${boundary}\r\n`;
      const closeDelimiter = `\r\n--${boundary}--`;

      const multipartBody = 
        delimiter +
        'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
        JSON.stringify(metadata) +
        delimiter +
        'Content-Type: application/json\r\n\r\n' +
        fileContent +
        closeDelimiter;

      const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${targetToken}`,
          'Content-Type': `multipart/related; boundary=${boundary}`
        },
        body: multipartBody
      });

      if (!res.ok) {
        const errDetails = await res.json();
        throw new Error(errDetails.error?.message || 'Gagal mengunggah file ke Google Drive.');
      }

      const fileRes = await res.json();
      const driveFileUrl = `https://drive.google.com/file/d/${fileRes.id}/view`;
      
      setDriveLink(driveFileUrl);
      onAddLog(`Google Drive Backup: Database saved as [${metadata.name}]`);
      triggerFeedback('success', `Cadangan Data berhasil disimpan aman ke Google Drive Anda.`);
    } catch (e: any) {
      triggerFeedback('error', e.message || 'Gagal mencadangkan file ke Drive.');
    } finally {
      setLoading(false);
    }
  };

  // 4. Google Forms & Sheets Intake Integration
  const importRegistrationsFromSheet = async () => {
    if (!spreadsheetIdIn.trim()) {
      alert('Harap masukkan ID Google Sheet yang valid!');
      return;
    }

    const confirmation = window.confirm(
      'Mulai memindai baris pendaftaran baru dari Google Spreadsheet target?'
    );
    if (!confirmation) return;

    setLoading(true);
    try {
      const targetToken = getAccessToken();
      if (!targetToken) throw new Error('Harap hubungkan Google Portal Anda terlebih dahulu.');

      // Pull from Sheet1, reading columns A to G
      const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetIdIn.trim()}/values/Sheet1!A2:H20`, {
        headers: {
          'Authorization': `Bearer ${targetToken}`
        }
      });

      if (!res.ok) {
        throw new Error('Spreadsheet tidak ditemukan atau Format Range / Kolom tidak sesuai.');
      }

      const valData = await res.json();
      const rows = valData.values || [];

      if (!rows.length) {
        throw new Error('Tidak ditemukan baris pendaftaran baru di target Spreadsheet.');
      }

      // Convert rows into standard Registrations model
      const imported: Registration[] = rows.map((row: any, idx: number) => {
        return {
          id: `imported-${Date.now()}-${idx}`,
          teamName: row[1] || `Kandidat Tim ${idx + 1}`,
          teamTag: (row[2] || 'ANV').substring(0, 4).toUpperCase(),
          email: row[3] || 'kapten@anva.com',
          phone: row[4] || '0812345678',
          captainName: row[5] || 'Captain Anonymous',
          captainNickname: row[6] || 'CaptainANV',
          players: row[7] ? row[7].split(',').map((p: string) => p.trim()) : ['Player1', 'Player2', 'Player3', 'Player4'],
          discordId: 'unlinked-discord',
          approved: false,
          registeredAt: row[0] || new Date().toLocaleString()
        };
      });

      if (onUpdateRegistrations && imported.length > 0) {
        onUpdateRegistrations([...registrations, ...imported]);
        triggerFeedback('success', `Berhasil mengimpor ${imported.length} pendaftaran pendaftar dari Google Forms spreadsheet.`);
        onAddLog(`Imported ${imported.length} tournament registrants from Sheets Spreadsheet.`);
      }

    } catch (e: any) {
      triggerFeedback('error', e.message || 'Gagal mengimpor dari Spreadsheet.');
    } finally {
      setLoading(false);
    }
  };

  // 5. Gmail Dispatcher - Welcome Mail Sender
  const sendEmailWithGmail = async () => {
    if (!selectedRecipient) {
      alert('Harap pilih email Kapten Tim penerima terlebih dahulu!');
      return;
    }

    const confirmation = window.confirm(
      `Kirimkan email notifikasi turnamen ke kapten [${selectedRecipient}] ?`
    );
    if (!confirmation) return;

    setLoading(true);
    try {
      const targetToken = getAccessToken();
      if (!targetToken) throw new Error('Harap hubungkan Google Portal Anda.');

      // Craft raw e-mail string according to RFC 822 format (Plain MIME)
      const utf8Subject = `=?utf-8?B?${btoa(unescape(encodeURIComponent(emailSubject)))}?=`;
      const emailContent = [
        `To: ${selectedRecipient}`,
        'Content-Type: text/plain; charset=utf-8',
        'MIME-Version: 1.0',
        `Subject: ${utf8Subject}`,
        '',
        emailBody
      ].join('\r\n');

      // Base64URL encode the entire raw e-mail safely
      const base64SafeEmail = btoa(unescape(encodeURIComponent(emailContent)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');

      const res = await fetch('https://gmail.googleapis.com/v1/users/me/messages/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${targetToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          raw: base64SafeEmail
        })
      });

      if (!res.ok) {
        throw new Error('Gagal mengirim Blaster Email melalui port Gmail API.');
      }

      triggerFeedback('success', `E-mail turnamen dikirimkan secara langsung ke kapten ${selectedRecipient}.`);
      onAddLog(`Gmail Sent: Broadcast notification dispatched to ${selectedRecipient}`);
    } catch (e: any) {
      triggerFeedback('error', e.message || 'Gagal mengirim email.');
    } finally {
      setLoading(false);
    }
  };

  // Helper selectors
  const get_team_name = (id: string) => {
    const t = teams.find(x => x.id === id);
    return t ? t.name : id;
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto px-4 py-6">
      
      {/* HEADER COCKPIT */}
      <div className="relative border border-amber-500/10 bg-zinc-900 rounded-lg p-6 elegant-vault-glow overflow-hidden">
        {/* Glow corner elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent blur-xl"></div>
        <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[#1b264f]/30 rounded-full blur-2xl"></div>

        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-500 text-[10px] font-bold tracking-widest uppercase font-mono border border-amber-500/30">
                GOOGLE HOK PORTAL
              </span>
              <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] text-zinc-500 font-mono tracking-wide uppercase">DURABLE SECURE LINK v1.0.4</span>
            </div>
            
            <h2 className="text-2xl font-bold font-display text-white tracking-wide uppercase">
              Google Workspace & Tools Hub
            </h2>
            <p className="text-xs text-zinc-400 max-w-2xl font-sans">
              Sinkronisasikan seluruh aspek turnamen e-sports ANVA dengan Google Cloud Platform asli. 
              Mengelola klasemen secara live dalam Sheets, menjadwalkan Agenda di Google Calendar, membackup cadangan ke Drive, mengimpor pendaftar Forms, dan menyebarkan blast Gmail.
            </p>
          </div>

          {/* GOOGLE INTEGRATION CONTROLS */}
          <div className="shrink-0 bg-neutral-950 p-4 rounded-lg border border-zinc-800 flex flex-col items-start gap-3 min-w-[240px]">
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Linkage Status</p>
            {needsAuth ? (
              <div className="w-full space-y-3">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  <span className="text-xs font-mono text-rose-400 font-semibold uppercase">DISCONNECTED</span>
                </div>
                
                <button
                  onClick={handleLogin}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 font-sans text-xs font-bold text-black shadow-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                  HUBUNGKAN GOOGLE PORTAL
                </button>
              </div>
            ) : (
              <div className="w-full space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    <img 
                      src={user?.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=40&h=40&q=80"} 
                      alt="Avatar" 
                      className="w-5 h-5 rounded-full border border-amber-500/30"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-xs font-mono text-amber-400 font-bold max-w-[110px] truncate">
                      {user?.email || 'Logged In'}
                    </span>
                  </div>
                  <span className="px-1.5 py-0.2 select-none text-[8px] font-mono rounded bg-green-500/20 text-green-400 border border-green-800">
                    ACTIVE
                  </span>
                </div>

                <div className="h-px bg-zinc-800"></div>

                <button
                  onClick={handleLogout}
                  disabled={loading}
                  className="w-full py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 font-mono text-[10px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  DISCONNECT PORTAL
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Action Feedbacks */}
        {feedback && (
          <div className={`mt-4 p-3 rounded-md text-xs font-mono flex items-center gap-3 border ${
            feedback.type === 'success' 
              ? 'bg-green-950/40 text-green-300 border-green-800/40' 
              : 'bg-rose-950/40 text-rose-300 border-rose-800/40'
          }`}>
            {feedback.type === 'success' ? <CheckCircle className="h-4 w-4 text-green-400 shrink-0" /> : <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />}
            <span>{feedback.message}</span>
          </div>
        )}
      </div>

      {/* GOOGLE INTEGRATIONS PANEL (BENTO ARCHITECTURE) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: CRITICAL STATS SYNC & SYSTEM CONTROL (SHEETS, DRIVE, CALENDAR) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* SHEET EXPORTER CARDS */}
          <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-amber-500">
                  <FileSpreadsheet className="h-5 w-5" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">Google Sheets Integration</span>
                </div>
                <h3 className="text-base font-bold text-white uppercase font-display mt-1">Ekspor Klasemen Live</h3>
                <p className="text-xs text-zinc-400 max-w-lg leading-relaxed">
                  Konversikan data leaderboard pertandingan, kemenangan, kekalahan, dan poin klasemen live turnamen ke baris Spreadsheet Google Sheets dinamis.
                </p>
              </div>
              <span className="px-2 py-0.5 rounded bg-neutral-950 text-zinc-500 font-mono text-[9px] uppercase border border-zinc-800">
                Spreadsheets API V4
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 items-center justify-between pt-4 border-t border-zinc-800/60">
              <div className="text-[11px] font-mono text-zinc-500">
                {teams.length} tim aktif terformat, siap dipush instan.
              </div>
              
              <div className="flex items-center gap-3">
                {sheetLink && (
                  <a
                    href={sheetLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-2 rounded bg-[#0c1433] hover:bg-[#1b264f] border border-zinc-700 text-cyan-400 text-xs font-mono lowercase transition-colors"
                  >
                    <span>buka sheet</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                
                <button
                  onClick={exportStandingsToSheets}
                  disabled={needsAuth}
                  className="px-4 py-2 rounded bg-[#107c41] hover:bg-[#159a53] disabled:opacity-40 text-white font-sans text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  EKSPOR KE SHEETS
                </button>
              </div>
            </div>
            {needsAuth && (
              <p className="text-[10px] text-rose-400 font-mono mt-2 uppercase flex items-center gap-1">
                ⚠️ Koneksi Google Portal diperlukan untuk tombol Ekspor.
              </p>
            )}
          </div>

          {/* BACKUP DATABASE CARD (GOOGLE DRIVE) */}
          <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-amber-500">
                  <HardDrive className="h-5 w-5" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">Google Drive Backup Vault</span>
                </div>
                <h3 className="text-base font-bold text-white uppercase font-display mt-1">Simpan Cadangan E-Sports</h3>
                <p className="text-xs text-zinc-400 max-w-lg leading-relaxed">
                  Cadangkan arsip seluruh struktur data tim, jadwal turnamen, daftar pemain cadangan, MVP indeks, dan log sinkronisasi terenkripsi ke Google Drive Cloud Anda.
                </p>
              </div>
              <span className="px-2 py-0.5 rounded bg-neutral-950 text-zinc-500 font-mono text-[9px] uppercase border border-zinc-800">
                Drive REST API V3
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 items-center justify-between pt-4 border-t border-zinc-800/60">
              <div className="text-[11px] font-mono text-zinc-500">
                Format: <code className="text-amber-500">anva_backup.json</code> (Ukuran: ~45 KB)
              </div>
              
              <div className="flex items-center gap-3">
                {driveLink && (
                  <a
                    href={driveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-2 rounded bg-neutral-950 hover:bg-zinc-900 border border-zinc-800 text-amber-500 text-xs font-mono transition-colors"
                  >
                    <span>Buka File Drive</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                
                <button
                  onClick={backupDatabaseToDrive}
                  disabled={needsAuth}
                  className="px-4 py-2 rounded bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-black font-sans text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Database className="h-4 w-4" />
                  CADANGKAN KE DRIVE
                </button>
              </div>
            </div>
          </div>

          {/* GOOGLE CALENDAR COCKPIT SECTION */}
          <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-5">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-4 mb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-amber-500">
                  <Calendar className="h-5 w-5" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">Google Calendar Scheduler</span>
                </div>
                <h3 className="text-base font-bold text-white uppercase font-display mt-0.5">Jadwal Tanding Turnamen ANVA</h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-neutral-950 text-zinc-500 font-mono text-[9px] uppercase border border-zinc-800">
                Calendar API
              </span>
            </div>

            <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
              Daftar pertandingan di bawah ditarik langsung dari scheduler turnamen. Klik ikon Kalender di sebelah kanan pertandingan untuk menyinkronkannya sebagai agenda event di Google Calendar pribadi Anda secara otomatis.
            </p>

            <div className="max-h-[290px] overflow-y-auto space-y-2 pr-1 divide-y divide-zinc-850">
              {matches.map((m) => {
                const t1 = teams.find(x => x.id === m.team1Id);
                const t2 = teams.find(x => x.id === m.team2Id);
                return (
                  <div key={m.id} className="pt-2 pb-2 flex items-center justify-between gap-4 text-xs font-sans">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="px-1.5 py-0.2 rounded bg-zinc-950 text-zinc-400 text-[9px] font-mono border border-zinc-800">
                          {m.stage}
                        </span>
                        <span className="text-[10px] text-zinc-500 flex items-center gap-1 font-mono">
                          <Clock className="h-3 w-3 text-amber-500/80" />
                          {m.date} - {m.time}
                        </span>
                      </div>
                      <p className="font-semibold text-zinc-100 flex items-center gap-2">
                        <span className="text-amber-400 uppercase font-mono">[ {t1?.tag || m.team1Id} ]</span>
                        <span className="text-zinc-600 text-[10px]">vs</span>
                        <span className="text-amber-400 uppercase font-mono">[ {t2?.tag || m.team2Id} ]</span>
                      </p>
                    </div>

                    <button
                      onClick={() => syncMatchToCalendar(m)}
                      disabled={needsAuth}
                      className="px-3 py-1.5 rounded bg-zinc-950 hover:bg-zinc-850 border border-zinc-800 text-amber-500 hover:text-amber-400 disabled:opacity-30 flex items-center gap-1.5 text-[11px] font-mono transition-colors cursor-pointer"
                      title="Sync Match"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>SYNC MAP JADWAL</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: GOOGLE FORMS TO SHEETS INGESTION & GMAIL BULK REMINDER BLASTER */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* FORMS INGESTION CARD */}
          <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-amber-500">
                  <FileInput className="h-5 w-5" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider font-semibold">Google Forms Ingestion</span>
                </div>
                <h3 className="text-base font-bold text-white uppercase font-display">Tarik Pendaftaran Online</h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-zinc-950 text-emerald-400 font-mono text-[9px] uppercase border border-green-950/40">
                Spreadsheet ID
              </span>
            </div>

            <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
              Semua response pendaftaran tim dari Google Forms disimpan di Spreadsheet Google Drive. Hubungkan ID dokumen Sheet di bawah untuk menarik pendaftar otomatis ke daftar verifikasi registrasi tim.
            </p>

            <div className="space-y-3 font-mono text-xs">
              <div className="space-y-1">
                <label className="text-zinc-500 text-[10px] uppercase">G-Sheet Spreadsheet ID Target</label>
                <input
                  type="text"
                  value={spreadsheetIdIn}
                  onChange={(e) => setSpreadsheetIdIn(e.target.value)}
                  className="w-full bg-neutral-950 border border-zinc-800 rounded p-2.5 text-zinc-300 focus:outline-none focus:border-amber-500 rounded-sm"
                  placeholder="Paste Spreadsheet ID disini"
                />
              </div>

              <div className="space-y-1 pb-2">
                <label className="text-zinc-500 text-[10px] uppercase">Contoh Formulir Google Forms Link</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    disabled
                    value={formUrl}
                    className="w-full bg-zinc-950 border border-zinc-800/80 rounded p-2 text-[10px] text-zinc-500 focus:outline-none rounded-sm truncate"
                  />
                  <a
                    href={formUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-neutral-950 rounded hover:bg-zinc-800 border border-zinc-800 text-amber-500"
                    title="Buka Spreadsheet"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <button
                onClick={importRegistrationsFromSheet}
                disabled={needsAuth}
                className="w-full py-2.5 rounded bg-emerald-700 hover:bg-emerald-600 font-sans text-xs font-bold text-white transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-40"
              >
                <FileInput className="h-4 w-4" />
                TARIK REGISTRASI DARI FORM SHEET
              </button>
            </div>
          </div>

          {/* GMAIL DISPATCHER BLASTER */}
          <div className="border border-zinc-800 bg-zinc-900 rounded-lg p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-amber-500">
                  <Mail className="h-5 w-5" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider font-semibold">Gmail Captain Blaster</span>
                </div>
                <h3 className="text-base font-bold text-white uppercase font-display">Kirim Welcoming & Reminder</h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-zinc-950 text-cyan-400 font-mono text-[9px] uppercase border border-cyan-950/40">
                Gmail API
              </span>
            </div>

            <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
              Kirimkan pemberitahuan resmi turnamen, jadwal e-sports, dan peraturan langsung ke alamat Email Kapten Tim yang terdaftar melalui integrasi Gmail.
            </p>

            <div className="space-y-4 font-mono text-xs">
              <div className="space-y-1">
                <label className="text-zinc-500 text-[10px] uppercase">Pilih Kapten Penerima (Tim Terdaftar)</label>
                <select
                  value={selectedRecipient}
                  onChange={(e) => setSelectedRecipient(e.target.value)}
                  className="w-full bg-neutral-950 border border-zinc-800 rounded p-2.5 text-zinc-300 focus:outline-none focus:border-amber-500 rounded-sm"
                >
                  <option value="">Pilih Alamat Email Kapten...</option>
                  
                  {registrations.length > 0 ? (
                    registrations.map(reg => (
                      <option key={reg.id} value={reg.email}>
                        [{reg.teamTag}] {reg.captainNickname} - {reg.email}
                      </option>
                    ))
                  ) : (
                    <>
                      <option value="kapten.anva.alpha@gmail.com">[ANVA ALPHA] Roster Tim Alpha (kapten.anva.alpha@gmail.com)</option>
                      <option value="kapten.evos.roar@gmail.com">[EVOS ROAR] Roster Tim Roar (kapten.evos.roar@gmail.com)</option>
                      <option value="hok.tim.champion@outlook.com">[HOK CHAMP] Roster Tim Champ (hok.tim.champion@outlook.com)</option>
                    </>
                  )}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-zinc-500 text-[10px] uppercase">Subjek Email ANVA</label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="w-full bg-neutral-950 border border-zinc-800 rounded p-2.5 text-zinc-300 focus:outline-none focus:border-amber-500 rounded-sm"
                  placeholder="Subject"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-500 text-[10px] uppercase">Isi Pesan Blaster</label>
                <textarea
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  rows={4}
                  className="w-full bg-neutral-950 border border-zinc-800 rounded p-2.5 text-zinc-300 focus:outline-none focus:border-amber-500 rounded-sm resize-none"
                  placeholder="Isi email pendaftaran turnamen..."
                />
              </div>

              <button
                onClick={sendEmailWithGmail}
                disabled={needsAuth || !selectedRecipient}
                className="w-full py-2.5 rounded bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-black font-sans text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" />
                KIRIM BLASTER EMAIL SEKARANG
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
