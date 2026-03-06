from pydantic import BaseModel, Field
from datetime import datetime
from typing import List


class ScoreCreate(BaseModel):
    username: str = Field(..., min_length=1, max_length=50)
    score: int = Field(..., ge=0)


class ScoreResponse(BaseModel):
    id: int
    username: str
    score: int
    created_at: datetime

    class Config:
        from_attributes = True


class LeaderboardResponse(BaseModel):
    rank: int
    username: str
    score: int
    created_at: datetime