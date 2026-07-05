from fastapi import APIRouter, HTTPException, Depends
from typing import List
from sqlalchemy.orm import Session

from models import Team
from data_validation.team_val import TeamResponse
from database import get_db

router = APIRouter(prefix="/api/teams", tags=['Teams'])


@router.get("/teams", response_model=List[TeamResponse])
def get_teams(db: Session = Depends(get_db)):
    teams = db.query(Team).all()


    if teams is None:
        raise HTTPException(status_code=404, detail="No Teams found")

    return teams

@router.get("/teams/{team_id}", response_model=TeamResponse)
def get_team(team_id: int, db: Session = Depends(get_db)):
    team = db.query(Team).filter(Team.id == team_id).first()

    if team is None:
        raise HTTPException(status_code=404, detail="Team not found")

    return team
