# 🐦 Flappy Bird Game - Visual Overview

```
╔══════════════════════════════════════════════════════════════════════════╗
║                     FLAPPY BIRD GAME - PROJECT OVERVIEW                   ║
╚══════════════════════════════════════════════════════════════════════════╝

┌──────────────────────────────────────────────────────────────────────────┐
│                          ARCHITECTURE DIAGRAM                            │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                      DOCKER NETWORK SETUP                               │
└──────────────────────────────────────────────────────────────────────────┘

                   ┌─────────────────────────────────────┐
                   │    flappy_bird_network (bridge)    │
                   └─────────────────────────────────────┘

┌────────────────┐     HTTP (internal)     ┌──────────────┐    SQL    ┌──────────────┐
│                │ ─────────────────────► │              │ ─────────► │              │
│   Next.js      │                         │   FastAPI    │           │    MySQL     │
│   Frontend     │ ◄────────────────────  │   Backend    │ ◄──────── │  Database    │
│   :3000        │                         │   :8000      │           │   :3306      │
│  (exposed 3000)│                         │  (internal) │           │  (internal)  │
└────────┬───────┘                         └──────────────┘           └──────┬───────┘
         │                                                                   │
         │ Host Ports                                                        │
         ▼                                                                   ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  HOST ACCESS:                                                             │
│  • Frontend:  http://localhost:3000        ✅ Exposed                     │
│  • Backend:   Not accessible                 🔒 Internal only             │
│  • MySQL:     mysql -h 127.0.0.1 -P 3307   ✅ Port 3307                  │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                   MANUAL SETUP (Development)                             │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────┐        HTTP/REST         ┌──────────────┐      SQL       ┌──────────────┐
│              │ ───────────────────────► │              │ ─────────────► │              │
│   Next.js    │                          │   FastAPI    │               │    MySQL     │
│   Frontend   │ ◄─────────────────────  │   Backend    │ ◄────────────  │  Database    │
│   (3000)     │                          │   (8000)     │               │   (3306)     │
│              │                          │              │               │              │
└──────────────┘                          └──────────────┘               └──────────────┘

HOST ACCESS:
• Frontend:  http://localhost:3000        ✅ Exposed
• Backend:   http://localhost:8000        ✅ Exposed
• MySQL:     localhost:3306              ✅ Exposed
      │                                           │
      │ localStorage                               │
      │ (username)                                 │
      └───────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                          USER FLOW DIAGRAM                               │
└──────────────────────────────────────────────────────────────────────────┘

     ┌─────────────┐
     │  Home Page  │  Enter username → localStorage
     │   (/)       │
     └──────┬──────┘
            │
            ▼
     ┌─────────────┐
     │ Game Page   │  Play game → Track score → Game over
     │  (/game)    │
     └──────┬──────┘
            │
            ├─────────────┬─────────────┐
            │             │             │
            ▼             ▼             ▼
     ┌──────────┐  ┌──────────┐  ┌──────────────┐
     │  Retry   │  │  Save    │  │  View        │
     │          │  │  Score   │  │  Leaderboard │
     └──────────┘  └─────┬────┘  └──────┬───────┘
                        │               │
                        ▼               ▼
                   ┌────────┐     ┌──────────┐
                   │   API  │     │  API     │
                   │  POST  │     │  GET     │
                   └───┬────┘     └────┬─────┘
                       │               │
                       └───────┬───────┘
                               ▼
                        ┌──────────┐
                        │  MySQL   │
                        └──────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                      DATABASE SCHEMA                                     │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│  Table: scores                                                            │
├──────────────────────────────────────────────────────────────────────────┤
│  ┌────────────┬─────────────┬────────┬────────────────────────────┐      │
│  │    id      │  username   │ score  │       created_at          │      │
│  ├────────────┼─────────────┼────────┼────────────────────────────┤      │
│  │  INT (PK)  │ VARCHAR(50) │  INT   │       DATETIME            │      │
│  │  Auto Inc  │  Required   │  ≥ 0   │     Current Time          │      │
│  └────────────┴─────────────┴────────┴────────────────────────────┘      │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                      API ENDPOINTS                                       │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│  POST /api/scores                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│  Request:                                                                 │
│  {                                                                        │
│    "username": "player1",                                                 │
│    "score": 42                                                            │
│  }                                                                        │
│                                                                           │
│  Response (200):                                                          │
│  {                                                                        │
│    "id": 1,                                                               │
│    "username": "player1",                                                │
│    "score": 42,                                                           │
│    "created_at": "2024-01-15T10:30:00"                                   │
│  }                                                                        │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│  GET /api/leaderboard?limit=100                                            │
├──────────────────────────────────────────────────────────────────────────┤
│  Response (200):                                                          │
│  [                                                                        │
│    {                                                                      │
│      "rank": 1,                                                           │
│      "username": "player1",                                              │
│      "score": 100,                                                        │
│      "created_at": "2024-01-15T10:30:00"                                 │
│    },                                                                     │
│    {                                                                      │
│      "rank": 2,                                                           │
│      "username": "player2",                                              │
│      "score": 85,                                                         │
│      "created_at": "2024-01-15T11:00:00"                                 │
│    }                                                                      │
│  ]                                                                        │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                      GAME SCREENS                                         │
└──────────────────────────────────────────────────────────────────────────┘

╔══════════════════════════════════════════════════════════════════════════╗
║                         HOME PAGE (/)                                    ║
╠══════════════════════════════════════════════════════════════════════════╣
║                                                                          ║
║                    🐦 Flappy Bird                                        ║
║           Enter your username to start playing!                         ║
║                                                                          ║
║              ┌────────────────────────────┐                              ║
║              │ Username: [______________] │                              ║
║              │                            │                              ║
║              │      [🎮 Start Game]       │                              ║
║              └────────────────────────────┘                              ║
║                                                                          ║
║                    🏆 View Leaderboard                                  ║
║                                                                          ║
╚══════════════════════════════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════════════════════════════╗
║                        GAME PAGE (/game)                                 ║
╠══════════════════════════════════════════════════════════════════════════╣
║  ┌─────────────────────────────────────────────────────────────────┐    ║
║  │                                                                 │    ║
║  │                         Score: 42                               │    ║
║  │                                                                 │    ║
║  │                    🐦                                            │    ║
║  │                                                                 │    ║
║  │         │              │              │                        │    ║
║  │         │     Pipe     │              │                        │    ║
║  │         │              │              │                        │    ║
║  │         └──────────────┘              │                        │    ║
║  │                                        │                        │    ║
║  │         ┌──────────────┐              │                        │    ║
║  │         │     Pipe     │              │                        │    ║
║  │         │              │              │                        │    ║
║  │         │              └──────────────┘                        │    ║
║  │                                                                 │    ║
║  │                                                                 │    ║
║  │  ═════════════════════════════════════════════════════════════  │    ║
║  │                                                                 │    ║
║  └─────────────────────────────────────────────────────────────────┘    ║
║                                                                          ║
║  [🏠 Home]  [🏆 Leaderboard]  [💾 Save Score]                            ║
║  Playing as: player1  |  Press SPACE or click to flap                   ║
╚══════════════════════════════════════════════════════════════════════════╝

╔══════════════════════════════════════════════════════════════════════════╗
║                    LEADERBOARD PAGE (/leaderboard)                       ║
╠══════════════════════════════════════════════════════════════════════════╣
║                                                                          ║
║                    🏆 Leaderboard                                       ║
║               Top players and their high scores                          ║
║                                                                          ║
║  ┌────────────────────────────────────────────────────────────────┐    ║
║  │  Rank  │  Player            │  Score  │  Date                 │    ║
║  ├────────┼────────────────────┼─────────┼───────────────────────┤    ║
║  │  🥇    │  player1           │  100    │  Jan 15, 2024         │    ║
║  │  🥈    │  player2           │  85     │  Jan 15, 2024         │    ║
║  │  🥉    │  player3           │  72     │  Jan 16, 2024         │    ║
║  │  #4    │  player4           │  65     │  Jan 16, 2024         │    ║
║  │  #5    │  player5           │  58     │  Jan 17, 2024         │    ║
║  │  ...   │  ...               │  ...    │  ...                  │    ║
║  └────────────────────────────────────────────────────────────────┘    ║
║                                                                          ║
║  Showing top 100 players                                                 ║
║                                                                          ║
║  [🏠 Home]                    [🎮 Play Game]                             ║
║                                                                          ║
╚══════════════════════════════════════════════════════════════════════════╝

┌──────────────────────────────────────────────────────────────────────────┐
│                      TECH STACK SUMMARY                                  │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│  LAYER           TECHNOLOGY        PURPOSE                               │
├──────────────────────────────────────────────────────────────────────────┤
│  Database        MySQL 8.0         Store usernames & scores              │
│  Backend        FastAPI           REST API server                       │
│  ORM             SQLAlchemy        Database operations                   │
│  Validation      Pydantic          Request/response validation           │
│  Frontend        Next.js 14        React framework                       │
│  Language        TypeScript        Type-safe JavaScript                  │
│  Styling         Tailwind CSS      Utility-first CSS                     │
│  HTTP Client     Axios             API requests                          │
│  Runtime         Node.js 18        JavaScript runtime                    │
│  Container       Docker            Application packaging                │
│  Orchestration   Docker Compose    Multi-container management            │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                      FILE COUNT SUMMARY                                  │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│  Category              Count      Size (lines)                          │
├──────────────────────────────────────────────────────────────────────────┤
│  Backend Python           7          ~600                               │
│  Frontend TSX/TS          5          ~800                               │
│  Configuration           10           ~200                              │
│  Documentation            6         ~1,500                              │
│  Sprites                27           N/A                               │
│  Audio files             10           N/A                               │
│  Total Files            ~65         ~3,100                              │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                      QUICK START COMMANDS                                │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│  Docker (Easiest):                                                       │
│                                                                          │
│    docker-compose up                                                     │
│    Open: http://localhost:3000                                           │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│  Manual Setup:                                                           │
│                                                                          │
│  # Backend                                                               │
│  cd backend                                                              │
│  python -m venv venv                                                     │
│  source venv/bin/activate                                                │
│  pip install -r requirements.txt                                         │
│  cp .env.example .env                                                    │
│  # Edit .env with MySQL credentials                                      │
│  python init_db.py                                                       │
│  python main.py                                                          │
│                                                                          │
│  # Frontend (new terminal)                                               │
│  cd frontend                                                             │
│  npm install                                                             │
│  npm run dev                                                             │
│                                                                          │
│  Open: http://localhost:3000                                             │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                      DOCUMENTATION FILES                                 │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│  START_HERE.md           → Quick start guide (begin here!)              │
│  SUMMARY.md              → Complete project summary                     │
│  README.md               → Full documentation                           │
│  SETUP_GUIDE.md          → Detailed setup instructions                 │
│  PROJECT_STRUCTURE.md    → Code architecture                            │
│  DOCKER_NETWORK_GUIDE.md → Docker network & port configuration           │
│  ARCHITECTURE_DIAGRAM.md → Visual architecture diagrams                  │
│  INDEX.md                → Complete file index                          │
│  OVERVIEW.md             → This visual overview                          │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                      KEY FEATURES                                        │
└──────────────────────────────────────────────────────────────────────────┘

✅ Classic Flappy Bird gameplay with original assets
✅ MySQL database for persistent score storage
✅ FastAPI backend with REST APIs
✅ Next.js frontend with 3 pages
✅ Real-time leaderboard with rankings
✅ Sound effects (wing, point, hit, die)
✅ Bird animation (3 frames)
✅ Responsive design for all devices
✅ TypeScript for type safety
✅ Pydantic validation
✅ CORS enabled
✅ Docker support
✅ Auto API documentation (Swagger UI)
✅ localStorage for username persistence
✅ Keyboard and touch controls
✅ Canvas-based rendering (60fps)

┌──────────────────────────────────────────────────────────────────────────┐
│                      GAME CONTROLS                                       │
└──────────────────────────────────────────────────────────────────────────┘

SPACE BAR      → Flap wings (bird jumps)
CLICK / TAP    → Flap wings (mobile support)
Navigation     → Use buttons to navigate between pages

┌──────────────────────────────────────────────────────────────────────────┐
│                      PORTS                                               │
└──────────────────────────────────────────────────────────────────────────┘

DOCKER SETUP:
3000   → Frontend (Next.js)         http://localhost:3000
8000   → Backend API (FastAPI)     Internal only, not exposed
3307   → MySQL Database             mysql -h 127.0.0.1 -P 3307

MANUAL SETUP (Development):
3000   → Frontend (Next.js)         http://localhost:3000
8000   → Backend API (FastAPI)     http://localhost:8000
8000   → API Documentation (Swagger UI)
3306   → MySQL Database             localhost:3306

┌──────────────────────────────────────────────────────────────────────────┐
│                      READY TO PLAY! 🎮                                  │
└──────────────────────────────────────────────────────────────────────────┘

1. Read START_HERE.md
2. Set up MySQL database
3. Configure environment variables
4. Start the servers
5. Open http://localhost:3000
6. Enter username and play!
7. Save your score to compete on the leaderboard!

┌──────────────────────────────────────────────────────────────────────────┐
│                      HAPPY GAMING! 🐦🎮✨                                │
└──────────────────────────────────────────────────────────────────────────┘
```