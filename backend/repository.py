from sqlalchemy.orm import Session
from models import Score
from schemas import ScoreCreate
from sqlalchemy import desc, func


def create_score(db: Session, score: ScoreCreate) -> Score:
    db_score = Score(username=score.username, score=score.score)
    db.add(db_score)
    db.commit()
    db.refresh(db_score)
    return db_score


def get_leaderboard(db: Session, limit: int = 100) -> list:
    """
    Get leaderboard with ranks based on scores.
    Returns list of tuples: (rank, username, score, created_at)
    """
    # Get top scores ordered by score descending, then by date ascending
    scores = (
        db.query(Score)
        .order_by(desc(Score.score), Score.created_at.asc())
        .limit(limit)
        .all()
    )
    
    leaderboard = []
    for rank, score in enumerate(scores, start=1):
        leaderboard.append({
            "rank": rank,
            "username": score.username,
            "score": score.score,
            "created_at": score.created_at
        })
    
    return leaderboard


def get_user_best_score(db: Session, username: str) -> int:
    """Get the best score for a specific username."""
    best_score = (
        db.query(Score)
        .filter(Score.username == username)
        .order_by(desc(Score.score))
        .first()
    )
    return best_score.score if best_score else 0


def get_user_scores(db: Session, username: str, limit: int = 10) -> list:
    """Get recent scores for a specific username."""
    scores = (
        db.query(Score)
        .filter(Score.username == username)
        .order_by(desc(Score.score), Score.created_at.desc())
        .limit(limit)
        .all()
    )
    return scores