import React, { useState } from 'react';
import VideoUploader from './components/VideoUploader';
import FrameExtractor from './components/FrameExtractor';
import FrameGallery from './components/FrameGallery';
import { Film } from 'lucide-react';
import './App.css';

function App() {
  const [videoUrl, setVideoUrl] = useState(null);
  const [videoName, setVideoName] = useState('');
  const [frames, setFrames] = useState([]);

  const handleVideoUpload = (url, name) => {
    setVideoUrl(url);
    setVideoName(name);
    setFrames([]); // reset frames on new upload
  };

  const handleFramesExtracted = (extractedFrames) => {
    setFrames(extractedFrames);
  };

  const resetUpload = () => {
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl);
    }
    setVideoUrl(null);
    setVideoName('');
    setFrames([]);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo">
          <Film size={32} className="logo-icon" />
          <h1>LensSplit</h1>
        </div>
        <p className="subtitle">Precision Video Frame Extractor</p>
      </header>

      <main className="main-content">
        {!videoUrl ? (
          <VideoUploader onVideoUpload={handleVideoUpload} />
        ) : (
          <div className="workspace">
            <div className="workspace-header">
                <h2>Currently Editing: <span className="highlight-filename">{videoName}</span></h2>
                <button className="text-btn" onClick={resetUpload}>Upload Different Video</button>
            </div>
            <FrameExtractor 
              videoUrl={videoUrl} 
              onFramesExtracted={handleFramesExtracted} 
            />
            {frames.length > 0 && <FrameGallery frames={frames} />}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
