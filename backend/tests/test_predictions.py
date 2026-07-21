from pydantic import ValidationError

from app.models.models import Prediction, Fixture, Team
from app.data_validation.prediction_val import PredictionCreate, PredictionEdit, PredictionResponse

import pytest
from datetime import datetime

@pytest.fixture
def test_fixture(db_session):
    home_team = Team(
        name="Test Home FC",
    )

    away_team = Team(
        name="Test Away FC",
    )

    db_session.add_all([home_team, away_team])
    db_session.commit()

    fixture = Fixture(
        home_team_id=home_team.id,
        away_team_id=away_team.id,
        home_score=0,
        away_score=0,
        matchweek=1,
        kickoff_date=datetime(2026, 10, 12, 12, 0, 0),
        location="Test Stadium"
    )

    db_session.add(fixture)
    db_session.commit()
    db_session.refresh(fixture)

    return fixture

def test_new_prediction_succeeds_with_valid_data(authenticated_client, db_session, test_fixture):

    
    prediction = PredictionCreate(
        fixture_id=test_fixture.id,
        home_score_prediction=2,
        away_score_prediction=1
    )

    response = authenticated_client.post(
        "/api/predictions/create/",
        json=prediction.model_dump()
    )

    assert response.status_code == 201

    body = response.json()

    assert body['user_id'] == 123; ## user id of auth fake user is 123
    assert body['fixture']['id'] == test_fixture.id
    assert body['home_score_prediction'] == 2
    assert body['away_score_prediction'] == 1
    assert body["is_correct_score"] is False
    assert body["is_correct_result"] is False
    assert body["is_submitted"] is True


def test_new_prediction_fails_with_invalid_minus_values(authenticated_client, db_session, test_fixture):

    
    prediction = PredictionCreate(
        fixture_id=test_fixture.id,
        home_score_prediction=-2,
        away_score_prediction=-12
    )

    response = authenticated_client.post(
        "/api/predictions/create/",
        json=prediction.model_dump()
    )

    assert response.status_code == 400
