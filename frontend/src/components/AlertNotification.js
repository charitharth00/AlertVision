import React, { useEffect, useCallback } from 'react';
import './AlertNotification.css';

function AlertNotification({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="alert-notification" role="alert" aria-live="assertive">
      <div className="alert-content">
        <div className="alert-icon" aria-hidden="true">⚠️</div>
        <div className="alert-message">{message}</div>
        <button 
          className="alert-close" 
          onClick={onClose}
          aria-label="Close alert"
          title="Close (ESC)"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default AlertNotification;
