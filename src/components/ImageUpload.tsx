import type { FC } from 'react';
import uploadService from '../services/api';
import { useUpload } from '../hooks/useUpload';
import UploadCard from './UploadCard';

const ImageUpload: FC = () => {
  const upload = useUpload({
    acceptedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg'],
    maxSizeMB: 10,
    uploadFn: uploadService.uploadImage,
  });

  return (
    <UploadCard
      {...upload}
      title="Image"
      subtitle="JPG, PNG, GIF, WebP, SVG · Max 10MB"
      icon={
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 22, height: 22 }}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      }
      accept="image/*"
      accentColor="#6366f1"
      accentGlow="rgba(99,102,241,0.15)"
    />
  );
};

export default ImageUpload;
