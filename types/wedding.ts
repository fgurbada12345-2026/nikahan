//File: types/wedding.ts
// ============================================
// GUEST STORY (Buku Tamu / Ucapan)
// ============================================
export interface GuestStory {
  id?: string;
  guestName: string;
  message: string;
  createdAt?: string | Date;
}

export interface WeddingData {
  id?: string;
  couple: string;
  // URL dari Supabase Storage
  heroVideo: string;
  groom: {
    name: string;
    photo: string; // Store URL, not file data
    fatherName: string;
    motherName: string;
    instagram: string;
    order: number;
  };
  bride: {
    name: string;
    photo: string; // Store URL, not file data
    fatherName: string;
    motherName: string;
    instagram: string;
    order: number;
  };
  eventDate: string;
  akad: {
    title: string;
    date: string;
    time: string;
    location: string;
    address: string;
    mapsUrl: string;
  };
  resepsi: {
    title: string;
    date: string;
    time: string;
    location: string;
    address: string;
    mapsUrl: string;
  };
  gallery: string[]; // Array of image URLs
  loveStory: LoveStory[];
  bankAccounts: BankAccount[];
  musicUrl: string;
  stories: GuestStory[];
}

// ============================================
// LOVE STORY (Cerita Cinta)
// ============================================
export interface LoveStory {
  year: string;
  title: string;
  description: string;
  image: string; // Store URL, not file data
}

// ============================================
// BANK ACCOUNT (Rekening untuk Hadiah)
// ============================================
export interface BankAccount {
  bank: string;
  number: string;
  name: string;
  logo: string; // Store URL, not file data
}

// ============================================
// RSVP (Konfirmasi Kehadiran)
// ============================================
export interface RSVP {
  id?: string;
  couple_slug: string;
  guest_name: string;
  attendance: 'hadir' | 'tidak_hadir';
  wishes?: string;
  phone_number?: string;
  created_at?: string;
  updated_at?: string;
}