# Docker Network Guide for Flappy Bird Game

## Overview

The Flappy Bird game uses a Docker Compose setup with an internal network architecture for security and proper service isolation.

---

## Network Architecture

### Services

```
┌─────────────────────────────────────────────┐
│     flappy_bird_network (bridge network)    │
├─────────────────────────────────────────────┤
│                                             │
│  ┌──────────┐      ┌──────────┐            │
│  | frontend │ ◄──► | backend  │            │
│  |  :3000   │      |  :8000   │            │
│  │ (exposed)│      │(internal)│            │
│  └────┬─────┘      └────┬─────┘            │
│       │                │                   │
│       └────────────────┘                   │
│                       │                   │
│                ┌──────▼──────┐            │
│                │    mysql    │            │
│                │    :3306    │            │
│                │ (internal)   │            │
│                └──────┬──────┘            │
└────────────────────────────┼─────────────────────┘
                             │
                    ┌────────▼────────┐
                    │   Host Machine  │
                    │                 │
                    │ Port 3000 ◄───┐ │ (Frontend)
                    │ Port 3307 ◄───┼─┘ (MySQL)
                    └─────────────────┘
```

---

## Port Mappings

### Exposed Ports (Accessible from Host)

| Host Port | Container | Service  | Description |
|-----------|-----------|----------|-------------|
| 3000      | 3000      | frontend | Next.js application |
| 3307      | 3306      | mysql    | MySQL database |

### Internal Ports (Not Exposed)

| Container Port | Service | Description |
|----------------|---------|-------------|
| 8000           | backend | FastAPI API server |
| 3306           | mysql   | MySQL (accessed internally) |

---

## Why This Architecture?

### 1. Security
- Backend is **not exposed** to the host machine
- Only the frontend can access the backend API
- Reduces attack surface - no direct backend access from outside

### 2. Service Isolation
- Each service runs in its own container
- Services communicate via internal DNS names
- No port conflicts on the host machine

### 3. Scalability
- Easy to scale individual services
- Add more backend instances without host port conflicts
- Load balancer can be added in front of frontend

### 4. Development Workflow
- Access the application via browser at `http://localhost:3000`
- Access MySQL from host for debugging at `localhost:3307`
- Backend is only accessible via the application

---

## Service Communication

### Frontend → Backend
The frontend communicates with the backend using the internal DNS name:

```javascript
// In Next.js, the API URL is set as:
NEXT_PUBLIC_API_URL=http://backend:8000

// Axios calls:
axios.post('http://backend:8000/api/scores', data)
```

**Not** `http://localhost:8000` - this won't work in Docker!

### Backend → MySQL
The backend connects to MySQL using the service name:

```python
DATABASE_HOST=mysql  # Not localhost
DATABASE_PORT=3306
```

### Frontend → Browser
The frontend is the only service exposed to the browser:

```
Browser → http://localhost:3000 → Frontend Container
```

---

## Accessing Services

### From Browser

✅ **Frontend**: `http://localhost:3000`
❌ **Backend**: Not accessible (by design)
❌ **MySQL**: Not accessible directly via browser

### From Host Machine (CLI/Tools)

✅ **MySQL**:
```bash
mysql -h 127.0.0.1 -P 3307 -u flappy_user -pflappy_password flappy_bird
```

❌ **Backend**: Not accessible from host
- Use container logs instead: `docker logs flappy_bird_backend`

### From Within Docker Containers

✅ **Frontend → Backend**: `http://backend:8000`
✅ **Frontend → MySQL**: `mysql:3306`
✅ **Backend → MySQL**: `mysql:3306`

---

## Docker Compose Configuration

### Network Definition
```yaml
networks:
  flappy_bird_network:
    driver: bridge
```

### Service Network Assignment
```yaml
services:
  mysql:
    networks:
      - flappy_bird_network

  backend:
    # No ports section - internal only
    networks:
      - flappy_bird_network

  frontend:
    ports:
      - "3000:3000"  # Exposed to host
    networks:
      - flappy_bird_network
```

---

## Debugging

### Check Container Status
```bash
docker ps
```

### View Logs
```bash
# Frontend logs
docker logs flappy_bird_frontend -f

# Backend logs
docker logs flappy_bird_backend -f

# MySQL logs
docker logs flappy_bird_mysql -f
```

### Check Network
```bash
# List networks
docker network ls

# Inspect network
docker network inspect flappy-bird-game_flappy_bird_network

# See which containers are connected
docker network inspect flappy-bird-game_flappy_bird_network | grep Containers
```

### Test Connectivity from Within Container
```bash
# From frontend container, test backend connection
docker exec flappy_bird_frontend wget -qO- http://backend:8000/health

# From backend container, test MySQL connection
docker exec flappy_bird_backend mysql -h mysql -u flappy_user -pflappy_password -e "SELECT 1"
```

---

## Common Issues

### Issue: "Connection Refused" from Frontend

**Cause**: Using `localhost:8000` instead of `backend:8000`

**Solution**: Ensure `NEXT_PUBLIC_API_URL` is set to `http://backend:8000`

### Issue: "Backend not accessible from host"

**Expected behavior**: This is by design for security.

**Solution**: 
- Use `docker logs flappy_bird_backend` to view logs
- Access the API through the frontend application
- If you need direct access for debugging, temporarily add port mapping:
  ```yaml
  backend:
    ports:
      - "8000:8000"  # Temporary: remove after debugging
  ```

### Issue: "Cannot connect to MySQL from host tools"

**Cause**: MySQL is on port 3307, not 3306

**Solution**: Use port 3307 when connecting from host:
```bash
mysql -h 127.0.0.1 -P 3307 -u flappy_user -pflappy_password
```

---

## Port Conflicts

If port 3000 or 3307 is already in use on your host:

### Change Frontend Port
```yaml
frontend:
  ports:
    - "3001:3000"  # Use localhost:3001 instead
```

### Change MySQL Port
```yaml
mysql:
  ports:
    - "3308:3306"  # Use localhost:3308 instead
```

**Note**: The internal ports (3000, 8000, 3306) should remain unchanged.

---

## Running Services

### Start All Services
```bash
docker-compose up
```

### Start in Background
```bash
docker-compose up -d
```

### Stop Services
```bash
docker-compose down
```

### Rebuild and Restart
```bash
docker-compose up --build -d
```

### View Logs
```bash
docker-compose logs -f
```

---

## Security Considerations

✅ **Current Setup**:
- Backend is isolated (internal only)
- MySQL is accessible from host on alternate port
- Frontend is the only entry point

🔒 **For Production**:
1. Remove MySQL port mapping completely
2. Add HTTPS/TLS for frontend
3. Use secrets management for credentials
4. Add authentication/authorization
5. Implement rate limiting
6. Use proper secrets in Docker secrets

---

## Summary

| Aspect | Configuration |
|--------|---------------|
| **Network** | `flappy_bird_network` (bridge) |
| **Frontend** | Exposed on host:3000 |
| **Backend** | Internal only (:8000) |
| **MySQL** | Internal (:3306), Host:3307 |
| **Service Discovery** | DNS names: `frontend`, `backend`, `mysql` |
| **API URL** | `http://backend:8000` (from frontend) |

This architecture provides a secure, isolated environment where the backend is protected while maintaining ease of access for development and debugging.