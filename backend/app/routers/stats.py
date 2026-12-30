from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.data_validation.team_val import TeamResponse
from app.database.database import get_db
from app.models.models import Group, GroupMembership, Team, User, Prediction
from app.utils.dependancies import get_current_user

from app.stats.user_stats import UserStats

from app.data_validation.stats_val import UserStatsResponse
from app.routers.position import calculate_rank

router = APIRouter(prefix="/api/stats", tags=['Stats'])

@router.get("/me", response_model=UserStatsResponse)
def get_current_user_stats(
                        current_user: User = Depends(get_current_user),
                        db: Session = Depends(get_db)):
    """Get statistics for the authenticated user.

    Calculates and returns the current user's prediction performance metrics,
    including accuracy, average points per game, and summary counts.

    Args:
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query prediction and team data.

    Returns:
        UserStatsResponse: The authenticated user's statistical summary.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """

    ## STATS Calculation
    stats = UserStats(current_user, db);

    avg_points_per_game = stats.avg_pts_per_game()
    avg_accuracy = stats.avg_accuracy()
    best_rank = get_best_rank(db, current_user)
    
    return UserStatsResponse(
        user_id=current_user.id,
        number_predictions=len(stats.predictions),
        number_correct_result_predictions=len(stats.correct_result_pred),
        number_correct_score_predictions=len(stats.correct_score_pred),
        avg_accuracy=avg_accuracy,
        avg_points_per_game=avg_points_per_game,
        longest_streak=stats.longest_streak(),
        current_streak=stats.current_streak(),
        best_week=stats.best_week(),
        worst_week=stats.worst_week(),
        best_team=stats.best_team(),
        worst_team=stats.worst_team(),
        best_rank = best_rank,
        current_rank = 0
    )


@router.get("/{user_id}", response_model=UserStatsResponse)
def get_user_stats(user_id: int, db: Session = Depends(get_db)):
    """Get statistics for the specified user_id.

    Calculates and returns the current user's prediction performance metrics,
    including accuracy, average points per game, and summary counts.

    Args:
        user_id: the id of the user to calculate the stats from
        db: Database session used to query prediction and team data.

    Returns:
        UserStatsResponse: The authenticated user's statistical summary.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """

    user = db.query(User).filter(User.id == user_id).first()

    ## STATS Calculation
    stats = UserStats(user, db);

    avg_points_per_game = stats.avg_pts_per_game()
    avg_accuracy = stats.avg_accuracy()

    best_team = db.query(Team).first()
    best_rank = get_best_rank(db, user)
    
    return UserStatsResponse(
        user_id=user.id,
        number_predictions=len(stats.predictions),
        number_correct_result_predictions=len(stats.correct_result_pred),
        number_correct_score_predictions=len(stats.correct_score_pred),
        avg_accuracy=avg_accuracy,
        avg_points_per_game=avg_points_per_game,
        longest_streak=0,
        current_streak=0,
        best_week=1,
        worst_week=1,
        best_team=best_team,
        worst_team=best_team,
        best_rank = best_rank,
        current_rank = 0
    )

@router.get("/group/{group_id}", response_model=List[UserStatsResponse])
def get_group_stats(group_id: int,
                    current_user: User = Depends(get_current_user),
                    db: Session = Depends(get_db)):
    """Get statistics for all members of a specific group.

    Retrieves a stats summary for each user belonging to the supplied group.
    The current user must be authenticated and the group must exist.

    Args:
        group_id: The ID of the group whose members' stats should be retrieved.
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query group members and their stats.

    Returns:
        List[UserStatsResponse]: A list of statistics for each member of the group.

    Raises:
        HTTPException: 404 if the group does not exist.
        HTTPException: 401 if the user is not authenticated.
    """
    group: Group | None = db.query(Group).filter(Group.id == group_id).first()

    if not group:
        raise HTTPException(status_code=404, detail="Group not found")

    members = db.query(User).join(
        GroupMembership, GroupMembership.user_id == User.id
    ).filter(
        GroupMembership.group_id == group_id
    ).all()

    member_stats: List[UserStatsResponse] = []


    for member in members:
        stats = UserStats(member, db);

        avg_points_per_game = stats.avg_pts_per_game()
        avg_accuracy = stats.avg_accuracy()

        best_team = db.query(Team).first() # TODO implement algorithm for calculating a user's best team

        member_stats.append(UserStatsResponse(
            user_id=member.id,
            number_predictions=len(stats.predictions),
            number_correct_result_predictions=len(stats.correct_score_pred),
            number_correct_score_predictions=len(stats.correct_result_pred),
            avg_accuracy=avg_accuracy,
            avg_points_per_game=avg_points_per_game,
            longest_streak=0,
            current_streak=0,
            best_week=1,
            worst_week=1,
            best_team=best_team,
            worst_team=best_team,
            best_rank=get_best_rank(db, member),
            current_rank = 0
        ))

    return member_stats

def get_best_rank(db: Session, user: User):
    scopes = ["national", "group", "global"]
    groups = groups = db.query(Group).join(
        GroupMembership, GroupMembership.group_id == Group.id
    ).filter(
        GroupMembership.user_id == user.id
    ).options(
        joinedload(Group.creator),
        joinedload(Group.owner),
        joinedload(Group.memberships).joinedload(GroupMembership.user),
    ).all()
    
    best_rank = 0

    for scope in scopes:
        if scope == "group":
            for group in groups:
                rank = calculate_rank(db, user, scope, group_id=group.id)
                if best_rank == 0:
                    best_rank = rank
                else:
                    if rank < best_rank:
                        best_rank = rank
        else:
            rank = calculate_rank(db, user, scope)
            if best_rank == 0:
                best_rank = rank
            else:
                if rank < best_rank:
                    best_rank = rank
        
    return best_rank





