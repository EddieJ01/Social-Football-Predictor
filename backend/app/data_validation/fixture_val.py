from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime

from app.data_validation.team_val import TeamResponse


class FixtureResponse(BaseModel):

    id: int
    home_team: TeamResponse
    away_team: TeamResponse
    home_score: Optional[int] = None
    away_score: Optional[int] = None
    matchweek: Optional[int] = None
    kickoff_date: datetime
    location: str

    model_config = ConfigDict(from_attributes=True)