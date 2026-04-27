import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User } from 'lucide-react';
import './ChatPanel.css';

function ChatPanel({ agent, onClose, onSendMessage }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'agent',
      text: `Hello! I'm ${agent.name}, your ${agent.role} specialist. How can I help you today?`,
      timestamp: Date.now()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: inputValue,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      await onSendMessage(agent.id, userMessage.text);
      
      // Simulate agent response
      setTimeout(() => {
        const agentResponse = {
          id: Date.now() + 1,
          sender: 'agent',
          text: `I'm processing your request: "${userMessage.text}". This is a demo response - in production, this would connect to the actual OpenClaw agent.`,
          timestamp: Date.now()
        };
        setMessages(prev => [...prev, agentResponse]);
        setIsLoading(false);
      }, 1500);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'agent',
        text: 'Sorry, there was an error processing your request. Please try again.',
        timestamp: Date.now(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-panel-overlay" onClick={onClose}>
      <div className="chat-panel" onClick={e => e.stopPropagation()}>
        <div className="chat-header">
          <div className="chat-agent-info">
            <div 
              className="chat-agent-avatar"
              style={{ backgroundColor: `${agent.color}20` }}
            >
              <span>{agent.emoji}</span>
            </div>
            <div className="chat-agent-details">
              <h3>{agent.name}</h3>
              <span className="chat-agent-status">
                <span 
                  className="status-dot" 
                  style={{ 
                    backgroundColor: agent.status === 'active' ? '#34C759' : 
                                    agent.status === 'busy' ? '#FF9500' : '#8E8E93'
                  }}
                />
                {agent.status === 'active' ? 'Online' : 
                 agent.status === 'busy' ? 'Busy' : 'Away'}
              </span>
            </div>
          </div>
          <button className="chat-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((message) => (
            <div 
              key={message.id} 
              className={`message ${message.sender} ${message.isError ? 'error' : ''}`}
            >
              <div className="message-avatar">
                {message.sender === 'agent' ? (
                  <div 
                    className="msg-avatar-icon"
                    style={{ backgroundColor: `${agent.color}20`, color: agent.color }}
                  >
                    <Bot size={16} />
                  </div>
                ) : (
                  <div className="msg-avatar-icon user">
                    <User size={16} />
                  </div>
                )}
              </div>
              <div className="message-content">
                <p>{message.text}</p>
                <span className="message-time">{formatTime(message.timestamp)}</span>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message agent loading">
              <div className="message-avatar">
                <div 
                  className="msg-avatar-icon"
                  style={{ backgroundColor: `${agent.color}20`, color: agent.color }}
                >
                  <Bot size={16} />
                </div>
              </div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <div className="chat-input-wrapper">
            <input
              type="text"
              className="chat-input"
              placeholder={`Message ${agent.name}...`}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
            />
            <button 
              className="chat-send-btn"
              onClick={handleSend}
              disabled={!inputValue.trim() || isLoading}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatPanel;