# 🐦 Flappy Bird Game - Start Here

Welcome to the Flappy Bird game! This document will help you get started quickly.

---

## 🚀 Three Ways to Start

### Option 1: Docker (Recommended - Easiest)
```bash
docker-compose up
```
Then open http://localhost:3000

**Note:** The backend runs on an internal Docker network and is not exposed to your host machine. Only the frontend (port 3000) and MySQL (port 3307) are accessible from your computer. The frontend communicates with the backend internally via the Docker network.

### Option 2: Quick Start Script
```bash
chmod +x quick-start.sh
./quick-start.sh
```
Then open http://localhost:3000

### Option 3: Manual Setup
See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions.

---

## 📋 What You Need

- Python 3.9+
- Node.js 18+
- MySQL 8.0+

OR

- Docker & Docker Compose

---

## 📁 Project Files

| File | Description |
|------|-------------|
| `README.md` | Full documentation |
| `SETUP_GUIDE.md` | Detailed setup instructions |
| `PROJECT_STRUCTURE.md` | Code architecture |
| `quick-start.sh` | Automated setup script |
| `docker-compose.yml` | Docker configuration |

---

## 🎮 How to Play

1. **Enter your username** on the home page
2. **Press SPACE** or **click/tap** to make the bird flap
3. **Avoid pipes** and the ground
4. **Score points** by passing through pipes
5. **Save your score** to compete on the leaderboard!

---

## 🛠️ Troubleshooting

### Docker: Backend won't start?
- Check MySQL container is healthy: `docker ps`
- View backend logs: `docker logs flappy_bird_backend`
- Ensure containers are on the same network: `docker network ls`

### Docker: Frontend won't connect?
- View frontend logs: `docker logs flappy_bird_frontend`
- Ensure backend container is running: `docker ps`
- The API URL should be `http://backend:8000` (not localhost)

### Manual: Backend won't start?
- Check MySQL is running
- Verify credentials in `backend/.env`
- Check port 8000 is available

### Manual: Frontend won't connect?
- Ensure backend is running at http://localhost:8000
- Check `frontend/.env.local` for correct API URL

### Images not loading?
- Verify assets are in `frontend/public/sprites/` and `frontend/public/audio/`

---

## 📖 Documentation

- **Full README**: [README.md](README.md)
- **Setup Guide**: [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **Project Structure**: [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)
- **Docker Network**: [DOCKER_NETWORK_GUIDE.md](DOCKER_NETWORK_GUIDE.md)
- **Architecture Diagrams**: [ARCHITECTURE_DIAGRAM.md](ARCHITECTURE_DIAGRAM.md)

---

## 🏗️ Architecture

```
Next.js (Frontend) ←→ FastAPI (Backend) ←→ MySQL (Database)
     :3000               :8000                :3306
```

---

## 🎯 Features

- ✅ User authentication (username-based)
- ✅ Classic Flappy Bird gameplay
- ✅ Score tracking
- ✅ Global leaderboard
- ✅ Sound effects
- ✅ Responsive design
- ✅ Real-time game physics
- ✅ Database persistence

---

Enjoy playing! 🐦🎮