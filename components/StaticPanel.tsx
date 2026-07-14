//File: components/StaticPanel.tsx
'use client';

import Image from 'next/image';

interface StaticPanelProps {
  groomName: string;
  brideName: string;
  photo: string;
  weddingDate: string;
}

export default function StaticPanel({ groomName, brideName, photo, weddingDate }: StaticPanelProps) {
  const formattedDate = new Date(weddingDate).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="relative w-full h-full overflow-hidden">
      <Image
        src={photo}
        alt={`${groomName} & ${brideName}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/40" />

      <div className="relative z-10 h-full flex flex-col items-center justify-end text-center text-white px-6 pb-14">
        <p className="text-sm tracking-[0.3em] mb-3 text-black-100">
          PERNIKAHAN
        </p>
        <h1 className="font-serif text-3xl md:text-4xl mb-4">
          {groomName.split(' ')[0]} & {brideName.split(' ')[0]}
        </h1>
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8 bg-white/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
          <div className="h-px w-8 bg-white/50" />
        </div>
        <p className="text-black-100 tracking-wide">{formattedDate}</p>
      </div>
    </div>
  );
}