from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.utils.dependancies import get_current_user
from app.data_validation.position_val import UserPositionResponse
from app.database.database import get_db
from app.models.models import User

from app.utils.queries.position_queries import calculate_rank

router = APIRouter(prefix="/api/position", tags=['Position'])

@router.get(
    "/groups/{group_id}",
    response_model=UserPositionResponse
)
def get_group_position(
    group_id: int,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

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
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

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
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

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

