//File: components/RSVForm.tsx
'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, CheckCircle, Heart } from 'lucide-react';
import { section } from 'framer-motion/m';

const rsvpSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  attendance: z.enum(['hadir', 'tidak_hadir']),
  wishes: z.string().optional(),
  phoneNumber: z.string().optional()
});

export type RSVPFormValues = z.infer<typeof rsvpSchema>;

interface RSVPFormProps {
  couple: string;
  defaultName?: string;
  onSuccess?: (newData: RSVPFormValues & { createdAt?: string }) => void;
}

export default function RSVPForm({ couple, defaultName = '', onSuccess }: RSVPFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submissionData, setSubmissionData] = useState<RSVPFormValues | null>(null);

  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm<RSVPFormValues>({
    resolver: zodResolver(rsvpSchema) as any,
    defaultValues: { 
      name: defaultName, 
      attendance: 'hadir',
      wishes: '',
      phoneNumber: ''
    }
  });

  const selectedAttendance = watch('attendance');

  // Split couple name
  const coupleNames = couple.split('-').map(name => 
    name.charAt(0).toUpperCase() + name.slice(1)
  );
  const coupleDisplay = coupleNames.join(' & ');

  const onSubmit = async (data: RSVPFormValues) => {
    setLoading(true);
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, couple })
      });

      const result = await res.json();

      if (result.success) {
        setSubmissionData(data);
        setSubmitted(true);
        
        if (onSuccess) {
          onSuccess({ ...data, createdAt: new Date().toISOString() });
        }

        reset();
        setTimeout(() => {
          setSubmitted(false);
          setSubmissionData(null);
        }, 5000);
      } else {
        alert(result.error || 'Gagal mengirim RSVP');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center p-6 text-white bg-black/40 backdrop-blur-sm w-full font-sans">
      <div className="max-w-xl w-full mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-2">
          <span className="text-xs tracking-[0.2em] font-light text-gray-300 uppercase">RSVP</span>
          <div className="h-[1px] w-12 bg-gray-400/50"></div>
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-serif tracking-wider uppercase mb-3 text-white">
            KONFIRMASI KEHADIRAN
          </h2>
          <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-light">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami sekeluarga apabila Bapak/Ibu/Saudara/i
            berkenan hadir untuk memberikan doa restu kepada kami. Atas kehadiran serta doa restu, kami
            ucapkan terima kasih.
          </p>
        </div>

        {submitted && submissionData ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" // ← Tambahkan ini
            onClick={() => setSubmitted(false)} // ← Klik di luar modal untuk tutup
          >
            <div 
              className="max-w-md w-full border border-white/20 bg-black/90 p-8 text-center rounded-xl backdrop-blur-md"
              onClick={(e) => e.stopPropagation()} // ← Mencegah klik di dalam modal menutup
            >
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <h3 className="font-serif text-xl tracking-wider text-white mb-1">
                TERIMA KASIH!
              </h3>
              <p className="text-xs text-gray-300">
                {submissionData.attendance === 'hadir' 
                  ? '🎉 Konfirmasi kehadiran Anda telah diterima. Kami tunggu ya!' 
                  : '🙏 Terima kasih atas doa dan perhatiannya. Doa Anda sangat berarti!'}
              </p>
              {submissionData.wishes && (
                <div className="mt-3 p-3 bg-white/10 rounded-lg">
                  <p className="text-sm italic text-gray-200">"{submissionData.wishes}"</p>
                  <Heart className="w-4 h-4 text-pink-400 mx-auto mt-2" />
                </div>
              )}
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2 bg-white/20 hover:bg-white/30 rounded-full text-xs tracking-wider transition"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
            {/* Input Name */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium text-gray-300">
                NAMA LENGKAP *
              </label>
              <input
                {...register('name')}
                disabled={loading}
                className="w-full px-4 py-3 bg-black/20 border border-white/30 text-white placeholder-gray-500 outline-none focus:border-white transition text-sm rounded-none"
                placeholder="Masukkan nama Anda"
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>

            {/* Attendance Buttons */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium text-gray-300">
                STATUS KEHADIRAN *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'hadir', label: '🎉 HADIR' },
                  { value: 'tidak_hadir', label: '❌ TIDAK HADIR' }
                ].map(opt => (
                  <label
                    key={opt.value}
                    className={`cursor-pointer py-3 text-center text-xs tracking-wider uppercase transition border ${
                      selectedAttendance === opt.value
                        ? 'border-white bg-white/10 text-white font-semibold'
                        : 'border-white/30 text-gray-300 hover:border-white/60'
                    }`}
                  >
                    <input
                      type="radio"
                      value={opt.value}
                      {...register('attendance')}
                      className="sr-only"
                      disabled={loading}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>

            {/* 👇 WISHES DENGAN PERSONALISASI */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium text-gray-300">
                {selectedAttendance === 'hadir' 
                  ? '💝 DOA & UCAPAN UNTUK PENGANTIN'    // Personalisasi 1
                  : '🙏 KIRIM DOA TERBAIK ANDA'}         // Personalisasi 2
              </label>
              
              {/* 👇 DESKRIPSI PERSONALISASI */}
              <p className="text-[10px] text-gray-400 mb-2">
                {selectedAttendance === 'hadir' 
                  ? `✨ Bagikan kebahagiaan Anda dengan memberikan doa untuk ${coupleDisplay}` 
                  : `💝 Doa Anda sangat berarti bagi kami meskipun tidak bisa hadir secara langsung`}
              </p>
              
              {/* 👇 PLACEHOLDER PERSONALISASI */}
              <textarea
                {...register('wishes')}
                rows={4}
                disabled={loading}
                className="w-full px-4 py-3 bg-black/20 border border-white/30 text-white placeholder-gray-500 outline-none focus:border-white transition text-sm resize-none rounded-none"
                placeholder={selectedAttendance === 'hadir' 
                  ? '🎉 Tuliskan doa dan harapan untuk pasangan pengantin...' 
                  : '😔 Kirimkan doa terbaik meskipun tidak bisa hadir...'}
              />
              {errors.wishes && <p className="text-red-400 text-xs mt-1">{errors.wishes.message}</p>}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium text-gray-300">
                NOMOR WHATSAPP (Opsional)
              </label>
              <input
                {...register('phoneNumber')}
                disabled={loading}
                className="w-full px-4 py-3 bg-black/20 border border-white/30 text-white placeholder-gray-500 outline-none focus:border-white transition text-sm rounded-none"
                placeholder="08xx-xxxx-xxxx"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: loading ? 1 : 1.01 }}
              whileTap={{ scale: loading ? 1 : 0.99 }}
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-white/20 hover:bg-white/30 border border-white/40 text-white rounded-full font-semibold tracking-widest text-xs uppercase transition-all flex items-center justify-center gap-2 backdrop-blur-md shadow-lg disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  MENGIRIM...
                </>
              ) : (
                'KIRIM KONFIRMASI 💌'
              )}
            </motion.button>

            <p className="text-[10px] text-gray-400 text-center mt-2">
              * Data Anda akan digunakan untuk keperluan acara pernikahan
            </p>
          </form>
        )}
      </div>
    </section>
  );
}