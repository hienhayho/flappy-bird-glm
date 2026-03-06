# 📚 File Index - Flappy Bird Game

## Quick Navigation

| Category | File | Description |
|----------|------|-------------|
| 🚀 [Start Here](START_HERE.md) | START_HERE.md | Quick start guide |
| 📖 [Summary](SUMMARY.md) | SUMMARY.md | Project overview |
| 📘 [README](README.md) | README.md | Full documentation |
| 🔧 [Setup Guide](SETUP_GUIDE.md) | SETUP_GUIDE.md | Detailed setup |
| 🏗️ [Project Structure](PROJECT_STRUCTURE.md) | PROJECT_STRUCTURE.md | Code architecture |
| 🐳 [Docker Network Guide](DOCKER_NETWORK_GUIDE.md) | DOCKER_NETWORK_GUIDE.md | Docker network & ports |
| 🎨 [Architecture Diagram](ARCHITECTURE_DIAGRAM.md) | ARCHITECTURE_DIAGRAM.md | Visual diagrams |
| 📋 [This File](INDEX.md) | INDEX.md | File index |

---

## 📁 Root Directory Files

### Documentation
- **START_HERE.md** - Quick start guide for immediate setup
- **SUMMARY.md** - Complete project summary
- **README.md** - Comprehensive documentation
- **SETUP_GUIDE.md** - Detailed setup instructions
- **PROJECT_STRUCTURE.md** - Code architecture and flow
- **INDEX.md** - This file - complete file index

### Configuration & Scripts
- **docker-compose.yml** - Docker Compose configuration for all services
  - Backend: Internal only (no host port mapping)
  - Frontend: Exposed on port 3000
  - MySQL: Internal :3306, exposed on host port 3307
- **quick-start.sh** - Automated setup script (Linux/macOS)
- **verify-setup.sh** - Verification script to check all files
- **.gitignore** - Git ignore rules for Python, Node, etc.

