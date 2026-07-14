//File:  components/UploadImage.tsx
import { useState, useRef } from 'react';
import { uploadFile, compressImage } from '@/lib/supabase/upload';
import Image from 'next/image';

interface UploadImageProps {
  onUploadSuccess: (url: string) => void;
  onUploadError?: (error: any) => void;
  folder?: string;
  userId?: string;
  existingImage?: string;
  label?: string;
}

export default function UploadImage({
  onUploadSuccess,
  onUploadError,
  folder = 'general',
  userId,
  existingImage,
  label = 'Upload Image'
}: UploadImageProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(existingImage || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB');
      return;
    }

    setIsUploading(true);

    try {
      // Compress image before upload
      const compressedFile = await compressImage(file, 1200);
      
      // Upload to Supabase Storage
      const url = await uploadFile(compressedFile, folder, userId);
      
      // Set preview
      setPreview(url);
      
      // Call success callback
      onUploadSuccess(url);
      
    } catch (error) {
      console.error('Upload failed:', error);
      onUploadError?.(error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      const input = fileInputRef.current;
      if (input) {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        input.files = dataTransfer.files;
        input.dispatchEvent(new Event('change'));
      }
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  return (
    <div className="space-y-4">
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center 
          ${isUploading ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
          transition-colors duration-200`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
          id="file-upload"
          disabled={isUploading}
        />

        <label
          htmlFor="file-upload"
          className={`cursor-pointer block ${isUploading ? 'cursor-not-allowed opacity-50' : ''}`}
        >
          {preview ? (
            <div className="relative w-full max-w-xs mx-auto">
              <Image
                src={preview}
                alt="Preview"
                width={200}
                height={200}
                className="rounded-lg object-cover w-full h-48"
              />
              <div className="mt-2 text-sm text-gray-500">
                Click or drag to replace
              </div>
            </div>
          ) : (
            <div className="py-8">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="mt-2 text-sm text-gray-600">
                {label}
              </p>
              <p className="text-xs text-gray-500">
                PNG, JPG, GIF up to 5MB
              </p>
            </div>
          )}
        </label>

        {isUploading && (
          <div className="mt-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              <span className="text-sm text-gray-600">Uploading...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}