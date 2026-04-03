import ImageUpload from '../components/ImageUpload';
import VideoUpload from '../components/VideoUpload';
import AudioUpload from '../components/AudioUpload';
import TextUpload from '../components/TextUpload';

const HomePage = () => {
  return (
    <div className="home-page">
      {/* Hero Header */}
      <header className="page-header">
        <div className="header-badge">Media Hub</div>
        <h1 className="page-title">
          Upload Your <span className="gradient-text">Media Files</span>
        </h1>
        <p className="page-desc">
          Securely upload images, videos, audio, and documents. Drag & drop or click to browse.
        </p>
      </header>

      {/* Upload Grid */}
      <main className="upload-grid">
        <ImageUpload />
        <VideoUpload />
        <AudioUpload />
        <TextUpload />
      </main>

      {/* Footer */}
      <footer className="page-footer">
        <span className="footer-dot" style={{ background: '#6366f1' }} />
        <span className="footer-dot" style={{ background: '#f59e0b' }} />
        <span className="footer-dot" style={{ background: '#10b981' }} />
        <span className="footer-dot" style={{ background: '#ec4899' }} />
        <span className="footer-text">Powered by Media Hub API</span>
      </footer>
    </div>
  );
};

export default HomePage;
