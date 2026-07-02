from fastapi import APIRouter, Depends, status, HTTPException

from models import User
from dependancies import get_current_user


router = APIRouter(prefix="/predictions", tags=['Predictions'])

@router.get("/me")
def get_my_predictions(current_user: User = Depends(get_current_user)):
    # This endpoint is now completely protected! 
    # FastAPI automatically rejects requests without a valid token before this code ever runs.
    return {"message": f"Hello {current_user.email}, here are your predictions."}

@router.post("/create")
def create_new_prediction(current_user: User = Depends(get_current_user),
                          ):
    pass