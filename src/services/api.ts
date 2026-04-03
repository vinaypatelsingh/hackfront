// API Service - Base configuration using .env base URL
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export interface UploadResponse {
  success: boolean;
  message: string;
  data?: {
    url?: string;
    fileId?: string;
    fileName?: string;
    fileSize?: number;
    mimeType?: string;
  };
  error?: string;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

const uploadFile = async (
  endpoint: string,
  file: File,
  onProgress?: (progress: UploadProgress) => void
): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress({
          loaded: e.loaded,
          total: e.total,
          percentage: Math.round((e.loaded / e.total) * 100),
        });
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText);
          resolve(response);
        } catch {
          resolve({ success: true, message: 'Upload successful' });
        }
      } else {
        reject(new Error(`Upload failed with status ${xhr.status}`));
      }
    });

    xhr.addEventListener('error', () => reject(new Error('Network error during upload')));
    xhr.addEventListener('abort', () => reject(new Error('Upload aborted')));

    xhr.open('POST', `${BASE_URL}${endpoint}`);
    xhr.send(formData);
  });
};

export const uploadService = {
  uploadImage: (file: File, onProgress?: (p: UploadProgress) => void) =>
    uploadFile('/upload/image', file, onProgress),

  uploadVideo: (file: File, onProgress?: (p: UploadProgress) => void) =>
    uploadFile('/upload/video', file, onProgress),

  uploadAudio: (file: File, onProgress?: (p: UploadProgress) => void) =>
    uploadFile('/upload/audio', file, onProgress),

  uploadDocument: (file: File, onProgress?: (p: UploadProgress) => void) =>
    uploadFile('/upload/document', file, onProgress),
};

export default uploadService;
