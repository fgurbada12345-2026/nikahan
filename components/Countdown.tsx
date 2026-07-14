//File: components/Countdown.tsx
'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Dancing_Script } from 'next/font/google';

interface CountdownProps {
  weddingDate: string; // ISO string (e.g., '2026-07-25')
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const dancing_script = Dancing_Script({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export default function Countdown({ weddingDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Ekstrak Hari, Bulan, dan Tahun dari properti weddingDate secara dinamis untuk Garis Samping
  const dateObj = new Date(weddingDate);
  const dayStr = String(dateObj.getDate()).padStart(2, '0');
  const monthStr = String(dateObj.getMonth() + 1).padStart(2, '0');
  const yearStr = String(dateObj.getFullYear()).slice(-2); // Mengambil 2 angka terakhir tahun (26)

  useEffect(() => {
    const calculate = () => {
      const diff = new Date(weddingDate).getTime() - Date.now();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [weddingDate]);

  const items = [
    { label: 'hari', value: timeLeft.days },
    { label: 'jam', value: timeLeft.hours },
    { label: 'menit', value: timeLeft.minutes },
    { label: 'detik', value: timeLeft.seconds },
  ];

  const saveDate = () => {
    const start = new Date(weddingDate);
    const end = new Date(start.getTime() + 4 * 60 * 60 * 1000); 

    const formatGCalDate = (date: Date) =>
      date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

    const dates = `${formatGCalDate(start)}/${formatGCalDate(end)}`;
    
    const title = encodeURIComponent('Pernikahan Alfian & Riesa');
    const details = encodeURIComponent('Kami mengundang Anda untuk hadir di hari bahagia kami.');
    const location = encodeURIComponent('Jalan Otto Iskandar Dinata No. 3, Babakan Ciamis, Kota Bandung, Jawa Barat');

    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;

    window.open(gCalUrl, '_blank');
  };

  return (
  // Mengubah padding kiri (px-6 -> pl-2 pr-6) agar posisi elemen bisa lebih mepet ke tepi layar
  <section className="relative h-screen overflow-hidden pl-6 pr-6  flex flex-col bg-transparent text-white w-full">
    
    {/* ==============================================================================
        1. BAGIAN ATAS (Tinggi 50% Layar / h-1/2)
        Menghapus 'max-w-4xl mx-auto' agar layout membentang penuh ke kiri layar
        ============================================================================== */}
    <div className="h-1/2 w-full grid grid-cols-12 items-stretch">
      
      {/* Kolom Kiri (Berubah dari 1/5 menjadi 1/12 agar kolom garis sangat ramping & mepet) */}
      <div className="col-span-1 flex flex-col items-center flex-shrink-0">
        {/* Garis mengalir dari paling atas layar */}
        <div className="w-[1px] flex-1 bg-white/30" />
        
        {/* Angka Tanggal */}
        <div className={`my-4 flex flex-col items-center gap-1 text-white/80 text-3xl md:text-4xl ${dancing_script.className}`}>
          <span>{dayStr}</span>
          <span>{monthStr}</span>
          <span>{yearStr}</span>
        </div>
      </div>

      {/* Kolom Kanan (11 Bagian sisanya): KOSONG */}
      <div className="col-span-11" />

    </div>

    {/* ==============================================================================
        2. BAGIAN BAWAH (Tinggi 50% Layar / h-1/2)
        Menghapus 'max-w-4xl mx-auto' agar garis penyambung & konten tetap sejajar sempurna
        ============================================================================== */}
    <div className="h-1/2 w-full grid grid-cols-12 items-stretch">
      
      {/* Kolom Kiri (1/12): Garis Vertikal Penerus */}
      <div className="col-span-1 flex flex-col items-center flex-shrink-0">
        {/* Garis melanjutkan dari bawah tanggal sampai ke dasar halaman */}
        <div className="w-[1px] flex-1 bg-white/30" />
      </div>

      {/* Kolom Kanan (11/12): Tempat Konten Utama (Diberi pl-2 agar ada jarak sedikit dari garis vertikal) */}
      <div className="col-span-11 flex flex-col justify-start pt-2 text-left pl-2 md:pl-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`${dancing_script.className} text-2xl md:text-5xl tracking-wider text-white mb-6 leading-tight`}
        >
          Menuju Waktu<br />Perayaan Kita
        </motion.h2>

        {/* Grid Countdown (Hari, Jam, Menit, Detik) */}
        <div className="grid grid-cols-4 gap-4 md:gap-8 max-w-xs text-left mb-8">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col justify-start"
            >
            <motion.div
              key={item.value}
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="font-arial text-xl md:text-3xl font-light text-white"
            >
              {String(item.value).padStart(2, '0')}
            </motion.div>

            <p className="text-[10px] md:text-xs text-white/60 mt-1 tracking-wide uppercase font-arial">
              {item.label}
            </p>
            </motion.div>
          ))}
        </div>

          {/* Tombol Simpan Tanggal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
          <button
            onClick={saveDate}
            className="inline-flex items-center justify-center font-sans tracking-widest text-xs rounded-md bg-white/10 hover:bg-white/20 border border-white/30 text-white px-5 py-2.5 transition-all duration-300 uppercase shadow-sm"
         >
            📅 SIMPAN TANGGAL
          </button>
        </motion.div>
      </div>
    </div>
  </section>
);
}