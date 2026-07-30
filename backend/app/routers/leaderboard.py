from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy import case, func
from sqlalchemy.orm import Session

from app.data_validation.stats_val import UserStatsResponse
from app.data_validation.team_val import TeamResponse
from app.data_validation.user_val import UserResponse
from app.data_validation.leaderboard_val import LeaderboardResponse

from app.models.models import GroupMembership, Prediction, Team, User
from app.database.database import get_db

from app.utils.dependancies import get_current_user
from app.utils.queries.position_queries import get_nearby_users, calculate_rank
from app.utils.queries.stats_queries import get_user_stats

import logging


logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)


router = APIRouter(prefix="/api/leaderboard", tags=['Leaderboard'])


@router.get("/global", response_model=List[LeaderboardResponse])
def get_global_leaderboard(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get the global leaderboard.

    Aggregates prediction statistics for all users and returns a leaderboard
    containing each user's profile and performance summary.

    Args:
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query users and predictions.

    Returns:
        List[LeaderboardResponse]: A list of leaderboard entries for all users.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """

    # Retrieves the nearest 50 users to the current_user

    users = get_nearby_users(db, current_user)
    # Retrieves all stats for each user in users
    stats_by_user = get_user_stats(db, users)
    leaderboard: List[LeaderboardResponse] = []

    best_team = db.query(Team).first()  # placeholder
    best_rank = 0 #placeholder

    for user in users:

        stats = stats_by_user.get(user.id, {
            "number_predictions": 0,
            "number_correct_result_predictions": 0,
            "number_correct_score_predictions": 0,
        })

        number_predictions = stats["number_predictions"]
        avg_accuracy = (
            (stats["number_correct_score_predictions"] / number_predictions) * 100
            if number_predictions else 0
        )
        avg_points_per_game = (
            (user.points / number_predictions)
            if number_predictions and user.points is not None else 0
        )

        rank = calculate_rank(db, user, "global", None)

        leaderboard.append(
            LeaderboardResponse(
                user=UserResponse.model_validate(user),
                user_stats=UserStatsResponse(
                    user_id=user.id,
                    number_predictions=number_predictions,
                    number_correct_result_predictions=stats["number_correct_result_predictions"],
                    number_correct_score_predictions=stats["number_correct_score_predictions"],
                    avg_accuracy=avg_accuracy,
                    avg_points_per_game=avg_points_per_game,
                    longest_streak=0,
                    current_streak=0,
                    best_week=1,
                    worst_week=1,
                    best_team=best_team,
                    worst_team=best_team,
                    best_rank=best_rank,
                    current_rank=rank
                ),
            )
        )
    return leaderboard


@router.get("/national")
def get_national_leaderboard(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get the national leaderboard for the authenticated user's country.

    Retrieves leaderboard entries for users who share the same country code as
    the current user and includes their prediction statistics.

    Args:
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query users and predictions.

    Returns:
        List[LeaderboardResponse]: A list of leaderboard entries for users in the same country.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """
    users = get_nearby_users(db, current_user, national=True)
    stats_by_user = get_user_stats(db, users)

    leaderboard: List[LeaderboardResponse] = []
    for user in users:

        stats = stats_by_user.get(user.id, {
            "number_predictions": 0,
            "number_correct_result_predictions": 0,
            "number_correct_score_predictions": 0,
        })

        number_predictions = stats["number_predictions"]
        avg_accuracy = (
            (stats["number_correct_score_predictions"] / number_predictions) * 100
            if number_predictions else 0
        )
        avg_points_per_game = (
            (user.points / number_predictions)
            if number_predictions and user.points is not None else 0
        )

        best_team = db.query(Team).first()  # placeholder
        best_rank = 0 #placeholder

        rank = calculate_rank(db, user, "national", None)
        
        leaderboard.append(
            LeaderboardResponse(
                user=UserResponse.model_validate(user),
                user_stats=UserStatsResponse(
                    user_id=user.id,
                    number_predictions=number_predictions,
                    number_correct_result_predictions=stats["number_correct_result_predictions"],
                    number_correct_score_predictions=stats["number_correct_score_predictions"],
                    avg_accuracy=avg_accuracy,
                    avg_points_per_game=avg_points_per_game,
                    longest_streak=0,
                    current_streak=0,
                    best_week=1,
                    worst_week=1,
                    best_team=best_team,
                    worst_team=best_team,
                    best_rank=best_rank,
                    current_rank=rank
                ),
            )
        )
    return leaderboard


@router.get("/group/{group_id}")
def get_group_leaderboard(group_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get the leaderboard for a specific group.

    Returns leaderboard entries for users who belong to the supplied group,
    along with their prediction statistics.

    Args:
        group_id: The ID of the group whose leaderboard should be retrieved.
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query users and predictions.

    Returns:
        List[LeaderboardResponse]: A list of leaderboard entries for the specified group.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """
    users = db.query(User).join(
        GroupMembership, GroupMembership.user_id == User.id
    ).filter(
        GroupMembership.group_id == group_id
    ).order_by(User.points.desc(), User.id.asc()
    ).all()

    stats_by_user = get_user_stats(db, users)

    leaderboard: List[LeaderboardResponse] = []
    for user in users:

        stats = stats_by_user.get(user.id, {
            "number_predictions": 0,
            "number_correct_result_predictions": 0,
            "number_correct_score_predictions": 0,
        })

        number_predictions = stats["number_predictions"]
        avg_accuracy = (
            (stats["number_correct_score_predictions"] / number_predictions) * 100
            if number_predictions else 0
        )
        avg_points_per_game = (
            (user.points / number_predictions)
            if number_predictions and user.points is not None else 0
        )

        best_team = db.query(Team).first()  # placeholder
        best_rank = 0 #placeholder

        rank = calculate_rank(db, user, "group", group_id)
        
        leaderboard.append(
            LeaderboardResponse(
                user=UserResponse.model_validate(user),
                user_stats=UserStatsResponse(
                    user_id=user.id,
                    number_predictions=number_predictions,
                    number_correct_result_predictions=stats["number_correct_result_predictions"],
                    number_correct_score_predictions=stats["number_correct_score_predictions"],
                    avg_accuracy=avg_accuracy,
                    avg_points_per_game=avg_points_per_game,
                    longest_streak=0,
                    current_streak=0,
                    best_week=1,
                    worst_week=1,
                    best_team=best_team,
                    worst_team=best_team,
                    best_rank=best_rank,
                    current_rank=rank
                ),
            )
        )
    return leaderboard


def get_all_prediction_stats(db: Session) -> dict[int, dict]:
    """Calculate prediction statistics for all users.

    Aggregates prediction counts and correctness totals for every user in the
    database.

    Args:
        db: Database session used to query prediction data.

    Returns:
        dict[int, dict]: A mapping of user IDs to their aggregated prediction statistics.
    """
    rows = (
        db.query(
            Prediction.user_id,
            func.count(Prediction.id).label("number_predictions"),
            func.sum(
                case((Prediction.is_correct_result.is_(True), 1), else_=0)
            ).label("number_correct_result_predictions"),
            func.sum(
                case((Prediction.is_correct_score.is_(True), 1), else_=0)
            ).label("number_correct_score_predictions"),
        )
        .group_by(Prediction.user_id)
        .all()
    )
    return {row.user_id: row._asdict() for row in rows}


def get_national_prediction_stats(current_user: User, db: Session) -> dict[int, dict]:
    """Calculate prediction statistics for users in the same country.

    Aggregates prediction counts and correctness totals for every user whose
    country code matches the authenticated user's country code.

    Args:
        current_user: The currently authenticated user whose country code is used to filter users.
        db: Database session used to query prediction data.

    Returns:
        dict[int, dict]: A mapping of user IDs to their aggregated prediction statistics.
    """
    rows = (
        db.query(
            Prediction.user_id,
            func.count(Prediction.id).label("number_predictions"),
            func.sum(
                case((Prediction.is_correct_result.is_(True), 1), else_=0)
            ).label("number_correct_result_predictions"),
            func.sum(
                case((Prediction.is_correct_score.is_(True), 1), else_=0)
            ).label("number_correct_score_predictions"),
        )
        .join(User, Prediction.user_id == User.id)
        .filter(User.country_code == current_user.country_code)
        .group_by(Prediction.user_id)
        .all()
    )
    return {row.user_id: row._asdict() for row in rows}


def get_group_prediction_stats(current_user: User, group_id: int, db: Session) -> dict[int, dict]:
    """Calculate prediction statistics for users in a specific group.

    Aggregates prediction counts and correctness totals for users associated
    with the supplied group context.

    Args:
        current_user: The currently authenticated user, resolved via dependency injection.
        group_id: The ID of the group whose users should be included in the statistics.
        db: Database session used to query prediction data.

    Returns:
        dict[int, dict]: A mapping of user IDs to their aggregated prediction statistics.
    """   
    rows = (
        db.query(
            Prediction.user_id,
            func.count(Prediction.id).label("number_predictions"),
            func.sum(
                case((Prediction.is_correct_result.is_(True), 1), else_=0)
            ).label("number_correct_result_predictions"),
            func.sum(
                case((Prediction.is_correct_score.is_(True), 1), else_=0)
            ).label("number_correct_score_predictions"),
        )
        .join(User, Prediction.user_id == User.id)
        .join(GroupMembership, User.id == GroupMembership.user_id)
        .filter(GroupMembership.group_id == group_id)
        .group_by(Prediction.user_id)
        .all()
    )
    return {row.user_id: row._asdict() for row in rows}

