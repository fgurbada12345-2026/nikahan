//File: components/HeroOpening.tsx
'use client';

import { motion } from 'framer-motion';

interface HeroOpeningProps {
  groomName: string;
  brideName: string;
  weddingDate: string;
}

export default function HeroOpening({ groomName, brideName, weddingDate }: HeroOpeningProps) {
  const formattedDate = new Date(weddingDate).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center text-white px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <p className="text-sm tracking-[0.3em] mb-4 text-rose-200">PERNIKAHAN</p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-4">
          {groomName} & {brideName}
        </h1>
        <p className="tracking-wide mb-6 text-rose-100 text-sm md:text-base">{formattedDate}</p>
        
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-12 bg-white/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
          <div className="h-px w-12 bg-white/50" />
        </div>

        <p className="text-xs tracking-widest text-rose-200 mb-3">Surat Ar Rum : 21</p>
        <p className="italic text-sm max-w-2xl leading-relaxed text-rose-50/90">
          &ldquo;Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan
          pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan
          merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan
          sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda
          (kebesaran Allah) bagi kaum yang berpikir. (QS. 30:21)&rdquo;
        </p>
      </motion.div>
    </div>
  );
}