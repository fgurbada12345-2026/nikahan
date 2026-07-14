//File: components/HeroGroom.tsx
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { InstagramIcon } from '@/components/icons/InstagramIcon';

interface HeroGroomProps {
  groom: {
    name: string;
    photo: string;
    fatherName: string;
    motherName: string;
    instagram?: string;
  };
}

export default function HeroGroom({ groom }: HeroGroomProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-white px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full text-left"
      >
         {/* === PERUBAHAN DI SINI === */}
         {/* 1. w-48 h-48 md:w-56 md:h-56 -> w-full h-[400px] md:h-[500px] (Sangat besar) */}
         {/* 2. rounded-full -> rounded-3xl (Menjadi kotak tumpul/bebas) */}
         {/* 3. border-4 border-white/30 -> border-2 border-white/20 (Tipis agar elegan) */}
        <div className="relative w-full h-[400px] md:h-[500px] mx-auto rounded-3xl overflow-hidden border-blur border-white/20 shadow-2xl">
          <Image 
            src={groom.photo} 
            alt={groom.name} 
            fill 
            className="object-cover opacity-60"
          />
        </div>
        <h2 className="font-serif text-3xl md:text-2xl mt-6">{groom.name}</h2>
        <p className="text-white-200 text-sm mt-2">Putra dari</p>
        <p className="text-sm">{groom.fatherName} & {groom.motherName}</p>

        {/* === TAMBAHKAN GARIS BATAS DI SINI === */}
        {/*<hr className="margin-left w-16 mx-auto border-t border-white/20 my-3" />*/}
        <hr className="w-16 mr-auto border-t border-white/40 my-3 mt-1 mb-1" />

        {groom.instagram && (
          /* Menggunakan flex, items-center (sejajar vertikal), dan justify-center (ke tengah) */
          <a 
            href={`https://instagram.com/${groom.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 text-sm text-white-200 hover:text-white transition-colors"
          >
            <InstagramIcon className="w-4 h-4" /> {/* Ikon otomatis berukuran pas */}
            <span>{groom.instagram}</span>
          </a>
        )}
      </motion.div>
    </div>
  );
}