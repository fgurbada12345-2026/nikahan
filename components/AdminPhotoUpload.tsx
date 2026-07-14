//File: components/AdminPhotoUpload.tsx
'use client';

import UploadImage from './UploadImage';
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface AdminPhotoUploadProps {
  coupleSlug: string;
  onPhotoUploaded: () => void;
}

interface WeddingPhoto {
  id: string;
  couple_slug: string;
  type: string;
  url: string;
  order: number;
  created_at: string;
}

export default function AdminPhotoUpload({ coupleSlug, onPhotoUploaded }: AdminPhotoUploadProps) {
  const [photos, setPhotos] = useState<WeddingPhoto[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch photos
  const fetchPhotos = async () => {
    try {
      const res = await fetch(`/api/wedding-photos?couple=${coupleSlug}`);
      const result = await res.json();
      if (result.success) {
        setPhotos(result.data || []);
      }
    } catch (error) {
      console.error('Error fetching photos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, [coupleSlug]);

  const handleUpload = async (url: string, type: string, order?: number) => {
    try {
      const res = await fetch('/api/wedding-photos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          couple_slug: coupleSlug,
          type: type,
          url: url,
          order: order || 0
        }),
      });

      if (!res.ok) throw new Error('Gagal menyimpan foto');
      
      // Refresh foto setelah upload
      await fetchPhotos();
      onPhotoUploaded();
      alert('Foto berhasil diupload!');
    } catch (error) {
      console.error('Upload error:', error);
      alert('Gagal menyimpan foto');
    }
  };

  // Helper untuk filter foto berdasarkan type
  const getPhotosByType = (type: string) => {
    return photos.filter(p => p.type === type).sort((a, b) => (a.order || 0) - (b.order || 0));
  };

  return (
    <div className="space-y-8">
      {/* 1. Foto Groom */}
      <div className="border rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold">👨 Foto Groom</h3>
          <span className="text-sm text-gray-500">{getPhotosByType('groom').length} foto</span>
        </div>
        <UploadImage
          folder={`groom/${coupleSlug}`}
          label="Upload Foto Groom"
          onUploadSuccess={(url) => handleUpload(url, 'groom')}
        />
        {/* Tampilkan foto yang sudah diupload */}
        <div className="mt-2 grid grid-cols-4 gap-2">
          {getPhotosByType('groom').map((photo) => (
            <div key={photo.id} className="relative">
              <Image
                src={photo.url}
                alt="Groom"
                width={100}
                height={100}
                className="rounded-lg object-cover w-full h-20"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 2. Foto Bride */}
      <div className="border rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold">👩 Foto Bride</h3>
          <span className="text-sm text-gray-500">{getPhotosByType('bride').length} foto</span>
        </div>
        <UploadImage
          folder={`bride/${coupleSlug}`}
          label="Upload Foto Bride"
          onUploadSuccess={(url) => handleUpload(url, 'bride')}
        />
        <div className="mt-2 grid grid-cols-4 gap-2">
          {getPhotosByType('bride').map((photo) => (
            <div key={photo.id} className="relative">
              <Image
                src={photo.url}
                alt="Bride"
                width={100}
                height={100}
                className="rounded-lg object-cover w-full h-20"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Love Story */}
      <div className="border rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold">📖 Love Story</h3>
          <span className="text-sm text-gray-500">{getPhotosByType('lovestory').length} foto</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((index) => (
            <div key={index}>
              <label className="text-sm text-gray-600">Cerita ke-{index}</label>
              <UploadImage
                folder={`lovestory/${coupleSlug}`}
                label={`Upload Love Story ${index}`}
                onUploadSuccess={(url) => handleUpload(url, `lovestory_${index}`, index)}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {getPhotosByType('lovestory').map((photo) => (
            <div key={photo.id} className="relative">
              <Image
                src={photo.url}
                alt="Love Story"
                width={150}
                height={100}
                className="rounded-lg object-cover w-full h-24"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 4. Gallery */}
      <div className="border rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold">🖼️ Gallery</h3>
          <span className="text-sm text-gray-500">{getPhotosByType('gallery').length} foto</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((index) => (
            <div key={index}>
              <label className="text-sm text-gray-600">Foto {index}</label>
              <UploadImage
                folder={`gallery/${coupleSlug}`}
                label={`Upload Gallery ${index}`}
                onUploadSuccess={(url) => handleUpload(url, `gallery_${index}`, index)}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {getPhotosByType('gallery').map((photo) => (
            <div key={photo.id} className="relative">
              <Image
                src={photo.url}
                alt="Gallery"
                width={100}
                height={100}
                className="rounded-lg object-cover w-full h-20"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 5. Bank Logos */}
      <div className="border rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold">🏦 Logo Bank</h3>
          <span className="text-sm text-gray-500">{getPhotosByType('bank').length} foto</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((index) => (
            <div key={index}>
              <label className="text-sm text-gray-600">Bank {index}</label>
              <UploadImage
                folder={`bank/${coupleSlug}`}
                label={`Upload Logo Bank ${index}`}
                onUploadSuccess={(url) => handleUpload(url, `bank_${index}`, index)}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {getPhotosByType('bank').map((photo) => (
            <div key={photo.id} className="relative">
              <Image
                src={photo.url}
                alt="Bank Logo"
                width={100}
                height={60}
                className="rounded-lg object-contain w-full h-16 bg-white p-2"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}