### Assets (Original)
- **flappy-bird-assets/** - Original game assets
  - sprites/ - All game sprite images
  - audio/ - All sound effect files
  - LICENSE, README.md, screenshot.png, favicon.ico

---

## 📁 Backend Directory (`backend/`)

### Core Application Files
- **main.py** - FastAPI application with all API endpoints
  - GET `/` - Root endpoint
  - GET `/health` - Health check
  - POST `/api/scores` - Save score endpoint
  - GET `/api/leaderboard` - Fetch leaderboard endpoint
  - CORS middleware configuration

- **database.py** - Database connection and session management
  - SQLAlchemy engine configuration
  - Session factory
  - Database dependency injection

- **models.py** - SQLAlchemy ORM models
  - `Score` model with id, username, score, created_at

- **schemas.py** - Pydantic validation schemas
  - `ScoreCreate` - Request validation
  - `ScoreResponse` - Single score response
  - `LeaderboardResponse` - Leaderboard entry

- **repository.py** - Database operations
  - `create_score()` - Insert new score
  - `get_leaderboard()` - Fetch top scores with ranks
  - `get_user_best_score()` - Get user's best score
  - `get_user_scores()` - Get user's recent scores

### Database & Configuration
- **init_db.py** - Database initialization script
  - Creates database if it doesn't exist
  - Creates all tables

- **.env.example** - Environment variables template
  - Database configuration
  - Server configuration

### Dependencies & Deployment
- **requirements.txt** - Python dependencies
  - fastapi, uvicorn, sqlalchemy, pymysql, pydantic, etc.

- **Dockerfile** - Docker configuration for backend
  - Python 3.11 base image
  - Dependency installation
  - Application startup

### Testing
- **test_api.py** - API testing script
  - Test health endpoint
  - Test save score endpoint
  - Test leaderboard endpoint

---

## 📁 Frontend Directory (`frontend/`)

### Application Pages (`app/`)

#### Root Layout
- **layout.tsx** - Root layout component
  - HTML structure
  - Font configuration
  - Metadata

- **page.tsx** - Home/Username entry page
  - Username input form
  - Validation (1-50 characters)
  - localStorage persistence
  - Navigation to game and leaderboard

- **globals.css** - Global styles
  - Tailwind CSS imports
  - Custom CSS variables
  - Base styles

#### Game Page (`app/game/`)
- **page.tsx** - Complete game implementation
  - Canvas rendering
  - Game loop
  - Bird physics (gravity, velocity)
  - Pipe generation and collision
  - Score tracking
  - Sound effects
  - Keyboard and touch controls
  - Save score to backend
  - ~520 lines of complete game logic

#### Leaderboard Page (`app/leaderboard/`)
- **page.tsx** - Leaderboard display
  - Fetch leaderboard from API
  - Display top 100 scores
  - Ranking with medals (🥇🥈🥉)
  - Date formatting
  - Error handling
  - Loading states

### Static Assets (`public/`)

#### Sprites (`public/sprites/`) - 27 files
- Bird animations:
  - yellowbird-downflap.png
  - yellowbird-midflap.png
  - yellowbird-upflap.png
  - redbird-downflap.png
  - redbird-midflap.png
  - redbird-upflap.png
  - bluebird-downflap.png
  - bluebird-midflap.png
  - bluebird-upflap.png

- Backgrounds:
  - background-day.png
  - background-night.png

- Pipes:
  - pipe-green.png
  - pipe-red.png

- UI Elements:
  - base.png (ground)
  - message.png (start screen)
  - gameover.png (game over screen)

- Numbers:
  - 0.png through 9.png

#### Audio (`public/audio/`) - 10 files
- wing.ogg/wav - Flap sound
- point.ogg/wav - Score sound
- hit.ogg/wav - Collision sound
- die.ogg/wav - Game over sound
- swoosh.ogg/wav - Transition sound

#### Other
- **favicon.ico** - Browser tab icon

### Configuration Files
- **package.json** - Node.js dependencies and scripts
  - React, Next.js, Axios, TypeScript, Tailwind CSS

- **tsconfig.json** - TypeScript configuration
  - Compiler options
  - Path aliases
  - Strict mode enabled

- **next.config.js** - Next.js configuration
  - Image optimization settings

- **tailwind.config.ts** - Tailwind CSS configuration
  - Content paths
  - Theme customization

- **postcss.config.js** - PostCSS configuration
  - Tailwind and Autoprefixer plugins

### Deployment
- **Dockerfile** - Docker configuration for frontend
  - Node 18 Alpine base image
  - Build and start commands

---

## 📊 File Statistics

### Backend
- **Python files**: 7 files
- **Lines of code**: ~600 lines
- **Dependencies**: 11 packages

### Frontend
- **TypeScript/React files**: 5 files
- **CSS files**: 1 file
- **Configuration files**: 5 files
- **Lines of code**: ~800 lines
- **Dependencies**: 10 packages

### Assets
- **Sprite images**: 27 PNG files
- **Audio files**: 10 audio files (OGG + WAV)
- **Other**: 1 favicon

### Documentation
- **Markdown files**: 6 files
- **Lines of documentation**: ~1,500 lines

---

## 🔍 File Dependencies

### Backend Dependencies
```
main.py
├── database.py (database connection)
├── models.py (SQLAlchemy models)
├── schemas.py (Pydantic schemas)
└── repository.py (database operations)
    └── models.py
```

### Frontend Dependencies
```
app/layout.tsx
└── app/globals.css

app/page.tsx (home)
└── next/navigation

app/game/page.tsx (game)
├── next/navigation
├── axios (API calls)
└── public/sprites/*, public/audio/* (assets)

app/leaderboard/page.tsx (leaderboard)
├── next/navigation
├── axios (API calls)
└── React hooks
```

### API Endpoints Dependencies
```
POST /api/scores
├── schemas.py (ScoreCreate)
├── repository.py (create_score)
└── database.py (get_db)

GET /api/leaderboard
├── repository.py (get_leaderboard)
└── database.py (get_db)
```

---

## 🎯 Key Features by File

| Feature | File(s) |
|---------|---------|
| User authentication | `frontend/app/page.tsx` (localStorage) |
| Game mechanics | `frontend/app/game/page.tsx` |
| Score saving | `backend/main.py`, `backend/repository.py` |
| Leaderboard | `backend/main.py`, `frontend/app/leaderboard/page.tsx` |
| Database operations | `backend/repository.py` |
| API documentation | `backend/main.py` (auto-generated) |
| Game rendering | `frontend/app/game/page.tsx` (Canvas) |
| Sound effects | `frontend/app/game/page.tsx` |
| Responsive design | All frontend pages (Tailwind CSS) |

---

## 🔄 Data Flow

```
User Input (frontend/app/page.tsx)
    ↓
localStorage (username)
    ↓
Gameplay (frontend/app/game/page.tsx)
    ↓
Score tracking (React state)
    ↓
POST /api/scores (backend/main.py)
    ↓
Validation (backend/schemas.py)
    ↓
Database (backend/repository.py → MySQL)
    ↓
GET /api/leaderboard (backend/main.py)
    ↓
Display (frontend/app/leaderboard/page.tsx)
```

---

## 📝 File Creation Order

For reference, here's the order files were created:

1. Backend configuration (requirements.txt, .env.example)
2. Database files (database.py, models.py, schemas.py, repository.py)
3. API server (main.py, init_db.py)
4. Frontend configuration (package.json, tsconfig.json, etc.)
5. Frontend pages (page.tsx, game/page.tsx, leaderboard/page.tsx)
6. Assets copied (sprites/, audio/)
7. Documentation (README.md, SETUP_GUIDE.md, etc.)
8. Docker files (Dockerfile, docker-compose.yml)
9. Scripts (quick-start.sh, verify-setup.sh)

---

## 🚀 Getting Started Checklist

- [ ] Read `START_HERE.md`
- [ ] Set up MySQL database
- [ ] Configure `backend/.env`
- [ ] Run `python init_db.py`
- [ ] Start backend: `python main.py`
- [ ] Install frontend deps: `npm install`
- [ ] Start frontend: `npm run dev`
- [ ] Open http://localhost:3000
- [ ] Play the game!
- [ ] Save scores
- [ ] View leaderboard

---

## 📞 Support Files

| Purpose | File |
|---------|------|
| Automated setup | `quick-start.sh` |
| Verify installation | `verify-setup.sh` |
| Test API | `backend/test_api.py` |
| Docker setup | `docker-compose.yml` |

---

## 📦 Package Dependencies

### Backend (`requirements.txt`)
```
fastapi==0.104.1
uvicorn[standard]==0.24.0
sqlalchemy==2.0.23
pymysql==1.1.0
python-multipart==0.0.6
pydantic==2.5.0
pydantic-settings==2.1.0
cryptography==41.0.7
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
python-dotenv==1.0.0
```

### Frontend (`package.json`)
```
next: 14.0.4
react: ^18.2.0
react-dom: ^18.2.0
axios: ^1.6.2
typescript: ^5.3.3
tailwindcss: ^3.3.6
```

---

## ✅ Verification Checklist

All these files should exist:

**Backend:**
- [ ] main.py
- [ ] database.py
- [ ] models.py
- [ ] schemas.py
- [ ] repository.py
- [ ] init_db.py
- [ ] requirements.txt
- [ ] .env.example
- [ ] Dockerfile
- [ ] test_api.py

**Frontend:**
- [ ] app/page.tsx
- [ ] app/layout.tsx
- [ ] app/globals.css
- [ ] app/game/page.tsx
- [ ] app/leaderboard/page.tsx
- [ ] package.json
- [ ] tsconfig.json
- [ ] next.config.js
- [ ] tailwind.config.ts
- [ ] postcss.config.js
- [ ] Dockerfile

**Assets:**
- [ ] public/sprites/*.png (27 files)
- [ ] public/audio/*.ogg, *.wav (10 files)
- [ ] public/favicon.ico

**Root:**
- [ ] README.md
- [ ] START_HERE.md
- [ ] SUMMARY.md
- [ ] SETUP_GUIDE.md
- [ ] PROJECT_STRUCTURE.md
- [ ] DOCKER_NETWORK_GUIDE.md
- [ ] ARCHITECTURE_DIAGRAM.md
- [ ] INDEX.md (this file)
- [ ] docker-compose.yml
- [ ] quick-start.sh
- [ ] verify-setup.sh
- [ ] .gitignore

---

## 🎓 Learning Path

1. **Start**: Read `START_HERE.md`
2. **Understand**: Read `SUMMARY.md`
3. **Setup**: Follow `SETUP_GUIDE.md`
4. **Architecture**: Study `PROJECT_STRUCTURE.md`
5. **Deep Dive**: Read code comments and inline documentation
6. **Experiment**: Modify game parameters, add features
7. **Deploy**: Use Docker for production deployment

---

*Last updated: Project completion*