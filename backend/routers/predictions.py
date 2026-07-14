from typing import List

from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session

from data_validation.fixture_val import FixtureResponse
from models import User, Fixture, Prediction
from dependancies import get_current_user
from data_validation.prediction_val import PredictionCreate, PredictionResponse, PredictionEdit
from database import get_db
from db_operations import create_user_prediction


router = APIRouter(prefix="/api/predictions", tags=['Predictions'])

@router.get("/me", response_model=List[PredictionResponse])
def get_my_predictions(current_user: User = Depends(get_current_user),
                       db: Session = Depends(get_db)):
    # This endpoint is now completely protected! 
    # FastAPI automatically rejects requests without a valid token before this code ever runs.
    predictions = db.query(Prediction).filter(Prediction.user_id == current_user.id).all()

    return predictions

@router.get("/{matchweek}/me", response_model=List[PredictionResponse])
def get_my_matchweek_predictions(matchweek: int,
                                db: Session = Depends(get_db),
                                current_user: User = Depends(get_current_user)):
    """
    Gets the predictions made by the current user for a specified matchweek.
    """

    predictions = db.query(Prediction).join(
        Fixture, Fixture.matchweek == matchweek
    ).filter(Prediction.user_id == current_user.id).all()

    return predictions

@router.get("/matchweek/{matchweek}/{user_id}", response_model=List[PredictionResponse])
def get_user_matchweek_predictions(matchweek: int,
                                    user_id: int,
                                    db: Session = Depends(get_db),
                                    current_user: User = Depends(get_current_user)):
    """
    Gets the predictions made by any user for a specific matchweek.
    constraints: {Current user} must be a friend or in the same group as the {user_id}.
    
    """
    predictions = db.query(Prediction).join(
        Fixture, Fixture.matchweek == matchweek
    ).filter(Prediction.user_id == user_id).all()

    return predictions

@router.get("/fixture/{fixture_id}", response_model=PredictionResponse)
def get_fixture_prediction(
    fixture_id: int,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    fixture = db.query(Fixture).filter(Fixture.id == fixture_id).first()

    if not fixture:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="The specified football fixture does not exist.",
        )

    prediction = (
        db.query(Prediction)
        .filter(
            Prediction.fixture_id == fixture_id,
            Prediction.user_id == user.id,
        )
        .first()
    )

    if not prediction:
        ## if user goes to a fixture, where it checks for a prediction on that fixture. If the prediction doesnt exist, send a default 0-0 prediciton but dont create it.
        return PredictionResponse(
            id=None,
            fixture=FixtureResponse.model_validate(fixture),
            user_id=user.id,
            home_score_prediction=0,
            away_score_prediction=0,
            is_correct_score=False,
            is_correct_result=False,
            is_submitted=False,
        )

    return prediction


@router.post("/create", response_model=PredictionResponse, status_code=status.HTTP_201_CREATED)
def create_new_prediction(
                        prediction: PredictionCreate,
                        current_user: User = Depends(get_current_user),
                        db: Session = Depends(get_db)
    ):

    fixture = db.query(Fixture).filter(Fixture.id == prediction.fixture_id).first()
    if not fixture:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="The specified football fixture does not exist."
        )
    


    # Check if this user has already predicted this specific fixture
    existing_prediction = db.query(Prediction).filter(
        Prediction.fixture_id == prediction.fixture_id,
        Prediction.user_id == current_user.id
    ).first()

    if existing_prediction:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You have already submitted a prediction for this match."
        )

    return create_user_prediction(db=db, prediction_data=prediction, user_id=current_user.id)

@router.patch("/update", response_model=PredictionResponse)
def update_prediction(prediction_data: PredictionEdit,
                    current_user: User = Depends(get_current_user),
                    db: Session = Depends(get_db)):
    
    fixture = db.query(Fixture).filter(
        Fixture.id == prediction_data.fixture_id
    ).first()
    
    if fixture.home_score is not None or fixture.away_score is not None: # type: ignore
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Fixture has already been played"
        )
        
    
    prediction = db.query(Prediction).filter(
        Prediction.fixture_id == prediction_data.fixture_id,
        Prediction.user_id == current_user.id
    ).first()



    if prediction is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Prediction Not found")

    prediction.home_score_prediction = prediction_data.home_score_prediction
    prediction.away_score_prediction = prediction_data.away_score_prediction

    db.commit()
    db.refresh(prediction)
    return prediction

@router.put("/check/{matchweek_id}")
def check_predictions(matchweek_id: int, db: Session = Depends(get_db)):
    fixtures = (
        db.query(Fixture)
        .filter(Fixture.matchweek == matchweek_id)
        .all()
    )

    if not fixtures:
        raise HTTPException(status_code=404, detail="No fixtures found for this matchweek")

    # Only fixtures with a recorded result can be checked against
    played_fixtures = {
        f.id: f for f in fixtures
        if f.home_score is not None and f.away_score is not None
    }

    if not played_fixtures:
        raise HTTPException(status_code=400, detail="No fixtures in this matchweek have recorded scores yet")

    predictions = (
        db.query(Prediction)
        .filter(Prediction.fixture_id.in_(played_fixtures.keys()))
        .all()
    )

    updated_count = 0
    for prediction in predictions:
        fixture = played_fixtures[prediction.fixture_id]

        # Skip predictions the user never actually filled in
        if prediction.home_score_prediction is None or prediction.away_score_prediction is None:
            continue

        actual_outcome = get_outcome(fixture.home_score, fixture.away_score) # type: ignore
        predicted_outcome = get_outcome(
            prediction.home_score_prediction, prediction.away_score_prediction
        )

        prediction.is_correct_result = actual_outcome == predicted_outcome
        prediction.is_correct_score = (
            prediction.home_score_prediction == fixture.home_score
            and prediction.away_score_prediction == fixture.away_score
        )
        updated_count += 1

    db.commit()

    return {"matchweek_id": matchweek_id, "predictions_updated": updated_count}

from enum import Enum

class MatchOutcome(str, Enum):
    HOME_WIN = "HOME_WIN"
    AWAY_WIN = "AWAY_WIN"
    DRAW = "DRAW"

def get_outcome(home_score: int, away_score: int) -> MatchOutcome:
    if home_score > away_score:
        return MatchOutcome.HOME_WIN
    if home_score < away_score:
        return MatchOutcome.AWAY_WIN
    return MatchOutcome.DRAW