# FILE FOR HANDLING ROUTES FOR CALCULATING A USER'S POINTS. Comparing fixtures to predictions.

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.models import User, Fixture, Prediction
from app.database.database import get_db
from app.utils.dependancies import get_current_user
from app.data_validation.user_val import UserResponse

router = APIRouter(prefix="/api/points", tags=['Points'])

@router.put("/update/{matchweek}")
def update_points(matchweek: int,
                   current_user: User = Depends(get_current_user),
                   db: Session = Depends(get_db)):
    """Update a user's points for a specific matchweek.

    Calculates points earned by the authenticated user for all predictions
    linked to the supplied matchweek by comparing each prediction to its
    corresponding fixture result.

    Args:
        matchweek: The matchweek number whose predictions should be evaluated.
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query predictions and fixtures.

    Returns:
        int: The updated total points for the authenticated user.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """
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

        if (prediction.is_correct_score):
            points_earned += 5
        elif prediction.is_correct_result:
            points_earned += 3
        else:
            points_earned += 0

    current_user.points += points_earned  # type: ignore
    db.commit()
    db.refresh(current_user)
    return current_user.points
