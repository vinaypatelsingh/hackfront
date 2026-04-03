import type { FC, ReactNode } from 'react';
import type { UseUploadReturn } from '../hooks/useUpload';

interface UploadCardProps extends UseUploadReturn {
  title: string;
  subtitle: string;
  icon: ReactNode;
  accept: string;
  accentColor: string;
  accentGlow: string;
}

const formatBytes = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const UploadCard: FC<UploadCardProps> = ({
  title, subtitle, icon, accept,
  accentColor, accentGlow,
  file, preview, status, progress,
  isDragging, inputRef,
  handleDragEnter, handleDragLeave, handleDragOver, handleDrop,
  handleFileChange, handleUpload, handleReset, openFileBrowser,
}) => {
  const isUploading = status === 'uploading';
  const isSuccess = status === 'success';
  const hasFile = !!file;

  return (
    <div
      className="upload-card"
      style={{ '--accent': accentColor, '--glow': accentGlow } as React.CSSProperties}
    >
      {/* Header */}
      <div className="card-header">
        <span className="card-icon" style={{ color: accentColor, background: accentGlow }}>
          {icon}
        </span>
        <div className="flex-1 min-w-0">
          <h3 className="card-title">{title}</h3>
          <p className="card-subtitle">{subtitle}</p>
        </div>
        {hasFile && (
          <button className="reset-btn" onClick={handleReset} title="Remove file">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Drop Zone */}
      {!hasFile && (
        <div
          className={`drop-zone ${isDragging ? 'dragging' : ''}`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={openFileBrowser}
          style={isDragging ? { borderColor: accentColor, background: accentGlow } : {}}
        >
          <input ref={inputRef} type="file" accept={accept} onChange={handleFileChange} style={{ display: 'none' }} />
          <div className="drop-content">
            <div className="drop-icon" style={{ color: accentColor }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <p className="drop-text">
              <span style={{ color: accentColor, fontWeight: 600 }}>Click to browse</span>
              {' '}or drag & drop
            </p>
          </div>
        </div>
      )}

      {/* File Selected State */}
      {hasFile && (
        <div className="file-preview">
          {/* Media Preview */}
          {preview && file?.type.startsWith('image/') && (
            <div className="preview-media">
              <img src={preview} alt="Preview" className="preview-img" />
            </div>
          )}
          {preview && file?.type.startsWith('video/') && (
            <div className="preview-media">
              <video src={preview} className="preview-img" controls muted />
            </div>
          )}
          {preview && file?.type.startsWith('audio/') && (
            <div className="preview-audio">
              <audio src={preview} controls style={{ width: '100%' }} />
            </div>
          )}

          {/* File Info */}
          <div className="file-info">
            <div className="file-name-row">
              <span className="file-icon" style={{ color: accentColor }}>{icon}</span>
              <div className="file-meta">
                <span className="file-name">{file?.name}</span>
                <span className="file-size">{file ? formatBytes(file.size) : ''}</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          {isUploading && (
            <div className="progress-wrap">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%`, background: accentColor }}
                />
              </div>
              <span className="progress-pct" style={{ color: accentColor }}>{progress}%</span>
            </div>
          )}

          {/* Success */}
          {isSuccess && (
            <div className="status-badge success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Uploaded successfully
            </div>
          )}



          {/* Upload Button */}
          {!isSuccess && (
            <button
              className="upload-btn"
              onClick={handleUpload}
              disabled={isUploading}
              style={{ background: isUploading ? '#555' : accentColor }}
            >
              {isUploading ? (
                <span className="btn-content">
                  <span className="spinner" />
                  Uploading...
                </span>
              ) : (
                <span className="btn-content">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 16, height: 16 }}>
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  </svg>
                  Upload {title}
                </span>
              )}
            </button>
          )}
        </div>
      )}


    </div>
  );
};

export default UploadCard;
