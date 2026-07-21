from typing import List

from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session

from app.data_validation.fixture_val import FixtureResponse
from app.database.database import get_db
from app.models.models import Fixture


router = APIRouter(prefix="/api/fixtures", tags=['Fixtures'])

@router.get("/{fixture_id}", response_model=FixtureResponse)
def get_fixture(fixture_id: int,
                db: Session = Depends(get_db)):
    """Get a fixture by its ID.

    Retrieves the requested fixture from the database using its unique identifier.

    Args:
        fixture_id: The ID of the fixture to retrieve.
        db: Database session used to query the fixture.

    Returns:
        FixtureResponse: The requested fixture.

    Raises:
        HTTPException: 404 if the fixture does not exist.
    """
    fixture = db.query(Fixture).filter(Fixture.id == fixture_id).first()

    if not fixture:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="The specified football fixture does not exist.",
        )

    return fixture

@router.get("/matchweek/{matchweek}", response_model=List[FixtureResponse])
def get_matchweek_fixtures(matchweek: int, 
                           db: Session = Depends(get_db) 
                           ):
    """Get all fixtures for a specific matchweek.

    Retrieves every fixture associated with the supplied matchweek.

    Args:
        matchweek: The matchweek number for which to retrieve fixtures.
        db: Database session used to query fixtures.

    Returns:
        List[FixtureResponse]: A list of fixtures for the requested matchweek.

    Raises:
        HTTPException: 404 if no fixtures are found for the matchweek.
    """
    fixtures = db.query(Fixture).filter(Fixture.matchweek == matchweek).all()

    if not fixtures:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No fixtures found for this matchweek.",
        )

    return fixtures
