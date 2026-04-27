const express = require('express');
const cors = require('cors');
const WebSocket = require('ws');
const { exec } = require('child_process');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/build')));

// Agent definitions
const AGENTS = [
  { id: 'axiom', name: 'Axiom', role: 'Tech Lead', emoji: '🔧', color: '#007AFF' },
  { id: 'sterling', name: 'Sterling', role: 'Finance', emoji: '💰', color: '#34C759' },
  { id: 'dispatch', name: 'Dispatch', role: 'News', emoji: '📰', color: '#FF9500' },
  { id: 'hana', name: 'Hana', role: 'K-Culture', emoji: '✨', color: '#FF2D55' },
  { id: 'atlas', name: 'Atlas', role: 'Travel', emoji: '🌍', color: '#5856D6' },
  { id: 'wrench', name: 'Wrench', role: 'All-Rounder', emoji: '🔨', color: '#8E8E93' }
];

// Mock agent status (in production, this would query actual agent states)
let agentStatuses = {};
AGENTS.forEach(agent => {
  agentStatuses[agent.id] = {
    ...agent,
    status: 'idle',
    currentTask: null,
    lastActive: Date.now(),
    tasksCompleted: 0,
    runtimeMinutes: 0
  };
});

// Execute OpenClaw CLI commands
function execOpenClaw(command) {
  return new Promise((resolve, reject) => {
    const fullCommand = `openclaw ${command}`;
    exec(fullCommand, { timeout: 30000 }, (error, stdout, stderr) => {
      if (error && !stdout) {
        reject(error);
      } else {
        resolve(stdout || stderr);
      }
    });
  });
}

// API Routes

// Get all agents with status
app.get('/api/agents', (req, res) => {
  res.json(Object.values(agentStatuses));
});

// Get specific agent
app.get('/api/agents/:id', (req, res) => {
  const agent = agentStatuses[req.params.id];
  if (!agent) return res.status(404).json({ error: 'Agent not found' });
  res.json(agent);
});

// Get sessions from OpenClaw
app.get('/api/sessions', async (req, res) => {
  try {
    const output = await execOpenClaw('sessions --json');
    const sessions = JSON.parse(output);
    res.json(sessions);
  } catch (error) {
    console.error('Error fetching sessions:', error);
    res.json({ sessions: [], error: error.message });
  }
});

// Send message to an agent
app.post('/api/agents/:id/message', async (req, res) => {
  const { id } = req.params;
  const { message } = req.body;
  
  if (!agentStatuses[id]) {
    return res.status(404).json({ error: 'Agent not found' });
  }
  
  // Update agent status to busy
  agentStatuses[id].status = 'busy';
  agentStatuses[id].currentTask = message;
  agentStatuses[id].lastActive = Date.now();
  
  broadcastUpdate();
  
  try {
    // In production, this would actually spawn the agent
    // For now, simulate processing
    setTimeout(() => {
      agentStatuses[id].status = 'idle';
      agentStatuses[id].currentTask = null;
      agentStatuses[id].tasksCompleted++;
      broadcastUpdate();
    }, 5000);
    
    res.json({ success: true, message: 'Message sent', agentId: id });
  } catch (error) {
    agentStatuses[id].status = 'error';
    broadcastUpdate();
    res.status(500).json({ error: error.message });
  }
});

// Get agent history (mock)
app.get('/api/agents/:id/history', (req, res) => {
  const { id } = req.params;
  const history = [
    { id: 1, timestamp: Date.now() - 3600000, message: 'Task completed', type: 'success' },
    { id: 2, timestamp: Date.now() - 7200000, message: 'Started processing', type: 'info' }
  ];
  res.json(history);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

// WebSocket server for real-time updates
const server = app.listen(PORT, () => {
  console.log(`🚀 Mission Control server running on port ${PORT}`);
});

const wss = new WebSocket.Server({ server });

function broadcastUpdate() {
  const data = JSON.stringify({
    type: 'agents_update',
    data: Object.values(agentStatuses)
  });
  
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
}

wss.on('connection', (ws) => {
  console.log('Client connected');
  
  // Send initial data
  ws.send(JSON.stringify({
    type: 'agents_update',
    data: Object.values(agentStatuses)
  }));
  
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

// Simulate random agent activity
setInterval(() => {
  const randomAgent = AGENTS[Math.floor(Math.random() * AGENTS.length)];
  if (agentStatuses[randomAgent.id].status === 'idle' && Math.random() > 0.7) {
    agentStatuses[randomAgent.id].status = 'active';
    agentStatuses[randomAgent.id].lastActive = Date.now();
    broadcastUpdate();
    
    setTimeout(() => {
      if (agentStatuses[randomAgent.id].status === 'active') {
        agentStatuses[randomAgent.id].status = 'idle';
        broadcastUpdate();
      }
    }, 3000);
  }
}, 5000);