# 🚀 OpenClaw Mission Control

An Apple-inspired, minimalistic dashboard for monitoring and interacting with OpenClaw agents in real-time.

![Dashboard Preview](https://img.shields.io/badge/OpenClaw-Mission%20Control-blue)
![Version](https://img.shields.io/badge/version-1.0.0-green)
![License](https://img.shields.io/badge/license-MIT-yellow)

## ✨ Features

### 1. Agent Overview Panel
- Real-time status monitoring for all 6 OpenClaw agents
- Visual status indicators (Idle 🩶 / Active 🟢 / Busy 🟠)
- Agent cards with role, emoji, and color coding
- Click any agent to open dedicated chat interface

### 2. Task Tracking
- Current task display per agent
- Tasks completed counter
- Last active timestamp
- Runtime metrics

### 3. Individual Agent Chat
- Dedicated chat interface for each agent
- Real-time messaging
- Message history
- Typing indicators

### 4. Real-time Updates
- WebSocket-powered live updates
- No page refresh required
- Instant status changes
- Connection status indicator

## 🎨 Design Philosophy

- **Apple-inspired aesthetics**: Clean, minimalistic UI
- **Dark mode first**: Easy on the eyes for long monitoring sessions
- **Glassmorphism**: Modern translucent panels with backdrop blur
- **Smooth animations**: Subtle transitions and micro-interactions
- **Responsive**: Works on desktop, tablet, and mobile

## 🛠️ Tech Stack

- **Frontend**: React 18 + CSS3 (no heavy UI frameworks)
- **Backend**: Node.js + Express
- **Real-time**: WebSocket (ws library)
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- OpenClaw CLI installed and configured
- Git

### Quick Start

```bash
# Clone the repository
git clone https://github.com/leighton OpenClaw/openclaw-mission-control.git
cd openclaw-mission-control

# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..

# Start the development server
npm run dev
```

The dashboard will be available at `http://localhost:3000`

### Production Build

```bash
# Build the React app
cd client
npm run build
cd ..

# Start production server
npm start
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3001                    # Server port (default: 3001)
OPENCLAW_PATH=openclaw       # Path to OpenClaw CLI
```

### Agent Configuration

Agents are defined in `server/index.js`. Default agents:

| Agent | Role | Emoji | Color |
|-------|------|-------|-------|
| Axiom | Tech Lead | 🔧 | Blue |
| Sterling | Finance | 💰 | Green |
| Dispatch | News | 📰 | Orange |
| Hana | K-Culture | ✨ | Pink |
| Atlas | Travel | 🌍 | Purple |
| Wrench | All-Rounder | 🔨 | Gray |

## 🌐 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/agents` | GET | List all agents with status |
| `/api/agents/:id` | GET | Get specific agent details |
| `/api/sessions` | GET | Fetch OpenClaw sessions |
| `/api/agents/:id/message` | POST | Send message to agent |
| `/api/health` | GET | Health check |

## 🔄 WebSocket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `agents_update` | Server → Client | Real-time agent status updates |

## 🚀 Deployment

### Docker (coming soon)

```bash
docker build -t openclaw-mission-control .
docker run -p 3001:3001 openclaw-mission-control
```

### Systemd Service

```ini
[Unit]
Description=OpenClaw Mission Control
After=network.target

[Service]
Type=simple
User=openclaw
WorkingDirectory=/opt/openclaw-mission-control
ExecStart=/usr/bin/npm start
Restart=always

[Install]
WantedBy=multi-user.target
```

## 📝 Roadmap

- [ ] Docker support
- [ ] Authentication system
- [ ] Session history persistence
- [ ] Agent performance charts
- [ ] Dark/light theme toggle
- [ ] Mobile app (React Native)
- [ ] Integration with OpenClaw Gateway API

## 🤝 Contributing

Contributions welcome! Please read our [Contributing Guide](CONTRIBUTING.md) first.

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenClaw team for the amazing CLI framework
- Apple Design Resources for inspiration
- Lucide for beautiful icons

---

Built with ⚡ by the OpenClaw community