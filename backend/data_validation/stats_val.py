from pydantic import BaseModel

from data_validation.team_val import TeamResponse

class UserStatsResponse(BaseModel):
    number_predictions: int
    number_correct_result_predictions: int
    number_correct_score_predictions: int
    avg_accuracy: float
    avg_points_per_game: float
    longest_streak: int
    current_streak: int
    best_week: int
    worst_week: int
    best_team: TeamResponse
    worst_team: TeamResponse

