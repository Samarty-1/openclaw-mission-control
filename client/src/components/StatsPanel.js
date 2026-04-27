import React from 'react';
import { Users, Activity, CheckCircle, Clock } from 'lucide-react';
import './StatsPanel.css';

function StatsPanel({ agents }) {
  const activeAgents = agents.filter(a => a.status === 'active').length;
  const busyAgents = agents.filter(a => a.status === 'busy').length;
  const idleAgents = agents.filter(a => a.status === 'idle').length;
  const totalTasks = agents.reduce((sum, a) => sum + (a.tasksCompleted || 0), 0);

  const stats = [
    {
      icon: Users,
      label: 'Total Agents',
      value: agents.length,
      color: '#007AFF'
    },
    {
      icon: Activity,
      label: 'Active Now',
      value: activeAgents,
      color: '#34C759'
    },
    {
      icon: Clock,
      label: 'Busy',
      value: busyAgents,
      color: '#FF9500'
    },
    {
      icon: CheckCircle,
      label: 'Tasks Done',
      value: totalTasks,
      color: '#5856D6'
    }
  ];

  return (
    <section className="stats-panel">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
            <stat.icon size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        </div>
      ))}
    </section>
  );
}

export default StatsPanel;