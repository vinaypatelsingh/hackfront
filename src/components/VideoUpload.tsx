import type { FC } from 'react';
import uploadService from '../services/api';
import { useUpload } from '../hooks/useUpload';
import UploadCard from './UploadCard';

const VideoUpload: FC = () => {
  const upload = useUpload({
    acceptedTypes: ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'video/avi'],
    maxSizeMB: 500,
    uploadFn: uploadService.uploadVideo,
  });

  return (
    <UploadCard
      {...upload}
      title="Video"
      subtitle="MP4, WebM, OGG, MOV · Max 500MB"
      icon={
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 22, height: 22 }}>
          <path d="M15 10l4.553-2.276A1 1 0 0121 8.723v6.554a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
        </svg>
      }
      accept="video/*"
      accentColor="#f59e0b"
      accentGlow="rgba(245,158,11,0.15)"
    />
  );
};

export default VideoUpload;
