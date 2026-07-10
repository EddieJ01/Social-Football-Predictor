from fastapi import Depends
from typing import List
from sqlalchemy.orm import Session

from database import get_db
from dependancies import get_current_user
from models import Prediction, User


class UserStats():
    """
    Utility class with functions for calculating and returning
    various statistics about user performance in 
    predictions.
    """

    def __init__(self, 
                user: User | None,  
                db: Session = Depends(get_db)) -> None:
        if user is None:
            return 
        
        self.db = db
        self.user: User = user
        self.predictions = self.db.query(Prediction).filter(Prediction.user_id == self.user.id).all()
        self.correct_result_pred = self.db.query(
            Prediction.is_correct_result).filter(
                (Prediction.user_id == self.user.id) & 
                (Prediction.is_correct_result == 1)
                ).all()
        self.correct_score_pred = self.db.query(
            Prediction.is_correct_result).filter(
                (Prediction.user_id == self.user.id) & 
                (Prediction.is_correct_result == 1)).all()

    
    def avg_pts_per_game(self):
        if len(self.predictions) == 0:
            return 0
        return float((self.user.points) / len(self.predictions)) # type: ignore 

    def avg_accuracy(self):
        if len(self.predictions) == 0:
            return 0
        return (len(self.correct_score_pred) / len(self.predictions)) * 100