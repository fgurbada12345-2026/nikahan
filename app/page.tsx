//File: app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Guest, PartyType } from '@/types';

const PARTY_OPTIONS: PartyType[] = [
  'Pihak Pria',
  'Ortu Pihak Pria',
  'Pihak Wanita',
  'Ortu Pihak Wanita',
];

export default function HomePage() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [filteredGuests, setFilteredGuests] = useState<Guest[]>([]);
  const [selectedParty, setSelectedParty] = useState<PartyType | 'Semua'>('Semua');
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [guestPassword, setGuestPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [verifying, setVerifying] = useState(false);

  // Fetch data
  const fetchGuests = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/guests');
      const data = await res.json();
      setGuests(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Gagal mengambil data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle guest login
  const handleGuestLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifying(true);
    setPasswordError('');

    try {
      const res = await fetch('/api/auth/guest-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: guestPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Password salah');
      }

      setIsAuthenticated(true);
      setGuestPassword('');
      fetchGuests();
    } catch (error) {
      setPasswordError(error instanceof Error ? error.message : 'Password salah');
      setGuestPassword('');
    } finally {
      setVerifying(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchGuests();
    }
  }, [isAuthenticated]);

  // Filter guests ketika selectedParty berubah
  useEffect(() => {
    if (selectedParty === 'Semua') {
      setFilteredGuests(guests);
    } else {
      setFilteredGuests(guests.filter(g => g.party === selectedParty));
    }
  }, [selectedParty, guests]);

  // Get link
  const getLink = (name: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://bridesite.id';
  const path = process.env.NEXT_PUBLIC_WEDDING_PATH || '/alfian-riesa/';
  return `${baseUrl}${path}?name=${encodeURIComponent(name)}`;
};

  // Copy to clipboard
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Link berhasil dicopy!');
    } catch (err) {
      alert('Gagal copy link. Silakan copy manual.');
    }
  };

  // Count by party
  const countByParty = (party: PartyType) => {
    return guests.filter(g => g.party === party).length;
  };

  // Jika belum login, tampilkan form login tamu
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-100 to-rose-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-rose-700 mb-2">💍 Undangan</h1>
            <p className="text-gray-600">Masukkan password untuk melihat daftar undangan</p>
          </div>
          
          <form onSubmit={handleGuestLogin} className="space-y-4">
            <div>
              <input
                type="password"
                placeholder="Masukkan password tamu"
                value={guestPassword}
                onChange={(e) => setGuestPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                autoFocus
              />
              {passwordError && (
                <p className="mt-2 text-sm text-red-600">{passwordError}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={verifying}
              className="w-full py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition font-semibold disabled:opacity-50"
            >
              {verifying ? 'Memverifikasi...' : 'Lihat Undangan'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Main content (authenticated)
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-rose-700 mb-2">
            💍 Undangan Pernikahan
          </h1>
          <p className="text-gray-600">Alfian & Riesa</p>
          <div className="h-1 w-20 bg-rose-300 mx-auto mt-4"></div>
        </div>

        {/* Filter Dropdown */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <label className="font-semibold text-gray-700 whitespace-nowrap">
              Diurut:
            </label>
            <select
              value={selectedParty}
              onChange={(e) => setSelectedParty(e.target.value as PartyType | 'Semua')}
              className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
            >
              <option value="Semua">Semua Undangan</option>
              {PARTY_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <span className="text-sm text-gray-500">
              {selectedParty === 'Semua' 
                ? `Total: ${guests.length} undangan` 
                : `${filteredGuests.length} undangan`}
            </span>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-rose-500 border-t-transparent"></div>
            <p className="mt-2 text-gray-500">Memuat data...</p>
          </div>
        )}

        {/* Tabel Data */}
        {!loading && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-rose-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">No</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Pilihan</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Link</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredGuests.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                        {selectedParty === 'Semua' 
                          ? 'Belum ada undangan' 
                          : `Belum ada undangan untuk ${selectedParty}`}
                      </td>
                    </tr>
                  ) : (
                    filteredGuests.map((guest, index) => {
                      const link = getLink(guest.name);
                      return (
                        <tr key={guest.id} className="border-t hover:bg-gray-50 transition">
                          <td className="px-4 py-3 font-medium">{index + 1}</td>
                          <td className="px-4 py-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              guest.party.includes('Pria') 
                                ? 'bg-blue-100 text-blue-700' 
                                : 'bg-pink-100 text-pink-700'
                            }`}>
                              {guest.party}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <a 
                                href={link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-800 hover:underline text-sm break-all flex-1"
                              >
                                {link}
                              </a>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => copyToClipboard(link)}
                              className="px-4 py-1.5 bg-rose-600 text-white rounded hover:bg-rose-700 transition text-sm"
                            >
                              Copy
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Summary */}
            {guests.length > 0 && (
              <div className="p-4 border-t bg-gray-50">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div className="bg-blue-50 p-3 rounded">
                    <span className="text-gray-600">Pihak Pria:</span>
                    <span className="ml-2 font-bold text-blue-700">
                      {countByParty('Pihak Pria')} undangan
                    </span>
                  </div>
                  <div className="bg-indigo-50 p-3 rounded">
                    <span className="text-gray-600">Ortu Pihak Pria:</span>
                    <span className="ml-2 font-bold text-indigo-700">
                      {countByParty('Ortu Pihak Pria')} undangan
                    </span>
                  </div>
                  <div className="bg-pink-50 p-3 rounded">
                    <span className="text-gray-600">Pihak Wanita:</span>
                    <span className="ml-2 font-bold text-pink-700">
                      {countByParty('Pihak Wanita')} undangan
                    </span>
                  </div>
                  <div className="bg-rose-50 p-3 rounded">
                    <span className="text-gray-600">Ortu Pihak Wanita:</span>
                    <span className="ml-2 font-bold text-rose-700">
                      {countByParty('Ortu Pihak Wanita')} undangan
                    </span>
                  </div>
                </div>
                <div className="mt-3 text-center text-sm font-semibold text-gray-700">
                  Total Undangan: <span className="text-2xl font-bold text-rose-600">{guests.length}</span> buah
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}