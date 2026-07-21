"""
Handles routes only the admin can access 
e.g. simulating fixutures for testing

"""


from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.data_validation.fixture_val import FixtureResponse
from app.utils.dependancies import get_db
from app.services.simulation.scores import generate_score
from app.models.models import Fixture, Team

router = APIRouter(prefix="/api/admin", tags=['Admin'])

@router.post("/simulate/reset")
def reset_simulated_matches(db: Session = Depends(get_db)):
    print("fifdafdasf")
    db.query(Fixture).update(
        {
            Fixture.home_score: None,
            Fixture.away_score: None,
            Fixture.winner_id: None
        }
    )

    db.commit()

    return {"message": "Fixtures reset"}

@router.post("/simulate/{matchweek_id}", response_model=List[FixtureResponse])
def simulate_matchweek(matchweek_id: int,
                       db: Session = Depends(get_db)):
    fixtures_to_sim = db.query(Fixture).filter(Fixture.matchweek == matchweek_id).all()

    if not fixtures_to_sim:
        raise HTTPException(
            status_code=404,
            detail="No fixtures found for matchweek"
        )

    for fixture in fixtures_to_sim:
        fixture.home_score = generate_score()
        fixture.away_score = generate_score()


        if fixture.home_score > fixture.away_score:
            fixture.winner_id = fixture.home_team.id
        elif fixture.away_score > fixture.home_score:
            fixture.winner_id = fixture.away_team.id
        else: 
            fixture.winner_id = None

    db.commit()
    
    return fixtures_to_sim

    
