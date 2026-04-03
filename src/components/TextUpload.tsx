import type { FC } from 'react';
import uploadService from '../services/api';
import { useUpload } from '../hooks/useUpload';
import UploadCard from './UploadCard';

const TextUpload: FC = () => {
  const upload = useUpload({
    acceptedTypes: ['text/plain', 'text/csv', 'application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    maxSizeMB: 25,
    uploadFn: uploadService.uploadDocument,
  });

  return (
    <UploadCard
      {...upload}
      title="Document"
      subtitle="TXT, CSV, PDF, DOC, DOCX · Max 25MB"
      icon={
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 22, height: 22 }}>
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      }
      accept=".txt,.csv,.pdf,.doc,.docx"
      accentColor="#ec4899"
      accentGlow="rgba(236,72,153,0.15)"
    />
  );
};

export default TextUpload;
