from pydantic import BaseModel, ConfigDict

from app.data_validation.team_val import TeamResponse

class UserStatsResponse(BaseModel):
    user_id: int
    number_predictions: int
    number_correct_result_predictions: int
    number_correct_score_predictions: int
    avg_accuracy: float
    avg_points_per_game: float
    longest_streak: int
    current_streak: int
    best_week: int | None
    worst_week: int | None
    best_team: TeamResponse | None = None
    worst_team: TeamResponse | None = None
    best_rank: int
    current_rank: int

    model_config = ConfigDict(from_attributes=True)

