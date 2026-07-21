from typing import List

from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session

from app.data_validation.fixture_val import FixtureResponse
from app.models.models import User, Fixture, Prediction
from app.utils.dependancies import get_current_user
from app.data_validation.prediction_val import PredictionCreate, PredictionResponse, PredictionEdit
from app.database.database import get_db
from app.database.user_queries import create_user_prediction


router = APIRouter(prefix="/api/predictions", tags=['Predictions'])

@router.get("/me", response_model=List[PredictionResponse])
def get_my_predictions(current_user: User = Depends(get_current_user),
                       db: Session = Depends(get_db)):
    """Get all predictions submitted by the authenticated user.

    Returns every prediction associated with the currently authenticated user.
    This endpoint is protected and only exposes data for the user identified
    by the access token.

    Args:
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to query predictions.

    Returns:
        List[PredictionResponse]: A list of the authenticated user's predictions.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """
    # This endpoint is now completely protected! 
    # FastAPI automatically rejects requests without a valid token before this code ever runs.
    predictions = db.query(Prediction).filter(Prediction.user_id == current_user.id).all()

    return predictions

@router.get("/{matchweek}/me", response_model=List[PredictionResponse])
def get_my_matchweek_predictions(matchweek: int,
                                 db: Session = Depends(get_db),
                                 current_user: User = Depends(get_current_user)):
    """Get predictions submitted by the authenticated user for a specific matchweek.

    Returns all predictions made by the current user for the supplied
    matchweek.

    Args:
        matchweek: The matchweek number for which to retrieve predictions.
        db: Database session used to query predictions.
        current_user: The currently authenticated user, resolved via dependency injection.

    Returns:
        List[PredictionResponse]: The user's predictions for the specified matchweek.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """
 
    predictions = db.query(Prediction).join(
        Fixture, Fixture.matchweek == matchweek
    ).filter(Prediction.user_id == current_user.id).all()

    return predictions

@router.get("/matchweek/{matchweek}/{user_id}", response_model=List[PredictionResponse])
def get_user_matchweek_predictions(matchweek: int,
                                     user_id: int,
                                     db: Session = Depends(get_db),
                                     current_user: User = Depends(get_current_user)):
    """Get predictions submitted by a specific user for a matchweek.

    Returns the predictions made by the requested user for the supplied
    matchweek. The current user is expected to be authorized to view them,
    such as being a friend or sharing a group.

    Args:
        matchweek: The matchweek number for which to retrieve predictions.
        user_id: The ID of the user whose predictions should be returned.
        db: Database session used to query predictions.
        current_user: The currently authenticated user, resolved via dependency injection.

    Returns:
        List[PredictionResponse]: The requested user's predictions for the specified matchweek.

    Raises:
        HTTPException: 401 if the user is not authenticated.
    """
    predictions = db.query(Prediction).join(
        Fixture, Fixture.matchweek == matchweek
    ).filter(Prediction.user_id == user_id).all()

    return predictions

