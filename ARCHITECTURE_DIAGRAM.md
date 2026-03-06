# Flappy Bird Game - Architecture Diagram

## Docker Network Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          YOUR COMPUTER (Host)                            │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────┐    │
│  │              Docker Network: flappy_bird_network               │    │
│  │              Type: Bridge (Isolated internal network)           │    │
│  ├────────────────────────────────────────────────────────────────┤    │
│  │                                                                │    │
│  │  ┌──────────────────┐     ┌──────────────────┐                 │    │
│  │  │                  │     │                  │                 │    │
│  │  │   Frontend       │◄────┤    Backend       │                 │    │
│  │  │   Next.js        │     │    FastAPI       │                 │    │
│  │  │   Container      │     │    Container     │                 │    │
│  │  │                  │     │                  │                 │    │
│  │  │  Port: 3000      │     │  Port: 8000      │                 │    │
│  │  │  (EXPOSED)       │     │  (INTERNAL)      │                 │    │
│  │  │                  │     │                  │                 │    │
│  │  │  API URL:        │     │                  │                 │    │
│  │  │  http://backend  │     │                  │                 │    │
│  │  │  :8000           │     │                  │                 │    │
│  │  │                  │     │                  │                 │    │
│  │  └────────┬─────────┘     └────────┬─────────┘                 │    │
│  │           │                       │                            │    │
│  │           │                       │                            │    │
│  │           └───────────────────────┼─────────────────────┐      │    │
│  │                                   │                     │      │    │
│  │                                   │                     │      │    │
│  │                          ┌────────▼─────────┐           │      │    │
│  │                          │                  │           │      │    │
│  │                          │      MySQL       │           │      │    │
│  │                          │     Container    │           │      │    │
│  │                          │                  │           │      │    │
│  │                          │   Port: 3306     │           │      │    │
│  │                          │   (INTERNAL)     │           │      │    │
│  │                          │                  │           │      │    │
│  │                          │   DB: flappy_bird│           │      │    │
│  │                          │   User: flappy_user          │      │    │
│  │                          │                  │           │      │    │
│  │                          └────────┬─────────┘           │      │    │
│  │                                   │                     │      │    │
│  └───────────────────────────────────┼─────────────────────┘      │    │
│                                      │                             │    │
│                                      │                             │    │
└──────────────────────────────────────┼─────────────────────────────┘    │
                                       │                                   │
                                       │                                   │
        ┌──────────────────────────────▼──────────────────────────────┐    │
        │                         HOST PORT MAPPINGS                    │    │
        ├──────────────────────────────────────────────────────────────┤    │
        │                                                              │    │
        │  Container Port 3000  ──►  Host Port 3000  (Frontend)       │    │
        │  Container Port 8000  ──►  NOT MAPPED  (Security!)          │    │
        │  Container Port 3306  ──►  Host Port 3307  (MySQL)          │    │
        │                                                              │    │
        └──────────────────────────────────────────────────────────────┘    │
                                                                           │
        ┌──────────────────────────────────────────────────────────────┐    │
        │                     HOW YOU ACCESS                           │    │
        ├──────────────────────────────────────────────────────────────┤    │
        │                                                              │    │
        │  🌐 Frontend:  http://localhost:3000                         │    │
        │     ✅ Open in browser                                       │    │
        │                                                              │    │
        │  🔌 Backend:  NOT ACCESSIBLE                                 │    │
        │     🔒 Internal only - accessed via frontend                 │    │
        │                                                              │    │
        │  💾 MySQL:    mysql -h 127.0.0.1 -P 3307                     │    │
        │     ✅ Access via CLI or DB tools                           │    │
        │                                                              │    │
        └──────────────────────────────────────────────────────────────┘    │
                                                                           │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## Service Communication Flow

### Request Flow: Browser → Frontend → Backend → MySQL

```
                    Browser/Client
                         │
                         │ HTTP Request
                         │ GET http://localhost:3000
                         ▼
┌─────────────────────────────────────────────────┐
│  Frontend Container (Next.js)                   │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │  User clicks "Save Score"               │   │
│  │  ↓                                       │   │
│  │  axios.post(                            │   │
│  │    'http://backend:8000/api/scores',   │   │
│  │    { username: 'player1', score: 42 }   │   │
│  │  )                                      │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  │ Internal HTTP Request (via Docker DNS)      │
│  │ POST http://backend:8000/api/scores        │
│  └────────────────────────────────────────────►│
└─────────────────────────────────────────────────┘
                         │
                         │ HTTP Response (Score Saved)
                         │
┌─────────────────────────────────────────────────┐
│  Backend Container (FastAPI)                     │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │  @app.post("/api/scores")              │   │
│  │  def save_score(score: ScoreCreate):    │   │
│  │      return repository.create_score(    │   │
│  │          score.username,                │   │
│  │          score.score                     │   │
│  │      )                                   │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  │ SQLAlchemy Query (via internal network)      │
│  │ INSERT INTO scores (username, score)       │
│  └────────────────────────────────────────────►│
└─────────────────────────────────────────────────┘
                         │
                         │ Query Result
                         │
┌─────────────────────────────────────────────────┐
│  MySQL Container                               │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │  Table: scores                           │   │
│  │  ┌──────┬──────────┬───────┬───────────┐│   │
│  │  │ id   │ username │ score │ created_at││   │
│  │  ├──────┼──────────┼───────┼───────────┤│   │
│  │  │  1   │ player1  │  42   │ 2024-...  ││   │
│  │  └──────┴──────────┴───────┴───────────┘│   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  │ Success                                       │
│  └─────────────────────────────────────────────►│
└─────────────────────────────────────────────────┘
                         │
                         │ Response with saved score
                         │
┌─────────────────────────────────────────────────┐
│  Frontend Displays Success Message              │
└─────────────────────────────────────────────────┘
```

