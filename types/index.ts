//File: types/index.ts
export interface WeddingData {
  stories: StoryItem[];
  couple: string;
  groom: Person;
  bride: Person;
  eventDate: string;
  akad: EventDetail;
  resepsi: EventDetail;
  gallery: string[];
  loveStory: StoryItem[];
  bankAccounts: BankAccount[];
  musicUrl: string;
  heroVideo: string;
}

export interface Person {
  name: string;
  photo: string;
  fatherName: string;
  motherName: string;
  instagram?: string;
  order: number; // 1 = pria, 2 = wanita
}

export interface EventDetail {
  title: string;
  date: string;
  time: string;
  location: string;
  address: string;
  mapsUrl: string;
}

export interface StoryItem {
  year: string;
  title: string;
  description: string;
  image: string;
}

export interface BankAccount {
  bank: string;
  number: string;
  name: string;
  logo: string;
}

export interface RSVPData {
  name: string;
  attendance: 'hadir' | 'tidak_hadir' | 'ragu';
  guests: number;
  message: string;
}

export interface RSVPData {
  name: string;
  attendance: 'hadir' | 'tidak_hadir' | 'ragu';
  guests: number;
  message: string;
}

// ============ TAMBAHKAN INI ============

export type PartyType = 'Pihak Pria' | 'Ortu Pihak Pria' | 'Pihak Wanita' | 'Ortu Pihak Wanita';

export interface Guest {
  id: string;
  name: string;
  party: PartyType;
  created_at: string;
}

export interface GuestInput {
  name: string;
  party: PartyType;
}

export interface AdminCredentials {
  username: string;
  password: string;
}

export interface GuestPassword {
  password: string;
}

export interface WeddingPhoto {
  id?: string;
  type: 'groom' | 'bride' | 'gallery' | 'lovestory' | 'bank';
  url: string;
  couple_slug: string;
  order?: number;
}