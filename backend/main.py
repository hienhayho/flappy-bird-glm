from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import engine, get_db
from models import Base
from schemas import ScoreCreate, ScoreResponse, LeaderboardResponse
from repository import create_score, get_leaderboard
import os

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Flappy Bird Game API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"message": "Flappy Bird Game API", "version": "1.0.0"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.post("/api/scores", response_model=ScoreResponse)
def save_score(score: ScoreCreate, db: Session = Depends(get_db)):
    """
    Save a score for a username.
    
    - **username**: The player's username (1-50 characters)
    - **score**: The score achieved (non-negative integer)
    """
    try:
        db_score = create_score(db, score)
        return db_score
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to save score: {str(e)}")


@app.get("/api/leaderboard", response_model=list[LeaderboardResponse])
def fetch_leaderboard(limit: int = 100, db: Session = Depends(get_db)):
    """
    Fetch the leaderboard with top scores.
    
    - **limit**: Maximum number of entries to return (default: 100)
    """
    if limit <= 0 or limit > 1000:
        raise HTTPException(status_code=400, detail="Limit must be between 1 and 1000")
    
    try:
        leaderboard = get_leaderboard(db, limit)
        return leaderboard
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch leaderboard: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=os.getenv("SERVER_HOST", "0.0.0.0"),
        port=int(os.getenv("SERVER_PORT", 8000)),
        reload=True
    )