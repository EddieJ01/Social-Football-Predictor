from fastapi import APIRouter, HTTPException, Depends
from typing import List
from sqlalchemy.orm import Session

from app.utils.dependancies import get_current_user
from app.services.league_table import calculate_predicted_table, update_league_table
from app.models.models import Team, User
from app.data_validation.team_val import TeamResponse
from app.database.database import get_db

router = APIRouter(prefix="/api/teams", tags=['Teams'])


@router.get("/teams", response_model=List[TeamResponse])
def get_teams(db: Session = Depends(get_db)):
    """Get all teams.

    Retrieves every team from the database and updates league table positions
    based on the current standings.

    Args:
        db: Database session used to query teams.

    Returns:
        List[TeamResponse]: A list of all teams.

    Raises:
        HTTPException: 404 if no teams are found.
    """
    teams = db.query(Team).all()

    update_league_table(teams, db)  # UPDATES LEAGUE TABLE POSITIONS (TODO - call only when a fixture gets played)

    if teams is None:
        raise HTTPException(status_code=404, detail="No Teams found")

    return teams

@router.get("/teams/{team_id}", response_model=TeamResponse)
def get_team(team_id: int, db: Session = Depends(get_db)):
    """Get a team by its ID.

    Retrieves the requested team from the database using its unique identifier.

    Args:
        team_id: The ID of the team to retrieve.
        db: Database session used to query the team.

    Returns:
        TeamResponse: The requested team.

    Raises:
        HTTPException: 404 if the team does not exist.
    """
    team = db.query(Team).filter(Team.id == team_id).first()

    if team is None:
        raise HTTPException(status_code=404, detail="Team not found")

    return team

@router.get("/predicted/me", response_model=List[TeamResponse])
def get_predicted_table(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get the predicted league table for the authenticated user.

    Calculates the projected league table for the current user using the
    available team data.

    Args:
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query teams and evaluate predictions.

    Returns:
        List[TeamResponse]: The predicted league table for the authenticated user.

    Raises:
        HTTPException: 404 if no teams are found.
    """
    teams = db.query(Team).all()
    if not teams:
        raise HTTPException(status_code=404, detail="No Teams found")
    return calculate_predicted_table(current_user.id, teams, db)