@router.get("/fixture/{fixture_id}", response_model=PredictionResponse)
def get_fixture_prediction(
    fixture_id: int,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get a user's prediction for a fixture.

    Returns the authenticated user's prediction for the given fixture. If no
    prediction has been submitted yet, a virtual default prediction (0-0,
    id=null) is returned instead of a 404, allowing the frontend to render
    a base state for the user to edit and submit.

    Args:
        fixture_id: The ID of the fixture to fetch a prediction for.
        user: The currently authenticated user, resolved via dependency injection.

    Returns:
        PredictionResponse: The user's existing prediction, or a virtual
        default if none has been submitted yet.

    Raises:
        HTTPException: 404 if the fixture itself does not exist.
        HTTPException: 401 if the user is not authenticated.
    """

    fixture = db.query(Fixture).filter(Fixture.id == fixture_id).first()

    if not fixture:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="The specified football fixture does not exist.",
        )

    prediction = (
        db.query(Prediction)
        .filter(
            Prediction.fixture_id == fixture_id,
            Prediction.user_id == user.id,
        )
        .first()
    )

    if not prediction:
        ## if user goes to a fixture, where it checks for a prediction on that fixture. If the prediction doesnt exist, send a default 0-0 prediciton but dont create it.
        return PredictionResponse(
            id=None,
            fixture=FixtureResponse.model_validate(fixture),
            user_id=user.id,
            home_score_prediction=0,
            away_score_prediction=0,
            is_correct_score=False,
            is_correct_result=False,
            is_submitted=False,
        )

    return prediction


@router.post("/create", response_model=PredictionResponse, status_code=status.HTTP_201_CREATED)
def create_new_prediction(
                         prediction: PredictionCreate,
                         current_user: User = Depends(get_current_user),
                         db: Session = Depends(get_db)
     ):
    """Create a new prediction for a fixture.

    Submits a prediction for the specified fixture on behalf of the
    authenticated user. A user is prevented from submitting more than one
    prediction per fixture.

    Args:
        prediction: The prediction payload containing the fixture ID and score values.
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to save the prediction.

    Returns:
        PredictionResponse: The newly created prediction.

    Raises:
        HTTPException: 404 if the fixture does not exist.
        HTTPException: 400 
            - if the user already submitted a prediction for the fixture.
            - If invalid data is passed, such as negative numbers
        HTTPException: 401 if the user is not authenticated.
    """
 
    fixture = db.query(Fixture).filter(Fixture.id == prediction.fixture_id).first()
    if not fixture:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="The specified football fixture does not exist."
        )
    

    if prediction.home_score_prediction < 0 or prediction.away_score_prediction < 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Negative values not allowed"
        )

    # Check if this user has already predicted this specific fixture
    existing_prediction = db.query(Prediction).filter(
        Prediction.fixture_id == prediction.fixture_id,
        Prediction.user_id == current_user.id
    ).first()

    if existing_prediction:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You have already submitted a prediction for this match."
        )

    return create_user_prediction(db=db, prediction_data=prediction, user_id=current_user.id)

@router.patch("/update", response_model=PredictionResponse)
def update_prediction(prediction_data: PredictionEdit,
                     current_user: User = Depends(get_current_user),
                     db: Session = Depends(get_db)):
    """Update an existing prediction for a fixture.

    Updates the scores for the authenticated user's previously submitted
    prediction for the given fixture. Updates are rejected once the fixture
    has already been played.

    Args:
        prediction_data: The updated prediction payload containing the fixture ID and score values.
        current_user: The currently authenticated user, resolved via dependency injection.
        db: Database session used to update the prediction.

    Returns:
        PredictionResponse: The updated prediction.

    Raises:
        HTTPException: 403 if the fixture has already been played.
        HTTPException: 404 if no prediction exists for the user and fixture.
        HTTPException: 401 if the user is not authenticated.
    """
     
    fixture = db.query(Fixture).filter(
        Fixture.id == prediction_data.fixture_id
    ).first()

    if fixture.home_score is not None or fixture.away_score is not None: # type: ignore
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Fixture has already been played"
        )
    

    prediction = db.query(Prediction).filter(
        Prediction.fixture_id == prediction_data.fixture_id,
        Prediction.user_id == current_user.id
    ).first()



    if prediction is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Prediction Not found")

    prediction.home_score_prediction = prediction_data.home_score_prediction
    prediction.away_score_prediction = prediction_data.away_score_prediction

    db.commit()
    db.refresh(prediction)
    return prediction

@router.put("/check/{matchweek_id}")
def check_predictions(matchweek_id: int, db: Session = Depends(get_db)):
    """Check and update prediction correctness for a matchweek.

    Evaluates all predictions linked to completed fixtures in the specified
    matchweek and updates their correctness flags based on the actual
    fixture results.

    Args:
        matchweek_id: The matchweek number whose predictions should be checked.
        db: Database session used to query fixtures and predictions.

    Returns:
        dict: A dictionary containing the matchweek ID and the number of predictions updated.

    Raises:
        HTTPException: 404 if no fixtures are found for the matchweek.
        HTTPException: 400 if no fixtures in the matchweek have recorded scores yet.
    """
    fixtures = (
        db.query(Fixture)
        .filter(Fixture.matchweek == matchweek_id)
        .all()
    )

    if not fixtures:
        raise HTTPException(status_code=404, detail="No fixtures found for this matchweek")

    # Only fixtures with a recorded result can be checked against
    played_fixtures = {
        f.id: f for f in fixtures
        if f.home_score is not None and f.away_score is not None
    }

    if not played_fixtures:
        raise HTTPException(status_code=400, detail="No fixtures in this matchweek have recorded scores yet")

    predictions = (
        db.query(Prediction)
        .filter(Prediction.fixture_id.in_(played_fixtures.keys()))
        .all()
    )

    updated_count = 0
    for prediction in predictions:
        fixture = played_fixtures[prediction.fixture_id]

        # Skip predictions the user never actually filled in
        if prediction.home_score_prediction is None or prediction.away_score_prediction is None:
            continue

        actual_outcome = get_outcome(fixture.home_score, fixture.away_score) # type: ignore
        predicted_outcome = get_outcome(
            prediction.home_score_prediction, prediction.away_score_prediction
        )

        prediction.is_correct_result = actual_outcome == predicted_outcome
        prediction.is_correct_score = (
            prediction.home_score_prediction == fixture.home_score
            and prediction.away_score_prediction == fixture.away_score
        )
        updated_count += 1

    db.commit()

    return {"matchweek_id": matchweek_id, "predictions_updated": updated_count}

from enum import Enum

class MatchOutcome(str, Enum):
    HOME_WIN = "HOME_WIN"
    AWAY_WIN = "AWAY_WIN"
    DRAW = "DRAW"

def get_outcome(home_score: int, away_score: int) -> MatchOutcome:
    """Determine the outcome of a fixture from its scores.

    Converts the home and away scores into a standardized outcome enum value.

    Args:
        home_score: The home team's score.
        away_score: The away team's score.

    Returns:
        MatchOutcome: The enum value representing the fixture outcome.
    """
    if home_score > away_score:
        return MatchOutcome.HOME_WIN
    if home_score < away_score:
        return MatchOutcome.AWAY_WIN
    return MatchOutcome.DRAW