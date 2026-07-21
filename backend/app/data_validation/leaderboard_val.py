from pydantic import BaseModel

from app.data_validation.stats_val import UserStatsResponse
from app.data_validation.user_val import UserResponse

class LeaderboardResponse(BaseModel):
    user: UserResponse
    user_stats: UserStatsResponse

