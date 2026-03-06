# Flappy Bird Game - Project Structure

```
flappy-bird-game/
│
├── 📁 backend/                      # FastAPI Backend
│   ├── 📄 main.py                  # Main FastAPI application
│   ├── 📄 database.py              # Database connection & session management
│   ├── 📄 models.py                # SQLAlchemy ORM models
│   ├── 📄 schemas.py               # Pydantic validation schemas
│   ├── 📄 repository.py            # Database operations & queries
│   ├── 📄 init_db.py               # Database initialization script
│   ├── 📄 requirements.txt         # Python dependencies
│   ├── 📄 .env.example             # Environment variables template
│   ├── 📄 Dockerfile               # Docker configuration
│   └── 📄 venv/                    # Python virtual environment (gitignored)
│
├── 📁 frontend/                     # Next.js Frontend
│   ├── 📁 app/                     # Next.js App Router
│   │   ├── 📄 layout.tsx           # Root layout component
│   │   ├── 📄 page.tsx             # Home/Username entry page
│   │   ├── 📄 globals.css          # Global styles
│   │   │
│   │   ├── 📁 game/               # Game page
│   │   │   └── 📄 page.tsx         # Canvas-based game component
│   │   │
│   │   └── 📁 leaderboard/         # Leaderboard page
│   │       └── 📄 page.tsx         # Score leaderboard display
│   │
│   ├── 📁 public/                  # Static assets
│   │   ├── 📁 sprites/             # Game sprites
│   │   │   ├── yellowbird-downflap.png
│   │   │   ├── yellowbird-midflap.png
│   │   │   ├── yellowbird-upflap.png
│   │   │   ├── background-day.png
│   │   │   ├── base.png
│   │   │   ├── pipe-green.png
│   │   │   ├── message.png
│   │   │   ├── gameover.png
│   │   │   └── ... (other sprites)
│   │   │
│   │   ├── 📁 audio/               # Sound effects
│   │   │   ├── wing.ogg
│   │   │   ├── point.ogg
│   │   │   ├── hit.ogg
│   │   │   ├── die.ogg
│   │   │   └── ... (other audio)
│   │   │
│   │   └── 📄 favicon.ico          # Website icon
│   │
│   ├── 📄 package.json             # Node.js dependencies
│   ├── 📄 tsconfig.json            # TypeScript configuration
│   ├── 📄 next.config.js           # Next.js configuration
│   ├── 📄 tailwind.config.ts       # Tailwind CSS configuration
│   ├── 📄 postcss.config.js        # PostCSS configuration
│   ├── 📄 .env.local               # Frontend env vars (gitignored)
│   ├── 📄 Dockerfile               # Docker configuration
│   └── 📁 node_modules/            # npm packages (gitignored)
│
├── 📁 flappy-bird-assets/          # Original game assets
│   ├── 📁 sprites/
│   ├── 📁 audio/
│   ├── 📄 LICENSE
│   └── 📄 README.md
│
├── 📄 docker-compose.yml           # Multi-container Docker setup
├── 📄 quick-start.sh               # Quick setup script
├── 📄 .gitignore                   # Git ignore rules
├── 📄 README.md                    # Main documentation
├── 📄 SETUP_GUIDE.md               # Detailed setup instructions
└── 📄 PROJECT_STRUCTURE.md         # This file
```

---

## Architecture Overview

### Docker Network Architecture

When using Docker Compose, all services communicate through an internal Docker network:

```
                    Docker Host Machine
┌─────────────────────────────────────────────────────┐
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │     Docker Network: flappy_bird_network     │    │
│  │  ┌─────────────┐         HTTP/REST        ┌─────────────┐    │
│  │  │             │ ◄──────────────────────► │             │    │
│  │  │   Next.js   │                          │   FastAPI   │    │
│  │  │  Frontend   │                          │   Backend   │    │
│  │  │  Container  │    (internal only)       │  Container  │    │
│  │  │   :3000     │                          │   :8000     │    │
│  │  │   (EXPOSED) │                          │  (INTERNAL) │    │
│  │  │      │      │                          │      │      │    │
│  │  └──────┼──────┘                          └──────┼──────┘    │
│  │         │                                        │           │
│  │         │                              SQLAlchemy│           │
│  │         │                                        │           │
│  │         │                                        │           │
│  │         │                                 ┌──────▼──────┐    │
│  │         │                                 │   MySQL     │    │
│  │         └────────────────────────────────►│  Container  │    │
│  │                                          │    :3306     │    │
│  │                                          │ (INTERNAL)   │    │
│  │                                          └─────────────┘    │
│  └────────────────────────────────────────────┘             │
│                      │        │                             │
│                      │        │                             │
│               Port:3000  Port:3307                          │
│               (mapped)  (mapped)                            │
│                      ▼        ▼                             │
│           ┌────────────┐  ┌────────────┐                     │
│           │ Browser/   │  │ MySQL CLI  │                     │
│           │ DevTools   │  │ / Tools    │                     │
│           └────────────┘  └────────────┘                     │
│                                                      │
└──────────────────────────────────────────────────────┘
```

