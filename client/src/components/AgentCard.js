import React from 'react';
import { MessageCircle, Clock, CheckCircle } from 'lucide-react';
import './AgentCard.css';

function AgentCard({ agent, onClick, isSelected }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#34C759';
      case 'busy': return '#FF9500';
      case 'idle':
      default: return '#8E8E93';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Active';
      case 'busy': return 'Busy';
      case 'idle':
      default: return 'Idle';
    }
  };

  const formatTime = (timestamp) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div 
      className={`agent-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="agent-card-header">
        <div className="agent-avatar" style={{ backgroundColor: `${agent.color}20` }}>
          <span className="agent-emoji">{agent.emoji}</span>
        </div>
        <div className="agent-info">
          <h3 className="agent-name">{agent.name}</h3>
          <span className="agent-role">{agent.role}</span>
        </div>
        <div 
          className="status-badge"
          style={{ 
            backgroundColor: `${getStatusColor(agent.status)}20`,
            color: getStatusColor(agent.status)
          }}
        >
          <span 
            className="status-dot" 
            style={{ backgroundColor: getStatusColor(agent.status) }}
          />
          {getStatusText(agent.status)}
        </div>
      </div>

      <div className="agent-card-body">
        {agent.currentTask ? (
          <div className="current-task">
            <span className="task-label">Current Task</span>
            <p className="task-text">{agent.currentTask}</p>
          </div>
        ) : (
          <div className="current-task empty">
            <span className="task-label">Current Task</span>
            <p className="task-text">No active task</p>
          </div>
        )}
      </div>

      <div className="agent-card-footer">
        <div className="stat-item">
          <CheckCircle size={14} />
          <span>{agent.tasksCompleted} tasks</span>
        </div>
        <div className="stat-item">
          <Clock size={14} />
          <span>Active {formatTime(agent.lastActive)}</span>
        </div>
        <button className="chat-btn">
          <MessageCircle size={16} />
          Chat
        </button>
      </div>
    </div>
  );
}

export default AgentCard;