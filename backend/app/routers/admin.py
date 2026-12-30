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
from app.models.models import Fixture, Prediction, Team, User
from app.data_validation.prediction_val import PredictionResponse
from app.services.rl_scores import get_all_results
from app.data_validation.results_val import ResultResponse

router = APIRouter(prefix="/api/admin", tags=['Admin'])

@router.post("/simulate/reset")
def reset_simulated_matches(db: Session = Depends(get_db)):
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

    
@router.post("/simulate/predictions/all", response_model=List[PredictionResponse])
def simulate_predictions_all_users(num_matchweeks: int, db:Session = Depends(get_db)):
    """
    Runs a randomised prediciton for each user in the database for a given number of matchweeks.
    Used to test scoring and leaderboards.

    
    """

    fixtures_by_matchweek = {
        mw: db.query(Fixture).filter(Fixture.matchweek == mw).all()
        for mw in range(num_matchweeks)
    }

    users = db.query(User).all()

    predictions = []
    for user in users:
        for matchweek in range(num_matchweeks):
            for fixture in fixtures_by_matchweek[matchweek]:
                predictions.append(
                    Prediction(
                        home_score_prediction=generate_score(),
                        away_score_prediction=generate_score(),
                        user=user,
                        fixture=fixture,
                    )
                )

    db.add_all(predictions)
    db.commit()
                
@router.post("/sync")
def get_rl_scores_matchweek(db:Session = Depends(get_db)):
    """
    Updates all fixtures that are empty int the local database
    but are filled in the api call to sync.
    """

    matches = get_all_results()
    empty_fixtures = db.query(Fixture).filter(Fixture.home_score.is_(None)).all()

    fixtures_by_teams = {
        (f.home_team.name, f.away_team.name): f
        for f in empty_fixtures
    }



    for m in matches:
        key = (m["homeTeam"]["shortName"], m["awayTeam"]["shortName"])
        print(f'api name {key}')
        score = m["score"]["fullTime"]

        fixture = fixtures_by_teams.get(key)
        if fixture and score["home"] is not None:
            fixture.home_score = score["home"]
            fixture.away_score = score["away"]

    db.commit()  # outside the loop
    return {"message": "Fixtures Synced"}