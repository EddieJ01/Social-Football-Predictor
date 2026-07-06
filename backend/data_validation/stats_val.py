from pydantic import BaseModel

from data_validation.team_val import TeamResponse

class UserStatsResponse(BaseModel):
    number_predictions: int
    number_correct_result_predictions: int
    number_correct_score_predictions: int
    avg_points_per_game: float
    best_team: TeamResponse

