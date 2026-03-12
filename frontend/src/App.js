import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import axios from 'axios';
import './App.css';
import Dashboard from './components/Dashboard';
import VideoStream from './components/VideoStream';
import StatsPanel from './components/StatsPanel';
import AlertNotification from './components/AlertNotification';

function Header({ isDriving, stats, onStop }) {
  const statusLabel = useMemo(() => {
    if (stats.drowsiness_detected) return { label: 'DROWSY', color: 'danger' };
    if (stats.face_detected) return { label: 'STABLE', color: 'success' };
    return { label: 'SEARCHING', color: 'neutral' };
  }, [stats.drowsiness_detected, stats.face_detected]);

  return (
    <header className="app-header">
      <div className="header-brand">
        <span className="brand-icon" aria-hidden="true">🚘</span>
        <div className="brand-text">
          <h1>AI Alert Vision</h1>
          <p className="brand-subtitle">Driver drowsiness monitoring</p>
        </div>
      </div>
      {isDriving && (
        <div className="header-status">
          <div className={`status-chip ${statusLabel.color}`}>{statusLabel.label}</div>
          <div className="status-chip">FPS: {stats.fps || 0}</div>
          <div className="status-chip">Alerts: {stats.alert_count}</div>
          <button className="header-stop-btn" onClick={onStop} type="button">
            ⏹ End Drive
          </button>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="app-footer">
      <span>© {new Date().getFullYear()} AI Alert Vision</span>
      <span className="footer-spacer">•</span>
      <span className="footer-note">Tap the screen to silence alarms</span>
    </footer>
  );
}

function App() {
  const [stats, setStats] = useState({
    face_detected: false,
    drowsiness_detected: false,
    alert_count: 0,
    fps: 0,
    confidence: 0,
  });

  const [monitoring, setMonitoring] = useState(true);
  const [showAlert, setShowAlert] = useState(false);
  const [lastAlertCount, setLastAlertCount] = useState(0);
  const [isDriving, setIsDriving] = useState(false);
  const audioContextRef = useRef(null);
  const oscillatorsRef = useRef([]);
  const alarmTimeoutsRef = useRef([]);

  const API_BASE_URL = 'http://localhost:5000';

  const stopAlarmSound = useCallback(() => {
    // Stop active oscillators
    if (oscillatorsRef.current) {
      oscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop();
        } catch (e) {
          // Already stopped
        }
      });
      oscillatorsRef.current = [];
    }

    // Clear any pending alarm timeouts so the alarm stops immediately
    if (alarmTimeoutsRef.current) {
      alarmTimeoutsRef.current.forEach((timeoutId) => clearTimeout(timeoutId));
      alarmTimeoutsRef.current = [];
    }
  }, []);

  const playAlertSound = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }

    const audioContext = audioContextRef.current;

    // Resume audio context if it is suspended (required in some browsers)
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }

    // Stop any existing alarm before starting a new one
    stopAlarmSound();

    // Create master gain node for volume control
    const masterGain = audioContext.createGain();
    masterGain.connect(audioContext.destination);
    masterGain.gain.setValueAtTime(0.9, audioContext.currentTime);

    // Play alarm pattern multiple times (5 complete cycles)
    for (let cycle = 0; cycle < 5; cycle++) {
      for (let i = 0; i < 3; i++) {
        const timeoutId = setTimeout(() => {
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();

          oscillator.connect(gainNode);
          gainNode.connect(masterGain);

          oscillator.frequency.value = i % 2 === 0 ? 1000 : 600;
          oscillator.type = 'square';

          gainNode.gain.setValueAtTime(0.8, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.25);

          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + 0.25);

          oscillatorsRef.current.push(oscillator);
        }, cycle * 1200 + i * 300);

        alarmTimeoutsRef.current.push(timeoutId);
      }
    }
  }, [stopAlarmSound]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/stats`);
        setStats(response.data);

        // Trigger alert if new drowsiness detected
        if (response.data.alert_count > lastAlertCount && response.data.drowsiness_detected) {
          setShowAlert(true);
          playAlertSound();
          setLastAlertCount(response.data.alert_count);
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    if (monitoring) {
      const interval = setInterval(fetchStats, 500);
      return () => clearInterval(interval);
    }
  }, [monitoring, lastAlertCount, playAlertSound]);

  const handleStartDriving = useCallback(() => {
    setIsDriving(true);
    setMonitoring(true);
  }, []);

  const handleStopDriving = useCallback(() => {
    setIsDriving(false);
    setMonitoring(false);
    stopAlarmSound();
    setShowAlert(false);
  }, [stopAlarmSound]);

  const handleScreenClick = useCallback(() => {
    if (showAlert) {
      stopAlarmSound();
      setShowAlert(false);
    }
  }, [showAlert, stopAlarmSound]);

  return (
    <div className="App" onClick={handleScreenClick} role="main">
      <Header isDriving={isDriving} stats={stats} onStop={handleStopDriving} />

      {isDriving ? (
        <div className="main-content driving">
          <div className="video-panel">
            <VideoStream />
          </div>
          <div className="stats-panel-wrapper">
            <StatsPanel stats={stats} />
          </div>
        </div>
      ) : (
        <Dashboard stats={stats} onStartDriving={handleStartDriving} />
      )}

      {showAlert && isDriving && (
        <AlertNotification
          message="⚠️ DROWSINESS DETECTED! Tap screen to silence"
          onClose={() => {
            stopAlarmSound();
            setShowAlert(false);
          }}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
