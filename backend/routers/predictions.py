from typing import List

from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session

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
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prediction not found.",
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