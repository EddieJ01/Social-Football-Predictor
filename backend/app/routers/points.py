# FILE FOR HANDLING ROUTES FOR CALCULATING A USER'S POINTS. Comparing fixtures to predictions.

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func

from app.models.models import User, Fixture, Prediction
from app.database.database import get_db
from app.utils.dependancies import get_current_user
from app.data_validation.user_val import UserResponse

router = APIRouter(prefix="/api/points", tags=['Points'])

@router.put("/update/{fixture_id}")
def update_points(fixture_id: int,
                   db: Session = Depends(get_db)):
    """Update all user points for a fixture.

    Calculates points earned by the authenticated user for all predictions
    linked to the supplied matchweek by comparing each prediction to its
    corresponding fixture result.

    Args:
        fixture_id: the id of the fixture for points to be evaluated against.
        db: Database session used to query predictions and fixtures.

    Returns:
        dict: Success message

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """

    predictions = (
        db.query(Prediction)
        .options(joinedload(Prediction.user))
        .join(Fixture, Prediction.fixture_id == Fixture.id)
        .filter(Fixture.id == fixture_id)
        .all()
    )


    for prediction in predictions:
        points_earned = 0
        user = prediction.user

        if user is None:
            continue

        if (prediction.is_correct_score):
            points_earned += 5
        elif prediction.is_correct_result:
            points_earned += 3
        else:
            points_earned += 0

        user.points += points_earned
    db.commit()

    
    return {"message":"Updated all points"}
