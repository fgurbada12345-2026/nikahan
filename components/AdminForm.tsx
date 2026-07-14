// components/AdminForm.tsx
import { useState } from 'react';
import Image from 'next/image';
import UploadImage from './UploadImage';
import { LoveStory } from '@/types/wedding';

export default function AdminForm() {
  const [formData, setFormData] = useState({
    groomPhoto: '',
    bridePhoto: '',
    gallery: [] as string[],
    loveStory: [] as LoveStory[]
  });

  const handleImageUpload = (url: string, field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: url
    }));
  };

  const handleGalleryUpload = (url: string) => {
    setFormData(prev => ({
      ...prev,
      gallery: [...prev.gallery, url]
    }));
  };

  const handleLoveStoryImage = (url: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      loveStory: prev.loveStory.map((story, i) => 
        i === index ? { ...story, image: url } : story
      )
    }));
  };

  return (
    <form>
      {/* Upload Foto Groom */}
      <div className="mb-4">
        <label>Foto Groom</label>
        <UploadImage
          existingImage={formData.groomPhoto}
          onUploadSuccess={(url) => handleImageUpload(url, 'groomPhoto')}
          folder="groom"
          label="Upload Foto Groom"
        />
      </div>

      {/* Upload Gallery */}
      <div className="mb-4">
        <label>Gallery Photos</label>
        <UploadImage
          onUploadSuccess={handleGalleryUpload}
          folder="gallery"
          label="Add to Gallery"
        />
        {/* Display uploaded gallery */}
        <div className="grid grid-cols-4 gap-2 mt-2">
          {formData.gallery.map((url, index) => (
            <div key={index} className="relative">
              <Image
                src={url}
                alt={`Gallery ${index}`}
                width={100}
                height={100}
                className="rounded-lg object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}