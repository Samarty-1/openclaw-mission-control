import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import AgentCard from './components/AgentCard';
import ChatPanel from './components/ChatPanel';
import Header from './components/Header';
import StatsPanel from './components/StatsPanel';

function App() {
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [ws, setWs] = useState(null);
  const [connected, setConnected] = useState(false);

  // Initialize WebSocket connection
  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}`;
    const websocket = new WebSocket(wsUrl);

    websocket.onopen = () => {
      console.log('Connected to Mission Control');
      setConnected(true);
    };

    websocket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.type === 'agents_update') {
        setAgents(message.data);
      }
    };

    websocket.onclose = () => {
      console.log('Disconnected from Mission Control');
      setConnected(false);
    };

    websocket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    setWs(websocket);

    // Fetch initial data
    fetchAgents();

    return () => {
      websocket.close();
    };
  }, []);

  const fetchAgents = async () => {
    try {
      const response = await fetch('/api/agents');
      const data = await response.json();
      setAgents(data);
    } catch (error) {
      console.error('Error fetching agents:', error);
    }
  };

  const handleAgentClick = (agent) => {
    setSelectedAgent(agent);
  };

  const handleCloseChat = () => {
    setSelectedAgent(null);
  };

  const handleSendMessage = async (agentId, message) => {
    try {
      const response = await fetch(`/api/agents/${agentId}/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      return await response.json();
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  };

  return (
    <div className="app">
      <Header connected={connected} />
      
      <main className="main-content">
        <div className="container">
          <StatsPanel agents={agents} />
          
          <section className="agents-section">
            <h2 className="section-title">Agent Fleet</h2>
            <div className="agents-grid">
              {agents.map((agent) => (
                <AgentCard
                  key={agent.id}
                  agent={agent}
                  onClick={() => handleAgentClick(agent)}
                  isSelected={selectedAgent?.id === agent.id}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      {selectedAgent && (
        <ChatPanel
          agent={selectedAgent}
          onClose={handleCloseChat}
          onSendMessage={handleSendMessage}
        />
      )}
    </div>
  );
}

export default App;