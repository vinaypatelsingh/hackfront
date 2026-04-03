import type { FC } from 'react';
import uploadService from '../services/api';
import { useUpload } from '../hooks/useUpload';
import UploadCard from './UploadCard';

const AudioUpload: FC = () => {
  const upload = useUpload({
    acceptedTypes: ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/mp4', 'audio/flac'],
    maxSizeMB: 50,
    uploadFn: uploadService.uploadAudio,
  });

  return (
    <UploadCard
      {...upload}
      title="Audio"
      subtitle="MP3, WAV, OGG, AAC, FLAC · Max 50MB"
      icon={
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 22, height: 22 }}>
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      }
      accept="audio/*"
      accentColor="#10b981"
      accentGlow="rgba(16,185,129,0.15)"
    />
  );
};

export default AudioUpload;