---

## Manual Setup Architecture (Development)

When running services directly on your host (not Docker):

```
┌─────────────────────────────────────────────────────────────────┐
│                        YOUR COMPUTER (Host)                      │
│                                                                  │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐    │
│  │              │     │              │     │              │    │
│  │   Next.js    │◄────┤   FastAPI    │◄────┤    MySQL     │    │
│  │   Frontend   │     │   Backend    │     │  Database    │    │
│  │              │     │              │     │              │    │
│  │  Port: 3000  │     │  Port: 8000  │     │  Port: 3306  │    │
│  │  (Exposed)   │     │  (Exposed)   │     │  (Exposed)   │    │
│  │              │     │              │     │              │    │
│  │  API URL:    │     │              │     │              │    │
│  │  http://     │     │              │     │              │    │
│  │  localhost   │     │              │     │              │    │
│  │  :8000       │     │              │     │              │    │
│  │              │     │              │     │              │    │
│  └──────────────┘     └──────────────┘     └──────────────┘    │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐   │
│  │                     HOST ACCESS                          │   │
│  ├────────────────────────────────────────────────────────┤   │
│  │                                                        │   │
│  │  🌐 Frontend:  http://localhost:3000                  │   │
│  │  🔌 Backend:  http://localhost:8000                  │   │
│  │  💾 MySQL:    localhost:3306                        │   │
│  │                                                        │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Security Comparison

### Docker Setup (Recommended)

| Service | Host Access | Security | Notes |
|---------|-------------|---------|-------|
| Frontend | ✅ Port 3000 | Medium | Needed for users |
| Backend | ❌ Not exposed | High | Frontend-only access |
| MySQL | ✅ Port 3307 | Low-medium | Alternate port for debugging |

**Security Benefits:**
- Backend cannot be accessed directly from internet
- Reduces attack surface
- Frontend acts as a gateway
- MySQL on non-standard port

### Manual Setup (Development)

| Service | Host Access | Security | Notes |
|---------|-------------|---------|-------|
| Frontend | ✅ Port 3000 | Medium | Needed for users |
| Backend | ✅ Port 8000 | Low | Direct access possible |
| MySQL | ✅ Port 3306 | Low | Standard MySQL port |

**For Development Only:**
- All services accessible
- Easier debugging
- Direct API access
- Not for production without firewall

---

## Network Configuration

### Docker Compose Network

```yaml
networks:
  flappy_bird_network:
    driver: bridge
```

**Properties:**
- **Type**: Bridge (default Docker network)
- **Isolation**: Services isolated from host
- **DNS**: Automatic service discovery
- **Communication**: All services can reach each other

### Service DNS Names

Within the Docker network, services are accessible by name:

| Service Name | DNS Hostname | Internal URL |
|--------------|--------------|--------------|
| frontend | `frontend` | `http://frontend:3000` |
| backend | `backend` | `http://backend:8000` |
| mysql | `mysql` | `mysql://mysql:3306` |

---

## Environment Variables

### Backend (FastAPI)

```env
# Database Connection (Docker)
DATABASE_HOST=mysql          # Uses Docker DNS, not localhost!
DATABASE_PORT=3306
DATABASE_NAME=flappy_bird
DATABASE_USER=flappy_user
DATABASE_PASSWORD=flappy_password

# Server Config
SERVER_HOST=0.0.0.0          # Listen on all interfaces
SERVER_PORT=8000
```

### Frontend (Next.js)

```env
# API URL (Docker)
NEXT_PUBLIC_API_URL=http://backend:8000  # Uses Docker DNS!
```

**Important:** `NEXT_PUBLIC_` prefix makes the variable available in the browser.

---

## Troubleshooting Guide

### Issue: "Backend not accessible"

**Check 1: Verify container is running**
```bash
docker ps | grep flappy_bird_backend
```

**Check 2: Check container logs**
```bash
docker logs flappy_bird_backend
```

**Check 3: Test from frontend container**
```bash
docker exec flappy_bird_frontend wget -qO- http://backend:8000/health
```

### Issue: "MySQL connection refused"

**Check 1: Verify MySQL is healthy**
```bash
docker ps | grep flappy_bird_mysql
```

**Check 2: Test connection from backend**
```bash
docker exec flappy_bird_backend mysql -h mysql -u flappy_user -pflappy_password
```

**Check 3: Check MySQL logs**
```bash
docker logs flappy_bird_mysql
```

### Issue: "Can't access from browser"

**Docker (Normal):**
- ✅ http://localhost:3000 - Frontend
- ❌ http://localhost:8000 - Backend (not exposed)
- Use frontend to access backend

**Manual:**
- ✅ http://localhost:3000 - Frontend
- ✅ http://localhost:8000 - Backend

---

## Summary

| Aspect | Docker | Manual |
|--------|--------|--------|
| **Setup** | One command | Multiple steps |
| **Security** | Higher | Lower |
| **Backend Access** | Internal only | Direct |
| **MySQL Port** | 3307 (alternate) | 3306 (standard) |
| **Best For** | Production, Testing | Development |
| **Isolation** | Full | None |