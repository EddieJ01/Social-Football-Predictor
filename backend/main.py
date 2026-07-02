from fastapi import FastAPI, Request, HTTPException, status, Depends
from fastapi.responses import HTMLResponse

from sqlalchemy.orm import Session

from database import get_db, engine, Base
from db_operations import get_user_by_email, create_user
from models import Team
from schemas import TeamCreate, TeamResponse , UserResponse, UserCreate

from typing import List


app = FastAPI()

@app.get("/")
async def home():
    return {"Message": "Hello World"}


@app.get("/teams", response_model=List[TeamResponse])
def get_teams(db: Session = Depends(get_db)):
    teams = db.query(Team).all()


    if teams is None:
        raise HTTPException(status_code=404, detail="No Teams found")

    return teams

@app.get("/teams/{team_id}", response_model=TeamResponse)
def get_team(team_id: int, db: Session = Depends(get_db)):
    team = db.query(Team).filter(Team.id == team_id).first()

    if team is None:
        raise HTTPException(status_code=404, detail="Team not found")

    return team

@app.post(
    "/user", 
    response_model=UserResponse, 
    status_code=status.HTTP_201_CREATED)
def register_new_user(user: UserCreate, db: Session = Depends(get_db)):
    # 1. Check if user already exists
    existing_user = get_user_by_email(db, email=user.email)
    if existing_user:
        raise HTTPException(
            status_code=400, 
            detail="An account with this email already exists."
        )
    
    # 2. Create and return the user
    return create_user(db=db, user_data=user)



@app.get("/user/{user_email}", response_model=UserResponse)
def get_user(user_email: str, db: Session = Depends(get_db)):
    existing_user = get_user_by_email(db, email=user_email)
    if existing_user is None:
        raise HTTPException(
            status_code=404, 
            detail="Account Not Found"
        )
    
    # 2. Create and return the user
    return existing_user


