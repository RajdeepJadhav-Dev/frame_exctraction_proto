import React, { useRef, useState } from 'react';
import { extractFrame } from '../utils/frameExtraction';
import { Scissors, Loader } from 'lucide-react';

const FrameExtractor = ({ videoUrl, onFramesExtracted }) => {
  const videoRef = useRef(null);
  const [duration, setDuration] = useState(0);
  const [intervalSec, setIntervalSec] = useState(1);
  const [isExtracting, setIsExtracting] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
        // Fix NaN duration issue on some browsers
        if (videoRef.current.duration === Infinity) {
             videoRef.current.currentTime = 1e101;
             videoRef.current.ontimeupdate = () => {
                 videoRef.current.ontimeupdate = () => {};
                 videoRef.current.currentTime = 0;
                 setDuration(videoRef.current.duration);
             };
        } else {
             setDuration(videoRef.current.duration);
        }
    }
  };

  const handleExtract = async () => {
    if (!videoRef.current || duration === 0) return;
    setIsExtracting(true);
    setProgress(0);
    const video = videoRef.current;
    const frames = [];
    const timestamps = [];

    video.pause();

    for (let t = 0; t <= duration; t += intervalSec) {
      timestamps.push(t);
    }
    
    if (duration > 0 && duration % intervalSec !== 0) {
        timestamps.push(duration);
    }

    // Capture the current time to restore it later
    const originalTime = video.currentTime;

    for (let i = 0; i < timestamps.length; i++) {
      const time = timestamps[i];
      const dataUrl = await extractFrame(video, time);
      frames.push({ time, dataUrl });
      setProgress(((i + 1) / timestamps.length) * 100);
    }

    video.currentTime = originalTime;
    setIsExtracting(false);
    onFramesExtracted(frames);
  };

  return (
    <div className="extractor-container">
      <div className="video-preview-card">
        <video 
          ref={videoRef} 
          src={videoUrl} 
          onLoadedMetadata={handleLoadedMetadata}
          controls 
          className="video-player"
          crossOrigin="anonymous"
          preload="metadata"
        />
        <div className="extractor-controls">
          <div className="interval-control">
            <label>Extract one frame every:</label>
            <div className="interval-input-group">
                <input 
                type="number" 
                min="0.1" 
                max={duration || 10} 
                step="0.1"
                value={intervalSec} 
                onChange={(e) => setIntervalSec(Number(e.target.value))}
                disabled={isExtracting}
                />
                <span>seconds</span>
            </div>
            {duration > 0 && (
                <p className="estimation">
                    Estimated frames: {Math.ceil(duration / intervalSec) + (duration % intervalSec !== 0 ? 1 : 0)}
                </p>
            )}
          </div>
          <button 
            className="extract-btn" 
            onClick={handleExtract} 
            disabled={isExtracting || duration === 0}
          >
            {isExtracting ? (
              <>
                <Loader size={20} className="spinner" />
                Extracting... {Math.round(progress)}%
              </>
            ) : (
              <>
                <Scissors size={20} />
                Extract Frames
              </>
            )}
          </button>
        </div>
        {isExtracting && (
            <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${progress}%` }}></div>
            </div>
        )}
      </div>
    </div>
  );
};

export default FrameExtractor;
