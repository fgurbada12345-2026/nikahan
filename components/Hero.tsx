//File : components/Hero.tsx
'use client';

import { useSearchParams } from 'next/navigation';

export default function Hero({ onOpen }: { onOpen: () => void }) {
  const searchParams = useSearchParams();
  // Mengambil '?name=...', jika tidak ada, default-nya 'Tamu Undangan'
  const guestName = searchParams.get('name') || 'Tamu Undangan';

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-50 text-center p-4">
      <h3 className="text-sm uppercase tracking-widest text-gray-500">Dear,</h3>
      <h1 className="text-2xl font-bold text-gray-800 my-2">{guestName}</h1>
      <p className="text-xs text-gray-600 mb-6">Kami Mengundang Anda ke Acara Pernikahan Kami</p>
      
      <button 
        onClick={onOpen}
        className="px-6 py-2 bg-amber-600 text-white rounded-full shadow-md hover:bg-amber-700 transition"
      >
        Buka Undangan
      </button>
    </div>
  );
}