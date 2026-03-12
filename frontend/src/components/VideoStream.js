import React, { useState, useCallback } from 'react';
import './VideoStream.css';

function VideoStream() {
  const [isConnected, setIsConnected] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleStreamLoad = useCallback(() => {
    setIsConnected(true);
    setHasError(false);
  }, []);

  const handleStreamError = useCallback(() => {
    setIsConnected(false);
    setHasError(true);
  }, []);

  return (
    <div className="video-container">
      <div className={`video-wrapper ${hasError ? 'error' : ''}`}>
        <img
          id="videoStream"
          src="http://localhost:5000/video_feed"
          alt="Live Video Stream - Drowsiness Detection"
          className="video-stream"
          onLoad={handleStreamLoad}
          onError={handleStreamError}
          loading="lazy"
        />

        <div className="video-overlay">
          <div className="recording-indicator" role="status" aria-label="Live feed">
            <span className="recording-dot" aria-hidden="true"></span>
            <span className="recording-text">LIVE</span>
          </div>
          {hasError && (
            <div className="connection-warning" role="alert">
              <strong>Connection lost</strong>
              <span>Try refreshing the page or checking the backend server.</span>
            </div>
          )}
        </div>

        <div className={`video-status-bar ${isConnected ? 'connected' : 'disconnected'}`}>
          <span className="connection-status">
            {isConnected ? '✓ Connected' : '✗ Disconnected'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default VideoStream;
