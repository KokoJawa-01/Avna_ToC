export interface Team {
  id: string;
  name: string;
  tag: string;
  logo: string; // color or custom emoji/symbol
  group: 'A' | 'B' | 'C' | 'D';
  played: number;
  wins: number;
  losses: number;
  points: number;
  roundsWon: number;
  roundsLost: number;
  bio?: string;
  isCustom?: boolean;
}

export interface Player {
  id: string;
  teamId: string;
  name: string;
  nickname: string;
  role: 'Clash Lane' | 'Farm Lane' | 'Mid Lane' | 'Jungler' | 'Roamer' | 'Coach' | 'Substitute';
  avatar?: string;
  kills: number;
  deaths: number;
  assists: number;
  mvps: number;
  rating: number; // overall index out of 10
}

export interface Match {
  id: string;
  team1Id: string;
  team2Id: string;
  team1Score?: number;
  team2Score?: number;
  winnerId?: string;
  stage: 'Group Stage' | 'Tiebreak' | 'Quarter Finals' | 'Semi Finals' | 'Grand Finals' | 'Grand Final';
  group?: 'A' | 'B' | 'C' | 'D';
  date: string;
  time: string;
  isCompleted: boolean;
  notes?: string;
  streamUrl?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'Announcement' | 'Match Recap' | 'Media' | 'Sponsorship';
  content: string;
  summary: string;
  date: string;
  author: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Event' | 'Social' | 'Overlay' | 'Teams';
  imageUrl: string;
  description?: string;
}

export interface ProposalChapter {
  id: string;
  order: number;
  title: string;
  content: string; // Markdown document portion
  subsections?: { title: string; text: string }[];
}

export interface SlideContent {
  id: string;
  slideNumber: number;
  title: string;
  subtitle?: string;
  content: string[];
  type: 'title' | 'hud' | 'grid' | 'timeline' | 'stats' | 'sponsor';
  visualData?: any;
}

export interface SponsorPackage {
  level: 'Titanium' | 'Platinum' | 'Gold' | 'Silver';
  price: string;
  slots: number;
  exposure: string;
  roi: string;
  benefits: string[];
}

export interface Registration {
  id: string;
  teamName: string;
  teamTag: string;
  email: string;
  phone: string;
  captainName: string;
  captainNickname: string;
  players: string[]; // List of nicknames
  discordId: string;
  approved: boolean;
  registeredAt: string;
}

export interface Sponsor {
  id: string;
  name: string;
  email: string;
  brand: string;
  tier: 'Titanium' | 'Platinum' | 'Gold' | 'Silver' | 'Media Partner' | 'General Query';
  message: string;
  approved: boolean;
  submittedAt: string;
}
