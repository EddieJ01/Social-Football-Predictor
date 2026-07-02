from fastapi import FastAPI, Request, HTTPException, status, Depends
from fastapi.responses import HTMLResponse

from sqlalchemy.orm import Session

from database import get_db, engine, Base
from models import Team
from schemas import TeamCreate, TeamResponse 

from typing import List


app = FastAPI()

@app.get("/")
async def home():
    return {"Message": "Hello World"}

@app.post("/teams", response_model=TeamResponse, status_code=status.HTTP_201_CREATED)
def create_team(team_data: TeamCreate, db: Session = Depends(get_db)):

    new_team = Team(name=team_data.name)

    db.add(new_team)
    db.commit()
    db.refresh(new_team)

    return new_team

@app.get("/teams", response_model=List[TeamResponse])
def get_teams(db: Session = Depends(get_db)):
    teams = db.query(Team).all()


    if teams is None:
        raise HTTPException(status_code=404, detail="No Teams found")

    return teams

