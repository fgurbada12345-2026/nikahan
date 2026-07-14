//File: components/Cover.tsx
'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Heart } from 'lucide-react';

interface CoverProps {
  guestName: string;
  coupleNames: string;
  weddingDate: string;
  onOpen: () => void;
}

export default function Cover({ guestName, coupleNames, weddingDate, onOpen }: CoverProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(() => onOpen(), 800);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -100 : 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-rose-100 via-pink-50 to-amber-50"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-rose-200 rounded-full opacity-30 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-amber-200 rounded-full opacity-30 blur-3xl" />
      </div>

      <div className="relative text-center px-6 max-w-md">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl text-black-600 tracking-widest mb-4"
        >
          PERNIKAHAN
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="font-serif text-5xl md:text-6xl text-black-900 mb-6"
        >
          {coupleNames}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-12 bg-rose-300" />
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <div className="h-px w-12 bg-rose-300" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-gray-700 mb-2"
        >
          Kepada Yth. Bapak/Ibu/Sdr/i
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="font-serif text-2xl text-gray-900 mb-1"
        >
          {guestName}
        </motion.h2>

        {/* Pembungkus diubah menjadi flex-col agar elemen menyusun ke bawah */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center justify-center gap-2 max-w-xs mx-auto text-center"
        >
        {/* 1. Garis pembatas yang diperjelas warnanya (bg-gray-400) dan sedikit lebih tebal (h-[1.5px]) */}
        <div className="h-[1px] w-20 bg-gray-400/60" />

        {/* 2. Teks keterangan menggunakan ukuran lebih kecil dari text-xs (text-[10px]) agar elegan */}
        <p className="text-[10px] text-gray-500 italic tracking-wide leading-relaxed">
          (mohon maaf jika terdapat kesalahan penulisan nama atau gelar)
        </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleOpen}
        /* 1. Mengubah rounded-full menjadi rounded-xl (kotak tidak runcing) */
        /* 2. Menambahkan flex items-center gap-2.5 agar ikon dan teks sejajar horizontal */
          className="flex items-center justify-center gap-2.5 px-7 py-3 bg-gray-200 text-gray-800 rounded-xl shadow-lg hover:bg-rose-100 transition-colors font-medium mx-auto"
        >
        {/* Ikon Amplop di sisi kiri */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          className="w-5 h-5 flex-shrink-0"
        >
          <path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10Z"/>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>

          {/* Teks Tombol */}
          <span>Undangan</span>
        </motion.button>
      </div>
    </motion.div>
  );
}