import React from 'react';
import { Download, Image as ImageIcon } from 'lucide-react';

const FrameGallery = ({ frames }) => {
  if (!frames || frames.length === 0) return null;

  const handleDownload = (dataUrl, time) => {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `frame-${time.toFixed(2)}s.jpg`;
    a.click();
  };

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <h2><ImageIcon size={24}/> Extracted Frames ({frames.length})</h2>
      </div>
      <div className="gallery-grid">
        {frames.map((frame, index) => (
          <div key={index} className="frame-card">
            <img src={frame.dataUrl} alt={`Frame at ${frame.time}s`} loading="lazy" />
            <div className="frame-overlay">
              <span className="frame-time">{frame.time.toFixed(2)}s</span>
              <button 
                className="download-btn"
                onClick={() => handleDownload(frame.dataUrl, frame.time)}
                title="Download Frame"
              >
                <Download size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FrameGallery;
