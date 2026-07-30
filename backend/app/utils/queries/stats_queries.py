from typing import List

from sqlalchemy.orm import Session
from sqlalchemy import func, case

from app.models.models import Prediction, User


def get_user_stats(db: Session, users: List[User]) -> dict[int, dict]:
    """Calculate prediction statistics for a given list of users.

    Every user in the input list is guaranteed a row in the returned dict,
    with zero-valued stats if they have made no predictions.

    Args:
        db: Database session used to query prediction data.
        users: The list of User objects to compute statistics for.

    Returns:
        dict[int, dict]: A mapping of user IDs to their aggregated prediction statistics.
    """
    user_ids = [user.id for user in users]

    rows = (
        db.query(
            User.id.label("user_id"),
            func.count(Prediction.id).label("number_predictions"),
            func.coalesce(
                func.sum(case((Prediction.is_correct_result.is_(True), 1), else_=0)), 0
            ).label("number_correct_result_predictions"),
            func.coalesce(
                func.sum(case((Prediction.is_correct_score.is_(True), 1), else_=0)), 0
            ).label("number_correct_score_predictions"),
        )
        .outerjoin(Prediction, Prediction.user_id == User.id)
        .filter(User.id.in_(user_ids))
        .group_by(User.id)
        .all()
    )
    return {row.user_id: row._asdict() for row in rows}