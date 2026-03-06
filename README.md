# 🐦 Flappy Bird Game

A full-stack Flappy Bird game implementation with MySQL database, FastAPI backend, and Next.js frontend.

## Tech Stack

- **Database**: MySQL - stores usernames and scores
- **Backend**: FastAPI - provides REST APIs for saving scores and fetching leaderboard
- **Frontend**: Next.js 14 - implements 3 pages (username entry, game canvas, leaderboard)

## Project Structure

```
.
├── backend/                # FastAPI backend
│   ├── main.py            # FastAPI application with API endpoints
│   ├── database.py        # Database connection and session management
│   ├── models.py          # SQLAlchemy models
│   ├── schemas.py         # Pydantic schemas for request/response validation
│   ├── repository.py      # Database operations
│   ├── init_db.py         # Database initialization script
│   ├── requirements.txt   # Python dependencies
│   └── .env.example       # Environment variables template
├── frontend/              # Next.js frontend
│   ├── app/
│   │   ├── page.tsx       # Home/username entry page
│   │   ├── game/
│   │   │   └── page.tsx   # Game canvas page
│   │   └── leaderboard/
│   │       └── page.tsx   # Leaderboard page
│   ├── public/            # Static assets (sprites, audio, favicon)
│   │   ├── sprites/
│   │   ├── audio/
│   │   └── favicon.ico
│   ├── package.json       # Node.js dependencies
│   └── next.config.js     # Next.js configuration
└── flappy-bird-assets/    # Original game assets
```

## Setup Instructions

### Quick Start with Docker (Recommended)

The easiest way to run the entire stack is using Docker Compose:

```bash
# Start all services
docker-compose up

# The application will be available at http://localhost:3000
# Backend is only accessible within the Docker network (no host port mapping)
```

**Note:** The backend runs on an internal Docker network and is not exposed to the host machine. The frontend communicates with the backend via the internal network using the service name `backend`. Only the frontend (port 3000) and MySQL (port 3307) are exposed to the host.

### Prerequisites

For manual setup:
- Python 3.9+
- Node.js 18+
- MySQL 8.0+

### 1. Database Setup

#### Create MySQL database

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE flappy_bird CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

#### Configure backend environment

```bash
cd backend
cp .env.example .env
```

Edit the `.env` file with your MySQL credentials:

```env
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_NAME=flappy_bird
DATABASE_USER=root
DATABASE_PASSWORD=your_password

SERVER_HOST=0.0.0.0
SERVER_PORT=8000
```

#### Initialize database tables

```bash
# Make sure you're in the backend directory
python init_db.py
```

### 2. Backend Setup (FastAPI)

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python main.py
```

The API will be available at `http://localhost:8000`

- API Documentation: `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/health`

### 3. Frontend Setup (Next.js)

```bash
cd frontend

# Configure API URL (optional, defaults to localhost:8000)
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local

# Install dependencies
npm install

# Run development server
npm run dev
```

The application will be available at `http://localhost:3000`

## API Endpoints

### POST `/api/scores`
Save a player's score.

**Request Body:**
```json
{
  "username": "player1",
  "score": 42
}
```

**Response:**
```json
{
  "id": 1,
  "username": "player1",
  "score": 42,
  "created_at": "2024-01-15T10:30:00"
}
```

### GET `/api/leaderboard?limit=100`
Fetch the leaderboard with top scores.

**Response:**
```json
[
  {
    "rank": 1,
    "username": "player1",
    "score": 100,
    "created_at": "2024-01-15T10:30:00"
  },
  {
    "rank": 2,
    "username": "player2",
    "score": 85,
    "created_at": "2024-01-15T11:00:00"
  }
]
```

## Game Features

### Home Page (`/`)
- Enter username (1-50 characters)
- Navigate to game or leaderboard
- Persistent username storage in localStorage

### Game Page (`/game`)
- Classic Flappy Bird gameplay
- Canvas-based rendering with original assets
- Bird animation with 3 frames
- Pipe obstacles with gaps
- Score tracking
- Sound effects (flap, score, hit, die)
- Keyboard (Space) and mouse/click controls
- Save score to database on game over
- Navigate to home or leaderboard

### Leaderboard Page (`/leaderboard`)
- Display top 100 scores
- Ranking with medal icons (🥇🥈🥉)
- Player username and score
- Date of achievement
- Responsive design

## Game Controls

- **Space** or **Click/Tap**: Flap wings
- Navigate between pages using buttons

## Assets

The game uses original Flappy Bird assets:
- Bird sprites (yellow bird with 3 animation frames)
- Background (day theme)
- Pipes (green)
- Ground/base
- Game over and message screens
- Sound effects (wing flap, point, hit, die)

All assets are stored in `frontend/public/` and loaded from there.

## Development

### Running in Development Mode

**Backend:**
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python main.py
```

**Frontend:**
```bash
cd frontend
npm run dev
```

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

## Database Schema

### Table: `scores`

| Column      | Type         | Description                   |
|-------------|--------------|-------------------------------|
| id          | INT          | Primary key, auto-increment   |
| username    | VARCHAR(50)  | Player username               |
| score       | INT          | Player score                  |
| created_at  | DATETIME     | Timestamp of score creation   |

## Troubleshooting

### Backend Issues

**Connection refused to MySQL:**
- Check MySQL is running
- Verify credentials in `.env`
- Ensure database exists

**Port already in use:**
- Change `SERVER_PORT` in `.env`
- Kill process using port 8000

### Frontend Issues

**API connection failed:**
- Verify backend is running
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check browser console for CORS errors

**Images not loading:**
- Verify assets are in `frontend/public/sprites/` and `frontend/public/audio/`
- Check browser console for 404 errors

## License

This project uses Flappy Bird assets for educational purposes.

## Credits

- Original game concept and assets: .GEARS Studios / Dong Nguyen
- Built with FastAPI, Next.js, and MySQL