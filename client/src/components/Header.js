import React from 'react';
import { Activity, Zap } from 'lucide-react';
import './Header.css';

function Header({ connected }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-icon">
            <Zap size={24} />
          </div>
          <div className="logo-text">
            <h1>Mission Control</h1>
            <span className="logo-subtitle">OpenClaw Dashboard</span>
          </div>
        </div>
        
        <div className="connection-status">
          <div className={`status-indicator ${connected ? 'connected' : 'disconnected'}`}>
            <Activity size={14} />
            <span>{connected ? 'Live' : 'Offline'}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;