# FILE FOR HANDLING ROUTES FOR CALCULATING A USER'S POINTS. Comparing fixtures to predictions.

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from models import User, Fixture, Prediction
from database import get_db
from dependancies import get_current_user
from data_validation.user_val import UserResponse

router = APIRouter(prefix="/api/points", tags=['Points'])
@router.put("/update/{matchweek}")
def update_points(matchweek: int,
                   current_user: User = Depends(get_current_user),
                   db: Session = Depends(get_db)):

    predictions = (
        db.query(Prediction)
        .join(Fixture, Prediction.fixture_id == Fixture.id)
        .filter(
            Prediction.user_id == current_user.id,
            Fixture.matchweek == matchweek
        )
        .all()
    )
    predictions_by_fixture = {p.fixture_id: p for p in predictions}

    fixtures = db.query(Fixture).filter(Fixture.matchweek == matchweek).all()

    points_earned = 0
    for fixture in fixtures:
        prediction = predictions_by_fixture.get(fixture.id)
        if prediction is None:
            continue
        points_earned += calculate_points(
            prediction.home_score_prediction,  # type: ignore
            prediction.away_score_prediction, # type: ignore
            fixture.home_score, # type: ignore
            fixture.away_score, # type: ignore
        )

    current_user.points += points_earned # type: ignore
    db.commit()
    db.refresh(current_user)
    return current_user.points

def calculate_points(home_score_prediction: int,
                     away_score_prediction: int,
                     home_score_actual: int,
                     away_score_actual: int) -> int:
    if (home_score_prediction == home_score_actual and
        away_score_prediction == away_score_actual):
        return 5

    predicted_result = _get_result(home_score_prediction, away_score_prediction)
    actual_result = _get_result(home_score_actual, away_score_actual)

    if predicted_result == actual_result:
        return 3

    return 0


def _get_result(home_score: int, away_score: int) -> str:

    
    if home_score > away_score:
        return "home_win"
    elif home_score < away_score:
        return "away_win"
    else:
        return "draw"
