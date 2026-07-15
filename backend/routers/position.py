from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from data_validation.position_val import UserPositionResponse
from database import get_db
from models import Group, GroupMembership, User

router = APIRouter(prefix="/api/position", tags=['Position'])

@router.get(
    "/groups/{group_id}/{user_id}/position",
    response_model=UserPositionResponse
)
def get_group_position(
    group_id: int,
    user_id: int,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(404, "User not found")

    position = calculate_rank(
        db,
        user,
        scope="group",
        group_id=group_id
    )

    return {
        "user_id": user.id,
        "position": position,
        "points": user.points or 0,
        "scope": "group"
    }
    

@router.get(
    "/national",
    response_model=UserPositionResponse
)
def get_national_position(
    user_id: int,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(404, "User not found")

    position = calculate_rank(
        db,
        user,
        scope="national"
    )

    return {
        "user_id": user.id,
        "position": position,
        "points": user.points or 0,
        "scope": "national"
    }

@router.get(
    "/global",
    response_model=UserPositionResponse
)
def get_global_position(
    user_id: int,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(404, "User not found")

    position = calculate_rank(
        db,
        user,
        scope="global"
    )

    return {
        "user_id": user.id,
        "position": position,
        "points": user.points or 0,
        "scope": "global"
    }


def calculate_rank(
    db: Session,
    user: User,
    scope: str,
    group_id: int | None = None
) -> int:
    """
    Calculate user rank.

    scope:
        - group
        - national
        - global
    """

    user_points = user.points or 0

    query = db.query(User)

    if scope == "group":
        if group_id is None:
            raise ValueError("group_id is required for group ranking")

        query = (
            query
            .join(GroupMembership)
            .filter(GroupMembership.group_id == group_id)
        )

    elif scope == "national":
        query = query.filter(
            User.country_code == user.country_code
        )

    elif scope == "global":
        pass

    else:
        raise ValueError("Invalid ranking scope")

    users_above = query.filter(
        User.points > user_points
    ).count()

    return users_above + 1