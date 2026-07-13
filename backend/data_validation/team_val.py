
from pydantic import BaseModel, ConfigDict
from typing import Optional

class TeamCreate(BaseModel):
    name: str

class TeamResponse(BaseModel):
    id: int
    name: str
    logo_url: Optional[str]
    pos: int
    played: int
    won: int
    drawn: int
    lost: int
    goals_for: int
    goals_against: int
    goal_difference: int
    points: int

    
    model_config = ConfigDict(from_attributes=True)
