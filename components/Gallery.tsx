//File components/Gallery.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

interface GalleryProps {
  images: string[];
}

export default function Gallery({ images }: GalleryProps) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="relative min-h-screen overflow-hidden px-3 md:px-6 flex flex-col text-white w-full py-10">
      
      {/* Judul tetap di tengah dengan lebar terbatas biar enak dibaca */}
      <div className="max-w-2xl mx-auto text-center mb-8 px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm text-white/100 tracking-widest mb-4"
        >
          GALERI
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-3xl text-white/100"
        >
          Momen Bahagia
        </motion.h2>
      </div>

      {/* Grid foto full-width, hanya sisakan sedikit padding kanan-kiri */}
      <div className="w-full grid grid-cols-2 gap-2 md:gap-3 mt-12">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.03 }}
            onClick={() => setSelected(i)}
            className="relative aspect-[5/6] rounded-xl overflow-hidden cursor-pointer shadow-md"
          >
            <Image
              src={img}
              alt={`Gallery ${i + 1}`}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover"
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-white p-2 bg-white/10 rounded-full hover:bg-white/20"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-5xl w-full aspect-square"
            >
              <Image
                src={images[selected]}
                alt={`Gallery ${selected + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}