//File: app/[couple].page.tsx
'use client';

import { useState, useRef } from 'react';
import { use } from 'react';
import MusicPlayer, { MusicPlayerRef } from '@/components/MusicPlayer';
import Cover from '@/components/Cover';
import StaticPanel from '@/components/StaticPanel';
import HeroOpening from '@/components/HeroOpening';
import HeroGroom from '@/components/HeroGroom';
import HeroBride from '@/components/HeroBride';
import LoveStory from '@/components/LoveStory';
import Countdown from '@/components/Countdown';
import EventDetails from '@/components/EventDetails';
import Gallery from '@/components/Gallery';
import RSVPForm from '@/components/RSVPForm';
import WishesList from '@/components/WishesList';
import WeddingGift from '@/components/WeddingGift';
import type { WeddingData } from '@/types';
import FullPageSection from '@/components/FullPageSection';
import ScrollVideoWrapper from '@/components/ScrollVideoWrapper';
import { Caveat, Sofia_Sans } from 'next/font/google';

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const sofiaSans = Sofia_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
});

// Contoh data
const weddingData: WeddingData = {
  heroVideo: '/videos/journey.mp4',
  couple: 'alfian-riesa',
  groom: {
    name: 'Alfian Prasetyo',
    photo: '/images/Proyek Baru.png',
    fatherName: 'Mr. Suharto',
    motherName: 'Mrs. Siti',
    instagram: 'alfian.p',
    order: 1
  },
  bride: {
    name: 'Riesana Dewi',
    photo: '/images/bride.jpg',
    fatherName: 'Mr. Bambang',
    motherName: 'Mrs. Sri',
    instagram: 'riesana.d',
    order: 2
  },
  eventDate: '2026-08-15T10:00:00',
  akad: {
    title: 'Akad',
    date: '2026-08-15',
    time: '08:00 - 10:00',
    location: 'Vue Palace, ARTOTEL Curated',
    address: 'Jalan Otto Iskandar Dinata No. 3, Babakan Ciamis, Kota Bandung, Jawa Barat',
    mapsUrl: 'https://maps.google.com'
  },
  resepsi: {
    title: 'Resepsi',
    date: '2026-08-15',
    time: '11:00 - 14:00',
    location: 'Vue Palace, ARTOTEL Curated',
    address: 'Jalan Otto Iskandar Dinata No. 3, Babakan Ciamis, Kota Bandung, Jawa Barat',
    mapsUrl: 'https://maps.google.com'
  },
  gallery: [
    '/images/cinlok.png',
    '/images/foto4.png',
    '/images/gallery1.jpg',
    '/images/naik_gunung.jpg',

  ],
  loveStory: [
    {
      year: '2020',
      title: 'Awal Bertemu',
      description: 'Kisah kami bermula layaknya sebuah lagu yang tenang—tak terduga namun menenteramkan. Kami bertemu di saat yang tepat, ketika hidup masih mencari arahnya. Apa yang bermula dari percakapan santai perlahan tumbuh menjadi ikatan yang mendalam, impian yang dibagi bersama, serta rasa nyaman layaknya berada di rumah saat kami bersama.',
      image: '/images/perpustakaan.jpg'
    },
    {
      year: '2022',
      title: 'Cinta Bersemi',
      description: 'Seiring berjalannya waktu, kami berkembang tidak hanya sebagai individu, tetapi juga sebagai sebuah tim. Kami telah merayakan berbagai keberhasilan, menghadapi berbagai tantangan, dan menemukan begitu banyak alasan untuk tertawa bersama di sepanjang perjalanan ini.', 
      image: '/images/cinlok.png'
    },
    {
      year: '2025',
      title: 'Sebuah Janji untuk Selamanya',
      description: 'Kini, dengan hati yang penuh sukacita dan tatapan penuh harapan, kami melangkah memasuki babak selanjutnya. Pernikahan ini bukan sekadar perayaan untuk satu hari saja—ini adalah perayaan atas sebuah perjalanan, sebuah janji, dan cinta yang begitu beruntung kami miliki.',
      image: '/images/lamaran.png'
    }
  ],
  bankAccounts: [
    {
      bank: 'BCA',
      number: '1234567890',
      name: 'Alfian Prasetyo',
      logo: '/images/logo_BCA.jpg'
    },
    {
      bank: 'Mandiri',
      number: '0987654321',
      name: 'Riesana Dewi',
      logo: '/images/mandiri.jpg'
    }
  ],
  musicUrl: '/music/11 11. Beautiful in White.mp3',
  stories: []
};

interface PageProps {
  params: Promise<{ couple: string }>;
  searchParams: Promise<{ name?: string }>;
}

