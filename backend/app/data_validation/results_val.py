from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime


class ResultResponse(BaseModel):

    home_team_name: str
    away_team_name: str
    home_score: Optional[int] = None
    away_score: Optional[int] = None
    matchweek: Optional[int] = None
    kickoff_date: datetime
    location: str

    model_config = ConfigDict(from_attributes=True)