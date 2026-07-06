from pydantic import BaseModel

from data_validation.fixture_val import FixtureResponse

class PredictionCreate(BaseModel):
    fixture_id: int
    home_score_prediction: int
    away_score_prediction: int

# What your API returns back as a confirmation
class PredictionResponse(BaseModel):
    id: int
    fixture: FixtureResponse
    user_id: int
    home_score_prediction: int
    away_score_prediction: int
    correct_score: bool
    correct_result: bool

    model_config = {"from_attributes": True}

class PredictionEdit(BaseModel):
    fixture_id: int
    home_score_prediction: int
    away_score_prediction: int