export default function WeddingPage({ params, searchParams }: PageProps) {
  const { couple } = use(params);
  const { name } = use(searchParams);
  
  const [isOpen, setIsOpen] = useState(false);
  const guestName = name || 'Fajar';

  // 1. STATE UNTUK DAFTAR UCAPAN (WISHES)
  const [wishes, setWishes] = useState<any[]>([]);

  // Ref untuk kontrol musik
  const musicRef = useRef<MusicPlayerRef>(null);

  const handleOpenCover = () => {
    setIsOpen(true);
    setTimeout(() => {
      musicRef.current?.play();
    }, 100);
  };

  // 2. FUNGSI UNTUK MENAMBAH UCAPAN BARU SECARA REALTIME
  const handleNewWish = (newWish: any) => {
    setWishes((prev) => [newWish, ...prev]);
  };

  return (
    <main className="min-h-screen bg-white">
      {!isOpen && (
        <Cover
          guestName={guestName}
          coupleNames={`${weddingData.groom.name.split(' ')[0]} & ${weddingData.bride.name.split(' ')[0]}`}
          weddingDate={weddingData.eventDate}
          onOpen={handleOpenCover}
        />
      )}

      {isOpen && (
        <div className="lg:grid lg:grid-cols-3">
          {/* Sisi statis */}
          <div className="hidden lg:block lg:col-span-2 lg:sticky lg:top-0 lg:h-screen">
            <StaticPanel
              groomName={weddingData.groom.name}
              brideName={weddingData.bride.name}
              photo="/images/pegangtangan.jpg"
              weddingDate={weddingData.eventDate}
            />
          </div>

          {/* Sisi dinamis */}
          <div className="lg:col-span-1 h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
            <ScrollVideoWrapper videoSrc={weddingData.heroVideo}>
              
              {/* Halaman 1: Hero Opening */}
              <FullPageSection>
                <HeroOpening
                  groomName={weddingData.groom.name.split(' ')[0]}
                  brideName={weddingData.bride.name.split(' ')[0]}
                  weddingDate={weddingData.eventDate}
                />
              </FullPageSection>

              {/* Halaman 2: Hero Groom */}
              <FullPageSection>
                <HeroGroom groom={weddingData.groom} />
              </FullPageSection>

              {/* Halaman 3: Hero Bride */}
              <FullPageSection>
                <HeroBride bride={weddingData.bride} />
              </FullPageSection>

              {/* Halaman 4: Love Story */}
              <FullPageSection>
                <LoveStory stories={weddingData.loveStory} />
              </FullPageSection>

              {/* Halaman 5: Countdown */}
              <FullPageSection>
                <Countdown weddingDate={weddingData.eventDate} />
              </FullPageSection>

              {/* Halaman 6: EventDetails */}
              <FullPageSection>
                <EventDetails
                  akad={weddingData.akad}
                  resepsi={weddingData.resepsi}
                />
              </FullPageSection>

              {/* Halaman 7: Gallery */}
              <FullPageSection>
                <div className="min-h-screen lg:h-screen w-full block clear-both relative snap-start">
                  <Gallery images={weddingData.gallery} />
                </div>
              </FullPageSection>

              {/* Halaman 8: RSVP Form */}
              <FullPageSection>
                <div className="min-h-screen lg:h-screen w-full block clear-both relative snap-start">
                  {/* Tambahkan prop onSuccess={handleNewWish} di sini */}
                  <RSVPForm 
                    couple={couple} 
                    defaultName={guestName} 
                    onSuccess={handleNewWish} 
                  />
                </div>
              </FullPageSection>

              {/* Halaman 9: Wishes List */}
              <FullPageSection>
                <div className="min-h-screen lg:h-screen w-full block clear-both relative snap-start">
                  <WishesList couple={couple} wishes={wishes} />
                </div>
              </FullPageSection>

              {/* Halaman 10: Wedding Gift */}
              <FullPageSection>
                <WeddingGift accounts={weddingData.bankAccounts} />
              </FullPageSection>

              {/* Halaman 11: Footer */}
              <FullPageSection bgColor="backdrop-blur-sm">
                <div className="flex flex-col justify-between min-h-full w-full py-10 px-6 text-center text-white">
    
              {/* Spacer atau penyeimbang posisi agar ucapan pas di tengah */}
              <div></div>

              {/* Bagian Utama (Ucapan & Nama Mempelai) */}
              <div className="space-y-6 my-auto">
                <p className={`${caveat.className} text-white/100 text-2xl md:text-3xl leading-relaxed`}>
                  Dengan rasa syukur yang mendalam atas kehadiran dan doa restu Bapak/Ibu/Sdr/i
                  sangat kami nantikan untuk berbagi momen istimewa ini bersama.
                </p>
                <p className={`${caveat.className} text-white/100 text-2xl md:text-3xl leading-relaxed`}>
                  Kehadiran Bapak/Ibu/Sdr/i akan menjadikan hari kami semakin bermakna.
                </p>
                <p className="font-serif text-3xl md:text-5xl pt-4">
                  {weddingData.groom.name.split(' ')[0]} & {weddingData.bride.name.split(' ')[0]}
                </p>
              </div>

              {/* Copyright / Watermark (Paling Bawah) */}
              <div className="pt-6 text-[10px] text-white-400 font-light space-y-1 border-t border-white/10 mt-8 w-full max-w-md mx-auto">
                <p>Invitation by <span className="font-medium text-white-300">sinar_harapan.id</span></p>
                <div className="flex items-center justify-center gap-2 text-white-400 pt-0.5 flex-wrap">
                  <span>0813-1744-5784</span>
                  <span>•</span>
                  <span>@sinar_harapan.id</span>
                  <span>•</span>
                  <span>sinar_harapan.id</span>
                </div>
                <p className="pt-1 text-white-500">© 2026 sinar_harapan.id, All rights reserved.</p>
              </div>
            </div>
              </FullPageSection>
            </ScrollVideoWrapper>
          </div>
        </div>
      )}
      {isOpen && <MusicPlayer ref={musicRef} src={weddingData.musicUrl} />}
    </main>
  );
}