**Key Points:**
- ✅ **Frontend** (Next.js): Exposed on host port 3000
- ✅ **Backend** (FastAPI): Internal only (not exposed to host)
- ✅ **MySQL**: Internal :3306, exposed to host on port 3307
- ✅ **Service Discovery**: Frontend uses `http://backend:8000` to reach backend
- ✅ **Isolation**: Backend is protected from external network access

### Flow Diagram (Manual/Development)

When running services manually on your host machine:

```
┌─────────────┐         HTTP/REST        ┌─────────────┐
│             │ ◄──────────────────────► │             │
│   Next.js   │                          │   FastAPI   │
│  Frontend   │                          │   Backend   │
│   (3000)    │                          │   (8000)    │
│             │                          │             │
└─────────────┘                          └──────┬──────┘
                                               │
                                         SQLAlchemy ORM
                                               │
                                               │
                                        ┌──────▼──────┐
                                        │             │
                                        │   MySQL     │
                                        │  Database   │
                                        │  (3306)     │
                                        └─────────────┘
```

### Data Flow

1. **User enters username** → Stored in localStorage
2. **User plays game** → Score tracked in JavaScript state
3. **Game over** → User clicks "Save Score"
4. **POST /api/scores** → FastAPI receives data
5. **FastAPI validates** → Pydantic schemas
6. **Save to database** → SQLAlchemy ORM
7. **Fetch leaderboard** → GET /api/leaderboard
8. **Query database** → Sort by score DESC
9. **Return results** → Display in Next.js

---

## Component Details

### Backend Components

#### `main.py`
- FastAPI application instance
- CORS middleware configuration
- API route definitions:
  - `GET /` - Root endpoint
  - `GET /health` - Health check
  - `POST /api/scores` - Save score
  - `GET /api/leaderboard` - Fetch leaderboard

#### `database.py`
- SQLAlchemy engine configuration
- Session factory
- Dependency injection for database sessions
- Connection string management

#### `models.py`
- SQLAlchemy ORM model: `Score`
- Table schema definition
- Auto-timestamp fields

#### `schemas.py`
- Pydantic models:
  - `ScoreCreate` - Request validation
  - `ScoreResponse` - Single score response
  - `LeaderboardResponse` - Leaderboard entry

#### `repository.py`
- Database operations:
  - `create_score()` - Insert new score
  - `get_leaderboard()` - Fetch top scores with ranks
  - `get_user_best_score()` - Best score for user
  - `get_user_scores()` - Recent scores for user

---

### Frontend Components

#### `app/page.tsx` (Home)
- Username input form
- Navigation to game and leaderboard
- localStorage persistence
- Responsive design with Tailwind CSS

#### `app/game/page.tsx` (Game)
- HTML5 Canvas rendering
- Game loop (update/draw cycle)
- Bird physics (gravity, velocity)
- Pipe generation and collision detection
- Score tracking
- Sound effect playback
- Keyboard and mouse/tap controls
- Save score functionality

#### `app/leaderboard/page.tsx` (Leaderboard)
- Fetch leaderboard from API
- Display top 100 scores
- Ranking with medal icons
- Date formatting
- Responsive table layout

---

## Database Schema

### Table: `scores`

| Column     | Type         | Constraints           | Description               |
|------------|--------------|-----------------------|---------------------------|
| id         | INT          | PRIMARY KEY, AI       | Unique identifier         |
| username   | VARCHAR(50)  | NOT NULL              | Player username           |
| score      | INT          | NOT NULL              | Game score                |
| created_at | DATETIME     | DEFAULT CURRENT_TIME  | Timestamp                 |

**Indexes:**
- Primary key on `id`
- Recommended: Index on `(score DESC, created_at ASC)` for performance

---

## API Endpoints

### POST `/api/scores`
Save a player's score

**Request:**
```json
{
  "username": "player1",
  "score": 42
}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "username": "player1",
  "score": 42,
  "created_at": "2024-01-15T10:30:00"
}
```

### GET `/api/leaderboard?limit=100`
Fetch leaderboard

**Response:** `200 OK`
```json
[
  {
    "rank": 1,
    "username": "player1",
    "score": 100,
    "created_at": "2024-01-15T10:30:00"
  }
]
```

---

## Game Mechanics

### Constants
- Gravity: 0.5
- Jump Strength: -9
- Pipe Speed: 3
- Pipe Gap: 150px
- Pipe Spacing: 200px
- Pipe Width: 52px
- Bird Size: 34x24px
- Ground Height: 112px

### Controls
- **Space** or **Click/Tap**: Flap wings
- Bird velocity increases due to gravity
- Collision with pipes, ground, or ceiling ends game
- Score increases when passing pipe

### Scoring
- +1 point per pipe passed
- Saved to database on game over
- Leaderboard sorted by score DESC, then by date ASC

---

## Technologies Used

### Backend
- **FastAPI** - Modern, fast web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **PyMySQL** - MySQL connector
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client

### Database
- **MySQL 8.0** - Relational database

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration