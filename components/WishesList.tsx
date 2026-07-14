//File: components/WishesList.tsx
'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface WishesListProps {
  couple: string;
  wishes?: any[];
  items?: any[];
}

export default function WishesList({ couple, wishes: initialWishes = [], items = [] }: WishesListProps) {
  const [wishes, setWishes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Gabungkan semua sumber data
  const allWishes = [...(initialWishes.length > 0 ? initialWishes : items), ...wishes];

  useEffect(() => {
    const fetchWishes = async () => {
      try {
        //console.log('📡 Fetching wishes for couple:', couple);
        const res = await fetch(`/api/rsvp?couple=${couple}&limit=50`);
        const result = await res.json();
        //console.log('📥 API Response:', result);
        
        if (result.success && Array.isArray(result.data)) {
          //console.log('✅ Data received:', result.data);
          //console.log('📋 Full data (stringified):', JSON.stringify(result.data, null, 2));
          //console.log('📋 First item keys:', Object.keys(result.data[0] || {}));
          //console.log('📋 Data length:', result.data.length);
          setWishes(result.data);
        } else {
          //console.warn('⚠️ No data or invalid response');
        }
      } catch (error) {
        console.error('❌ Error fetching wishes:', error);
      } finally {
        setLoading(false);
      }
    };

    if (couple) {
      fetchWishes();
    } else {
      setLoading(false);
    }
  }, [couple]);

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return '';
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    } catch {
      return '';
    }
  };

  // Fungsi helper untuk mendapatkan nilai dengan fallback
  const getDisplayName = (wish: any) => {
    return wish?.guest_name || wish?.name || wish?.guestName || 'Tamu';
  };

  const getDisplayWish = (wish: any) => {
    return wish?.wishes || wish?.message || wish?.wish || '';
  };

  const getDisplayPhone = (wish: any) => {
    return wish?.phone_number || wish?.phoneNumber || wish?.phone || '';
  };

  const getDisplayDate = (wish: any) => {
    return wish?.created_at || wish?.createdAt || wish?.date || wish?.tanggal || '';
  };

  // ✅ Gunakan allWishes langsung tanpa filter
  const uniqueWishes = allWishes;

  // ✅ Pagination yang lebih aman
  const totalPages = Math.max(1, Math.ceil(uniqueWishes.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentWishes = uniqueWishes.slice(startIndex, startIndex + itemsPerPage);

  const getAttendanceLabel = (attendance: string) => {
    return attendance === 'hadir' ? '🎉 Hadir' : '🙏 Tidak Hadir';
  };

  // ✅ Debug logs
  //console.log('📊 Pagination:', {
    //totalUnique: uniqueWishes.length,
    //totalAll: allWishes.length,
    //itemsPerPage,
    //currentPage,
    //startIndex,
    //currentWishesLength: currentWishes.length
  //});
  //console.log('🔄 Current wishes to display:', currentWishes);

  return (
    <section className="min-h-screen flex items-center justify-center p-6 text-white bg-black/40 backdrop-blur-sm w-full font-sans">
      <div className="max-w-xl w-full mx-auto space-y-6">
        
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-[0.2em] uppercase text-gray-200">
            DOA & UCAPAN
          </h2>
          <div className="h-[1px] w-full bg-white/100"></div>
          <p className="text-xs text-gray-400">
            {uniqueWishes.length} doa telah terkumpul 🙏
          </p>
        </div>

        {loading ? (
          <div className="text-center py-10">
            <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent" />
          </div>
        ) : uniqueWishes.length === 0 ? (
          <div className="py-12 text-center text-gray-400 text-sm font-light">
            Belum ada doa. Jadilah yang pertama! 💝
          </div>
        ) : (
          <div className="space-y-6 min-h-[320px]">
            {currentWishes.map((wish, i) => {
              const displayName = getDisplayName(wish);
              const displayWish = getDisplayWish(wish);
              const displayPhone = getDisplayPhone(wish);
              const displayDate = getDisplayDate(wish);
              
              //console.log(`📝 Wish ${i}:`, { 
                //displayName, 
                //displayWish, 
                //displayPhone, 
                //displayDate,
                //rawWish: wish 
              //});
              
              return (
                <motion.div
                  key={wish?.id || i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="border-b border-gray-600/40 pb-5 space-y-2"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-white text-base tracking-wide">
                        {displayName}
                      </h4>
                      <p className="text-xs text-gray-400 font-light">
                        {getAttendanceLabel(wish?.attendance)}
                      </p>
                    </div>
                    {displayDate && (
                      <span className="text-[11px] text-gray-400 font-light">
                        {formatDate(displayDate)}
                      </span>
                    )}
                  </div>

                  {displayWish && (
                    <div className="mt-2 p-3 bg-pink-500/10 rounded-lg border border-pink-500/20">
                      <p className="text-sm text-gray-200 font-light leading-relaxed">
                        💝 "{displayWish}"
                      </p>
                    </div>
                  )}

                  {displayPhone && (
                    <p className="text-xs text-gray-400">
                      📱 {displayPhone}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}

        {!loading && uniqueWishes.length > 0 && (
          <div className="flex items-center justify-end gap-3 pt-4 text-xs font-light text-gray-300">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 border border-white/30 rounded-md hover:bg-white/10 transition disabled:opacity-30 disabled:hover:bg-transparent"
            >
              ← Prev
            </button>
            <span className="px-1 text-gray-300">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 border border-white/30 rounded-md hover:bg-white/10 transition disabled:opacity-30 disabled:hover:bg-transparent"
            >
              Next →
            </button>
          </div>
        )}

      </div>
    </section>
  );
}