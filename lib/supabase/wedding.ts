// lib/supabase/wedding.ts
import { WeddingData } from '@/types/wedding';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function updateWeddingData(data: WeddingData) {
  try {
    // Hanya simpan URL di database, file sudah di Supabase Storage
    const { error } = await supabase
      .from('wedding_data')
      .upsert({
        couple: data.couple,
        hero_video: data.heroVideo,
        groom: data.groom,
        bride: data.bride,
        event_date: data.eventDate,
        akad: data.akad,
        resepsi: data.resepsi,
        gallery: data.gallery, // Array of URLs
        love_story: data.loveStory, // Array with image URLs
        bank_accounts: data.bankAccounts,
        music_url: data.musicUrl,
        updated_at: new Date().toISOString()
      });

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Error updating wedding data:', error);
    return { success: false, error };
  }
}