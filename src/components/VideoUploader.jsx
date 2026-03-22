import React, { useCallback, useState } from 'react';
import { Upload, Film } from 'lucide-react';

const VideoUploader = ({ onVideoUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  }, []);

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    if (file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      onVideoUpload(url, file.name);
    } else {
      alert('Please upload a valid video file.');
    }
  };

  return (
    <div 
      className={`uploader-container ${isDragging ? 'dragging' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        accept="video/*" 
        id="video-upload-input" 
        className="hidden-input"
        onChange={handleFileInput}
      />
      <label htmlFor="video-upload-input" className="uploader-label">
        <Upload size={48} className="upload-icon" />
        <h2>Upload your video</h2>
        <p>Drag and drop your video file here, or click to browse</p>
        <div className="upload-btn">Select Video</div>
      </label>
    </div>
  );
};

export default VideoUploader;
