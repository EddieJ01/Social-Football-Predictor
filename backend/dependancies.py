from typing import List

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
import jwt
from sqlalchemy.orm import Session

from data_validation.team_val import TeamResponse
from data_validation.stats_val import UserStatsResponse
from database import get_db
from models import Prediction, User
from security import SECRET_KEY, ALGORITHM

import secrets
import string

# This tells FastAPI where to redirect the Swagger UI authorization padlock button
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/users/token")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    try:
        # Decode the token
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except jwt.PyJWTError:
        raise credentials_exception
        
    # Fetch the user from database
    user = db.query(User).filter(User.id == int(user_id)).first()
    if user is None:
        raise credentials_exception
        
    return user

def generate_invite_code(length: int = 12) -> str:
    alphabet = string.ascii_uppercase + string.digits
    return ''.join(secrets.choice(alphabet) for _ in range(length))

def calculate_user_stats(predictions: List[Prediction]) -> UserStatsResponse:
    number_predictions = len(predictions)


    number_correct_result_predictions = 0
    number_correct_score_predictions = 0
    avg_points_per_game = 0
    best_team = TeamResponse(
        id=1,
        name="Arsenal",
        logo_url="logo/url"
    )

    return UserStatsResponse(
        number_predictions=number_predictions,
        number_correct_result_predictions=number_correct_result_predictions,
        number_correct_score_predictions=number_correct_score_predictions,
        avg_points_per_game=avg_points_per_game,
        best_team=best_team
    )