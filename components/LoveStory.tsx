//File: LoveStory.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { StoryItem } from '@/types';
import { Caveat } from 'next/font/google';

interface LoveStoryProps {
  stories: StoryItem[];
}

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export default function LoveStory({ stories }: LoveStoryProps) {
  return (
    <section className="relative h-screen overflow-hidden px-6 py-10 flex flex-col">

      {/* Judul */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`${caveat.className}
          text-center
          text-5xl
          text-rose-300
          font-bold
          mb-8
          z-20`}
      >
        Perjalanan Cinta
      </motion.h2>

      {/* Foto transparan */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-64 h-80 opacity-60">
          <Image
            src={stories[0]?.image || "/images/story1.jpg"}
            alt="Love Story"
            fill
            className="object-cover rounded-3xl shadow-2xl"
          />
        </div>
      </div>

      {/* Narasi */}
      <div className="relative z-10 flex-1 flex flex-col justify-evenly">

        {/* Story 1 */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-[78%]"
        >
          <h3 className="text-xl font-serif text-white mb-2 border-b border-rose-300 pb-1">
            {stories[0]?.title}
          </h3>

          <p className="text-sm leading-6 text-white/90">
            {stories[0]?.description}
          </p>
        </motion.div>

        {/* Story 2 */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="w-[78%] self-end text-right"
        >
          <h3 className="text-xl font-serif text-white mb-2 border-b border-rose-300 pb-1">
            {stories[1]?.title}
          </h3>

          <p className="text-sm leading-6 text-white/90">
            {stories[1]?.description}
          </p>
        </motion.div>

        {/* Story 3 */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="w-[78%]"
        >
          <h3 className="text-xl font-serif text-white mb-2 border-b border-rose-300 pb-1">
            {stories[2]?.title}
          </h3>

          <p className="text-sm leading-6 text-white/90">
            {stories[2]?.description}
          </p>
        </motion.div>

      </div>

    </section>
  );
}