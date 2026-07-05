from typing import List

from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session

from data_validation.fixture_val import FixtureResponse
from database import get_db
from models import Fixture


router = APIRouter(prefix="/api/fixtures", tags=['Fixtures'])

@router.get("/{matchweek}", response_model=List[FixtureResponse])
def get_matchweek_fixtures(matchweek: int, 
                           db: Session = Depends(get_db) 
                           ):
    fixtures = db.query(Fixture).filter(Fixture.matchweek == matchweek)

    return fixtures