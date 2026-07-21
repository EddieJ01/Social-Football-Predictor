from pydantic import BaseModel

from app.data_validation.fixture_val import FixtureResponse

class PredictionCreate(BaseModel):
    fixture_id: int
    home_score_prediction: int
    away_score_prediction: int

class PredictionResponse(BaseModel):
    id: int | None = None
    fixture: FixtureResponse
    user_id: int
    home_score_prediction: int
    away_score_prediction: int
    is_correct_score: bool
    is_correct_result: bool
    is_submitted: bool

    model_config = {"from_attributes": True}

class PredictionEdit(BaseModel):
    fixture_id: int
    home_score_prediction: int
    away_score_prediction: int
