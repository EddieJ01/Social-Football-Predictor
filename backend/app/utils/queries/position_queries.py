from typing import List

from sqlalchemy.orm import Session
from sqlalchemy import func, select

from app.models.models import User
from app.models.models import GroupMembership, User


import logging


logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)


def get_nearby_users(db: Session, user: User, national=False) -> List[User]:
    """
    Returns the nearest 50 users to the passed user
    in the leaderboard globally.
    
    """

    row_num_subq = select(
        User.id,
        func.row_number().over(
            order_by=(User.points.desc(), User.id.asc())
        ).label("row_num")
    ).subquery()
    

    current_row_num = db.query(row_num_subq.c.row_num).filter(
        row_num_subq.c.id == user.id
    ).scalar()


    lower_bound = max(1, current_row_num - 10)
    upper_bound = current_row_num + 10


    if national:
        nearby_users = (
            db.query(User)
            .join(row_num_subq, User.id == row_num_subq.c.id)
            .filter(row_num_subq.c.row_num.between(lower_bound, upper_bound))
            .filter(User.country_code == user.country_code)
            .order_by(row_num_subq.c.row_num)
            .all()
        )
    else:
        nearby_users = (
            db.query(User)
            .join(row_num_subq, User.id == row_num_subq.c.id)
            .filter(row_num_subq.c.row_num.between(lower_bound, upper_bound))
            .order_by(row_num_subq.c.row_num)
            .all()
        )

    return nearby_users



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


    ## count using a DENSE RANK scoring system
    # this will give the user a rank based on the distinct number of 
    # unique points above them, not the total number of users
    # because many users will share teh same amount of points
    users_above = (
        query.filter(User.points > user_points)
        .with_entities(User.points)
        .distinct()
        .count()
    )
    return users_above + 1