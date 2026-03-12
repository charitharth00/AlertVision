import React, { useMemo } from 'react';
import './Dashboard.css';

function Dashboard({ stats, onStartDriving }) {
  // Memoize particles for better performance
  const particles = useMemo(
    () =>
      [...Array(60)].map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        size: Math.random() * 3 + 1,
      })),
    []
  );

  return (
    <div className="dashboard">
      <div className="particles-container">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: particle.left + '%',
              top: particle.top + '%',
              animationDelay: particle.delay + 's',
              width: particle.size + 'px',
              height: particle.size + 'px',
            }}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="dashboard-header">
        <div className="dashboard-card">
          <div className="dashboard-card-title">
            <h1>AI Driver Alert</h1>
            <p>Stay awake, stay safe — real-time drowsiness monitoring.</p>
          </div>

          <div className="dashboard-card-body">
            <div className="dashboard-stats">
              <div className="dashboard-stat">
                <span className="stat-label">Alerts detected</span>
                <span className="stat-value">{stats.alert_count}</span>
              </div>
              <div className="dashboard-stat">
                <span className="stat-label">Confidence</span>
                <span className="stat-value">{Math.round(stats.confidence)}%</span>
              </div>
            </div>

            <div className="dashboard-actions">
              <button
                className="start-driving-btn"
                onClick={onStartDriving}
                aria-label="Start driving mode"
              >
                <span className="btn-icon">🚗</span>
                <span className="btn-text">Start Driving</span>
              </button>
            </div>

            <div className="dashboard-tips">
              <h3>Quick tips</h3>
              <ul>
                <li>Ensure your webcam is centered and well-lit</li>
                <li>Keep your face within the camera frame</li>
                <li>Tap the screen to silence alarms</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
