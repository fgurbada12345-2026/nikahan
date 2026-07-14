//File: app/admin/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Guest, PartyType, WeddingPhoto } from '@/types';
import AdminPhotoUpload from '@/components/AdminPhotoUpload';
import UploadImage from '@/components/UploadImage';

const PARTY_OPTIONS: PartyType[] = [
  'Pihak Pria',
  'Ortu Pihak Pria',
  'Pihak Wanita',
  'Ortu Pihak Wanita',
];

export default function AdminPage() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);
  const [photos, setPhotos] = useState<WeddingPhoto[]>([]);
  const [showPhotoUpload, setShowPhotoUpload] = useState(false);
  
  // Form states
  const [name, setName] = useState('');
  const [party, setParty] = useState<PartyType>('Pihak Pria');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Change password states
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [newAdminUsername, setNewAdminUsername] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [newGuestPassword, setNewGuestPassword] = useState('');
  const [changePasswordMessage, setChangePasswordMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [loadingChange, setLoadingChange] = useState(false);

// Fetch photos
  const fetchPhotos = async () => {
    try {
      const res = await fetch(`/api/wedding-photos?couple=alfian-riesa`);
      const data = await res.json();
      setPhotos(data.data || []);
    } catch (error) {
      console.error('Error fetching photos:', error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchGuests();
      fetchPhotos(); // ✅ Fetch photos juga
    }
  }, [isAuthenticated]);

  // Fetch data
  const fetchGuests = async () => {
    try {
      const res = await fetch('/api/guests');
      const data = await res.json();
      setGuests(Array.isArray(data) ? data : []);
    } catch (error) {
      setMessage({ text: 'Gagal mengambil data', type: 'error' });
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchGuests();
    }
  }, [isAuthenticated]);

  // Handle login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoginError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Login gagal');
      }

      setIsAuthenticated(true);
      setUsername('');
      setPassword('');
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Login gagal');
    } finally {
      setLoading(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setGuests([]);
    setMessage(null);
  };

  // Handle submit (tambah/edit)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch('/api/guests', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { id: editingId, name, party } : { name, party }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Gagal menyimpan');
      }

      setMessage({ 
        text: editingId ? 'Data berhasil diupdate' : 'Data berhasil disimpan', 
        type: 'success' 
      });
      setName('');
      setParty('Pihak Pria');
      setEditingId(null);
      fetchGuests();
    } catch (error) {
      setMessage({ 
        text: error instanceof Error ? error.message : 'Terjadi kesalahan', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle delete
  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus data ini?')) return;

    try {
      const res = await fetch(`/api/guests?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Gagal menghapus');
      setMessage({ text: 'Data berhasil dihapus', type: 'success' });
      fetchGuests();
    } catch (error) {
      setMessage({ text: 'Gagal menghapus', type: 'error' });
    }
  };

  // Handle edit
  const handleEdit = (guest: Guest) => {
    setName(guest.name);
    setParty(guest.party);
    setEditingId(guest.id);
  };

  // Handle change passwords
  const handleChangePasswords = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingChange(true);
    setChangePasswordMessage(null);

    try {
      // Update admin credentials
      if (newAdminUsername && newAdminPassword) {
        const adminRes = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            type: 'admin', 
            username: newAdminUsername, 
            password: newAdminPassword 
          }),
        });

        if (!adminRes.ok) {
          throw new Error('Gagal update admin credentials');
        }
      }

      // Update guest password
      if (newGuestPassword) {
        const guestRes = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            type: 'guest', 
            password: newGuestPassword 
          }),
        });

        if (!guestRes.ok) {
          throw new Error('Gagal update guest password');
        }
      }

      setChangePasswordMessage({ 
        text: 'Password berhasil diupdate!', 
        type: 'success' 
      });
      setNewAdminUsername('');
      setNewAdminPassword('');
      setNewGuestPassword('');
      
      setTimeout(() => {
        setShowChangePassword(false);
        setChangePasswordMessage(null);
      }, 2000);
    } catch (error) {
      setChangePasswordMessage({ 
        text: error instanceof Error ? error.message : 'Gagal update password', 
        type: 'error' 
      });
    } finally {
      setLoadingChange(false);
    }
  };

  // Get link
  const getLink = (name: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://bridesite.id';
  const path = process.env.NEXT_PUBLIC_WEDDING_PATH || '/alfian-riesa/';
  
  //console.log('🔍 DEBUG - baseUrl:', baseUrl);
  //console.log('🔍 DEBUG - path:', path);
  //console.log('🔍 DEBUG - name:', name);
  
  const link = `${baseUrl}${path}?name=${encodeURIComponent(name)}`;
  //console.log('🔗 Generated link:', link);
  
  return link;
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

  // Jika belum login, tampilkan form login
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-100 to-rose-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-rose-700 mb-2">🔒 Admin</h1>
            <p className="text-gray-600">Masukkan username dan password</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                autoFocus
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            {loginError && (
              <p className="text-sm text-red-600">{loginError}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition font-semibold disabled:opacity-50"
            >
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Main content (authenticated)
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Admin Undangan Pernikahan
          </h1>
          <div className="flex gap-2 flex-wrap">
            {/* ✅ Tombol Upload Foto */}
            <button
              onClick={() => setShowPhotoUpload(!showPhotoUpload)}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition text-sm"
            >
              {showPhotoUpload ? 'Tutup Upload' : '📸 Upload Foto'}
            </button>
            <button
              onClick={() => setShowChangePassword(!showChangePassword)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm"
            >
              {showChangePassword ? 'Tutup' : 'Ubah Password'}
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm"
            >
              Logout
            </button>
          </div>
        </div>

  {/* ✅ Upload Foto Section */}
        {showPhotoUpload && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">📸 Upload Foto</h2>
            
            <AdminPhotoUpload 
              coupleSlug="alfian-riesa"
              onPhotoUploaded={fetchPhotos}
            />
            
            {/* Tampilkan foto yang sudah diupload */}
            {photos.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold mb-2">Foto Tersimpan</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {photos.map((photo) => (
                    <div key={photo.id} className="relative group">
                      <img 
                        src={photo.url} 
                        alt={`${photo.type}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <span className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {photo.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Change Password Form */}
        {showChangePassword && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Ubah Password</h2>
            
            {changePasswordMessage && (
              <div className={`mb-4 p-3 rounded ${
                changePasswordMessage.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {changePasswordMessage.text}
              </div>
            )}

            <form onSubmit={handleChangePasswords} className="space-y-4">
              <div className="border-b pb-4">
                <h3 className="font-semibold text-gray-700 mb-3">Admin Credentials</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Username Admin Baru"
                    value={newAdminUsername}
                    onChange={(e) => setNewAdminUsername(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="password"
                    placeholder="Password Admin Baru"
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="border-b pb-4">
                <h3 className="font-semibold text-gray-700 mb-3">Guest Password</h3>
                <input
                  type="password"
                  placeholder="Password Tamu Baru"
                  value={newGuestPassword}
                  onChange={(e) => setNewGuestPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={loadingChange}
                className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition disabled:opacity-50"
              >
                {loadingChange ? 'Menyimpan...' : 'Simpan Password'}
              </button>
            </form>
          </div>
        )}

        {/* Message */}
        {message && (
          <div className={`mb-4 p-3 rounded ${
            message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message.text}
          </div>
        )}

        {/* Form Input */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? 'Edit Data' : 'Tambah Data'}
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-wrap gap-4">
            <input
              type="text"
              placeholder="Nama Undangan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <select
              value={party}
              onChange={(e) => setParty(e.target.value as PartyType)}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {PARTY_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'Menyimpan...' : editingId ? 'Update' : 'Simpan'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setName('');
                  setParty('Pihak Pria');
                  setEditingId(null);
                }}
                className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
              >
                Batal
              </button>
            )}
          </form>
        </div>

        {/* Tabel Data - sama seperti sebelumnya */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-b">
            <h2 className="text-xl font-semibold">Daftar Undangan</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">No</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Pilihan</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Link</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {guests.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                      Belum ada data
                    </td>
                  </tr>
                ) : (
                  guests.map((guest, index) => {
                    const link = getLink(guest.name);
                    return (
                      <tr key={guest.id} className="border-t hover:bg-gray-50">
                        <td className="px-4 py-3">{index + 1}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            guest.party.includes('Pria') ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'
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
                            <button
                              onClick={() => copyToClipboard(link)}
                              className="px-3 py-1 bg-gray-600 text-white rounded hover:bg-gray-700 transition text-sm whitespace-nowrap"
                            >
                              Copy Link
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(guest)}
                              className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition text-sm"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(guest.id)}
                              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm"
                            >
                              Hapus
                            </button>
                          </div>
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
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="bg-blue-50 p-3 rounded">
                  <span className="text-gray-600">Pihak Pria:</span>
                  <span className="ml-2 font-bold text-blue-700">
                    {guests.filter(g => g.party === 'Pihak Pria').length} undangan
                  </span>
                </div>
                <div className="bg-indigo-50 p-3 rounded">
                  <span className="text-gray-600">Ortu Pihak Pria:</span>
                  <span className="ml-2 font-bold text-indigo-700">
                    {guests.filter(g => g.party === 'Ortu Pihak Pria').length} undangan
                  </span>
                </div>
                <div className="bg-pink-50 p-3 rounded">
                  <span className="text-gray-600">Pihak Wanita:</span>
                  <span className="ml-2 font-bold text-pink-700">
                    {guests.filter(g => g.party === 'Pihak Wanita').length} undangan
                  </span>
                </div>
                <div className="bg-rose-50 p-3 rounded">
                  <span className="text-gray-600">Ortu Pihak Wanita:</span>
                  <span className="ml-2 font-bold text-rose-700">
                    {guests.filter(g => g.party === 'Ortu Pihak Wanita').length} undangan
                  </span>
                </div>
              </div>
              <div className="mt-3 text-center text-sm font-semibold text-gray-700">
                Total Undangan: <span className="text-2xl font-bold text-blue-600">{guests.length}</span> buah
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}