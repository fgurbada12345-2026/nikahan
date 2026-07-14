//File: components/CoupleProfile.tsx
'use client';

import { motion } from 'framer-motion';
import { Heart, AtSign } from 'lucide-react';
import Image from 'next/image';
import type { Person } from '@/types';

interface CoupleProfileProps {
  groom: Person;
  bride: Person;
}

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

function PersonCard({ person, label }: { person: Person; label: string }) {
  return (
    <motion.div {...fadeInUp} className="text-center">
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-xl ring-4 ring-rose-100"
      >
        <Image
          src={person.photo}
          alt={person.name}
          fill
          sizes="(max-width: 768px) 192px, 192px"
          className="object-cover"
        />
      </motion.div>

      <p className="text-sm text-rose-500 tracking-widest mb-2">{label}</p>
      <h3 className="font-serif text-3xl text-rose-900 mb-3">{person.name}</h3>
      <p className="text-gray-600 leading-relaxed">
        Putra/Putri dari<br />
        <span className="font-medium text-gray-800">
          {person.fatherName} & {person.motherName}
        </span>
      </p>

      {person.instagram && (
        <a
          href={`https://instagram.com/${person.instagram}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-4 text-rose-600 hover:text-rose-700"
        >
          <AtSign className="w-4 h-4" />
          @{person.instagram}
        </a>
      )}
    </motion.div>
  );
}

export default function CoupleProfile({ groom, bride }: CoupleProfileProps) {
  return (
    <section className="py-20 px-6 bg-white/60 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto">
        <motion.p
          {...fadeInUp}
          className="text-center text-sm text-rose-500 tracking-widest mb-4"
        >
          MEMPELAI
        </motion.p>
        <motion.h2
          {...fadeInUp}
          className="text-center font-serif text-4xl text-rose-900 mb-16"
        >
          Mempelai Pengantin
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <PersonCard person={groom} label="Mempelai Pria" />

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex md:hidden justify-center"
          >
            <Heart className="w-10 h-10 text-rose-500 fill-rose-500" />
          </motion.div>

          <div className="hidden md:flex justify-center">
            <Heart className="w-10 h-10 text-rose-500 fill-rose-500" />
          </div>

          <PersonCard person={bride} label="Mempelai Wanita" />
        </div>
      </div>
    </section>
  );
}