import { useRef, useState, useCallback } from 'react';
import type { DragEvent, ChangeEvent } from 'react';
import toast from 'react-hot-toast';
import type { UploadProgress, UploadResponse } from '../services/api';

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

interface UseUploadOptions {
  acceptedTypes: string[];
  maxSizeMB: number;
  uploadFn: (file: File, onProgress: (p: UploadProgress) => void) => Promise<UploadResponse>;
}

export interface UseUploadReturn {
  file: File | null;
  preview: string | null;
  status: UploadStatus;
  progress: number;
  error: string | null;
  response: UploadResponse | null;
  isDragging: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
  handleDragEnter: (e: DragEvent) => void;
  handleDragLeave: (e: DragEvent) => void;
  handleDragOver: (e: DragEvent) => void;
  handleDrop: (e: DragEvent) => void;
  handleFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleUpload: () => Promise<void>;
  handleReset: () => void;
  openFileBrowser: () => void;
}

export function useUpload({
  acceptedTypes,
  maxSizeMB,
  uploadFn,
}: UseUploadOptions): UseUploadReturn {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<UploadResponse | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateFile = (f: File): string | null => {
    if (!acceptedTypes.some((t) => f.type.match(t))) {
      return `Invalid file type. Accepted: ${acceptedTypes.join(', ')}`;
    }
    if (f.size > maxSizeMB * 1024 * 1024) {
      return `File too large. Max size: ${maxSizeMB}MB`;
    }
    return null;
  };

  const processFile = useCallback((f: File) => {
    const validationError = validateFile(f);
    if (validationError) {
      setError(validationError);
      toast.error(validationError);
      return;
    }
    setError(null);
    setFile(f);
    setStatus('idle');
    setProgress(0);
    setResponse(null);
    if (f.type.startsWith('image/') || f.type.startsWith('video/') || f.type.startsWith('audio/')) {
      const url = URL.createObjectURL(f);
      setPreview(url);
    } else {
      setPreview(null);
    }
  }, []);

  const handleDragEnter = (e: DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e: DragEvent) => { e.preventDefault(); setIsDragging(false); };
  const handleDragOver = (e: DragEvent) => { e.preventDefault(); };
  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) processFile(dropped);
  };
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) processFile(selected);
  };

  const handleUpload = async () => {
    if (!file) return;
    setStatus('uploading');
    setProgress(0);
    try {
      const res = await uploadFn(file, (p) => setProgress(p.percentage));
      setResponse(res);
      setStatus('success');
      toast.success(res.message || 'Upload successful!');
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'Upload failed';
      setError(errMsg);
      setStatus('error');
      toast.error(errMsg);
    }
  };

  const handleReset = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    setStatus('idle');
    setProgress(0);
    setError(null);
    setResponse(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const openFileBrowser = () => inputRef.current?.click();

  return {
    file, preview, status, progress, error, response, isDragging,
    inputRef, handleDragEnter, handleDragLeave, handleDragOver, handleDrop,
    handleFileChange, handleUpload, handleReset, openFileBrowser,
  };
}
