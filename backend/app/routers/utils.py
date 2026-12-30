from fastapi import APIRouter, Depends, HTTPException
from app.utils.dependancies import get_db
from sqlalchemy.orm import Session
from datetime import datetime, timezone
from app.models.models import Fixture


router = APIRouter(prefix="/api/utils", tags=['Admin'])

@router.get("/matchweek")
def getCurrentMatchweek(db: Session = Depends(get_db)):
    now = datetime.now(timezone.utc)

    next_fixture = (
        db.query(Fixture)
        .filter(Fixture.kickoff_date >= now)
        .order_by(Fixture.kickoff_date)
        .first()
    )
    print(next_fixture);

    if not next_fixture:
        return HTTPException(status_code=404, detail="Error getting matchweek")

    return next_fixture.matchweek
