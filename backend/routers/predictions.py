from typing import List

from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session

from models import User, Fixture, Prediction
from dependancies import get_current_user
from data_validation.prediction_val import PredictionCreate, PredictionResponse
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