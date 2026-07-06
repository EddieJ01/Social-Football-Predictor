from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from data_validation.team_val import TeamResponse
from database import get_db
from models import User, Prediction
from dependancies import get_current_user, calculate_user_stats

from data_validation.stats_val import UserStatsResponse

router = APIRouter(prefix="/api/stats", tags=['Stats'])

@router.get("/me", response_model=UserStatsResponse)
def get_current_user_stats(
                        current_user: User = Depends(get_current_user),
                        db: Session = Depends(get_db)):
    
    user_predictions_all = db.query(Prediction).filter(Prediction.user_id == current_user.id).all()
    user = db.query(User).filter(User.id == current_user.id).first()

    correct_result_predictions = db.query(
        Prediction.correct_result).filter(
            (Prediction.user_id == current_user.id) & 
            (Prediction.correct_result == 1)
            ).all()
    
    print(correct_result_predictions)
    correct_score_predictions = db.query(
        Prediction.correct_result).filter(
            (Prediction.user_id == current_user.id) & 
            (Prediction.correct_score == 1)).all()

    print(user.points)
    avg_points_per_game = float((user.points) / len(user_predictions_all)) # type: ignore



    best_team = TeamResponse(
        id=1,
        name="Arsenal",
        logo_url="logo/url"
    )

    return UserStatsResponse(
        number_predictions=len(user_predictions_all),
        number_correct_result_predictions=len(correct_result_predictions),
        number_correct_score_predictions=len(correct_score_predictions),
        avg_points_per_game=avg_points_per_game,
        best_team=best_team
    )

    