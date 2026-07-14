//File: components/EventDetails.tsx
'use client';

import { motion } from 'framer-motion';
import type { EventDetail } from '@/types';

interface EventDetailsProps {
  akad: EventDetail;
  resepsi: EventDetail;
}

function EventCard({ event, type }: { event: EventDetail; type: 'AKAD' | 'RESEPSI' }) {
  // Format waktu dinamis sesuai dengan gambar asli di samping
  const timeDisplay = type === 'AKAD' ? '15.30 - 17.30 WIB' : '18.30 - 20.30 WIB';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center text-center w-full max-w-2xl mx-auto text-white/90 py-6 md:py-10"
    >
      {/* 1. Nama Acara (AKAD / RESEPSI) */}
      <h2 className="font-serif text-3xl md:text-5xl font-light tracking-widest text-white uppercase mb-5">
        {type}
      </h2>

      {/* ==============================================================================
          2. STRUKTUR TANGGALAN GRID 3 x 3 DENGAN GARIS HORIZONTAL GANDA (====)
          ============================================================================== */}
      <div className="grid grid-cols-3 w-full max-w-xl items-center mb-5 font-sans">
        
        {/* --- BARIS ATAS --- */}
        {/* Kolom Kiri: Garis Atas Kiri */}
        <div className="flex-grow h-[3px] border-t-[3px] border-double border-white/40" />
        {/* Kolom Tengah: Teks Bulan */}
        <div className="text-center text-xs md:text-sm tracking-widest uppercase text-white/70 font-light">
          AGU
        </div>
        {/* Kolom Kanan: Garis Atas Kanan */}
        <div className="flex-grow h-[3px] border-t-[3px] border-double border-white/40" />

        {/* --- BARIS TENGAH --- */}
        {/* Kolom Kiri: Hari */}
        <div className="text-center text-xs md:text-sm tracking-widest uppercase text-white/80 font-normal py-2 px-1">
          SABTU
        </div>
        {/* Kolom Tengah: Angka Tanggal Besar Utama */}
        <div className="text-center font-serif text-2xl md:text-5xl font-light text-white leading-none">
          25
        </div>
        {/* Kolom Kanan: Jam Pelaksanaan */}
        <div className="text-center text-xs md:text-sm tracking-wider text-white/80 font-normal py-2 px-1 whitespace-nowrap">
          {timeDisplay}
        </div>

        {/* --- BARIS BAWAH --- */}
        {/* Kolom Kiri: Garis Bawah Kiri */}
        <div className="flex-grow h-[3px] border-t-[3px] border-double border-white/40" />
        {/* Kolom Tengah: Teks Tahun */}
        <div className="text-center text-xs md:text-sm tracking-widest text-white/70 font-light">
          2026
        </div>
        {/* Kolom Kanan: Garis Bawah Kanan */}
        <div className="flex-grow h-[3px] border-t-[3px] border-double border-white/40" />

      </div>
      {/* ============================================================================== */}

      {/* 3. INFORMASI HOTEL (Rata Tengah / Centered) */}
      <div className="flex flex-col items-center justify-center text-center space-y-2 max-w-md w-full px-4 mb-4">
        <h4 className="font-serif text-xl md:text-2xl font-light tracking-wide text-white">
          {event.location || 'Vue Palace, ARTOTEL Curated'}
        </h4>
        <p className="text-xs md:text-sm text-white/60 leading-relaxed font-sans font-light max-w-sm">
          {event.address || 'Jalan Otto Iskandar Dinata No. 3, Babakan Ciamis, Kota Bandung, Jawa Barat'}
        </p>
      </div>

      {/* 4. TOMBOL GOOGLE MAPS (Rata Tengah Kotak Kapsul) */}
      <div className="w-full flex justify-center">
        <a
          href={event.mapsUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center font-sans tracking-widest text-xs rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white/90 px-10 py-3 transition-all duration-300 uppercase shadow-sm font-medium"
        >
          GOOGLE MAPS
        </a>
      </div>

    </motion.div>
  );
}

export default function EventDetails({ akad, resepsi }: EventDetailsProps) {
  return (
    <section className="relative h-screen overflow-hidden bg-transparent px-6 py-10 flex flex-col justify-center items-center py-16 md:py-24">
      
      {/* Container Utama */}
      <div className="relative z-10 max-w-2xl w-full mx-auto flex flex-col items-center justify-center gap-3 px-3">
        
        {/* 1. Kartu Bagian Akad (Di Atas) */}
        <EventCard event={akad} type="AKAD" />
        
        {/* Garis Pembatas Horizontal Tipis Antara Akad dan Resepsi */}
        <div className="w-full max-w-xs border-b border-white/10 my-2" />
        
        {/* 2. Kartu Bagian Resepsi (Di Bawah) */}
        <EventCard event={resepsi} type="RESEPSI" />

      </div>
    </section>
  );
}