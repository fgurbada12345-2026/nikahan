//File: components/WeddingGift.tsx
'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import type { BankAccount } from '@/types';
import { Caveat, Sofia_Sans } from 'next/font/google';

interface WeddingGiftProps {
  accounts: BankAccount[];
  shippingAddress?: string;
}

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const sofiaSans = Sofia_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export default function WeddingGift({
  accounts,
  shippingAddress = 'Komplek Perumahan Jalan Flora 2 FB 102 Kota Bandung Jawa Barat'
}: WeddingGiftProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section className="min-h-screen flex items-center justify-center p-6 text-white bg-black/40 backdrop-blur-sm w-full font-sans">
      <div className="max-w-xl w-full mx-auto space-y-8">
        
        {/* Title & Description */}
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif tracking-wider uppercase mb-3 text-white"
          >
            HADIAH PERNIKAHAN
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xs md:text-sm text-gray-300 leading-relaxed font-light"
          >
            Kehadiran Bapak/Ibu/Sdr/i adalah hadiah yang paling berharga. Namun, bila 
            berhalangan hadir dan ingin menyampaikan ucapan selamat melalui hadiah, dapat melalui:
          </motion.p>
        </div>

        {/* Bank Accounts List */}
        <div className="space-y-4">
          {accounts.map((acc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-black/20 border border-white/20 rounded-2xl p-4 flex items-center justify-between gap-4 backdrop-blur-md"
            >
              <div className="flex items-center gap-4">
                {/* Logo Container (Kotak Putih Melengkung) */}
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-2 flex-shrink-0">
                  <img src={acc.logo} alt={acc.bank} className="max-w-full max-h-full object-contain" />
                </div>
                
                {/* Information */}
                <div className="text-left space-y-0.5">
                  <h4 className="font-semibold text-white text-sm tracking-wide">
                    {acc.name}
                  </h4>
                  <p className="text-xs text-gray-300 font-light">
                    {acc.bank}
                  </p>
                  <p className="text-xs text-gray-300 font-mono tracking-wider pt-0.5">
                    {acc.number}
                  </p>
                </div>
              </div>

              {/* Copy Button */}
              <button
                onClick={() => handleCopy(acc.number)}
                className="p-2.5 hover:bg-white/10 rounded-xl transition-all text-gray-300 hover:text-white flex items-center justify-center"
                title="Copy account number"
              >
                {copied === acc.number ? (
                  <Check className="w-5 h-5 text-green-400" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Send a Gift (Kirim Hadiah Fisik) */}
        {shippingAddress && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="pt-2 border-t border-white/10 text-left space-y-1"
          >
            <h4 className="font-semibold text-white text-sm tracking-wide">
              Kirim Hadiah
            </h4>
            <p className="text-xs text-gray-300 font-light leading-relaxed">
              {shippingAddress}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}