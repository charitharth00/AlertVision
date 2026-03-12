import React, { useMemo } from 'react';
import './StatsPanel.css';

function StatsPanel({ stats }) {
  // Memoize confidence percentage to avoid unnecessary recalculations
  const confidencePercentage = useMemo(() => Math.min(100, Math.max(0, stats.confidence)), [stats.confidence]);

  const getAlertStatus = () => {
    if (stats.drowsiness_detected) return { icon: '🚨', text: 'ALERT', className: 'alert' };
    if (stats.face_detected) return { icon: '✓', text: 'Normal', className: 'normal' };
    return { icon: '⚠️', text: 'Monitoring', className: 'monitoring' };
  };

  const alertStatus = getAlertStatus();

  return (
    <div className="stats-panel">
      <div className="stats-header">
        <h2>📊 Statistics</h2>
      </div>
      
      <div className="stat-item">
        <div className="stat-header">
          <span className="stat-label">Drowsiness Alerts</span>
        </div>
        <div className={`stat-value alert-count ${stats.drowsiness_detected ? 'active' : ''}`}>
          {stats.alert_count}
        </div>
        <div className={`stat-indicator ${alertStatus.className}`}>
          {alertStatus.icon} {alertStatus.text}
        </div>
      </div>

      <div className="stat-item">
        <div className="stat-header">
          <span className="stat-label">Detection Confidence</span>
        </div>
        <div className="stat-value">
          {confidencePercentage}%
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${confidencePercentage}%` }}
            role="progressbar"
            aria-valuenow={confidencePercentage}
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>
      </div>

      <div className="stat-item">
        <div className="stat-header">
          <span className="stat-label">Face Detection</span>
        </div>
        <div className="stat-value">
          <span className={`badge ${stats.face_detected ? 'success' : 'danger'}`}>
            {stats.face_detected ? '✓ Detected' : '✗ Not Detected'}
          </span>
        </div>
      </div>

      <div className="info-section">
        <h3>ℹ️ System Features</h3>
        <ul>
          <li>🤖 Real-time AI face detection</li>
          <li>👁️ Drowsiness detection via eye tracking</li>
          <li>😮 Yawning detection enabled</li>
          <li>🔔 Audio alerts on detection</li>
        </ul>
      </div>
    </div>
  );
}

export default StatsPanel;
